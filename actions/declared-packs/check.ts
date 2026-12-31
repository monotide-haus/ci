import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const STANDARD_CHECK_PACKS = new Set([
  "cli-design",
  "docs",
  "effect-ts",
  "marketing",
  "rust",
  "slide-making",
  "stack-standard",
  "writing",
]);

const STRICT_COMPILER_OPTIONS = [
  "strict",
  "noUncheckedIndexedAccess",
  "exactOptionalPropertyTypes",
  "noImplicitOverride",
  "noImplicitReturns",
  "noFallthroughCasesInSwitch",
  "noPropertyAccessFromIndexSignature",
  "verbatimModuleSyntax",
  "isolatedModules",
];

interface ParsedSemver {
  readonly major: number;
  readonly minor: number;
  readonly patch: number;
  readonly prerelease: string | undefined;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseSemver(raw: string): ParsedSemver | undefined {
  const m = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/.exec(raw.trim());
  if (!m) return undefined;
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: Number(m[3]),
    prerelease: m[4],
  };
}

function parseExactPin(raw: string): { readonly version: string; readonly isRange: boolean } | undefined {
  const trimmed = raw.trim();
  if (/^(?:catalog:|workspace:|file:|link:|git\+|https?:|latest$|next$|canary$|\*)/.test(trimmed)) {
    return undefined;
  }
  const rangeMatch = /^(>=|\^|~)\s*(.+)$/.exec(trimmed);
  if (rangeMatch?.[2]) {
    return parseSemver(rangeMatch[2]) ? { version: rangeMatch[2].trim(), isRange: true } : undefined;
  }
  const exact = trimmed.replace(/^=\s*/, "");
  return parseSemver(exact) ? { version: exact, isRange: false } : undefined;
}

function compareSemver(a: ParsedSemver, b: ParsedSemver): number {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;
  if (a.prerelease === b.prerelease) return 0;
  if (a.prerelease === undefined) return 1;
  if (b.prerelease === undefined) return -1;
  return a.prerelease.localeCompare(b.prerelease);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readJsonc(path: string): Record<string, unknown> | undefined {
  if (!existsSync(path)) return undefined;
  try {
    const parsed: unknown = Bun.JSONC.parse(readFileSync(path, "utf8"));
    return isRecord(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function findRepoRoot(startDir: string): string {
  let cur = resolve(startDir);
  for (let i = 0; i < 12; i++) {
    if (existsSync(join(cur, ".git")) || existsSync(join(cur, ".github", "workflows"))) {
      return cur;
    }
    const parent = dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return resolve(startDir);
}

interface DeclaredPack {
  readonly name: string;
  readonly version: string;
  readonly hasConfig: boolean;
}

function readDeclaredPacks(configPath: string): {
  readonly packs: ReadonlyArray<DeclaredPack>;
  readonly errors: ReadonlyArray<string>;
} {
  const errors: Array<string> = [];
  let parsed: unknown;
  try {
    parsed = Bun.YAML.parse(readFileSync(configPath, "utf8"));
  } catch (err) {
    return {
      packs: [],
      errors: [`cannot parse ${configPath}: ${err instanceof Error ? err.message : String(err)}`],
    };
  }
  if (!isRecord(parsed)) {
    return { packs: [], errors: [".agent-packs.yaml must be a YAML mapping"] };
  }
  if (!("packs" in parsed) || !isRecord(parsed["packs"])) {
    return { packs: [], errors: [".agent-packs.yaml must declare a `packs` mapping"] };
  }
  const packs: Array<DeclaredPack> = [];
  for (const [name, entry] of Object.entries(parsed["packs"])) {
    if (typeof entry === "string") {
      packs.push({ name, version: entry.trim(), hasConfig: false });
    } else if (isRecord(entry) && typeof entry["version"] === "string") {
      packs.push({
        name,
        version: entry["version"].trim(),
        hasConfig: isRecord(entry["config"]),
      });
    } else {
      errors.push(`.agent-packs.yaml: pack "${name}" declares no string version`);
    }
  }
  return { packs, errors };
}

interface VersionPin {
  readonly source: string;
  readonly version: string;
  readonly isRange?: boolean;
}

function collectPackagePins(pkgJson: Record<string, unknown> | undefined): Map<string, Array<VersionPin>> {
  const pins = new Map<string, Array<VersionPin>>();
  if (!pkgJson) return pins;
  const add = (source: string, depName: string, rawVal: unknown) => {
    if (typeof rawVal !== "string") return;
    const match = /^(?:@[^/]+\/)?pack-([a-z][a-z0-9-]*)$/.exec(depName);
    if (!match?.[1]) return;
    const pack = match[1];
    const parsed = parseExactPin(rawVal);
    if (!parsed) return;
    const list = pins.get(pack) ?? [];
    list.push({ source: `${source} (${depName})`, version: parsed.version, isRange: parsed.isRange });
    pins.set(pack, list);
  };
  for (const field of ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies", "catalog"]) {
    const table = pkgJson[field];
    if (!isRecord(table)) continue;
    for (const [k, v] of Object.entries(table)) add(`package.json#${field}`, k, v);
  }
  if (isRecord(pkgJson["workspaces"])) {
    if (isRecord(pkgJson["workspaces"]["catalog"])) {
      for (const [k, v] of Object.entries(pkgJson["workspaces"]["catalog"])) {
        add("package.json#workspaces.catalog", k, v);
      }
    }
    if (isRecord(pkgJson["workspaces"]["catalogs"])) {
      for (const [catName, cat] of Object.entries(pkgJson["workspaces"]["catalogs"])) {
        if (!isRecord(cat)) continue;
        for (const [k, v] of Object.entries(cat)) {
          add(`package.json#workspaces.catalogs.${catName}`, k, v);
        }
      }
    }
  }
  return pins;
}

function hasPackageDep(pkgJson: Record<string, unknown> | undefined, pack: string): boolean {
  if (!pkgJson) return false;
  const re = new RegExp(`^(?:@[^/]+/)?pack-${escapeRegExp(pack)}$`);
  for (const field of ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies", "catalog"]) {
    const table = pkgJson[field];
    if (isRecord(table) && Object.keys(table).some((k) => re.test(k))) return true;
  }
  if (isRecord(pkgJson["workspaces"])) {
    if (isRecord(pkgJson["workspaces"]["catalog"]) && Object.keys(pkgJson["workspaces"]["catalog"]).some((k) => re.test(k))) {
      return true;
    }
    if (isRecord(pkgJson["workspaces"]["catalogs"])) {
      for (const cat of Object.values(pkgJson["workspaces"]["catalogs"])) {
        if (isRecord(cat) && Object.keys(cat).some((k) => re.test(k))) return true;
      }
    }
  }
  return false;
}

function findInstalledPackDirs(roots: ReadonlyArray<string>, pack: string): ReadonlyArray<string> {
  const found: Array<string> = [];
  const seen = new Set<string>();
  const target = `pack-${pack}`;
  for (const base of roots) {
    const nm = join(base, "node_modules");
    if (!existsSync(nm)) continue;
    const direct = join(nm, target);
    if (existsSync(join(direct, "package.json"))) {
      const real = realpathSync(direct);
      if (!seen.has(real)) {
        seen.add(real);
        found.push(real);
      }
    }
    let entries: Array<string> = [];
    try {
      entries = readdirSync(nm);
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (!entry.startsWith("@")) continue;
      const scoped = join(nm, entry, target);
      if (existsSync(join(scoped, "package.json"))) {
        const real = realpathSync(scoped);
        if (!seen.has(real)) {
          seen.add(real);
          found.push(real);
        }
      }
    }
  }
  return found;
}

interface CommandEvidence {
  readonly invokedPacks: Set<string>;
  dynamicDeclaredRunner: boolean;
  readonly inlinePins: Map<string, Array<VersionPin>>;
}

function stripShellComments(script: string): string {
  const joined = script.replace(/\\\r?\n/g, " ");
  const out: Array<string> = [];
  for (const line of joined.split(/\r?\n/)) {
    let quote: "'" | '"' | undefined;
    let escaped = false;
    let cut = line.length;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === "\\" && quote !== "'") {
        escaped = true;
        continue;
      }
      if (quote) {
        if (ch === quote) quote = undefined;
        continue;
      }
      if (ch === "'" || ch === '"') {
        quote = ch;
        continue;
      }
      if (ch === "#" && (i === 0 || /\s/.test(line[i - 1] ?? ""))) {
        cut = i;
        break;
      }
    }
    const clean = line.slice(0, cut).trim();
    if (clean) out.push(clean);
  }
  return out.join("\n");
}

function stripCodeComments(source: string): string {
  let out = "";
  let i = 0;
  let quote: "'" | '"' | "`" | undefined;
  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];
    if (quote) {
      out += ch;
      if (ch === "\\" && i + 1 < source.length) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === quote) quote = undefined;
      i += 1;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      quote = ch;
      out += ch;
      i += 1;
      continue;
    }
    if (ch === "/" && next === "/") {
      while (i < source.length && source[i] !== "\n") i += 1;
      continue;
    }
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < source.length && !(source[i] === "*" && source[i + 1] === "/")) i += 1;
      i += 2;
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

function splitShellCommands(cleanShell: string): ReadonlyArray<string> {
  const cmds: Array<string> = [];
  let cur = "";
  let quote: "'" | '"' | undefined;
  let escaped = false;
  for (let i = 0; i < cleanShell.length; i++) {
    const ch = cleanShell[i];
    const next = cleanShell[i + 1];
    if (escaped) {
      cur += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\" && quote !== "'") {
      cur += ch;
      escaped = true;
      continue;
    }
    if (quote) {
      cur += ch;
      if (ch === quote) quote = undefined;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "\n" || ch === ";") {
      if (cur.trim()) cmds.push(cur.trim());
      cur = "";
      continue;
    }
    if ((ch === "&" && next === "&") || (ch === "|" && next === "|") || ch === "|") {
      if (cur.trim()) cmds.push(cur.trim());
      cur = "";
      if (next === ch) i += 1;
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) cmds.push(cur.trim());
  return cmds;
}

function tokenizeSimple(cmd: string): ReadonlyArray<string> {
  const tokens: Array<string> = [];
  let cur = "";
  let quote: "'" | '"' | undefined;
  let escaped = false;
  for (let i = 0; i < cmd.length; i++) {
    const ch = cmd[i];
    if (escaped) {
      cur += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\" && quote !== "'") {
      escaped = true;
      continue;
    }
    if (quote) {
      if (ch === quote) quote = undefined;
      else cur += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch ?? "")) {
      if (cur) {
        tokens.push(cur);
        cur = "";
      }
      continue;
    }
    cur += ch;
  }
  if (cur) tokens.push(cur);
  return tokens;
}

function extractInlinePins(
  text: string,
  source: string,
  out: Map<string, Array<VersionPin>>,
): void {
  const re = /(?:@[\w.-]+\/)?pack-([a-z][a-z0-9-]*)@(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\b/g;
  for (const match of text.matchAll(re)) {
    const pack = match[1];
    const ver = match[2];
    if (!pack || !ver) continue;
    const list = out.get(pack) ?? [];
    list.push({ source, version: ver });
    out.set(pack, list);
  }
}

function readScriptsOf(dir: string): Record<string, string> {
  const pkg = readJsonc(join(dir, "package.json"));
  const out: Record<string, string> = {};
  if (pkg && isRecord(pkg["scripts"])) {
    for (const [k, v] of Object.entries(pkg["scripts"])) {
      if (typeof v === "string") out[k] = v;
    }
  }
  return out;
}

function inspectLocalScriptFile(
  fullPath: string,
  relDisplay: string,
  visitedFiles: Set<string>,
  evidence: CommandEvidence,
): void {
  if (visitedFiles.has(fullPath) || !existsSync(fullPath)) return;
  try {
    if (!statSync(fullPath).isFile()) return;
    visitedFiles.add(fullPath);
    const raw = readFileSync(fullPath, "utf8");
    const content = fullPath.endsWith(".sh") ? stripShellComments(raw) : stripCodeComments(raw);
    extractInlinePins(content, relDisplay, evidence.inlinePins);

    const executesChild =
      /\b(?:spawn|spawnSync|exec|execSync|execFile|execFileSync)\b|\$\`|\bbunx\b|["']bun["']\s*,\s*["']x["']|\bcommand\s*:\s*\[/.test(
        content,
      );
    if (
      content.includes(".agent-packs.yaml") &&
      executesChild &&
      /\bcheck\b/.test(content) &&
      (/pack-\$\{/.test(content) || /`pack-/.test(content) || /"pack-"/.test(content))
    ) {
      evidence.dynamicDeclaredRunner = true;
    }

    if (executesChild && /\bcheck\b/.test(content)) {
      const scriptPackRe = /(?:@[\w.-]+\/)?pack-([a-z][a-z0-9-]*)(?:@\S+)?\b/g;
      for (const pm of content.matchAll(scriptPackRe)) {
        if (pm[1]) evidence.invokedPacks.add(pm[1]);
      }
      const helperFnRe =
        /(?:(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=|function\s+([A-Za-z_$][\w$]*)\s*\()[^;]{0,400}?pack-\$\{/g;
      for (const hm of content.matchAll(helperFnRe)) {
        const fn = hm[1] ?? hm[2];
        if (!fn) continue;
        const callRe = new RegExp(
          `\\b${escapeRegExp(fn)}\\s*\\(\\s*["']([a-z][a-z0-9-]*)["'](?:\\s*,\\s*["'](\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?)["'])?`,
          "g",
        );
        for (const cm of content.matchAll(callRe)) {
          if (cm[1]) evidence.invokedPacks.add(cm[1]);
          if (cm[1] && cm[2]) {
            const list = evidence.inlinePins.get(cm[1]) ?? [];
            list.push({ source: relDisplay, version: cm[2] });
            evidence.inlinePins.set(cm[1], list);
          }
        }
      }
    }
  } catch {
    // unreadable helper file is ignored
  }
}

function inspectCommandText(
  text: string,
  source: string,
  cwd: string,
  visitedScripts: Set<string>,
  visitedFiles: Set<string>,
  evidence: CommandEvidence,
): void {
  const clean = stripShellComments(text);
  const commands = splitShellCommands(clean);
  const scripts = readScriptsOf(cwd);

  for (const cmd of commands) {
    const tokens = tokenizeSimple(cmd);
    let idx = 0;
    while (idx < tokens.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(tokens[idx] ?? "")) idx += 1;
    const head = tokens[idx];
    if (!head || head === "echo" || head === "printf" || head === ":" || head === "true") continue;

    extractInlinePins(cmd, source, evidence.inlinePins);

    // Direct pack invocation: `pack-<name> ... check` or `@scope/pack-<name>[@ver] ... check`
    const hasCheckArg = tokens.slice(idx + 1).includes("check");
    for (let t = idx; t < tokens.length; t++) {
      const tok = tokens[t] ?? "";
      const dm = /^(?:@[\w.-]+\/)?pack-([a-z][a-z0-9-]*)(?:@[^\s]+)?$/.exec(tok);
      if (dm?.[1] && tokens.slice(t + 1).includes("check")) {
        evidence.invokedPacks.add(dm[1]);
      }
    }

    // Helper invocation pattern: `bun scripts/packs.ts <pack> check`
    if (hasCheckArg) {
      for (let t = idx + 1; t < tokens.length - 1; t++) {
        const tok = tokens[t] ?? "";
        if (STANDARD_CHECK_PACKS.has(tok) && tokens[t + 1] === "check") {
          evidence.invokedPacks.add(tok);
        }
      }
    }

    // Package manager script or local file runner (`bun`, `npm`, `pnpm`, `yarn`)
    if (head === "bun" || head === "npm" || head === "pnpm" || head === "yarn") {
      let targetDir = cwd;
      let cursor = idx + 1;
      let explicitRun = false;
      while (cursor < tokens.length) {
        const tok = tokens[cursor] ?? "";
        if (tok === "run") {
          explicitRun = true;
          cursor += 1;
          continue;
        }
        if (tok === "--cwd" || tok === "-C" || tok === "--prefix" || tok === "--dir") {
          const next = tokens[cursor + 1];
          if (next) targetDir = resolve(cwd, next);
          cursor += 2;
          continue;
        }
        if (tok.startsWith("--cwd=")) {
          targetDir = resolve(cwd, tok.slice("--cwd=".length));
          cursor += 1;
          continue;
        }
        if (tok === "--filter" || tok === "-F" || tok === "--workspace" || tok === "-w") {
          cursor += 2;
          continue;
        }
        if (tok.startsWith("-")) {
          cursor += 1;
          continue;
        }
        break;
      }
      const target = tokens[cursor];
      if (target) {
        if (/\.(?:ts|mts|js|mjs|cjs|sh)$/.test(target)) {
          inspectLocalScriptFile(resolve(targetDir, target), target, visitedFiles, evidence);
        } else {
          const targetScripts = targetDir === cwd ? scripts : readScriptsOf(targetDir);
          const body = targetScripts[target];
          const key = `${targetDir}#${target}`;
          if (typeof body === "string" && !visitedScripts.has(key) && (explicitRun || head !== "npm")) {
            visitedScripts.add(key);
            inspectCommandText(
              body,
              `package.json#scripts.${target}`,
              targetDir,
              visitedScripts,
              visitedFiles,
              evidence,
            );
          }
        }
      }
      continue;
    }

    // Direct local script invocation: `node <file>`, `bash <file>`, `sh <file>`, `./<file>`
    if (head === "node" || head === "bash" || head === "sh") {
      const fileTok = tokens.slice(idx + 1).find((t) => !t.startsWith("-") && /\.(?:ts|mts|js|mjs|cjs|sh)$/.test(t));
      if (fileTok) {
        inspectLocalScriptFile(resolve(cwd, fileTok), fileTok, visitedFiles, evidence);
      }
    } else if (/\.(?:ts|mts|js|mjs|cjs|sh)$/.test(head)) {
      inspectLocalScriptFile(resolve(cwd, head), head, visitedFiles, evidence);
    }
  }
}

function isUnfilteredPrOrPushTrigger(entry: unknown): boolean {
  if (entry === null || entry === undefined) return true;
  if (!isRecord(entry)) return true;
  if ("paths" in entry || "paths-ignore" in entry) return false;
  if (Array.isArray(entry["types"])) {
    const types = entry["types"].filter((t): t is string => typeof t === "string");
    if (types.length > 0 && !types.includes("synchronize") && !types.includes("opened")) {
      return false;
    }
  }
  return true;
}

function workflowTriggersOnPrOrPush(doc: Record<string, unknown>): boolean {
  const on = doc["on"] ?? doc["true"];
  if (typeof on === "string") return on === "pull_request" || on === "push";
  if (Array.isArray(on)) return on.some((e) => e === "pull_request" || e === "push");
  if (isRecord(on)) {
    if ("pull_request" in on && isUnfilteredPrOrPushTrigger(on["pull_request"])) return true;
    if ("push" in on && isUnfilteredPrOrPushTrigger(on["push"])) return true;
  }
  return false;
}

function isSkippedCondition(rawIf: unknown): boolean {
  if (rawIf === false) return true;
  if (typeof rawIf !== "string") return false;
  const s = rawIf.trim();
  if (/^(?:\$\{\{\s*)?false(?:\s*\}\})?$/i.test(s)) return true;
  if (/github\.event_name\s*==\s*['"](?:schedule|workflow_dispatch)['"]/.test(s) && !/\|\|/.test(s)) {
    return true;
  }
  return false;
}

function collectMatrixPacks(job: Record<string, unknown>): ReadonlyArray<string> {
  const out = new Set<string>();
  const strategy = isRecord(job["strategy"]) ? job["strategy"] : undefined;
  const matrix = isRecord(strategy?.["matrix"]) ? strategy["matrix"] : undefined;
  if (!matrix) return [];
  if (Array.isArray(matrix["pack"])) {
    for (const item of matrix["pack"]) {
      if (typeof item === "string" && item.trim() !== "") out.add(item.trim());
    }
  }
  if (Array.isArray(matrix["include"])) {
    for (const entry of matrix["include"]) {
      if (isRecord(entry) && typeof entry["pack"] === "string" && entry["pack"].trim() !== "") {
        out.add(entry["pack"].trim());
      }
    }
  }
  if (Array.isArray(matrix["exclude"])) {
    for (const entry of matrix["exclude"]) {
      if (isRecord(entry) && typeof entry["pack"] === "string" && Object.keys(entry).length === 1) {
        out.delete(entry["pack"].trim());
      }
    }
  }
  return [...out];
}

function defaultRunWorkingDir(container: Record<string, unknown>): string | undefined {
  const defaults = isRecord(container["defaults"]) ? container["defaults"] : undefined;
  const runDefaults = isRecord(defaults?.["run"]) ? defaults["run"] : undefined;
  return typeof runDefaults?.["working-directory"] === "string"
    ? runDefaults["working-directory"]
    : undefined;
}

function inspectWorkflowFile(
  repoRoot: string,
  workDir: string,
  rel: string,
  requirePrTrigger: boolean,
  visitedWorkflows: Set<string>,
  visitedScripts: Set<string>,
  visitedFiles: Set<string>,
  evidence: CommandEvidence,
): void {
  const full = resolve(repoRoot, rel);
  if (visitedWorkflows.has(full) || !existsSync(full)) return;

  let doc: unknown;
  try {
    doc = Bun.YAML.parse(readFileSync(full, "utf8"));
  } catch {
    return;
  }
  if (!isRecord(doc) || !isRecord(doc["jobs"])) return;
  if (requirePrTrigger && !workflowTriggersOnPrOrPush(doc)) return;
  visitedWorkflows.add(full);

  const wfDefaultDir = defaultRunWorkingDir(doc);
  for (const jobVal of Object.values(doc["jobs"])) {
    if (!isRecord(jobVal)) continue;
    if (isSkippedCondition(jobVal["if"]) || jobVal["continue-on-error"] === true) continue;

    // Local reusable workflow call: `uses: ./.github/workflows/foo.yml`
    if (typeof jobVal["uses"] === "string" && jobVal["uses"].startsWith("./.github/workflows/")) {
      inspectWorkflowFile(
        repoRoot,
        workDir,
        jobVal["uses"].slice(2),
        false,
        visitedWorkflows,
        visitedScripts,
        visitedFiles,
        evidence,
      );
      continue;
    }

    const matrixPacks = collectMatrixPacks(jobVal);
    const jobDefaultDir = defaultRunWorkingDir(jobVal) ?? wfDefaultDir;
    const steps = Array.isArray(jobVal["steps"]) ? jobVal["steps"] : [];

    for (const step of steps) {
      if (!isRecord(step)) continue;
      if (isSkippedCondition(step["if"]) || step["continue-on-error"] === true) continue;

      if (
        typeof step["uses"] === "string" &&
        /(?:^|\/)actions\/pack-check(?:@|$)/.test(step["uses"])
      ) {
        const withObj = isRecord(step["with"]) ? step["with"] : undefined;
        const rawPack = typeof withObj?.["pack"] === "string" ? withObj["pack"].trim() : "";
        const rawRoot = typeof withObj?.["root"] === "string" ? withObj["root"].trim() : ".";
        const actionRoot = resolve(repoRoot, rawRoot);
        if (rawPack && actionRoot === workDir) {
          if (/\$\{\{\s*matrix\.pack\s*\}\}/.test(rawPack)) {
            for (const mp of matrixPacks) evidence.invokedPacks.add(mp);
          } else {
            evidence.invokedPacks.add(rawPack);
          }
        }
      }

      if (typeof step["run"] === "string") {
        const stepDirRel =
          typeof step["working-directory"] === "string"
            ? step["working-directory"]
            : jobDefaultDir ?? ".";
        const stepDir = resolve(repoRoot, stepDirRel);
        // Only credit steps executing at workDir or repoRoot (workspace-level), not sibling packages
        const workDirRel = workDir.startsWith(`${repoRoot}/`) ? workDir.slice(repoRoot.length + 1) : ".";
        const targetsWorkDir =
          stepDir === workDir ||
          stepDir === repoRoot ||
          step["run"].includes(`--root ${workDir}`) ||
          step["run"].includes(`--cwd ${workDir}`) ||
          (workDirRel !== "." &&
            (step["run"].includes(`--root ${workDirRel}`) ||
              step["run"].includes(`--cwd ${workDirRel}`)));
        if (!targetsWorkDir) continue;

        const expandedRuns =
          matrixPacks.length > 0 && /\$\{\{\s*matrix\.pack\s*\}\}/.test(step["run"])
            ? matrixPacks.map((mp) => step["run"]!.replaceAll(/\$\{\{\s*matrix\.pack\s*\}\}/g, mp))
            : [step["run"]];
        for (const runText of expandedRuns) {
          inspectCommandText(runText, rel, stepDir, visitedScripts, visitedFiles, evidence);
        }
      }
    }
  }
}

function inspectWorkflows(
  repoRoot: string,
  workDir: string,
  evidence: CommandEvidence,
): void {
  const wfDir = join(repoRoot, ".github", "workflows");
  if (!existsSync(wfDir)) return;
  let files: Array<string> = [];
  try {
    files = readdirSync(wfDir).filter((f) => f.endsWith(".yml") || f.endsWith(".yaml")).sort();
  } catch {
    return;
  }
  const visitedWorkflows = new Set<string>();
  const visitedScripts = new Set<string>();
  const visitedFiles = new Set<string>();
  for (const file of files) {
    inspectWorkflowFile(
      repoRoot,
      workDir,
      `.github/workflows/${file}`,
      true,
      visitedWorkflows,
      visitedScripts,
      visitedFiles,
      evidence,
    );
  }
}

interface ResolvedTsconfig {
  readonly compilerOptions: Record<string, unknown>;
  readonly severity: Record<string, string> | undefined;
  readonly extendsPackBase: boolean;
  readonly ownSeverity: Record<string, string> | undefined;
}

function extractOwnSeverity(tsconfig: Record<string, unknown>): Record<string, string> | undefined {
  const co = tsconfig["compilerOptions"];
  if (!isRecord(co) || !Array.isArray(co["plugins"])) return undefined;
  for (const plugin of co["plugins"]) {
    if (!isRecord(plugin) || plugin["name"] !== "@effect/language-service") continue;
    const sev = plugin["diagnosticSeverity"];
    if (!isRecord(sev)) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(sev)) {
      if (typeof v === "string") out[k] = v;
    }
    return out;
  }
  return undefined;
}

function resolveExtendsPath(
  fromFile: string,
  spec: string,
  installedEffectDirs: ReadonlyArray<string>,
): { readonly path?: string; readonly isPackBase: boolean } {
  const packMatch = /^(?:@[^/]+\/)?pack-effect-ts\/(.+)$/.exec(spec);
  if (packMatch?.[1]) {
    const rel = packMatch[1];
    const isPackBase = rel === "tsconfig.base.json";
    for (const dir of installedEffectDirs) {
      const candidate = join(dir, rel);
      if (existsSync(candidate)) return { path: candidate, isPackBase };
    }
    return { isPackBase };
  }
  if (spec.startsWith("./") || spec.startsWith("../") || spec === "tsconfig.base.json") {
    const base = resolve(dirname(fromFile), spec);
    if (existsSync(base)) return { path: base, isPackBase: false };
    if (existsSync(`${base}.json`)) return { path: `${base}.json`, isPackBase: false };
  }
  return { isPackBase: false };
}

function resolveTsconfig(
  filePath: string,
  installedEffectDirs: ReadonlyArray<string>,
  visited = new Set<string>(),
): ResolvedTsconfig | undefined {
  const real = resolve(filePath);
  if (visited.has(real)) return undefined;
  visited.add(real);
  const cfg = readJsonc(real);
  if (!cfg) return undefined;

  const compilerOptions: Record<string, unknown> = {};
  let mergedSeverity: Record<string, string> | undefined;
  let extendsPackBase = false;

  const rawExt = cfg["extends"];
  const extSpecs =
    typeof rawExt === "string"
      ? [rawExt]
      : Array.isArray(rawExt)
        ? rawExt.filter((x): x is string => typeof x === "string")
        : [];

  for (const spec of extSpecs) {
    const target = resolveExtendsPath(real, spec, installedEffectDirs);
    if (target.isPackBase) extendsPackBase = true;
    if (!target.path) continue;
    const parent = resolveTsconfig(target.path, installedEffectDirs, visited);
    if (!parent) continue;
    if (parent.extendsPackBase) extendsPackBase = true;
    Object.assign(compilerOptions, parent.compilerOptions);
    if (parent.severity) {
      mergedSeverity = { ...(mergedSeverity ?? {}), ...parent.severity };
    }
  }

  if (isRecord(cfg["compilerOptions"])) {
    Object.assign(compilerOptions, cfg["compilerOptions"]);
  }
  const ownSeverity = extractOwnSeverity(cfg);
  if (ownSeverity) {
    mergedSeverity = { ...(mergedSeverity ?? {}), ...ownSeverity };
  }

  return { compilerOptions, severity: mergedSeverity, extendsPackBase, ownSeverity };
}

function checkStaleTsconfigBase(
  workDir: string,
  installedEffectDirs: ReadonlyArray<string>,
  findings: Array<string>,
): void {
  const localPath = join(workDir, "tsconfig.base.json");
  if (!existsSync(localPath) || installedEffectDirs.length === 0) return;
  const localResolved = resolveTsconfig(localPath, installedEffectDirs);
  if (!localResolved) {
    findings.push("tsconfig.base.json cannot be parsed as JSONC");
    return;
  }

  for (const dir of installedEffectDirs) {
    const packBasePath = join(dir, "tsconfig.base.json");
    const packResolved = resolveTsconfig(packBasePath, installedEffectDirs);
    if (!packResolved) continue;

    // 1. Strict compiler options from installed pack-effect-ts (including extended tsconfig.compiler.json)
    const weakenedOpts: Array<string> = [];
    for (const opt of STRICT_COMPILER_OPTIONS) {
      if (packResolved.compilerOptions[opt] !== true) continue;
      if (localResolved.extendsPackBase) {
        if (localResolved.compilerOptions[opt] === false) weakenedOpts.push(opt);
      } else if (localResolved.compilerOptions[opt] !== true) {
        weakenedOpts.push(opt);
      }
    }
    if (weakenedOpts.length > 0) {
      findings.push(
        `local tsconfig.base.json weakens or omits strict compilerOptions from installed pack-effect-ts: ${weakenedOpts.join(", ")}`,
      );
    }

    // 2. @effect/language-service diagnosticSeverity (honoring @effect/tsgo key-level merge across extends)
    const packSev = packResolved.severity;
    if (!packSev) continue;

    if (localResolved.extendsPackBase) {
      // Thin wrapper extending pack-effect-ts/tsconfig.base.json: inherited rules stay active,
      // any rule lowered in local tsconfig.base.json (or an intermediate extended file) is a violation.
      if (localResolved.severity) {
        const lowered: Array<string> = [];
        for (const [rule, level] of Object.entries(packSev)) {
          if (level !== "error") continue;
          const effective = localResolved.severity[rule];
          if (effective !== undefined && effective !== "error") {
            lowered.push(`${rule} (expected "error", got ${JSON.stringify(effective)})`);
          }
        }
        if (lowered.length > 0) {
          findings.push(
            `local tsconfig.base.json lowers @effect/language-service rules from installed pack-effect-ts: ${lowered.join(", ")}`,
          );
        }
      }
      continue;
    }

    // Standalone local tsconfig.base.json copy (does NOT extend pack-effect-ts/tsconfig.base.json)
    if (localResolved.severity) {
      const missingOrLowered: Array<string> = [];
      for (const [rule, level] of Object.entries(packSev)) {
        if (level !== "error") continue;
        if (localResolved.severity[rule] !== "error") {
          missingOrLowered.push(
            `${rule} (expected "error", got ${JSON.stringify(localResolved.severity[rule] ?? "missing")})`,
          );
        }
      }
      if (missingOrLowered.length > 0) {
        findings.push(
          `stale local tsconfig.base.json copy drops or lowers @effect/language-service rules from installed pack-effect-ts: ${missingOrLowered.join(", ")}. Extend the installed pack's tsconfig.base.json directly or sync the rules.`,
        );
      }
    } else {
      const rootPath = join(workDir, "tsconfig.json");
      const rootResolved = existsSync(rootPath)
        ? resolveTsconfig(rootPath, installedEffectDirs)
        : undefined;
      if (rootResolved && !rootResolved.extendsPackBase) {
        const missingOrLowered: Array<string> = [];
        for (const [rule, level] of Object.entries(packSev)) {
          if (level !== "error") continue;
          if (rootResolved.severity?.[rule] !== "error") {
            missingOrLowered.push(rule);
          }
        }
        if (missingOrLowered.length > 0) {
          findings.push(
            `stale local tsconfig.base.json omits @effect/language-service rules from installed pack-effect-ts (${missingOrLowered.slice(0, 5).join(", ")}${missingOrLowered.length > 5 ? ", ..." : ""}). Extend the installed pack's tsconfig.base.json directly.`,
          );
        }
      }
    }
  }
}

function main(): void {
  const mode = (process.env["DECLARED_PACKS_MODE"] ?? "fail").trim();
  if (mode !== "fail" && mode !== "warn") {
    console.error(`::error::declared-packs mode must be 'fail' or 'warn', got '${mode}'`);
    process.exit(2);
  }
  const workDir = resolve(process.env["DECLARED_PACKS_ROOT"] ?? ".");
  const filterRaw = (process.env["DECLARED_PACKS_FILTER"] ?? "").trim();
  const filter = filterRaw ? new Set(filterRaw.split(/\s+/).filter(Boolean)) : undefined;

  const configPath = join(workDir, ".agent-packs.yaml");
  if (!existsSync(configPath)) {
    console.log(`declared-packs: no .agent-packs.yaml in ${process.env["DECLARED_PACKS_ROOT"] ?? "."}; skipping`);
    process.exit(0);
  }

  const repoRoot = findRepoRoot(workDir);
  const { packs, errors } = readDeclaredPacks(configPath);
  const findings: Array<string> = [...errors];

  const workPkg = readJsonc(join(workDir, "package.json"));
  const rootPkg = workDir === repoRoot ? undefined : readJsonc(join(repoRoot, "package.json"));

  const evidence: CommandEvidence = {
    invokedPacks: new Set<string>(),
    dynamicDeclaredRunner: false,
    inlinePins: new Map(),
  };

  const visitedScripts = new Set<string>();
  const visitedFiles = new Set<string>();
  for (const [dir, pkg] of [
    [workDir, workPkg] as const,
    [repoRoot, rootPkg] as const,
  ]) {
    if (!pkg || !isRecord(pkg["scripts"]) || typeof pkg["scripts"]["check"] !== "string") continue;
    const key = `${dir}#check`;
    if (visitedScripts.has(key)) continue;
    visitedScripts.add(key);
    inspectCommandText(
      pkg["scripts"]["check"],
      "package.json#scripts.check",
      dir,
      visitedScripts,
      visitedFiles,
      evidence,
    );
  }
  inspectWorkflows(repoRoot, workDir, evidence);

  const pkgPins = collectPackagePins(workPkg);
  if (rootPkg) {
    for (const [pack, list] of collectPackagePins(rootPkg)) {
      const existing = pkgPins.get(pack) ?? [];
      existing.push(...list);
      pkgPins.set(pack, existing);
    }
  }
  const searchRoots = workDir === repoRoot ? [workDir] : [workDir, repoRoot];

  let checkedCount = 0;
  for (const pack of packs) {
    if (filter && !filter.has(pack.name)) continue;
    const isCheckBearing =
      filter !== undefined ||
      pack.hasConfig ||
      STANDARD_CHECK_PACKS.has(pack.name) ||
      hasPackageDep(workPkg, pack.name) ||
      hasPackageDep(rootPkg, pack.name);
    if (!isCheckBearing) continue;

    checkedCount += 1;
    const declaredVer = parseSemver(pack.version);
    if (!declaredVer) {
      findings.push(`.agent-packs.yaml: pack "${pack.name}" declares invalid semver "${pack.version}"`);
      continue;
    }

    // 1. Wired in CI or scripts.check
    if (!evidence.dynamicDeclaredRunner && !evidence.invokedPacks.has(pack.name)) {
      findings.push(
        `declared pack "${pack.name}" (${pack.version}) in .agent-packs.yaml is not invoked by PR/push CI workflows or package.json scripts.check`,
      );
    }

    // 2. Installed & pinned versions >= declared version (and same major)
    const installedDirs = findInstalledPackDirs(searchRoots, pack.name);
    const installedSources: Array<VersionPin> = [];
    for (const dir of installedDirs) {
      const instPkg = readJsonc(join(dir, "package.json"));
      if (instPkg && typeof instPkg["version"] === "string") {
        installedSources.push({
          source: `installed ${instPkg["name"] ?? `pack-${pack.name}`}`,
          version: instPkg["version"],
        });
      }
    }
    const hasSatisfyingInstalled = installedSources.some((s) => {
      const v = parseSemver(s.version);
      return v !== undefined && v.major === declaredVer.major && compareSemver(v, declaredVer) >= 0;
    });

    const versionSources: Array<VersionPin> = [
      ...installedSources,
      ...(pkgPins.get(pack.name) ?? []).filter((p) => !(p.isRange && hasSatisfyingInstalled)),
      ...(evidence.inlinePins.get(pack.name) ?? []),
    ];

    for (const { source, version } of versionSources) {
      const actual = parseSemver(version);
      if (!actual) continue;
      if (actual.major !== declaredVer.major) {
        findings.push(
          `pack "${pack.name}" major version mismatch: .agent-packs.yaml declares ${pack.version}, but ${source} is ${version}`,
        );
      } else if (compareSemver(actual, declaredVer) < 0) {
        findings.push(
          `pack "${pack.name}" version regression: .agent-packs.yaml declares ${pack.version}, but ${source} is older (${version})`,
        );
      }
    }

    // 3. Stale local tsconfig.base.json copy for effect-ts
    if (pack.name === "effect-ts") {
      checkStaleTsconfigBase(workDir, installedDirs, findings);
    }
  }

  if (findings.length === 0) {
    console.log(`declared-packs: ok (${checkedCount} pack(s) verified)`);
    process.exit(0);
  }

  const level = mode === "warn" ? "warning" : "error";
  for (const msg of findings) {
    console.error(`::${level} file=.agent-packs.yaml::${msg}`);
  }
  process.exit(mode === "warn" ? 0 : 1);
}

main();
