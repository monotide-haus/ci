#!/usr/bin/env bash
# Unit tests for actions/declared-packs/check.ts and parity check against the copy embedded in .github/workflows/ts.yml.
set -euo pipefail
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
fail=0

# 1. Parity: the inline script embedded in .github/workflows/ts.yml matches actions/declared-packs/check.ts exactly.
bun - <<'EOF' || fail=1
import { readFileSync } from "node:fs";
const canonical = readFileSync("actions/declared-packs/check.ts", "utf8").trimEnd();
const workflow = readFileSync(".github/workflows/ts.yml", "utf8");
const m = workflow.match(/id:\s*declared-packs[\s\S]*?bun - <<'DECLARED_PACKS_EOF'\n([\s\S]*?)\n\s*DECLARED_PACKS_EOF/);
if (!m?.[1]) {
  console.error("::error file=.github/workflows/ts.yml::could not find embedded declared-packs script");
  process.exit(1);
}
const lines = m[1].split("\n");
const indents = lines.filter((l) => l.trim().length > 0).map((l) => l.length - l.trimStart().length);
const minIndent = Math.min(...indents);
const embedded = lines.map((l) => l.slice(minIndent)).join("\n").trimEnd();
if (embedded !== canonical) {
  console.error("::error file=.github/workflows/ts.yml::embedded declared-packs script differs from actions/declared-packs/check.ts");
  process.exit(1);
}
console.log("parity: ts.yml matches actions/declared-packs/check.ts");
EOF

file() {
  mkdir -p "$(dirname "$tmp/$1/$2")"
  printf '%b\n' "$3" >"$tmp/$1/$2"
}

run_case() {
  local want_exit=$1 name=$2 mode=$3 want_substr=${4:-} filter=${5:-}
  local got=0
  local out="$tmp/$name.$mode.out"
  DECLARED_PACKS_ROOT="$tmp/$name" DECLARED_PACKS_MODE="$mode" DECLARED_PACKS_FILTER="$filter" \
    bun actions/declared-packs/check.ts >"$out" 2>&1 || got=$?
  if [ "$got" != "$want_exit" ]; then
    echo "::error::declared-packs $name ($mode): exit $got, expected $want_exit" >&2
    cat "$out" >&2
    fail=1
    return
  fi
  if [ -n "$want_substr" ] && ! grep -Fq "$want_substr" "$out"; then
    echo "::error::declared-packs $name ($mode): output missing '$want_substr'" >&2
    cat "$out" >&2
    fail=1
  fi
}

# Helper: realistic pack-effect-ts layout (tsconfig.base.json extends ./tsconfig.compiler.json)
install_effect_pack() {
  local name=$1 ver=$2
  file "$name" node_modules/@acme/pack-effect-ts/package.json "{\"name\":\"@acme/pack-effect-ts\",\"version\":\"$ver\"}"
  file "$name" node_modules/@acme/pack-effect-ts/tsconfig.compiler.json '{"compilerOptions":{"strict":true,"noUncheckedIndexedAccess":true,"exactOptionalPropertyTypes":true,"noImplicitOverride":true,"verbatimModuleSyntax":true,"isolatedModules":true}}'
  file "$name" node_modules/@acme/pack-effect-ts/tsconfig.base.json '{"extends":"./tsconfig.compiler.json","compilerOptions":{"plugins":[{"name":"@effect/language-service","diagnosticSeverity":{"floatingEffect":"error","schemaClassMissingBrand":"error"}}]}}'
}

# Case 1: no .agent-packs.yaml -> skip cleanly
mkdir -p "$tmp/no-config"
run_case 0 no-config fail "skipping"

# Case 2: clean repo with flags in bun run, caret range satisfied by node_modules, and docs in PR workflow
file clean .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1\n  docs:\n    version: 14.5.0'
file clean package.json '{"name":"demo","scripts":{"check":"bun run --silent packs:check","packs:check":"bunx @acme/pack-effect-ts@38.0.1 check"},"devDependencies":{"@acme/pack-effect-ts":"^38.0.0"}}'
install_effect_pack clean 38.0.1
file clean .github/workflows/ci.yml 'name: CI\non: [pull_request, push]\njobs:\n  docs:\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: monotide-haus/ci/actions/pack-check@0000000000000000000000000000000000000000\n        with:\n          pack: docs'
run_case 0 clean fail "2 pack(s) verified"

# Case 3: dynamic runner script reading .agent-packs.yaml and spawning pack-<name> check via `bun run <path>`
file dynamic .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.0\n  writing:\n    version: 3.1.5'
file dynamic package.json '{"name":"demo","scripts":{"check":"bun run scripts/run-packs.ts"}}'
file dynamic scripts/run-packs.ts 'import { readFileSync } from "node:fs"; const cfg = readFileSync(".agent-packs.yaml", "utf8"); Bun.spawnSync([`pack-${name}`, "check"]);'
run_case 0 dynamic fail "2 pack(s) verified"

# Case 4: fake dynamic runner (only comments / error text, no child execution) must FAIL
file fake-dynamic .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.0'
file fake-dynamic package.json '{"name":"demo","scripts":{"check":"bun scripts/fake.ts"}}'
file fake-dynamic scripts/fake.ts 'console.log("see .agent-packs.yaml and pack-docs check");'
run_case 1 fake-dynamic fail 'declared pack "docs" (14.5.0)'

# Case 5: comments, echo, path-filtered workflow, if: false, continue-on-error: true must NOT credit a pack
file bypasses .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.0\n  writing:\n    version: 3.1.5\n  rust:\n    version: 11.0.0'
file bypasses package.json '{"name":"demo","scripts":{"check":"echo \"pack-docs check\" && true # pack-writing check"}}'
file bypasses .github/workflows/ci.yml 'name: CI\non:\n  pull_request:\n    paths: ["docs/**"]\njobs:\n  docs:\n    runs-on: ubuntu-24.04\n    steps:\n      - run: pack-docs check\n'
file bypasses .github/workflows/skipped.yml 'name: Skipped\non: [pull_request]\njobs:\n  writing:\n    runs-on: ubuntu-24.04\n    if: false\n    steps:\n      - run: pack-writing check\n  rust:\n    runs-on: ubuntu-24.04\n    steps:\n      - run: pack-rust check\n        continue-on-error: true'
run_case 1 bypasses fail 'declared pack "docs" (14.5.0)'
run_case 1 bypasses fail 'declared pack "writing" (3.1.5)'
run_case 1 bypasses fail 'declared pack "rust" (11.0.0)'
run_case 0 bypasses warn '::warning file=.agent-packs.yaml::declared pack "docs" (14.5.0)'

# Case 6: line continuation in shell command works
file continuation .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.2'
file continuation package.json '{"name":"demo","scripts":{"check":"bun test"}}'
file continuation .github/workflows/ci.yml 'name: CI\non: pull_request\njobs:\n  docs:\n    runs-on: ubuntu-24.04\n    steps:\n      - run: |\n          bunx @acme/pack-docs@14.5.2 \\\n            check'
run_case 0 continuation fail "1 pack(s) verified"

# Case 7: matrix.pack with matrix.exclude
file matrix .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.0\n  writing:\n    version: 3.1.5'
file matrix package.json '{"name":"demo","scripts":{"check":"bun test"}}'
file matrix .github/workflows/ci.yml 'name: CI\non: [pull_request]\njobs:\n  packs:\n    runs-on: ubuntu-24.04\n    strategy:\n      matrix:\n        pack: [docs, writing]\n        exclude:\n          - pack: writing\n    steps:\n      - uses: monotide-haus/ci/actions/pack-check@0000000000000000000000000000000000000000\n        with:\n          pack: ${{ matrix.pack }}'
run_case 1 matrix fail 'declared pack "writing" (3.1.5)'
run_case 0 matrix fail "1 pack(s) verified" "docs"

# Case 8: monorepo working-directory isolation (sibling package does not credit apps/web)
file monorepo .git/HEAD 'ref: refs/heads/main'
file monorepo apps/web/.agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.0'
file monorepo apps/web/package.json '{"name":"web","scripts":{"check":"bun test"}}'
file monorepo .github/workflows/ci.yml 'name: CI\non: [pull_request]\njobs:\n  other:\n    runs-on: ubuntu-24.04\n    steps:\n      - working-directory: apps/other\n        run: pack-docs check'
run_case 1 monorepo/apps/web fail 'declared pack "docs" (14.5.0)'

# Case 9: older installed version, prerelease regression, older pin, major mismatch
file older-installed .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1'
file older-installed package.json '{"name":"demo","scripts":{"check":"pack-effect-ts check"}}'
install_effect_pack older-installed 38.0.1-rc.1
run_case 1 older-installed fail "version regression"
run_case 0 older-installed warn "::warning file=.agent-packs.yaml::pack \"effect-ts\" version regression"

file older-pin .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.2'
file older-pin package.json '{"name":"demo","scripts":{"check":"bunx @acme/pack-docs@14.5.0 check"}}'
run_case 1 older-pin fail "version regression"

file major-mismatch .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1'
file major-mismatch package.json '{"name":"demo","scripts":{"check":"pack-effect-ts check"}}'
install_effect_pack major-mismatch 39.0.0
run_case 1 major-mismatch fail "major version mismatch"

# Case 10: real extended tsconfig.compiler.json strict flag weakened in local tsconfig.base.json
file weakened-strict .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1'
file weakened-strict package.json '{"name":"demo","scripts":{"check":"pack-effect-ts check"}}'
install_effect_pack weakened-strict 38.0.1
file weakened-strict tsconfig.base.json '{"extends":"@acme/pack-effect-ts/tsconfig.base.json","compilerOptions":{"strict":false}}'
run_case 1 weakened-strict fail "weakens or omits strict compilerOptions"
run_case 0 weakened-strict warn "::warning file=.agent-packs.yaml::local tsconfig.base.json weakens"

# Case 11: thin local tsconfig.base.json extending pack-effect-ts/tsconfig.base.json passes (with or without partial plugin override)
file thin-extends .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1'
file thin-extends package.json '{"name":"demo","scripts":{"check":"pack-effect-ts check"}}'
install_effect_pack thin-extends 38.0.1
file thin-extends tsconfig.base.json '{"extends":"@acme/pack-effect-ts/tsconfig.base.json","compilerOptions":{"types":["bun"],"plugins":[{"name":"@effect/language-service","diagnosticSeverity":{"floatingEffect":"error"}}]}}'
file thin-extends tsconfig.json '{"extends":"./tsconfig.base.json"}'
run_case 0 thin-extends fail "1 pack(s) verified"

# Case 12: thin local tsconfig.base.json that lowers an error rule fails
file thin-lowered .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1'
file thin-lowered package.json '{"name":"demo","scripts":{"check":"pack-effect-ts check"}}'
install_effect_pack thin-lowered 38.0.1
file thin-lowered tsconfig.base.json '{"extends":"@acme/pack-effect-ts/tsconfig.base.json","compilerOptions":{"plugins":[{"name":"@effect/language-service","diagnosticSeverity":{"schemaClassMissingBrand":"off"}}]}}'
run_case 1 thin-lowered fail "lowers @effect/language-service rules"

# Case 13: standalone copied tsconfig.base.json dropping schemaClassMissingBrand fails
file stale-copy .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1'
file stale-copy package.json '{"name":"demo","scripts":{"check":"pack-effect-ts check"}}'
install_effect_pack stale-copy 38.0.1
file stale-copy tsconfig.base.json '{"compilerOptions":{"strict":true,"noUncheckedIndexedAccess":true,"exactOptionalPropertyTypes":true,"noImplicitOverride":true,"verbatimModuleSyntax":true,"isolatedModules":true,"plugins":[{"name":"@effect/language-service","diagnosticSeverity":{"floatingEffect":"error"}}]}}'
run_case 1 stale-copy fail "stale local tsconfig.base.json copy"

# Case 14: standalone copied tsconfig.base.json omitting @effect/language-service (even with empty root plugin) fails
file stale-no-plugin .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  effect-ts:\n    version: 38.0.1'
file stale-no-plugin package.json '{"name":"demo","scripts":{"check":"pack-effect-ts check"}}'
install_effect_pack stale-no-plugin 38.0.1
file stale-no-plugin tsconfig.base.json '{"compilerOptions":{"strict":true,"noUncheckedIndexedAccess":true,"exactOptionalPropertyTypes":true,"noImplicitOverride":true,"verbatimModuleSyntax":true,"isolatedModules":true}}'
file stale-no-plugin tsconfig.json '{"extends":"./tsconfig.base.json","compilerOptions":{"plugins":[{"name":"@effect/language-service","diagnosticSeverity":{}}]}}'
run_case 1 stale-no-plugin fail "omits @effect/language-service"

# Case 15: malformed .agent-packs.yaml (missing packs:) fails closed
file malformed .agent-packs.yaml 'schema: agent-packs/1\npack:\n  docs:\n    version: 14.5.0'
run_case 1 malformed fail 'must declare a `packs` mapping'

# Case 16: orchestrator script using helper function `pack(name, version)` and step table `command: ["bun", "x", ...]`
file orchestrator .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.0\n  writing:\n    version: 3.1.5'
file orchestrator package.json '{"name":"demo","scripts":{"check":"bun scripts/check.ts"}}'
file orchestrator scripts/check.ts 'const pack = (name: string, version: string) => ["bunx", `@acme/pack-${name}@${version}`, "check"]; const steps = [{ command: pack("docs", "14.5.0") }, { command: ["bun", "x", "@acme/pack-writing@3.1.5", "check"] }];'
run_case 0 orchestrator fail "2 pack(s) verified"

# Case 17: orchestrator helper pin older than declared fails
file orchestrator-old .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.2'
file orchestrator-old package.json '{"name":"demo","scripts":{"check":"bun scripts/check.ts"}}'
file orchestrator-old scripts/check.ts 'const pack = (name: string, version: string) => ["bunx", `@acme/pack-${name}@${version}`, "check"]; const steps = [{ command: pack("docs", "14.5.0") }];'
run_case 1 orchestrator-old fail "version regression"

# Case 18: local reusable workflow sorting alphabetically before PR caller is still inspected
file reusable-order .agent-packs.yaml 'schema: agent-packs/1\npacks:\n  docs:\n    version: 14.5.0'
file reusable-order package.json '{"name":"demo","scripts":{"check":"bun test"}}'
file reusable-order .github/workflows/_packs.yml 'name: Packs\non:\n  workflow_call:\njobs:\n  docs:\n    runs-on: ubuntu-24.04\n    steps:\n      - run: pack-docs check'
file reusable-order .github/workflows/ci.yml 'name: CI\non: [pull_request]\njobs:\n  packs:\n    uses: ./.github/workflows/_packs.yml'
run_case 0 reusable-order fail "1 pack(s) verified"

# Case 19: invalid mode exits 2
run_case 2 clean bogus "must be 'fail' or 'warn'"

exit "$fail"
