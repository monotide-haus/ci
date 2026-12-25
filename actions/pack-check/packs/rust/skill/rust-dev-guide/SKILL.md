# rust

| ID | 규칙 |
| --- | --- |
| LINT-1 | lint 수준은 설정에 둔다. |
| LINT-2 | 코드에 `#![deny(...)]`를 넣지 않는다. |
| LINT-3 | `clippy.toml`에 `disallowed-methods`로 `core::iter::Iterator::for_each`·`try_for_each`를 막고 |
| LINT-4 | CI가 `cargo clippy --workspace --all-targets --locked -- -D warnings`(루트가 가상 매니페스트면 `--workspace` 생략 가능)를 돌린다. |
| LINT-5 | 툴체인 버전의 정본은 `rust-toolchain.toml`의 `channel`(정확한 버전) 하나다 |
| SIDE-1 | 부수효과는 `for`. |
| DEP-1 | `deny.toml` 최소 설정: |
| DEP-3 | `Cargo.lock`을 커밋하고 CI의 모든 cargo 호출은 `--locked`. |
| DEP-4 | 모든 서드파티 의존과 내부 크레이트의 버전을 루트 `[workspace.dependencies]` 한 곳에 적고, 멤버 `Cargo.toml`은 `dep.workspace = true`만 둔다 |
| DEP-5 | `renovate.json`은 `github>monotide-haus/ci//renovate/default`를 `extends`하고 그 레포에만 있는 묶음만 더한다 |
| PLAT-1 | OS별 코드는 플랫폼 모듈 하나에. |
| ARCH-1 | 크레이트 계층과 의존 방향은 `.agent-packs.yaml`의 `packs.rust.config.layers`에 적고 pack-rust가 검사한다 |
| ARCH-2 | 비테스트·비생성 `.rs` 소스 파일은 설정된 줄 수 상한(기본 1,500줄)과 수축 래칫을 지킨다(`pack-rust:max-file-lines`). |
| CI-1 | Rust 검사 job은 `monotide-haus/ci`의 `rust.yml`을 커밋 SHA로 부른다. |
| TEST-2 | 테스트 파일과 이름은 동작으로 짓고, 소스 텍스트나 설정 파일을 읽는 테스트를 두지 않는다 |
