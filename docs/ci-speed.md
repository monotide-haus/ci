# PR CI Speed and Fast-Tooling Standard

Every repository calling `monotide-haus/ci` follows one PR CI budget and one fast-tooling baseline.

## 1. PR Wall-Time Budget

An ordinary pull request's CI ends within **5 minutes**. A release pull request may take longer.

CI runs when the pull request is ready, and not before:

- **One pull request per release or deploy.** Collect the work on one branch and open the pull request when everything is in, or keep it a draft until then.
- **No run for a draft**, and no push-triggered run on the branch that collects the work.
- **A new commit cancels the older run.** Declare top-level `concurrency` with `cancel-in-progress: ${{ github.event_name == 'pull_request' }}` on every non-reusable workflow.
- Restrict `push:` to `branches: [main]` (never a bare `push:` alongside `pull_request:`).

```yaml
on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]
  push:
    branches: [main]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  check:
    if: github.event_name != 'pull_request' || !github.event.pull_request.draft
```

Keep `ready_for_review` in `types`. Without it, marking a draft as ready starts no run, and the skipped job counts as a passed required check, so the pull request can merge untested. With several jobs, put the draft condition on each one, including a job with `if: always()` that collects results.

## 2. Make a Slow Run Faster

In this order:

1. **Drop repeated work.** The same tree checked twice, the same build in several jobs, a compiler started for every test, real waiting in unit tests. The shared workflows already skip a `main` commit whose tree a pull request passed (`skip-tested-tree`). Unit tests move an injected clock (Effect: `TestClock`) instead of sleeping.
2. **Check only what the change touches**: `rust.yml` `affected-crates` with `affected-extra-paths`, `ts.yml` `changed-paths`, and `fetch-filter: blob:none` where history is needed.
3. **Split with what the tool has** before writing a splitter:
   - `bun test` runs test files one after another unless it is given `--parallel=<n>`: `n` worker processes, `--isolate` implied, `n` defaulting to the CPU core count. `--shard=<i>/<n>` splits the files across jobs, and `--timings=<json>` balances the shards by file duration (`bun test --help`, Bun 1.4.5).
   - `rust.yml` `nextest-partitions` splits `cargo nextest` across jobs. Each job compiles the tests again, so turn on `affected-crates` first and use partitions only when compilation is short.

   Write the number into the workflow. Choose it from the CPU the runner guarantees, not only from its limit.

The pull request path holds one entry: format, lint, type check, fast tests. Browser audits, device tests, image builds and release-only artifacts (multi-target native builds, deep conformance suites, container publishes) run behind a path filter or a label, on `main` / `release/*`, or through `workflow_dispatch`. Do not split checks that take seconds into separate jobs: each job pays for a runner slot and a checkout.

## 3. Fast TypeScript & Bun Baseline

Measured on 2026-12-17 on a 25-project TypeScript monorepo (arm64, Bun 1.4.5, 25/25 projects with 0 errors), recorded in [monotide-haus/atip#176](https://github.com/monotide-haus/atip/issues/176):

| Mode | Concurrency | Wall time | Notes |
| --- | --- | --- | --- |
| `tsc` 7.0.2 + `@effect/tsgo` 0.74.3 | sequential (`c=1`) | 174.33s | Baseline |
| `tsc` 7.0.2 + `@effect/tsgo` 0.74.3 | parallel (`c=8`) | 25.78s | Baseline parallel |
| `tsc` 7.1.1-rc + `@effect/tsgo` 0.78.0 | parallel (`c=8`) | 8.40s | Emits Effect diagnostics (`TS377001`) |
| `tsc` 7.1.1-rc + `@effect/tsgo` 0.78.0 | parallel (`c=16`) | 6.99s | Emits Effect diagnostics (`TS377001`) |
| `bun check --no-script` (Bun 1.4.5) | sequential (`c=1`) | 6.13s | Standard TS errors only (skips `@effect/tsgo` plugin diagnostics) |
| `bun check --no-script` (Bun 1.4.5) | parallel (`c=8`) | 3.81s | Fastest for non-Effect TS repositories |

The table compares compilers. Its parallel rows start several processes at once, which the type check rule below does not allow.

### Tooling Rules

- **Runtime & types**: pin `packageManager: "bun@1.5.0"` and `@types/bun: "^1.5.0"` in the root `package.json` catalog.
- **TypeScript**: pin the newest `typescript` that every tool of the repository passes. Never keep a second path through a `typescript@6` alias.
- **Effect repositories**: `@effect/tsgo` 0.79.0, with a TypeScript and an Oxlint version that [its release supports](https://www.npmjs.com/package/@effect/tsgo/v/0.79.0): TypeScript 7.0.2, 7.1.0-beta, 7.1.1-rc or 7.1.2, Oxlint 1.97.0 or 1.98.0 (`vite-plus` 1.10.0 ships Oxlint 1.97.0, 1.11 ships 1.98.0). Effect 4.2 needs `@effect/tsgo` 0.77.1 or newer. Remove legacy `@effect/language-service` devDependencies.
- **Type check in Effect repositories**: one `effect-tsgo tsc` call over one `tsconfig` that includes every package. Packages that cannot share one (different `lib` or `types`) run one after another with `&&`. Do not run type check processes in parallel: each one reads and checks the same dependency types again.
- **Non-Effect TS repositories**: prefer `bun check --no-script` alongside `typescript` and `oxlint`/`oxfmt` (or `vite-plus`).
- **Tests**: default to `bun test`. Document any exception (e.g. browser-mode `vitest`) at the top of the workflow file.

### Upstream Tool Compatibility Probes

| Tool | Tested version | TypeScript | Result | Notes |
| --- | --- | --- | --- | --- |
| `@effect/tsgo` | `0.79.0` | `7.0.2` | PASS (`effect-tsgo tsc` reports Effect diagnostics, with `effect` 4.2.1, 2026-12-23) | `patch` and 7.1.x not probed with this release |
| `tsdown` + `rolldown-plugin-dts` | `0.23.10` + `0.31.2` | `7.1.1-rc` | PASS (`tsdown --dts`, 735ms) | Uses TypeScript Go emit (`sxzz/rolldown-plugin-dts#290`) |
| `drizzle-kit` | `0.31.11` & `1.0.0-beta.22` | `7.1.1-rc` | PASS (`drizzle-kit generate`) | Both stable and beta generate migrations cleanly |
