#!/usr/bin/env bash
# The exit codes of actions/pack-check on throwaway repositories. Needs bun and jq.
set -euo pipefail
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
version=$(jq -r .version actions/pack-check/packs/stack-standard/pack.json)
fail=0

# repo <name> <declared version> <package.json> [config lines]
repo() {
  mkdir -p "$tmp/$1"
  printf 'schema: agent-packs/1\npacks:\n  stack-standard:\n    version: %s\n%b' "$2" "${4:-}" >"$tmp/$1/.agent-packs.yaml"
  printf '%s\n' "$3" >"$tmp/$1/package.json"
}

# expect <exit code> <name> [check.sh]
expect() {
  local got=0
  "${3:-actions/pack-check/check.sh}" stack-standard "$tmp/$2" || got=$?
  if [ "$got" != "$1" ]; then
    echo "::error::$2: exit $got, expected $1" >&2
    fail=1
  fi
}

repo clean "$version" '{"name":"clean"}'
expect 0 clean
repo violation "$version" '{"name":"violation","dependencies":{"axios":"1.0.0"}}'
expect 1 violation
repo other-version 0.0.0 '{"name":"other-version"}'
expect 2 other-version
# a config that excludes everything must not pass
repo exclude-all "$version" '{"name":"exclude-all"}' '    config:\n      stackPolicy:\n        exclude: ["**"]\n'
expect 1 exclude-all

cp -r actions/pack-check "$tmp/tampered"
echo >>"$tmp/tampered/packs/stack-standard/dist/cli.js"
expect 2 clean "$tmp/tampered/check.sh"

cp -r actions/pack-check "$tmp/no-program"
rm "$tmp/no-program/packs/stack-standard/dist/cli.js"
expect 2 clean "$tmp/no-program/check.sh"

exit "$fail"
