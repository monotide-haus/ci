# rust

| ID | 규칙 |
| --- | --- |
| LINT-1 | lint 수준은 설정에 둔다. |
| LINT-2 | 코드에 `#![deny(...)]`를 넣지 않는다. |
| LINT-3 | `clippy.toml`에 `disallowed-methods`로 `core::iter::Iterator::for_each`·`try_for_each`를 막고, 테스트 허용(`allow-unwrap-in-tests` 등, 켠 lint에 맞춰)을 둔다. crate별 `clippy.toml`이 있으면 clippy는 가장 가까운 파일만 읽으므로 워크스페이스 항목을 모두 반복한다. |
| LINT-4 | CI가 `cargo clippy --workspace --all-targets --locked -- -D warnings`(루트가 가상 매니페스트면 `--workspace` 생략 가능)를 돌린다. |
| LINT-5 | 툴체인 버전의 정본은 `rust-toolchain.toml`의 `channel`(정확한 버전) 하나다(toolchain/single-source-file 적용). `[workspace.package] rust-version`과 CI 이미지·Dockerfile의 버전은 손으로 맞추지 않고 `.agent-packs.yaml`의 `packs.rust.config.toolchainFiles`에 등록하며, `pack-rust:toolchain-pinned`가 그 값들이 `channel`과 같은지 대조한다. 올리는 PR은 `channel`을 바꾸고 `toolchainFiles`의 등록 파일을 검사가 통과하도록 고치며, 그 PR에서 lint 목록을 다시 확인한다. |
| SIDE-1 | 부수효과는 `for`. `for_each`/`try_for_each`는 쓰지 않는다(LINT-3이 막는다). |
| DEP-1 | `deny.toml` 최소 설정: `[advisories]`(cargo-deny 0.22부터 `unmaintained` 기본 범위가 `workspace`로 줄었으므로 전이 의존성까지 보려면 `unmaintained = "all"`을 명시하고, 무시하는 advisory는 id와 이유를 함께 적는다), `[licenses]` allow 목록(예외는 crate 단위 `[[licenses.exceptions]]`), `[sources]` `unknown-registry = "deny"`·`unknown-git = "deny"`(허용 git은 명시), `[bans]` `wildcards = "deny"`. 출발점은 `reference/deny.toml`. |
| DEP-3 | `Cargo.lock`을 커밋하고 CI의 모든 cargo 호출은 `--locked`. |
| DEP-4 | 모든 서드파티 의존과 내부 크레이트의 버전을 루트 `[workspace.dependencies]` 한 곳에 적고, 멤버 `Cargo.toml`은 `dep.workspace = true`만 둔다 |
| DEP-5 | `renovate.json`은 `github>monotide-haus/ci//renovate/default`를 `extends`하고 그 레포에만 있는 묶음만 더한다 |
| PLAT-1 | OS별 코드는 플랫폼 모듈 하나에. |
| ARCH-1 | 크레이트 계층과 의존 방향은 `.agent-packs.yaml`의 `packs.rust.config.layers`에 적고 pack-rust가 검사한다 |
| ARCH-2 | 비테스트·비생성 `.rs` 소스 파일은 설정된 줄 수 상한(기본 1,500줄)과 수축 래칫을 지킨다(`pack-rust:max-file-lines`). |
| CI-1 | Rust 검사 job은 `monotide-haus/ci`의 `rust.yml`을 커밋 SHA로 부른다. |
| TEST-2 | 테스트 파일과 이름은 동작으로 짓고, 소스 텍스트나 설정 파일을 읽는 테스트를 두지 않는다. 리뷰 라운드, 날짜, 작업 순서로 이름 짓지 않는다(`pack-rust:test-names`). 구조·설정 규칙은 pack-rust 검사(ARCH-1, LINT-1)로 옮긴다. 겪은 버그나 사용자가 알아챌 동작 하나를 지키는 테스트만 남긴다(testing/one-bug-or-behavior-per-test). |
