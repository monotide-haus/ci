#!/usr/bin/env bun
// A stand-in for a check pack that prints what `seed` of a pack prints. Two checks, each reading one folder; the seeds
// of both are planted in src/, so `demo/no-todo`, which reads lib/, stays silent. The self-test expects exactly that one.
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const checks = [
  { id: "no-debugger", reads: "src", pattern: /\bdebugger\b/, violation: "debugger;\n" },
  { id: "no-todo", reads: "lib", pattern: /\bTODO\b/, violation: "// TODO\n" },
];

if (process.argv[2] !== "seed") {
  console.error("pack-demo: USAGE: it has seed only");
  process.exit(2);
}

let missed = 0;
for (const { id, reads, pattern, violation } of checks) {
  const path = `src/__seeded_${id}.js`;
  writeFileSync(path, violation);
  try {
    const caught = readdirSync(reads).some((name) => pattern.test(readFileSync(`${reads}/${name}`, "utf8")));
    if (!caught) missed++;
    console.log(`${caught ? "ok  " : "MISS"} demo/${id} fail src ${path} (exit ${caught ? 1 : 0})`);
  } finally {
    rmSync(path);
  }
}
console.error(`pack-demo seed: ${missed} of ${checks.length} seed(s) missed`);
process.exit(missed === 0 ? 0 : 1);
