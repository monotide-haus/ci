# Changelog

## v1.20.0 - 2027-01-03

### Added

- `rust.yml` `nextest-partitions: 0` runs fmt, clippy, deny and doc tests and no nextest, for a repository whose own job
  already runs every test under stricter conditions. monotide-haus/canon ran its whole suite twice beside each other for
  lack of it, four runners each. A tree passed with 0 has its own skip marker, so it never stands for a tested one.

## v1.19.0 - 2027-01-02

### Added

- `renovate/automerge-0x-minor.json`: opt-in Renovate preset for repositories with comprehensive automated CI tests to
  automerge CI-passing `0.x` minor updates in their weekly Monday batch while keeping `major` updates manual
  (`automerge: false`).
- `renovate.json`: opts `monotide-haus/ci` into `github>monotide-haus/ci//renovate/default` (grouping, off-hours
  schedule, and platform automerge) while excluding sha256-pinned vendored bundles under `actions/pack-check/packs/**`.
- `ts.yml`: after `bun install`, fails when a workspace's `peerDependencies` range does not admit the version that
  `bun.lock` installs. `bun install --frozen-lockfile` passes such a mismatch without a warning, so a pull request that
  raised only the range was green on the old version. To fix a failure, raise the installed version (or its `catalog`
  entry) with the range. `scripts/test-peer-ranges.sh` tests the step in `self-test.yml`.

### Changed

- `renovate/default.json`:
  - Moves `0.x` minor (`all-0x-minor`), `major`, and the coupled `typescript toolchain` group from daily off-hours to
    weekly Monday off-hours (`* 1-6 * * 1`, matching `lockFileMaintenance`) to curb weekday review backlog and CI queue
    load while keeping `major` updates strictly manual (`automerge: false`) and security vulnerability alerts immediate
    (`at any time`).
  - Explicitly keeps `@monotide/canon` (`minor`/`patch`) on the daily off-hours schedule (`* 1-6 * * *`) inside
    `all non-major dependencies` so mixed `<0.63` and `>=0.63` references never split across schedules (`<0.63` keeps
    `automerge: false` while `>=0.63.0` automerges).
- `renovate/default.json`, `renovate/automerge-0x-minor.json`: a version written with a leading `v` (`v0.32.0` of a Go
  module or an action tag) now counts as `0.x`, so its minor update waits for a person. Before, it was read as `>=1.0`
  and set to merge by itself (monotide-haus/lute#527).
- `.github/workflows/self-test.yml`: validates `renovate/default.json`, `renovate/automerge-0x-minor.json`, and
  `renovate.json` with `renovate-config-validator --strict --no-global`.

## v1.18.0 - 2027-01-01

`actions/pack-check` carries `cli-design` 5.0.2, `docs` 14.5.3, `effect-ts` 41.0.0, `rust` 11.0.0, `stack-standard`
11.0.0 and `writing` 3.3.0. `effect-ts` moves from major 39 to 41: update the declared version in `.agent-packs.yaml`
in the pull request that moves the action to this release, or `effect-ts` stops with exit 2.

### Changed

- `actions/pack-check` updates three vendored packs:
  - `effect-ts` 39.0.0 to 41.0.0:
    - Promotes `lockfile`, `toolchain-pinned`, and `patch-trusted-dependencies` from warning to non-baselinable `error`
      (40.0.0).
    - Adds `fix numeric-duration [--root DIR] [--write] [--json] [<path>...]` to rewrite provable `Duration` sites
      and inventory remaining declarations and object-property unwraps (40.1.0, refined in 41.0.0).
    - Hardens `numeric-duration` to reject constant wrap-and-unwrap expressions (`Duration.toMillis(Duration.seconds(30))`,
      `pipe(Duration.seconds(30), Duration.toMillis)`) and unwrapped `Duration` values stored back into module
      constants, class fields, or function parameter defaults, while keeping dynamic conversions, function-local
      unwraps, and external boundary call/object-property unwraps passing (41.0.0).
  - `writing` 3.2.0 to 3.3.0: removes word-list/punctuation heuristic checks (`marks`, `slop`, `filler`, `headings`,
    `translationese`) and keeps structural `changelog` and advisory `honorific` checks.
  - `docs` 14.5.2 to 14.5.3: updates `DATA-21` prose-lint guidance to align with `writing` 3.3.0.
- `scripts/test-pack-check.sh`: adds `bun.lock` to the `effect-ts` fixture to satisfy the promoted `lockfile` rule.

## v1.17.0 - 2027-01-01

`actions/pack-check` carries `cli-design` 5.0.2, `docs` 14.5.2, `effect-ts` 39.0.0, `rust` 11.0.0, `stack-standard`
11.0.0 and `writing` 3.2.0. `effect-ts` moves from major 38 to 39: update the declared version in `.agent-packs.yaml`
in the pull request that moves the action to this release, or `effect-ts` stops with exit 2.

### Changed

- `actions/pack-check` updates all six vendored packs:
  - `effect-ts` 38.0.1 to 39.0.0: hardens `lint-scope` against disabled/downgraded lint rules and silently ignored
    source globs, tightens `no-silent-swallow`, adds `branded-ids`, and refreshes `tsconfig.base.json`,
    `vite-preset.js`, and seeded checks.
  - `writing` 3.1.5 to 3.2.0: bumps the vendored version metadata and shared runtime floor within major 3 (no bundled
    check or `SKILL.md` changes).
  - All six vendored packs (`cli-design`, `docs`, `effect-ts`, `rust`, `stack-standard`, `writing`): enforce a
    same-major version floor in the bundled CLI so a pack older than the version declared in `.agent-packs.yaml`
    stops with exit 2 (`PACK_VERSION_MISMATCH`) instead of silently running older rules.
- `scripts/test-pack-check.sh`: adds a same-major newer-declaration check (`39.999.0`) verifying exit 2 on the
  version floor.

## v1.16.0 - 2027-01-01

### Added

- `actions/declared-packs` and `ts.yml` (`declared-packs-mode`, default `fail`, also accepts `warn`):
  - Verifies that every check-bearing pack declared in `.agent-packs.yaml` is invoked in PR/push CI workflows (including
    `actions/pack-check`, `matrix.pack`, and `run:` commands) or transitively via `package.json` `scripts.check`.
  - Verifies that installed (`node_modules`) and pinned (`package.json`, inline `bunx ...@x.y.z`) pack versions match
    the declared major and are `>=` the version declared in `.agent-packs.yaml`.
  - Flags stale local `tsconfig.base.json` copies that weaken strict compiler options or drop/lower
    `@effect/language-service` `"error"` rules from an installed `pack-effect-ts`.
- `scripts/test-declared-packs.sh`: unit tests for `actions/declared-packs/check.ts` and exact parity verification
  against the inline copy embedded in `.github/workflows/ts.yml`, run by `self-test.yml`.

## v1.15.0 - 2027-01-01

`actions/pack-check` carries `cli-design` 5.0.2, `docs` 14.5.2, `effect-ts` 38.0.1, `rust` 11.0.0, `stack-standard`
11.0.0 and `writing` 3.1.5. Four packs move to a new major (`cli-design` 4 to 5, `effect-ts` 34 to 38, `rust` 9 to 11,
`stack-standard` 9 to 11): write the new versions in `.agent-packs.yaml` in the pull request that moves the action to
this release, or those checks stop with exit 2. `docs` and `writing` keep their major.

### Added

- `ts.yml`: checks `bun.lock` on public repositories (`github.event.repository.private == false`) before `bun install`
  and fails when any locked package references a non-public registry host (only empty default registry or public hosts
  such as `registry.npmjs.org`, `npm.pkg.github.com`, `jsr.io`, and GitHub are allowed).
- Renovate preset (`renovate/default.json`): five regex `customManagers` track Bun (`ARG BUN_VERSION` in `Dockerfile` /
  `*.Dockerfile` / `Dockerfile.<variant>`, `bun = "..."` in non-standard `*-mise.toml` / `mise-*.toml`, and
  `bun_version = "..."` in `*.pkrvars.hcl`) and Rust (`ARG RUST_VERSION` / `ARG RUST_TOOLCHAIN` in Dockerfiles and
  three-part `rust-version = "x.y.z"` in `Cargo.toml`) so toolchain pins move together with manifests.

### Changed

- `actions/pack-check` updates all six vendored packs:
  - `cli-design` 4.1.0 to 5.0.2: drops `verb-set` and its `verbs` / `verbExempt` config keys (remove them from
    `.agent-packs.yaml` when upgrading to 5.x).
  - `docs` 14.1.0 to 14.5.2: makes `design` `areas[].decisionIds` optional, extends vocabulary schema fields, and adds
    optional `data.skipped` in `--json` output.
  - `effect-ts` 34.4.0 to 38.0.1: adds frontend Effect rules (`no-isolated-atom-registry`,
    `no-use-sync-external-store`, `no-manual-live-flag`), cross-file Bun toolchain check
    (`stack-toolchain-consistency`), `lint-scope` (`vp lint` / `oxlint` coverage, stripping agent-mode env vars when
    spawning linters), `scopes.browserEffect` with bounded `browserEffectDefer`, `schemaClassMissingBrand: "error"`,
    and drops `multipleEffectProvide` entry/test exemptions.
  - `rust` 9.1.0 to 11.0.0: adds cross-file Rust/Bun toolchain check (`stack-toolchain-consistency`, Rust 1.101.0)
    including Dockerfile `ARG <IMAGE>=rust:...` and `COPY --from=rust:...`.
  - `stack-standard` 9.2.0 to 11.0.0: adds warning-only `stack-agents-md-lines` and blocking
    `stack-toolchain-consistency` (Bun 1.5.0 / Rust 1.101.0), and refreshes `stack-matrix.json`.
  - `writing` 3.1.0 to 3.1.5: updates bundled shared check runtime (`data.skipped` and toolchain checks).
- Renovate preset (`renovate/default.json`):
  - Sets top-level `schedule` to `["* 1-6 * * *"]` (`Asia/Seoul`, 01:00–06:59 KST) and `lockFileMaintenance` to
    `["* 1-6 * * 1"]` (Mondays 01:00–06:59 KST) so dependency PRs only open once a day in off-hours and do not queue
    ahead of daytime release PRs.
  - Enables `"osvVulnerabilityAlerts": true` and configures `vulnerabilityAlerts` with `schedule: ["at any time"]`,
    `minimumReleaseAge: null`, `groupName: null`, `prCreation: "immediate"`, `prConcurrentLimit: 0`, and
    `prHourlyLimit: 0` so security fixes never wait for the overnight window or PR limits.
  - Batches all safe non-major updates (`>=1.0` `minor`/`patch`/`pin`/`pinDigest`/`digest`, `0.x`
    `patch`/`pin`/`pinDigest`/`digest`, and `@monotide/canon` `minor`/`patch`, auto-merging once every reference is
    `>=0.63.0` and holding the batch if any `<0.63.0` reference remains) into one daily pull request (`all non-major
    dependencies`, `platformAutomerge: true`, `rebaseWhen: "conflicted"`), keeps SemVer-breaking `0.x` minor updates in
    a separate review PR (`0.x minor dependencies`, `automerge: false`), keeps the coupled `typescript toolchain` atomic
    across update types so `0.x` `@effect/tsgo` and `>=1.0` TypeScript/Oxlint never split, scopes the remaining coupled
    toolchain groups (`bun toolchain`, `rust toolchain`, `effect`, `flutter and dart`) to `major` upgrades, and drops
    non-security `prConcurrentLimit: 0` / `prHourlyLimit: 0` overrides. Repositories with human-reviewed packages that
    previously set `automerge: false` without a `groupName` must set an explicit `groupName` (or `null`) to stay out
    of the daily batch.
- `fixtures/rust/Cargo.toml`: aligns `rust-version` to `1.101.0` to match `fixtures/rust/rust-toolchain.toml`.

## v1.14.0 - 2026-12-28

### Added

- Renovate preset: `@monotide/canon` is raised everywhere a repository names it. Besides `package.json` and `mise.toml`,
  the preset finds `@monotide/canon@x.y.z` in workflows, in scripts (`.ts`, `.js`, `.sh`) and in wrappers without an
  extension under `tools/`, `scripts/` and `bin/`, and `canon_version=x.y.z` in the same files. All places of one
  repository move in one pull request. It merges by itself once CI passes, a 0.x minor included, when every place names
  0.63.0 or newer. While one names an older version it waits for a person, who runs `canon migrate` first. A new major
  waits too. A repository that extends the preset without a tag has this at once; one that names a tag
  (`renovate/default#v1.8.0`) has it when the tag moves to this release.

## v1.13.1 - 2026-12-28

### Fixed

- `seeds.yml` checks out two commits. A pack with a baseline that is not empty compares it with the parent commit, and
  with one commit its checks stopped with exit 2, so their seeds were reported as missed.

## v1.13.0 - 2026-12-28

`actions/pack-check` carries `cli-design` 4.1.0, `docs` 14.1.0, `effect-ts` 34.4.0, `rust` 9.1.0, `stack-standard` 9.2.0
and `writing` 3.1.0. `docs` is a new major: write `14.1.0` in `.agent-packs.yaml` in the pull request that moves the
action to this release, or the `docs` check stops with exit 2. The others keep their major, so a declared version of that
major still runs.

### Changed

- `effect-ts` seeds end in seconds to minutes instead of up to half an hour: the repository is read once, and each seed
  is judged by its own check. A seed that the shape of the repository cannot prove is listed as `skip` with the reason
  instead of failing as `MISS`, and the last line names the checks that no failing seed ran for. A repository that sets
  `config.seed.command` still runs that command once for each seed.
- `seeds.yml`: `public: true` together with `scope` stops with an error.

### What can newly fail, and what to do

`docs` 14:

- New check `doc-numbering` (DATA-24): a Markdown document under `docs/` starts with a three-digit number,
  `NNN-<slug>.md` in lower-case kebab case (`000-`, then `010-`, `020-`; `011-` goes between `010-` and `020-`), and no
  two in one folder share a number. Unnumbered names, two-digit numbers and suffixes such as `05a-` fail; each finding
  names the next free number. Folders are not numbered.
- Not numbered: `README.md`, `AGENTS.md`, `CLAUDE.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `LICENSE.md`, `SECURITY.md`,
  `SUMMARY.md`, `index.md`, `STATUS.md` beside `status.json`, names that start with `_`, generated `*.gen.md`, files
  under `docs/schemas/`, the chapters of `docs/design/<target>/` and of its `spec/` and `product/` folders, folders of a
  documentation site (a `meta.json` in the folder or above it, up to `docs/`), and names with a numbering of their own
  (`RFC-0022.md`, `0001-<slug>.md`, `2026-12-28-<slug>.md`, `1.2.0.md`).
- What to do: rename the documents and fix the links to them, then run `render` again where a generated page lists them.
  For documents that have to keep their names, add them to `config.exclude` of `docs`, which also takes them out of the
  other `docs` checks. A baseline takes no new rows, so this finding cannot be adopted into one.
- `citations` (DATA-8) also catches a three-digit document path (`docs/system/080-records.md`) that a code comment names
  without an anchor.

All six packs:

- A dated baseline row lies at most 90 days ahead (UTC). Rows that are already further ahead only warn; a change that
  adds one fails, and `--adopt-baseline`, `--readopt-baseline` and `--migrate-baseline` refuse a later `--expires`.

## v1.12.0 - 2026-12-28

Every pack of `actions/pack-check` moves to a new major version: `cli-design` 3.2.0 to 4.0.2, `docs` 12.4.0 to 13.0.2,
`effect-ts` 27.1.1 to 34.2.2, `rust` 8.2.0 to 9.0.2, `stack-standard` 8.6.0 to 9.1.2 and `writing` 2.5.0 to 3.0.2.
Write the new versions in `.agent-packs.yaml` in the pull request that moves the action to this release, and fix there
what the list below finds.

### Added

- `seeds.yml`: `public: true` runs the seeds of the public build that `actions/pack-check` carries at the workflow's own
  commit, for a repository that cannot reach a private registry.
- `actions/pack-check`: the `effect-ts` build takes `seed` and carries the seeds of its checks in `seeded/`; `check.sh`
  takes `seed` as a third argument.

### Changed

- `actions/pack-check`: `.agent-packs.yaml` may declare another version of the same major as the pack the action carries.
  The check runs and says in one line which version runs and which is declared. Another major (for `0.x`, another minor)
  stops with exit 2. A pull request that moves the action and one that moves the declared versions within a major now
  each pass on their own.

### What can newly fail, and what to do

All six packs:

- A baseline no longer takes new exemptions. The check `baseline-ruling` fails on a row that is new, counts more or
  expires later than on the base of the change, and the public build knows no grant that would allow one: fix the finding
  instead of adopting it. Rows that are already there pass until they expire.
- With a baseline that is not empty, GitHub Actions needs the base commit: `fetch-depth: 2` on `actions/checkout` for a
  pull request or a push to the default branch, `0` otherwise. Without it the check stops with exit 2.

`writing` 3, `rust` 9 and `cli-design` 4 change nothing else in what they judge.

`stack-standard` 9, and the same lists in `effect-ts`:

- `drizzle-orm` is no longer banned, and the `zod` of a published package with a `./zod` export no longer counts as a
  second schema library. Remove the `stackPolicy.waivers` entries written for either.

`docs` 13:

- The check stops where it used to carry on: a subschema under `readOnly` that does not compile, or an unexpected error
  while reading a schema copy.
- A table sorted by a key that holds objects orders them by their JSON text: run `render` again where a generated page
  differs.

`effect-ts` 34:

- `language-service-gate`, `package-rules-as-root` and `tsconfig-base` judge every tsconfig that a type check command
  names with `-p`, `--project` or `-b` (in `package.json` scripts, `scripts/`, `tools/` and CI workflows), not only the
  root one. `tsconfig-base` compares values: each of these files must end up with the compiler options of
  `tsconfig.compiler.json`, through `extends` or written out, and the gate's plugin block. A build config that emits
  (`noEmit: false` with an `outDir` or `declaration`) keeps its own `noEmit` and `target`. Remove lowered diagnostics.
  These findings cannot be put in a baseline, and `tsc` may then report more.
- Copy `tsconfig.base.json` and `vite-preset.js` again. `experimentalApiUsage` is now an error: an API of Effect marked
  `@stability experimental` fails the type check. Only `ai/AgUi`, `ai/AgUiSchema` and `ai/AgUiServer` are allowed; a
  repository with its own `allowedExperimentalApis` lists these three too.
- New check `import-cycles`: a cycle of imports that remain at run time, `export … from` and `import()` included. Break
  the cycle.
- `layer-imports`, `layer-reach` and `import-cycles` follow the `#…` imports of `package.json`, and a `#…` import that
  resolves to nothing or outside its package is a violation. Add it to `imports` or fix the path.
- `effect-fn-port-methods` also judges the methods and arrow properties of classes that implement a port. Write them with
  `Effect.fn("Class.method")`, or `Effect.fnUntraced` where a trace is of no use.
- New check `scope-reads-nothing`: a folder or pattern in the config that matches no file fails, and so does a default
  `scopes.entry` or `scopes.portImplementations` that matches nothing while `scopes.backend` has files. Correct the path,
  delete the line, or write `[]`.
- What cannot be read is no longer a pass: an `extends` by path that resolves to nothing, an unreadable root tsconfig, a
  tool script that calls `tsc` and does not parse, a workflow that is not YAML, a test file without read permission.
  Install the dependencies before the check.
- Eight checks of hand-written code that Effect already covers (`sql-row-type`, `numeric-duration`, `hand-retry`,
  `sleep-loop`, `listener-set`, `jose-call`, `node-fs-call`, `node-crypto-call`) only warn and print their counts until
  the config names their key. Nothing to do; a key added later makes that check fail on its findings.

## v1.11.0 - 2026-12-28

### Added

- `actions/structure-delta`: on a large pull request, shows what it changes in the numbers the repository counts about its
  own structure, from two `structure-counts/1` files the caller counts. `mode: size` answers whether to count and which two
  commits; `report` keeps one comment and writes the job summary. It needs `pull-requests: write` to comment and never
  fails the job.
- `seeds.yml`: a reusable workflow that runs `pack-<name> seed` for the packs a repository uses (input `packs`, default
  `effect-ts`; `runs-on`, `cache`, `working-directory`, `scope`, `registry`, `sparse-checkout`, `timeout-minutes`,
  `labels`, `report-only`). A seed plants a violation of one check in the repository; a check that stays silent fails the
  job, and on the default branch one issue names those checks and closes when they all fire again. The caller grants
  `issues: write` and calls it on a schedule.

### Changed

- `ts.yml`: `fetch-depth` defaults to 2 (was 1). A check that compares a file with the base branch, such as a baseline that
  may only shrink, had no base to read and passed with a warning. A caller that sets `fetch-depth` itself sees no change.

## v1.10.0 - 2026-12-27

### Added

- `docs` 12.4.0: `language: en` in its config writes the words `render` adds itself (the first line of a generated file,
  the heads of the rules table, the title of an area overview) in English. Without it they stay Korean, and generated
  files do not change.

### Changed

- `actions/pack-check`: `docs` 12.3.0 to 12.4.0 and `effect-ts` 27.1.0 to 27.1.1. A repository that declares the earlier
  version stops with exit 2 until it declares the new one in `.agent-packs.yaml`, in the pull request that moves it to
  this commit.
- `docs`: a graph shows a node that only its edges name by its own id. `engine-hosts` came out as `n_engine_2d_hosts`:
  run `render` again where a page has such a node.
- `docs`: the refusal of a JSON file whose top level is not an object names `exclude`, the config key that leaves out a file
  that is not document data.
- `effect-ts`: `no-sync-fs-outside-try` no longer reports a file of a package that does not use Effect, nor `existsSync`,
  which does not throw. Run `--update-baseline` where the count went down.
- `effect-ts`: `tsconfig-base` takes the settings written out in place of `extends` when the root package is published to
  the public npm.
- `effect-ts`: where `typescript` is not installed in the checked repository, the check stops with exit 2 and says to install its
  dependencies.

## v1.9.0 - 2026-12-27

### Added

- `actions/pack-check` carries the `effect-ts` 27.1.0 pack: rules for Effect code, layers, the root tsconfig and where
  dependency versions are written. It installs `oxc-parser` from the public npm registry with the lock committed beside
  it, and prints at each `check` what the public build does not check. `tsconfig.base.json`, `tsconfig.compiler.json`
  and `vite-preset.js` sit beside the program for a repository to copy. The check loads and runs the `typescript` (7 or
  later) installed in the checked repository: install its dependencies in an earlier step, and give no secrets to a job
  that runs it on pull requests from forks.

### Changed

- `actions/pack-check`: `stack-standard` 8.5.1 to 8.6.0, `docs` 12.1.4 to 12.3.0, `rust` 8.1.7 to 8.2.0, `writing` 2.4.6
  to 2.5.0 and `cli-design` 3.1.6 to 3.2.0. A repository that declares the earlier version stops with exit 2 until it
  declares the new one in `.agent-packs.yaml`, in the pull request that moves it to this commit.
- Every pack takes `--readopt-baseline <check> --expires <date> --issue <ref>`: after a new major version it records again
  what one check finds now. An entry that was already there keeps the earlier of the two dates. A baseline file
  written with it or with `--adopt-baseline` carries `edition`, which the earlier versions cannot read.
- `actions/pack-check` runs a pack with `bun --no-install`, so the pack program downloads no package while it runs.
- `docs`: with `comments: { include, exclude }` in its config, `citations` also reads the documents that code comments
  name. Without it nothing changes.

## v1.8.0 - 2026-12-26

### Added

- `actions/pack-check` carries the `cli-design` 3.1.6 pack (#45). It runs `config.tool` of the checked repository's
  `.agent-packs.yaml`, its own program, for `schema --json` and once per operation: build that program in an earlier
  step, and give no secrets to a job that runs it on pull requests from forks.

## v1.7.0 - 2026-12-26

### Added

- `actions/pack-check` carries the `writing` 2.4.6, `rust` 8.1.7 and `docs` 12.1.4 packs (#28). `rust` installs
  `@ast-grep/cli` from the public npm registry with the lock committed beside it. The `docs` program has no built-in
  schema of a document kind and prints at each `check` what it does not check.

### Changed

- `actions/pack-check`: `stack-standard` 6.0.3 to 8.5.1. A repository that declares 6.0.3 stops with exit 2 until it
  declares 8.5.1 in `.agent-packs.yaml`, in the pull request that moves it to this commit.

### Fixed

- `actions/pack-check` exits 2, not 1, when a file of the pack cannot be read (#29).

## v1.6.0 - 2026-12-26

### Changed

- `renovate/default.json`: the packages the stack standard keeps at one version move together, in one pull request of minor
  and patch updates and one of majors per repository (group `shared versions`). The groups `effect` and `typescript
  toolchain` are part of it and are gone. The minor and patch pull request merges by itself only when every update in it
  may: one 0.x minor, or one package that fails CI, holds the others until a person looks.
- `.github/workflows/flutter.yml` calls the `actions/setup-flutter` that uses `subosito/flutter-action` 2.24.0.
- `jdx/mise-action` 5.7.0 in `rust.yml` and `ts.yml`. The self-test and the CI guide use Bun 1.5.0, the fixtures `just`
  1.60.0.

## v1.5.0 - 2026-12-23

### Added

- `actions/setup-bun`: on a Linux runner that sets `PKG_CACHE_DL_URL`, bun is downloaded through that cache. Without the
  variable nothing changes. The cache has no fallback: when it is down, remove the variable from the runner.

### Changed

- `.github/workflows/ts.yml` calls that edition of `actions/setup-bun`, so its callers use the cache too.

## v1.4.1 - 2026-12-23

### Fixed

- `renovate/default.json`: `platformAutomerge: false`. With GitHub's own auto-merge, a repository without required status
  checks merged a pull request whose checks had failed. Renovate now merges only when every check is green, and not at
  all where a repository has none.
- `renovate/default.json`: `typescript`, `@typescript/*`, `@effect/tsgo`, `vite-plus`, `oxlint` and `tsrs` are pinned to
  exact versions (`rangeStrategy: pin`), so lock file maintenance cannot move one of them past what `@effect/tsgo`
  supports. Renovate opens a pull request that pins each range to the newest version it allows (it reads no installed
  version from `bun.lock`), so where the newest pair does not fit, that pull request fails and waits for a person.

### Changed

- `docs/ci-speed.md`: an ordinary pull request's CI budget is 5 minutes and a release pull request may take longer (was
  2 minutes, 4 by exception); one pull request per release, no run for a draft, drop repeated work before splitting;
  `bun test` needs `--parallel` to use workers; the Effect baseline is `@effect/tsgo` 0.79.0 with one type check process.

## v1.4.0 - 2026-12-23

Every new input is off by default. Existing callers behave as before.

### Added

- `actions/pack-check`: runs a pack check from the files committed beside the action, without a registry, token or network.
  The first pack is `stack-standard` 6.0.3.
- `rust.yml` input `affected-crates` (boolean, default false). On `pull_request` events, computes affected workspace
  crates and their transitive reverse dependencies from `git diff --name-only --no-renames` and
  `cargo metadata --no-deps --format-version 1`, scoping `clippy`, `nextest` and `cargo test --doc` to `-p <crate>`.
  Falls back to `--workspace` on non-PR events or when shared workspace/workflow files change (`Cargo.toml`,
  `Cargo.lock`, `rust-toolchain.toml`, `.config/**`, `.cargo/**`, `.github/workflows/**`, etc.), and skips recording
  the `skip-tested-tree` marker unless the full workspace was tested.
- `rust.yml` input `nextest-partitions` (number, default 1). Keeps a single `rust` job when set to 1; values > 1 run
  `fmt`, `clippy`, `deny` and doctests once in `rust` while fanning `cargo nextest run --partition hash:i/N` out across
  N parallel matrix shards sharing the runner cache. Each job compiles the tests again, so turn on `affected-crates`
  first and use partitions only when compilation is short.
- `ts.yml` inputs `fetch-filter` and `changed-paths` (#23).
- `docs/ci-speed.md`: how to make a pull request's CI faster (#23).
- Unit tests in `scripts/test-affected-crates.py` and a partitioned self-test job in `self-test.yml`.

### Fixed

- `rust.yml` `cargo test --doc` step now checks `cargo metadata --no-deps --format-version 1` in `workspace` mode and
  skips cleanly when no workspace member has a doctest-capable library target, preventing exit 101
  (`error: no library targets found`) on binary-only Rust workspaces.

### Changed

- Fixtures: Rust 1.100.1 (#24), Flutter 3.50.4 (#16). `jdx/mise-action` 5.6.2 (#17).

## v1.3.1 - 2026-12-15

### Fixed

- Reusable workflows (`flutter.yml`, `rust.yml`, `swift.yml`, `ts.yml`) now pin internal `monotide-haus/ci/actions/…`
  calls to `74809dc825ac89ab1d5c107149fbd5145d7b0b8f` (13 references) following repository history rewrite.

## v1.3.0 - 2026-12-11

### Added

- `rust.yml` input `mise` (boolean, default false). With true, `jdx/mise-action` (pinned to v5.6.0, cache as in `ts.yml`)
  installs everything in the `mise.toml` of `working-directory` after checkout and before Rust is set up, so a caller
  whose tests need system tools (canon's DuckDB CLI) runs them in the shared nextest step instead of a second test job
  (#8).
- The `rust fixture` self-test sets `mise: true`; `fixtures/rust/mise.toml` installs `just`, and a fixture test runs it.

## v1.2.2 - 2026-12-10

### Fixed

- The reusable workflows call their own actions as `monotide-haus/ci/actions/…` (same pinned SHA). The repository moved
  from `journeyWorker/ci` to `monotide-haus/ci`, and GitHub does not follow the move for `uses:`: every caller failed with
  "Repository not found: journeyWorker/ci". The policy script, the Renovate preset, the README and the fixtures name the
  new owner too. Callers pin the v1.2.2 SHA.

## v1.2.1 - 2026-12-10

### Fixed

- `ts.yml`: the `jdx/mise-action` step gets `cache: ${{ inputs.cache == 'github' }}`. mise-action caches by default, so
  a self-hosted runner with `cache: node` used the GitHub Actions cache; now only `cache: github` does.

## v1.2.0 - 2026-12-10

### Added

- `ts.yml` inputs, all optional; the defaults keep the current behavior:
  - `mise` (boolean, default false). With true, `jdx/mise-action` (pinned to v5.6.0) installs everything in the
    `mise.toml` of `working-directory` after checkout and before bun is set up.
  - `fetch-depth` (number, default 1), passed to `actions/checkout`. 0 fetches the full history.
  - `after-check` (string, default empty). Newline-separated commands run after `bun run check` in one step
    (`bash -euo pipefail`). Skipped when the tree was already tested and when empty.
  - `failure-artifact` (string, default empty). A path glob uploaded with `actions/upload-artifact` (v7.0.2) as
    `ts-failure-<working directory>-<run attempt>` (`/` and `.` become `-`) for 7 days when the job fails. The glob is resolved from the repository root; no matching file is not an error.
- Fixture `fixtures/ts-inputs` and the self-test job `ts fixture, inputs` for `mise`, `fetch-depth` and `after-check`.
  `failure-artifact` is passed there but its upload is not self-tested.

## v1.1.1 - 2026-12-10

### Added

- `ignorePaths` in `renovate/default.json`: the `config:recommended` defaults (`**/node_modules/**`,
  `**/bower_components/**`, `**/vendor/**`, `**/examples/**`, `**/__tests__/**`, `**/test/**`, `**/tests/**`,
  `**/__fixtures__/**`) plus `**/vendors/**`, so Renovate does not scan a `vendors/` tree. A repository that sets its
  own `ignorePaths` replaces this list instead of extending it, so it must repeat these entries.

## v1.1.0

### Added

- `sparse-checkout` input (optional string, default empty) on `ts.yml`, `rust.yml`, `flutter.yml` and `swift.yml`.
  Newline-separated gitignore-style patterns, e.g. `/*` and `!/vendors/`. It is passed to every `actions/checkout`
  step with `sparse-checkout-cone-mode: false`; with a value, `actions/checkout` makes the clone partial
  (`blob:none`). Empty keeps the whole-repository checkout. `skip-tested-tree` hashes the commit's git tree object,
  not working files, so it behaves the same with a sparse checkout.
- A step before each checkout removes `.git/info/sparse-checkout` left by an earlier run, so a runner that reuses its
  workspace applies only this run's patterns.

## v1.0.0

- First release: reusable workflows `rust.yml`, `ts.yml`, `flutter.yml`, `swift.yml`, composite actions and the
  Renovate preset.
