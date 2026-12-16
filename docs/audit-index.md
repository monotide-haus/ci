# Public Repository Audit & CI Index

Canonical tracking lives in each repository's GitHub issues (`interop-audit`, `ci-speed`, `toolchain-unify`). This document indexes the public `monotide-haus/*` repositories only.

## 1. Self-Containment, Contracts & Standards (`interop-audit`)

| Repository | Issue | Category | Paths | Summary |
| --- | --- | --- | --- | --- |
| `monotide-haus/ci` | [#20](https://github.com/monotide-haus/ci/issues/20) | 1 | `CODEOWNERS:1` | Remove private-org team handle from public `CODEOWNERS` |
| `monotide-haus/ci` | [#21](https://github.com/monotide-haus/ci/issues/21) | 1 | `renovate/default.json:80,82,105` | Split private package-scope rules out of public Renovate preset |
| `monotide-haus/atip` | [#177](https://github.com/monotide-haus/atip/issues/177) | 1 | `scripts/status.ts:208`, `README.md:289` | Replace legacy npm scope reference with `@monotide/canon` |
| `monotide-haus/canon` | [#268](https://github.com/monotide-haus/canon/issues/268) | 1 | `crates/canon-cli/src/cli/brief.rs:82`, `docs/cli/canon.cli.json`, `approval_relay.rs:3`, `delegation.rs:13` | Replace org-specific ticket and project examples in public CLI/tests |
| `monotide-haus/canon` | [#269](https://github.com/monotide-haus/canon/issues/269) | 2 | `crates/canon-cli/tests/atip_check.rs:9`, `docs/research/vendor-audits/*` | Update legacy `atip` URL and remove external private paths in research notes |

## 2. PR CI Speed & Runner Queue (`ci-speed`)

| Repository | Issue | Budget (`2m`/`4m` + rationale) | 24h runs (PR) | Jobs/run | 24h runner min | 24h queue min (max) | Status / PR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `monotide-haus/ci` | [#22](https://github.com/monotide-haus/ci/issues/22) | `2m` (default; fixture self-test) | 12 (5) | 8.0 | 104.4m | 5.0m (8s) | `rust.yml` [#19](https://github.com/monotide-haus/ci/pull/19) merged (`db5767aa`); `ts.yml` fast-unify PR |
| `monotide-haus/atip` | — | `2m` (default; last PR 87s) | 36 (13) | 4.5 | 212.4m | 9.0m (8s) | Under 2m; `publish-*.yml` concurrency follow-up |
| `monotide-haus/canon` | [#270](https://github.com/monotide-haus/canon/issues/270) | `2m` (default; main keeps deep L2 + offline) | 40 (30) | 4.7 | 144.4m | 10.4m (10s) | PR [#265](https://github.com/monotide-haus/canon/pull/265) (`Test` 17m45s -> 1m46s) |

## 3. Toolchain Unification (`toolchain-unify`)

| Repository | Issue | Selected pins | Typechecker | Rationale |
| --- | --- | --- | --- | --- |
| `monotide-haus/atip` | [#176](https://github.com/monotide-haus/atip/issues/176) | `bun@1.4.5`, `@types/bun@^1.4.5`, `typescript@7.1.1-rc`, `@effect/tsgo@^0.78.0`, `oxlint@1.97.0`, `oxfmt@^0.83.0` | Parallel `tsc` (`7.1.1-rc` + `@effect/tsgo`) | Preserves Effect diagnostics; `oxlint@1.97.0` matches `@effect/tsgo@0.78.0` |
| `monotide-haus/canon` | [#267](https://github.com/monotide-haus/canon/issues/267) | `bun@1.4.5`, `@types/bun@^1.4.5`, `typescript@7.1.1-rc`, `oxlint@^1.98.0`, `oxfmt@^0.83.0`, `bun test` (replace 6 `vitest` files) | `bun check --no-script` | No `@effect/tsgo`; `bun check` + `bun test` fastest |
