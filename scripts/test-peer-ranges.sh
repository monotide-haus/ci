#!/usr/bin/env bash
# Runs the "Peer ranges admit what bun.lock installs" step of ts.yml, as written there, on small lockfiles.
# Needs yq (mikefarah, v4) and bun.
set -euo pipefail
cd "$(dirname "$0")/.."

step=$(yq '.jobs[].steps[] | select(.name == "Peer ranges admit what bun.lock installs") | .run' .github/workflows/ts.yml)
[ -n "$step" ] || { echo "ts.yml has no peer-range step" >&2; exit 1; }

dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
failed=0

# expect <exit code> <what it shows> <peer range> <catalog entry>
expect() {
  cat > "$dir/bun.lock" <<LOCK
{
  "lockfileVersion": 1,
  "workspaces": {
    "": { "name": "root" },
    "packages/ui": { "name": "ui", "peerDependencies": { "left": "$3", "absent": "^9.0.0" } },
  },
  "catalog": { "left": "$4" },
  "packages": { "left": ["left@16.19.11", "", {}, "sha512-x"] },
}
LOCK
  local code=0
  (cd "$dir" && bash -c "$step") > "$dir/out" 2>&1 || code=$?
  if [ "$code" -ne "$1" ]; then
    echo "::error::$2: exit $code, expected $1" >&2
    cat "$dir/out" >&2
    failed=1
  fi
}

expect 1 "only the peer range was raised" "^17.0.0" "^16.19.11"
expect 0 "the range admits the installed version" "^16.0.0" "^16.19.11"
expect 0 "the range comes from the catalog" "catalog:" "^16.19.11"
expect 1 "the catalog's range does not admit the installed version" "catalog:" "^17.0.0"

rm -f "$dir/bun.lock"
(cd "$dir" && bash -c "$step") || { echo "::error::a repository without bun.lock must pass" >&2; failed=1; }

[ "$failed" -eq 0 ] && echo "peer-range step: 5 cases pass"
exit "$failed"
