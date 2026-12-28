#!/usr/bin/env bash
# Runs one pack's check from the files committed under packs/. Usage: check.sh <pack> <repository root> [check|seed].
# `seed` plants a violation of each check in the repository and fails when a check stays silent (seeds.yml with `public`);
# only a pack whose folder holds seeded/ has seeds.
# Exit 0: the repository passes. 1: a violation. 2: the check could not run.
set -euo pipefail

pack=$1
command=${3:-check}
[[ "$command" = check || "$command" = seed ]] || { echo "::error::not a command of a pack: $command" >&2; exit 2; }
dir=$(cd "$(dirname "$0")" && pwd)/packs/$pack

cannot() {
  echo "::error::$1" >&2
  exit 2
}

[[ "$pack" =~ ^[a-z][a-z0-9-]*$ ]] && [ -f "$dir/pack.json" ] || cannot "this action carries no pack '$pack'"
command -v bun >/dev/null 2>&1 || cannot "bun is not on PATH: set it up before this step (monotide-haus/ci/actions/setup-bun)"
root=$(cd "$2" && pwd) || cannot "no directory '$2'"

# from the pack's own directory: bun then reads no bunfig.toml or .env of the repository it checks
cd "$dir"
bun -e '
  const { sha256 } = await Bun.file("pack.json").json();
  for (const [path, want] of Object.entries(sha256)) {
    const got = new Bun.CryptoHasher("sha256").update(await Bun.file(path).bytes()).digest("hex");
    if (got !== want) {
      console.error(`::error::${path} does not match pack.json`);
      process.exit(2);
    }
  }
' || cannot "pack '$pack' cannot be read, or its files do not match pack.json"
# a pack whose program keeps a dependency outside carries its lock: installed from the public npm registry, checked
# against the integrity hashes there, with no install script run
if [ -f bun.lock ]; then
  bun install --frozen-lockfile --ignore-scripts >&2 || cannot "the dependencies of pack '$pack' could not be installed"
fi
# --no-install: bun would otherwise download a package the checked repository names and run it
exec bun --no-install dist/cli.js "$command" --root "$root"
