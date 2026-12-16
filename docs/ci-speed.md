# PR CI Speed and Fast-Tooling Standard

Every repository calling `monotide-haus/ci` follows one PR CI budget and one fast-tooling baseline to minimize runner queue wait and wall time.

## 1. PR Wall-Time Budget

- **Default budget**: **<= 2 minutes** wall time per PR check run.
- **Documented exception (<= 4 minutes)**: allowed **only** when a repository runs PR-specific checks that would catch regressions too late if deferred to `main` (e.g. UI/browser rendering, SSR, cross-platform builds). State the exact checks and rationale in a header comment at the top of the workflow file and in the PR description.
- **No duplicate or redundant runs**:
  - Declare top-level `concurrency` with `cancel-in-progress: ${{ github.event_name == 'pull_request' }}` on every non-reusable workflow.
  - Restrict `push:` to `branches: [main]` (never bare `push:` alongside `pull_request:`).
  - Avoid splitting multi-second checks into separate jobs that each consume a runner slot and checkout overhead.
  - Scope PR checks to changed paths (`ts.yml` `changed-paths`, `rust.yml` `affected-crates` + `affected-extra-paths`, `fetch-filter: blob:none`).
  - Keep release-only artifacts (multi-target native builds, deep conformance suites, container publishes) on `main` / `release/*` / `workflow_dispatch`.

## 2. Fast TypeScript & Bun Baseline

Verified on a 25-tsconfig TypeScript monorepo (arm64, Bun 1.4.5, 25/25 projects 0 errors):

| Mode | Concurrency | Wall time | Notes |
| --- | --- | --- | --- |
| `tsc` 7.0.2 + `@effect/tsgo` 0.74.3 | sequential (`c=1`) | 174.33s | Baseline |
| `tsc` 7.0.2 + `@effect/tsgo` 0.74.3 | parallel (`c=8`) | 25.78s | Baseline parallel |
| `tsc` 7.1.1-rc + `@effect/tsgo` 0.78.0 | parallel (`c=8`) | 8.40s | Emits Effect diagnostics (`TS377001`) |
| `tsc` 7.1.1-rc + `@effect/tsgo` 0.78.0 | parallel (`c=16`) | 6.99s | Emits Effect diagnostics (`TS377001`) |
| `bun check --no-script` (Bun 1.4.5) | sequential (`c=1`) | 6.13s | Standard TS errors only (skips `@effect/tsgo` plugin diagnostics) |
| `bun check --no-script` (Bun 1.4.5) | parallel (`c=8`) | 3.81s | Fastest for non-Effect TS repositories |

### Tooling Rules

- **Runtime & types**: pin `packageManager: "bun@1.4.5"` and `@types/bun: "^1.4.5"` in the root `package.json` catalog.
- **TypeScript & typechecker**:
  - Pin the latest compatible `typescript` (`7.1.1-rc` when all repository tools pass; keep `7.0.2` only when an upstream tool blocks `7.1.1-rc`, never dual-path via a `typescript@6` alias).
  - **Effect repositories** (`@effect/tsgo`): run parallel `tsc` with `typescript@7.1.1-rc` + `@effect/tsgo@^0.78.0`. Because `@effect/tsgo@0.78.0` patches `oxlint` `1.96.0`–`1.97.0`, pin `vite-plus@1.10.0` (or `oxlint@1.97.0`) until `@effect/tsgo` adds `oxlint@1.98.0`. Remove legacy `@effect/language-service` devDependencies.
  - **Non-Effect TS repositories**: prefer `bun check --no-script` alongside `typescript@7.1.1-rc` and `oxlint`/`oxfmt` (or `vite-plus@1.11.0`).
- **Tests**: default to `bun test` (parallel by default). Document any exception (e.g. browser-mode `vitest`) at the top of the workflow file.

### Upstream Tool Compatibility Probes (`typescript@7.1.1-rc`)

| Tool | Tested version | Result on `typescript@7.1.1-rc` | Notes |
| --- | --- | --- | --- |
| `@effect/tsgo` | `0.78.0` | PASS (`patch --typescript`, `TS377001` verified) | `patch --oxlint` supports `1.96.0`–`1.97.0` (`vite-plus@1.10.0`) |
| `tsdown` + `rolldown-plugin-dts` | `0.23.10` + `0.31.2` | PASS (`tsdown --dts`, 735ms) | Uses TypeScript Go emit (`sxzz/rolldown-plugin-dts#290`) |
| `drizzle-kit` | `0.31.11` & `1.0.0-beta.22` | PASS (`drizzle-kit generate`) | Both stable and beta generate migrations cleanly |
