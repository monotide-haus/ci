#!/usr/bin/env bash
# The exit codes of actions/pack-check on throwaway repositories. Needs bun, jq and, for the dependency of the rust and
# effect-ts packs, the public npm registry.
set -euo pipefail
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
packs=actions/pack-check/packs
fail=0

# repo <name> <pack> [declared version] [entry lines]; the version defaults to the one the action carries
repo() {
  local version=${3:-$(jq -r .version "$packs/$2/pack.json")}
  mkdir -p "$tmp/$1"
  printf 'schema: agent-packs/1\npacks:\n  %s:\n    version: %s\n%b' "$2" "$version" "${4:-}" >"$tmp/$1/.agent-packs.yaml"
}

# file <name> <path> <content>
file() {
  mkdir -p "$(dirname "$tmp/$1/$2")"
  printf '%b\n' "$3" >"$tmp/$1/$2"
}

# expect <exit code> <pack> <name> [check.sh]
expect() {
  local got=0
  "${4:-actions/pack-check/check.sh}" "$2" "$tmp/$3" || got=$?
  if [ "$got" != "$1" ]; then
    echo "::error::$2 $3: exit $got, expected $1" >&2
    fail=1
  fi
}

# ---- stack-standard
repo stack-clean stack-standard
file stack-clean package.json '{"name":"clean"}'
expect 0 stack-standard stack-clean
repo stack-violation stack-standard
file stack-violation package.json '{"name":"violation","dependencies":{"axios":"1.0.0"}}'
expect 1 stack-standard stack-violation
repo stack-other-version stack-standard 0.0.0
file stack-other-version package.json '{"name":"other-version"}'
expect 2 stack-standard stack-other-version
# a config that excludes everything must not pass
repo stack-exclude-all stack-standard "" '    config:\n      stackPolicy:\n        exclude: ["**"]\n'
file stack-exclude-all package.json '{"name":"exclude-all"}'
expect 1 stack-standard stack-exclude-all

# ---- writing
repo writing-clean writing
file writing-clean README.md '# Demo\n\nThe tool reads a file and prints its size.'
expect 0 writing writing-clean
repo writing-violation writing
file writing-violation CHANGELOG.md '# Changelog\n\n## next release\n\n- A change.'
expect 1 writing writing-violation
repo writing-other-version writing 0.0.0
file writing-other-version README.md '# Demo'
expect 2 writing writing-other-version

# ---- rust: the configuration starts from the files the guide ships
guide=$packs/rust/skill/rust-dev-guide/reference
rust_repo() {
  repo "$1" rust "${2:-}" '    decisions: decisions.md\n'
  file "$1" decisions.md '| lint | reason |\n| --- | --- |\n| literal_string_with_formatting_args | tracing fields |\n| assert_is_empty | noisy in tests |'
  file "$1" Cargo.toml '[workspace]\nmembers = ["crates/demo"]\nresolver = "2"\n\n[workspace.package]\nrust-version = "1.101.0"\n'
  cat "$guide/workspace-lints.toml" >>"$tmp/$1/Cargo.toml"
  cp "$guide/clippy.toml" "$guide/deny.toml" "$tmp/$1/"
  file "$1" rust-toolchain.toml '[toolchain]\nchannel = "1.101.0"'
  file "$1" crates/demo/Cargo.toml '[package]\nname = "demo"\nversion = "0.1.0"\nedition = "2021"\n\n[lints]\nworkspace = true'
  file "$1" crates/demo/src/lib.rs "${3:-//! Demo.}"
}
rust_repo rust-clean
expect 0 rust rust-clean
# found by ast-grep, the dependency check.sh installs
rust_repo rust-violation "" '//! Demo.\n#![deny(unused)]'
expect 1 rust rust-violation
rust_repo rust-other-version 0.0.0
expect 2 rust rust-other-version

# ---- effect-ts: the tsconfig starts from the two the pack ships
effect_repo() {
  repo "$1" effect-ts "${2:-}" '    config:\n      roots: ["src"]\n'
  file "$1" package.json '{"name":"demo","private":true,"packageManager":"bun@1.5.0","dependencies":{"effect":"^4.2.1"}}'
  file "$1" bun.lock '{"lockfileVersion":1,"workspaces":{"":{}},"packages":{}}'
  cp "$packs/effect-ts/tsconfig.compiler.json" "$packs/effect-ts/tsconfig.base.json" "$tmp/$1/"
  file "$1" tsconfig.json '{"extends":"./tsconfig.base.json","include":["src"]}'
  file "$1" src/size.ts "${3:-export const size = (text: string): number => text.length;}"
}
effect_repo effect-clean
expect 0 effect-ts effect-clean
# found by oxc-parser, the dependency check.sh installs
effect_repo effect-violation "" 'export const size = (text: string): number => text as unknown as number;'
expect 1 effect-ts effect-violation
# types are read with the repository's own TypeScript, which nothing downloads when it is not installed
effect_repo effect-no-typescript "" 'export type K = "a" | "b" | "c";\nexport const f = (k: K): number => {\n  switch (k) {\n    case "a": return 1;\n    case "b": return 2;\n    case "c": return 3;\n    default: return 4;\n  }\n};'
file effect-no-typescript package.json '{"name":"demo","private":true,"packageManager":"bun@1.5.0","dependencies":{"effect":"^4.2.1"},"devDependencies":{"typescript":"7.1.2"}}'
expect 2 effect-ts effect-no-typescript 2>"$tmp/no-typescript.log"
cat "$tmp/no-typescript.log" >&2
if ! grep -q 'none resolves from' "$tmp/no-typescript.log"; then
  echo "::error::effect-ts effect-no-typescript: the check found a TypeScript the repository has not installed" >&2
  fail=1
fi
effect_repo effect-other-version 0.0.0
expect 2 effect-ts effect-other-version
effect_repo effect-newer-minor "$(jq -r '.version | split(".")[0]' "$packs/effect-ts/pack.json").999.0"
expect 2 effect-ts effect-newer-minor 2>"$tmp/newer-minor.log"
if ! grep -q 'PACK_VERSION_MISMATCH' "$tmp/newer-minor.log"; then
  cat "$tmp/newer-minor.log" >&2
  echo "::error::effect-ts effect-newer-minor: expected PACK_VERSION_MISMATCH on stderr" >&2
  fail=1
fi
# `seed` runs from the committed build: with no folder mapped it reads its seeds and stops at the first one
effect_repo effect-seed
expect_seed() {
  local got=0
  actions/pack-check/check.sh effect-ts "$tmp/effect-seed" seed >"$tmp/seed.log" 2>&1 || got=$?
  if [ "$got" != 2 ] || ! grep -q SEED_SCOPE_UNMAPPED "$tmp/seed.log"; then
    cat "$tmp/seed.log" >&2
    echo "::error::effect-ts seed: exit $got, expected 2 with SEED_SCOPE_UNMAPPED" >&2
    fail=1
  fi
}
expect_seed

# ---- docs
docs_repo() {
  repo "$1" docs "${2:-}" "${3:-}"
  file "$1" schemas/items.schema.json '{"$schema":"https://json-schema.org/draft/2020-12/schema","type":"object","properties":{"$schema":{"type":"string"},"schemaVersion":{"const":1},"items":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"ref":{"type":"string"}}}}}}'
  file "$1" docs/items.json "{\"\$schema\":\"../schemas/items.schema.json\",\"schemaVersion\":1,\"items\":[{\"id\":${4:-\"one\"},\"ref\":\"${5:-git:owner/repo@0000000}\"}]}"
}
render() { bun "$packs/docs/dist/cli.js" render --root "$tmp/$1" >/dev/null; }
public='    config:\n      public: true\n'
docs_repo docs-clean "" "$public"
render docs-clean
expect 0 docs docs-clean
# an id that is a number, against a schema that asks for a string; the page is rendered from that data, so only the
# schema can fail it
docs_repo docs-violation "" "" 1
render docs-violation
expect 1 docs docs-violation
# a public repository's source a reader cannot follow
docs_repo docs-private-ref "" "$public" "" "memory:12"
render docs-private-ref
expect 1 docs docs-private-ref
docs_repo docs-other-version 0.0.0
expect 2 docs docs-other-version

# ---- cli-design: the checked repository's own tool is run, here a path relative to its root
cli_repo() {
  repo "$1" cli-design "${3:-}" "    config:\n      tool: [\"${4:-./tool}\"]\n      vocabulary: { file: vocabulary.jsonl }\n"
  # the two options the pack reads on every operation of an atip/2 tool
  file "$1" vocabulary.jsonl '{"id":"input","valueName":"JSON|FILE|-","concept":"the arguments as one document"}\n{"id":"json","concept":"print the envelope"}'
  # an atip/2 tool with the one operation $2: `schema --json` and `schema <operation> --json`
  cat >"$tmp/$1/tool" <<EOF
#!/usr/bin/env bun
const asked = process.argv.slice(3).find((arg) => arg !== "--json");
const data = asked === undefined ? { kind: "tree", binding: "cli", operations: [{ operation: "$2" }] } : { kind: "operation", operation: asked${5:+, arguments: $5} };
console.log(JSON.stringify({ ok: true, data, meta: { contract: "atip/2" } }));
EOF
  chmod +x "$tmp/$1/tool"
}
cli_repo cli-clean things.list
expect 0 cli-design cli-clean
# colour is not in vocabulary.jsonl (vocabulary-closed)
cli_repo cli-violation things.list "" "" '[{"name":"colour","help":"color","cli":{"valueName":"COLOR"}}]'
expect 1 cli-design cli-violation
cli_repo cli-other-version things.list 0.0.0
expect 2 cli-design cli-other-version
# a tool that was not built
cli_repo cli-no-tool things.list "" target/debug/tool
expect 2 cli-design cli-no-tool

# ---- files that do not match pack.json
cp -r actions/pack-check "$tmp/tampered"
rm -rf "$tmp"/tampered/packs/*/node_modules
echo >>"$tmp/tampered/packs/stack-standard/dist/cli.js"
expect 2 stack-standard stack-clean "$tmp/tampered/check.sh"
echo >>"$tmp/tampered/packs/rust/bun.lock"
expect 2 rust rust-clean "$tmp/tampered/check.sh"

cp -r actions/pack-check "$tmp/no-program"
rm "$tmp/no-program/packs/stack-standard/dist/cli.js"
expect 2 stack-standard stack-clean "$tmp/no-program/check.sh"

exit "$fail"
