# monotide-haus/ci

Rust, TypeScript, Flutter, Swift 저장소의 검사 CI다. 저장소마다 같은 단계를 다시 쓰지 않도록 재사용 workflow와 composite action, Renovate preset을 한곳에 둔다.

이 저장소는 공개 저장소다. 어느 org나 계정의 저장소든 부를 수 있다. 호스트 이름, 러너 라벨, 경로, 비밀은 이 저장소에 없다. 환경마다 다른 값은 러너 이미지의 환경 변수와 호출하는 쪽의 입력으로 받는다.

## 구성

| 경로 | 내용 |
|---|---|
| `.github/workflows/rust.yml` | 툴체인 확인, `cargo fmt`, `clippy`, `cargo deny`, `nextest`, doc test, 캐시 통계 |
| `.github/workflows/ts.yml` | bun 버전 확인, `bun install --frozen-lockfile`, 설치된 판이 `peerDependencies`의 범위 안인지 확인, `bun run check` |
| `.github/workflows/flutter.yml` | Flutter 버전 확인, `pub get --enforce-lockfile`, 코드 생성 차이 확인, `dart format`, `flutter analyze`, `flutter test` |
| `.github/workflows/swift.yml` | Xcode 선택과 확인, `swift format lint`, `swift build`, `swift test`, 선택적 `xcodebuild build` |
| `.github/workflows/seeds.yml` | `bun install --frozen-lockfile`, 팩마다 `pack-<이름> seed`. 씨앗에 잠잠한 검사가 있으면 job이 실패하고 저장소의 이슈 하나에 그 이름을 적는다 (아래 「씨앗」) |
| `actions/setup-rust` | `rust-toolchain.toml`의 `channel` 설치와 `rustc --version` 일치 확인 |
| `actions/rust-cache` | `cache: node`는 sccache, `cache: github`는 `Swatinem/rust-cache`. `stats: true`로 다시 부르면 `sccache --show-stats`를 남긴다 |
| `actions/setup-bun` | `packageManager`의 bun 버전을 러너의 bun과 비교하고, 다르면 `oven-sh/setup-bun`으로 설치한다. Linux 러너에 `PKG_CACHE_DL_URL`이 있으면 그 캐시에서 받는다 |
| `actions/setup-flutter` | `mise.toml`의 Flutter를 확인하고, 없으면 `subosito/flutter-action`으로 설치한다 |
| `actions/buildkit` | 공유 BuildKit 데몬을 키로 고르고 `docker buildx`를 연결한다 |
| `actions/skip-tested-tree` | PR에서 통과한 트리와 같은 main 커밋이면 검사를 건너뛴다 |
| `actions/pack-check` | 함께 커밋한 팩 검사를 돌린다. 토큰과 비공개 레지스트리를 쓰지 않는다 |
| `actions/declared-packs` | `.agent-packs.yaml`에 선언한 팩이 PR/push CI나 `scripts.check`에서 선언 버전 이상으로 도는지와, 로컬 `tsconfig.base.json` 사본이 설치된 `effect-ts` 팩의 규칙을 떨어뜨리지 않았는지 검사한다 |
| `actions/structure-delta` | 큰 PR이 저장소의 구조의 수를 어떻게 바꾸는지 PR 댓글과 job summary에 보인다(아래 「구조의 수」) |
| `renovate/default.json` | 공용 Renovate preset |
| `renovate/automerge-0x-minor.json` | CI 테스트가 완비된 저장소용 `0.x` minor 자동 머지 opt-in preset |
| `fixtures/` | 자체 검사용 최소 프로젝트(Rust, TypeScript, Flutter, Swift, 씨앗)와 `structure-delta`의 표 fixture |
| `scripts/check-policy.sh` | 이 저장소가 스스로 지키는 규칙(SHA 고정, `runs-on` 기본값 없음, `timeout-minutes`, `permissions`) 검사 |

검사 workflow 넷(`rust.yml`, `ts.yml`, `flutter.yml`, `swift.yml`)의 첫 단계는 `skip-tested-tree`다. main push에서 같은 트리가 PR에서 이미 통과했으면 나머지를 건너뛰고, PR 실행이 끝까지 통과하면 그 트리를 기록한다.

## 호출

```yaml
jobs:
  rust:
    uses: monotide-haus/ci/.github/workflows/rust.yml@<커밋 SHA>   # 태그나 브랜치 금지
    with:
      runs-on: '["<러너 라벨>"]'   # JSON 배열 문자열. 기본값이 없다
      cache: node                  # node: 러너의 노드 캐시 / github: GitHub Actions 캐시
    secrets:
      NPM_TOKEN: ${{ secrets.NPM_TOKEN }}   # 필요한 비밀만 이름으로. `secrets: inherit` 금지
```

- **SHA 고정**: `@<커밋 SHA>`는 40자 전체 커밋 SHA다. Renovate preset(`renovate/default.json`)이 `monotide-haus/ci` 호출을 digest로 추적해 SHA를 올린다.
- **러너 라벨**: `runs-on`은 호출하는 저장소가 JSON 배열 문자열로 넘긴다. 예: GitHub-hosted는 `'["ubuntu-24.04"]'`, `'["macos-26"]'`. 이 저장소에는 라벨 기본값이 없다.
- **`cache`**: 필수이고 `node` 또는 `github`만 받는다. 다른 값은 job이 실패한다.
- **비밀**: workflow가 받는 비밀은 이름이 정해져 있다. 지금은 `ts.yml`과 `seeds.yml`의 `NPM_TOKEN`(비공개 npm scope용, 선택)뿐이다. 호출하는 쪽이 이름으로 넘긴다.
- **권한**: 호출하는 workflow(또는 job)는 `contents: read`와 `actions: read`를 허용해야 한다. `actions: read`는 `skip-tested-tree`가 PR 실행의 기록을 읽는 데 쓴다. `seeds.yml`은 `contents: read`와 `issues: write`를 받아야 한다. `issues: write`가 없으면 실행이 시작되지 않는다.
- **동시성**: workflow는 `concurrency`를 정하지 않는다. 호출하는 저장소가 PR에 `cancel-in-progress` 그룹을 둔다. 예는 `.github/workflows/self-test.yml`에 있다.

### 입력

| workflow | 입력 |
|---|---|
| `rust.yml` | `runs-on`, `cache`, `working-directory`(기본 `.`), `features`(clippy, nextest, doc test에 더할 feature 목록), `mise`(true/false, 기본 false. true면 checkout 뒤 Rust 설정 앞에서 `jdx/mise-action`이 `working-directory`의 `mise.toml`에 적힌 도구를 모두 설치. 시험에 DB CLI 같은 시스템 도구가 필요한 저장소가 쓴다), `affected-crates`(true/false, 기본 false. true면 `pull_request`에서 `git diff`와 `cargo metadata` 역의존 그래프로 영향받는 crate만 clippy, nextest, doc test에 넘긴다. crate 디렉터리에 매핑되지 않는 파일, 워크스페이스 공용 파일, `.github/workflows/**`가 바뀌었거나 `push` 이벤트면 전체 `--workspace`를 돌린다), `affected-extra-paths`(기본 비어 있음. 줄바꿈으로 구분한 `<glob>=<crate>` 규칙으로 crate 밖의 문서·픽스처 경로를 특정 crate에 매핑), `nextest-partitions`(정수, 기본 1. 1이면 단일 `rust` job으로 돌고, 0이면 nextest를 돌지 않고 부르는 쪽의 job이 시험을 모두 돌며, 2 이상이면 `rust` job은 fmt·clippy·deny·doc test만 한 번 실행하고 `nextest`를 `--partition hash:i/N` matrix 샤드로 병렬 분산한다) |
| `ts.yml` | `runs-on`, `cache`, `working-directory`(기본 `.`), `mise`(true/false, 기본 false. true면 checkout 뒤 bun 설정 앞에서 `jdx/mise-action`이 `working-directory`의 `mise.toml`에 적힌 도구를 모두 설치), `fetch-depth`(숫자, 기본 2. `actions/checkout`에 넘긴다. 0은 전체 history), `fetch-filter`(기본 비어 있음. 예: `blob:none`. `fetch-depth: 0`과 함께 쓰면 과거 파일 blob 없이 커밋 그래프만 받아 체크아웃 시간을 줄인다), `changed-paths`(기본 비어 있음. 줄바꿈으로 구분한 확장 정규식. `pull_request`에서 바뀐 파일 중 일치 항목이 없으면 `bun install`과 `bun run check`를 건너뛴다. `push`·`workflow_dispatch` 또는 base diff 불가 시 항상 실행), `after-check`(기본 비어 있음. 줄바꿈으로 구분한 명령을 `bun run check` 뒤 한 단계에서 `bash -euo pipefail`로 실행. 이미 검사한 트리면 건너뛴다), `failure-artifact`(기본 비어 있음. 경로 glob. 값이 있고 job이 실패하면 저장소 루트 기준으로 찾아 `ts-failure-<working-directory>-<실행 시도 번호>` artifact(`/`와 `.`은 `-`로 바뀐다)로 7일 보관하며, 일치하는 파일이 없어도 오류로 치지 않는다), `declared-packs-mode`(`fail` 또는 `warn`, 기본 `fail`. `bun install` 직후 `.agent-packs.yaml`에 선언한 검사 팩이 PR/push CI나 `scripts.check`에서 선언 버전 이상으로 도는지, 로컬 `tsconfig.base.json` 사본이 설치된 `effect-ts` 팩의 규칙을 누락·완화하지 않았는지 검증한다) |
| `flutter.yml` | `runs-on`, `cache`, `working-directory`(기본 `.`), `codegen`(true/false, 기본 false) |
| `swift.yml` | `runs-on`, `cache`, `package-path`(기본 `.`), `xcodebuild-scheme`(기본 비어 있음. 값이 있으면 XcodeGen으로 생성한 뒤 `xcodebuild build`), `xcodebuild-destination`(기본 `generic/platform=iOS Simulator`) |
| `seeds.yml` | `runs-on`, `cache`, `working-directory`(기본 `.`), `packs`(기본 `effect-ts`. 공백이나 줄바꿈으로 구분한 팩 이름. 저마다 `pack-<이름> seed`를 돌린다), `scope`(기본 비어 있음. 팩을 의존성으로 설치하지 않는 저장소의 npm scope. 적으면 `.agent-packs.yaml`의 버전으로 `bunx <scope>/pack-<이름>@<버전>`을 돌리고, 비어 있으면 설치된 것만 돌리고 내려받지 않는다), `registry`(기본 비어 있음. `scope`와 함께 `bunx --registry`에 넘긴다), `public`(true/false, 기본 false. true면 이 workflow의 커밋에 있는 `actions/pack-check`의 공개 판으로 `seed`를 돌린다. `scope`와 같이 쓰지 않는다), `timeout-minutes`(숫자, 기본 30. 씨앗 단계의 시간), `labels`(기본 비어 있음. 이슈를 열 때 붙일 라벨, 쉼표로 구분), `report-only`(true/false, 기본 false. true면 출력과 job 요약만 남기고, job을 실패시키지 않으며 이슈를 건드리지 않는다). 출력 `silent` |
| 모든 workflow | `sparse-checkout`(기본 비어 있음. 줄바꿈으로 구분한 gitignore 방식 패턴, 예: `/*`와 `!/vendors/`. 생략하면 저장소 전체를 받는다) |

workflow가 읽는 설정 파일은 모두 `working-directory`(Swift는 `package-path`) 안에 있다.

| 파일 | 쓰는 곳 |
|---|---|
| `rust-toolchain.toml` | `rust.yml`: 툴체인 `channel` |
| `package.json`의 `packageManager` | `ts.yml`, `seeds.yml`: bun 버전 |
| `.agent-packs.yaml` | `seeds.yml`: 팩의 설정(`config.seed`)과, `scope`를 적었으면 버전 |
| `mise.toml`의 `[tools] flutter` | `flutter.yml`: Flutter 버전 |
| `.xcode-version` | `swift.yml`: Xcode 버전 |

`mise` 입력의 fixture는 `fixtures/ts-inputs`(`just`를 `mise.toml`로 설치하고 `after-check`에서 실행한다)와 `fixtures/rust`(`just`를 `mise.toml`로 설치하고 nextest 시험이 실행한다)다. `failure-artifact`는 경로만 넘기며 실패를 일부러 만들지 않으므로 업로드 자체는 자체 시험하지 않는다.

`sparse-checkout`은 모든 `actions/checkout`에 `sparse-checkout-cone-mode: false`와 함께 넘어간다. 값이 있으면 `actions/checkout`이 `blob:none`으로 부분 clone한다. 위 설정 파일이 모두 `working-directory`(Swift는 `package-path`) 안에 있으므로, 패턴은 그 디렉터리를 남기면 된다. 검사가 그 밖의 파일을 읽게 했다면 그 파일도 남긴다.

checkout 앞 단계가 이전 실행이 남긴 `.git/info/sparse-checkout`을 지운다. 작업 공간을 재사용하는 러너에서도 이번 실행의 패턴만 쓰인다.

`skip-tested-tree`는 파일이 아니라 커밋의 트리 객체(`git rev-parse HEAD^{tree}`)를 해시한다. 그래서 sparse 여부와 상관없이 저장소 전체 트리 기준으로 동작한다. 제외한 디렉터리만 바뀐 커밋도 새 트리로 보아 검사를 다시 돌린다. 건너뛰기를 놓칠 뿐 잘못 건너뛰지는 않는다.

### 러너가 제공하는 값

`cache: node`와 `buildkit`은 러너 이미지가 환경 변수로 값을 준다고 본다. 값이 없으면 job을 실패시킨다.

| 환경 변수 | 쓰는 곳 | 내용 |
|---|---|---|
| `SCCACHE_DIR` | `rust-cache` (`cache: node`) | 노드 로컬 sccache 디렉터리. `sccache`도 `PATH`에 있어야 한다. 없으면 러너 이미지 버그이므로 실패한다 |
| `BUILDKIT_ENDPOINTS` | `buildkit` | 공유 BuildKit 데몬 엔드포인트를 공백으로 구분한 목록 |
| `BUILDKIT_CLIENT_TLS_DIR` | `buildkit` | 클라이언트 인증서 디렉터리(`ca.crt`, `tls.crt`, `tls.key`) |

`buildkit`은 `key`(기본: `dockerfile` 입력, 기본값 `Dockerfile`)를 해시해 엔드포인트를 고른다. 같은 키는 항상 같은 데몬에 붙으므로 레이어 캐시를 다시 쓴다.

```yaml
- uses: monotide-haus/ci/actions/buildkit@<커밋 SHA>
  with:
    key: <이미지 이름>   # 생략하면 Dockerfile 경로
```

## 씨앗

`pack-<이름> seed`는 검사마다 일부러 어긴 파일을 저장소에 잠시 두고, 그 검사가 떨어지는지 본다. 아무것도 읽지 않는 검사는 모든 PR을 통과시키므로, 이것만 알려 준다. 심을 곳은 저장소의 `.agent-packs.yaml`에서 `packs.<이름>.config.seed`가 정한다. 설치한 팩(또는 `scope`로 받는 팩)의 `seed`를 돌린다. 비공개 레지스트리에 닿지 않는 공개 저장소는 `public: true`를 넘긴다. 그러면 이 workflow의 커밋에 있는 `actions/pack-check`의 공개 판으로 돌린다. 씨앗을 실은 공개 판은 `effect-ts`뿐이다. 공개 판에 없는 검사에는 씨앗도 없다.

`seed`를 돌리는 저장소에는 다음이 있어야 한다.

- `.agent-packs.yaml`의 `packs.effect-ts`: 팩 검사와 같은 `version`(`public: true`면 major가 같으면 된다)과 `config.seed.dirs`.
  켜진 검사의 씨앗이 놓일 자리마다 저장소의 폴더를 하나씩 적는다. 자리는 `backend`, `ports`, `entry`, `browser`, `tests`,
  `tools`, `workflows`, `workspace`, `root`(`.`)다. 씨앗이 쓰는 자리가 비어 있으면 2(`SEED_SCOPE_UNMAPPED`)로 멈춘다.
- `bun install --frozen-lockfile`로 설치되는 의존성. workflow가 먼저 설치하고, 검사는 거기 있는 `typescript`를 실행한다.

```yaml
name: Seeds
on:
  schedule:
    - cron: "41 18 * * *"   # 저장소마다 다른 분
  workflow_dispatch:
  pull_request:
    paths: [.agent-packs.yaml, package.json, bun.lock]   # 팩의 설정이나 버전이 바뀐 PR
permissions:
  contents: read
  issues: write
concurrency:
  group: seeds-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}
jobs:
  seeds:
    uses: monotide-haus/ci/.github/workflows/seeds.yml@<커밋 SHA>
    with:
      runs-on: '["<러너 라벨>"]'
      cache: node
```

- 잠잠한 검사(`fail`이나 `warn` 씨앗이 지나간 것)와 멀쩡한 파일을 지적한 검사가 있으면 job이 실패한다. 팩이 끝까지 돌지 못해도(설정의 자리가 비었음, 버전이 다름) 실패한다.
- 기본 브랜치의 실행(일정, 손으로 돌린 것)은 저장소에 이슈 하나를 열어 검사의 이름을 적고, 다음 실행이 고쳐 쓴다. 이름이 바뀌면 댓글을 남기고, 모두 다시 떨어지면 닫는다. PR의 실행은 이슈를 건드리지 않는다.
- `working-directory`를 달리해 두 번 부르면 이슈도 둘이다.
- `skip-tested-tree`를 쓰지 않는다. 같은 트리도 밤마다 다시 돌린다.
- 자체 시험은 `fixtures/seeds`의 흉내 낸 팩(검사 둘 가운데 하나가 씨앗이 없는 폴더를 읽는다)으로 `report-only` 실행을 하고, `silent`가 그 검사 하나인지 본다. 이슈를 여는 단계는 자체 시험하지 않는다.

## 팩 검사

```yaml
- uses: monotide-haus/ci/actions/setup-bun@<커밋 SHA>
  with:
    cache: github
- uses: monotide-haus/ci/actions/pack-check@<커밋 SHA>
  with:
    pack: stack-standard   # actions/pack-check/packs/ 아래의 이름
    root: .                # .agent-packs.yaml이 있는 디렉터리
```

| `pack` | 보는 것 | 더 필요한 것 |
|---|---|---|
| `stack-standard` | 매니페스트의 의존성, lint·포맷 도구 | 없음 |
| `writing` | Markdown 글의 문장 규칙과 `CHANGELOG.md` 형식 | 없음 |
| `rust` | Cargo workspace의 lint·deny·툴체인 설정, 코드 규칙, 크레이트 계층 | 공개 npm에서 `@ast-grep/cli`를 받는다. `config.layers`나 `config.clippy`를 적은 저장소는 Rust 툴체인 |
| `effect-ts` | Effect 코드의 규칙, 계층, `tsconfig`, 의존성 버전의 자리 | 공개 npm에서 `oxc-parser`를 받는다. **검사 대상 저장소의 `typescript`를 실행한다.** 그 저장소의 의존성(TypeScript 7 이상)을 먼저 설치하는 step |
| `docs` | `docs/`의 데이터 JSON, 스키마, 생성물, 인용 | 없음 |
| `cli-design` | 도구의 atip/2 CLI 카탈로그에 있는 동사, 옵션의 모양, 짧은 플래그, 값 이름의 어휘 | **검사 대상 저장소의 도구를 실행한다.** 그 도구를 먼저 빌드하거나 설치하는 step |

- `rust`와 `effect-ts`는 `bun.lock` 버전 2를 읽는 bun이 필요하다. 자체 시험은 Bun 1.5.0이다.
- `rust`는 검사 대상 저장소의 `.agent-packs.yaml`에 적힌 `config.clippy` 명령을 적힌 그대로 실행한다. 그 파일을 고치는 PR은 job에서
  아무 명령이나 돌릴 수 있다. fork의 PR을 `config.clippy`와 함께 검사하는 job에는 workflow가 secret을 주지 않아야 한다.
- `effect-ts`는 기본으로 `modules`, `packages`, `apps`만 읽는다. `src` 같은 다른 폴더는 `config.roots`에 적는다. 적으면 기본값을 대신한다. 읽은 코드가 하나도 없으면 2로 멈춘다. 공개 판에 없는 검사는 실행할 때마다 stderr에 적는다.
- `effect-ts`는 타입을 읽으려고 검사 대상 저장소의 `node_modules`에 있는 `typescript`를 불러와 실행한다. 의존성을 고치거나 `node_modules`를 커밋한 PR은 job에서
  아무 코드나 돌릴 수 있다. 이 검사를 fork의 PR에 돌리는 job에는 workflow가 secret도 쓰기 권한도 주지 않아야 하고 `pull_request_target`을 쓰지 않는다.
- `effect-ts`의 `tsconfig.base.json`, `tsconfig.compiler.json`, `vite-preset.js`는 저장소에 복사해 쓰는 파일이다. 검사는 lint를 돌리지 않으므로, lint 규칙은 저장소의 vite 설정이 `vite-preset.js`의 사본을 불러야 켜진다.
- `cli-design`은 `.agent-packs.yaml`의 `config.tool`을 적힌 그대로 실행한다(아래 「`cli-design`이 실행하는 것」).
- 각 팩의 `skill/`에는 그 검사가 지키는 규칙의 표와 검사가 읽는 설정 파일만 있다.
- `docs`는 문서 종류의 내장 스키마가 없어 데이터가 `$schema`로 가리키는 사본으로만 검증하고, 빠지는 규칙을 `check`마다 stderr에 적는다. 생성물(`<이름>.gen.md`)은 `bun <action>/packs/docs/dist/cli.js render --root <저장소>`로 다시 만든다. 영어로 쓰는 저장소는 `docs`의 `config`에 `language: en`을 적는다. 문서 데이터가 아닌 JSON은 `config.exclude`에 적는다.

- 종료 코드는 0(통과), 1(위반), 2(검사를 돌리지 못함)다.
- 저장소의 `.agent-packs.yaml`에는 `packs/<팩>/pack.json`의 `version`과 major가 같은 버전을 적는다. 같은 major의 다른 버전이면 도는 버전과 적은 버전을 stderr에 한 줄 적고 검사한다. major가 다르거나(0.x는 minor가 다르거나) 적은 값이 `x.y.z`가 아니면 2로 멈춘다.
- `packs/` 아래 파일은 빌드 결과물이다. 여기서 고치지 않는다. `pack.json`의 sha256과 다르면 2로 멈춘다.
- 팩의 의존성을 설치하지 못해도 2로 멈춘다. 검사 프로그램은 도는 동안 패키지를 내려받지 않는다.

### `cli-design`이 실행하는 것

- 저장소 루트에서 `config.tool`에 `schema --json`을 붙여 한 번, 거기 적힌 연산마다 `schema <연산> --json`을 붙여 한 번씩 실행한다. 한 번에
  8개까지 돌리고, 한 번의 실행은 60초를 넘기면 끊고 2로 멈춘다. 도구가 없거나 JSON을 내지 않아도 2다.
- 도구는 job의 환경 변수를 그대로 받는다. `config.unsetEnv`의 변수는 빼고 `config.env`를 더한다. 표준 입력은 닫혀 있다.
- 도구도 `.agent-packs.yaml`도 검사 대상 저장소의 파일이므로, 그것을 고치는 PR은 job에서 아무 명령이나 돌릴 수 있다. 이 검사를 fork의 PR에
  돌리는 job에는 workflow가 secret도 쓰기 권한도 주지 않아야 하고 `pull_request_target`을 쓰지 않는다.
- 이 action은 도구를 빌드하지 않는다. 호출하는 job이 먼저 만든다. `config.tool: ["target/debug/<이름>"]`이고 `rust-toolchain.toml`과 `Cargo.lock`을 커밋한
  Rust 저장소의 job은 이렇다.

```yaml
permissions:
  contents: read
jobs:
  cli-design:
    runs-on: ubuntu-26.04
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@<커밋 SHA>
        with:
          persist-credentials: false
      - uses: monotide-haus/ci/actions/setup-rust@<커밋 SHA>
      - uses: monotide-haus/ci/actions/setup-bun@<커밋 SHA>
        with:
          cache: github
          version: 1.5.0 # package.json의 packageManager로 bun을 고정한 저장소는 이 줄을 뺀다
      - run: cargo build --locked -p <도구의 패키지>
      - uses: monotide-haus/ci/actions/pack-check@<커밋 SHA>
        with:
          pack: cli-design
```

TypeScript 도구(`config.tool: ["bun", "<파일>"]`)는 `cargo` 대신 `bun install --frozen-lockfile`을 먼저 돌린다.

## 구조의 수

큰 PR이 저장소 구조의 수(받는 곳 없는 이벤트, 감싼 포트 같은 것)를 어떻게 바꾸는지 PR에 보인다. 수는 보이기만 한다. 수가 나빠져도 job은 실패하지 않는다.

PR이 파일을 `min-files`(기본 100)개 이상 바꾸거나, 더한 줄과 지운 줄이 합해 `min-lines`(기본 5000)줄 이상이면 큰 PR이다. 세는 일은 호출하는 저장소가 하고, action은 센 파일 둘을 받아 표를 쓴다. 파일의 모양은 다음과 같다. `of`는 선택이고 `better`는 `lower`나 `higher`다. 그 밖의 필드는 읽지 않는다.

```json
{"schema":"structure-counts/1","counts":[{"id":"events-unsubscribed","title":"받는 곳 없는 이벤트","count":109,"of":164,"better":"lower"}]}
```

| `mode` | 하는 일 |
|---|---|
| `size` | 세기 전에 부른다. output `large`(`true`/`false`)와, `true`일 때 셀 커밋 `before-sha`(머지 기준)와 `after-sha`(head)를 낸다. 한도 아래로 줄어든 PR도 댓글이 이미 있으면 `true`다 |
| `report`(기본) | `before-file`, `after-file`, `before-sha`, `after-sha`를 받아 PR 댓글 하나와 job summary에 표를 쓴다 |

두 mode 모두 `min-files`, `min-lines`, `github-token`(기본 `github.token`)을 받는다. 한도를 바꾸면 두 호출에 같이 적는다.

- 댓글은 숨은 표시 줄로 찾아 push마다 고친다. PR이 한도 아래로 줄어도 지우지 않고 지금 수로 고친다. 한도 아래이고 댓글이 없으면 아무것도 하지 않고 로그에 적는다.
- 파일이 없거나 읽지 못하면 그쪽을 「못 읽음」으로 쓰고 까닭을 적는다. 0으로 쓰지 않는다.
- 댓글을 쓸 수 없는 토큰(fork의 PR, `pull-requests: write` 없음)에서는 job summary에만 쓰고 notice를 하나 남긴다.
- action 자신의 실패는 warning이고 job은 성공한다. 세는 step은 호출하는 쪽의 것이므로 `continue-on-error: true`를 둔다.
- `pull_request`에서만 동작한다. `gh`와 `jq`가 필요하다.
- 댓글의 둘째 줄 `<!-- structure-delta/1 {…} -->`은 같은 수를 기계가 읽는 JSON 한 줄이다. `before`, `after`(커밋 SHA)와 `counts`(`id`, `title`, `better`, `before`, `after`)가 있다. `counts`의 `before`, `after`는 `{"count","of"}`이고 그쪽에 그 `id`가 없으면 `null`이다. 읽지 못한 쪽이 있으면 `"unread":{"before":"까닭"}`이 더 있다.

`<세는 명령>`은 체크아웃한 커밋의 `structure-counts/1` JSON을 표준 출력에 내는 호출하는 쪽의 명령이다(예: `<도구> counts --json`). 머지 기준 커밋의 수는 커밋 SHA를 키로 `actions/cache`에 둔다. PR 실행이 저장한 캐시는 그 PR만 읽으므로, main을 한 번만 세려면 main push에서 세어 저장한다(`count-main`). 캐시가 없으면 PR이 직접 센다. 키에 세는 도구의 버전을 넣어 도구가 바뀌면 다시 세게 한다.

```yaml
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.sha }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  count-main:
    if: github.event_name == 'push'
    runs-on: ubuntu-26.04
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@<커밋 SHA>
        with:
          persist-credentials: false
      - continue-on-error: true
        run: <세는 명령> > "$RUNNER_TEMP/before.tmp" && mv "$RUNNER_TEMP/before.tmp" "$RUNNER_TEMP/before.json"
      - uses: actions/cache/save@<커밋 SHA>
        with:
          path: ${{ runner.temp }}/before.json
          key: structure-counts-<도구 버전>-${{ github.sha }}

  structure:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-26.04
    timeout-minutes: 20
    permissions:
      contents: read
      pull-requests: write
    steps:
      - uses: monotide-haus/ci/actions/structure-delta@<커밋 SHA>
        id: size
        with:
          mode: size
      - if: steps.size.outputs.large == 'true'
        id: base
        uses: actions/cache@<커밋 SHA>
        with:
          path: ${{ runner.temp }}/before.json
          key: structure-counts-<도구 버전>-${{ steps.size.outputs.before-sha }}
      - if: steps.size.outputs.large == 'true' && steps.base.outputs.cache-hit != 'true'
        uses: actions/checkout@<커밋 SHA>
        with:
          ref: ${{ steps.size.outputs.before-sha }}
          path: before
          persist-credentials: false
      - if: steps.size.outputs.large == 'true' && steps.base.outputs.cache-hit != 'true'
        continue-on-error: true
        working-directory: before
        # 다 센 뒤에 옮긴다. 세다 만 파일은 캐시에 남지 않는다
        run: <세는 명령> > "$RUNNER_TEMP/before.tmp" && mv "$RUNNER_TEMP/before.tmp" "$RUNNER_TEMP/before.json"
      - if: steps.size.outputs.large == 'true'
        uses: actions/checkout@<커밋 SHA>
        with:
          ref: ${{ steps.size.outputs.after-sha }}
          path: after
          persist-credentials: false
      - if: steps.size.outputs.large == 'true'
        continue-on-error: true
        working-directory: after
        run: <세는 명령> > "$RUNNER_TEMP/after.json"
      - if: steps.size.outputs.large == 'true'
        uses: monotide-haus/ci/actions/structure-delta@<커밋 SHA>
        with:
          before-file: ${{ runner.temp }}/before.json
          after-file: ${{ runner.temp }}/after.json
          before-sha: ${{ steps.size.outputs.before-sha }}
          after-sha: ${{ steps.size.outputs.after-sha }}
```

## Renovate preset

`renovate/default.json`은 스택 표준 저장소가 `extends: ["github>monotide-haus/ci//renovate/default"]`로 불러 쓰는 공용 Renovate 설정이다.

- **야간 일괄 갱신과 주간 배치, 보안 즉시 반영**: 기본 `schedule`을 `* 1-6 * * *`(`Asia/Seoul` 01:00~06:59 KST)로 두어 낮 배포 시간대에 의존성 PR이 CI 줄을 서지 않게 한다. 사람 검토가 필요한 `0.x` minor·`major`와 lockfile maintenance는 월요일 새벽 주 1회(`* 1-6 * * 1`)로 묶어 주중 PR 적체와 CI 부하를 줄인다. 보안 취약점 수정은 `osvVulnerabilityAlerts: true`와 `vulnerabilityAlerts`(`schedule: ["at any time"]`, `minimumReleaseAge: null`, `groupName: null`, `prCreation: "immediate"`, `prConcurrentLimit: 0`, `prHourlyLimit: 0`)로 시간대·묶음·한도를 기다리지 않고 즉시 열린다.
- **비메이저 하루 한 PR과 자동 머지**: `"platformAutomerge": true`와 `"rebaseWhen": "conflicted"`를 켠다(적용 저장소는 GitHub 브랜치 보호 또는 규칙셋에 필수 상태 검사를 걸어야 실패한 CI의 자동 머지를 막을 수 있다). `>=1.0`의 minor·patch·pin·pinDigest·digest, `0.x`의 patch·pin·pinDigest·digest, `@monotide/canon`의 minor·patch(`>=0.63.0`)는 `all non-major dependencies` 한 PR로 묶어 CI 통과 뒤 자동 머지한다(`@monotide/canon`은 `<0.63.0` 참조가 남아 있으면 같은 묶음에서 자동 머지만 보류한다). SemVer상 깨질 수 있는 `0.x` minor는 주 1회 `0.x minor dependencies`(`automerge: false`, `* 1-6 * * 1`)로 분리해 안전 묶음의 자동 머지를 막지 않는다. `major`는 주 1회(`* 1-6 * * 1`)만 열며 절대로 자동 머지하지 않는다(`automerge: false`). 타입체크·통합 테스트와 필수 상태 검사가 완비된 저장소는 `extends`에 `"github>monotide-haus/ci//renovate/automerge-0x-minor"`를 덧붙여 CI 통과 `0.x` minor만 자동 머지로 opt-in할 수 있다(이 경우 `@effect/tsgo` 같은 `0.x` 툴체인도 포함되며, `major`는 수동 검토를 유지하고 저장소별 `packageRules`의 `automerge: false` 예외가 우선한다). `typescript toolchain`(`@effect/tsgo` `0.x`와 TypeScript·Oxlint `>=1.0`)은 호환성과 일정 정합을 위해 월요일 새벽 주 1회(`* 1-6 * * 1`) 함께 움직이고, `bun toolchain`·`rust toolchain`·`effect`·`flutter and dart`는 `major` 업그레이드에서만 묶인다. 저장소가 사람 검토 대상으로 따로 빼는 패키지는 `renovate.json`에 `automerge: false`와 함께 `groupName`(또는 `null`)을 적어야 일괄 PR에 섞이지 않는다.
- **표준 툴체인 customManager**: 기본 매니저가 놓치는 자리를 regex `customManagers`로 함께 갱신한다.
  - Bun: Dockerfile(`Dockerfile`, `*.Dockerfile`, `Dockerfile.<이름>`)의 `ARG BUN_VERSION`, 비표준 `*-mise.toml`·`mise-*.toml`의 `bun`, `*.pkrvars.hcl`의 `bun_version`
  - Rust: Dockerfile의 `ARG RUST_VERSION`·`ARG RUST_TOOLCHAIN`, `Cargo.toml`의 3자리 `rust-version`
  - `@monotide/canon`: 워크플로와 스크립트의 `@monotide/canon@x.y.z`, `canon_version`/`CANON_VERSION`

## 러너 종류별 캐시

| 러너 | `cache` | Rust | TypeScript | Flutter | Swift |
|---|---|---|---|---|---|
| self-hosted Linux 러너 | `node` | 노드 로컬 sccache. `SCCACHE_DIR`은 러너 설정이고 sccache는 이미지에 있다 | 이미지에 있는 bun, 러너 쪽 패키지 캐시 | 노드 캐시의 pub, Gradle | 해당 없음 |
| self-hosted Mac 러너 | `node` | 해당 없음 | 해당 없음 | DerivedData, CocoaPods | DerivedData, SwiftPM 캐시 |
| GitHub-hosted | `github` | `Swatinem/rust-cache` | `setup-bun`과 bun 다운로드 캐시 | `flutter-action` 캐시 | `actions/cache`(`.build`, SwiftPM) |

- self-hosted 러너에서는 `cache: node`를 쓴다. 노드 캐시가 GitHub Actions 캐시를 내려받는 것보다 빠르다.
- `target/` 디렉터리를 통째로 캐시하지 않는다. sccache는 컴파일 단위 해시로 나뉘므로 여러 저장소가 같은 노드 캐시를 써도 안전하다.
- `cache: github`의 Rust 캐시는 기본 브랜치 실행만 저장하고, PR은 복원만 한다. PR이 저장소 캐시 용량을 채우지 않게 하기 위해서다.
- sccache를 쓴 job은 끝에 `sccache --show-stats`를 로그에 남긴다. 적중률이 낮으면 키나 러너의 캐시 상한을 본다.

## 바꾸는 방법

- `main`은 PR로만 바꾼다. 브랜치 보호에서 PR과 리뷰 승인을 필수로 둔다.
- 공개 저장소이므로 PR에 호스트 이름, 러너 라벨 기본값, 경로, 비밀을 넣지 않는다. 환경마다 다른 값은 호출하는 저장소의 입력이나 러너 이미지의 환경 변수로 받는다.
- 외부 action은 전체 커밋 SHA와 `# vX.Y.Z` 주석으로 고정한다. 모든 job에 `timeout-minutes`를, 모든 workflow에 최소 `permissions`를 둔다.
- 자체 검사(`.github/workflows/self-test.yml`)는 GitHub-hosted 러너에서 돈다. actionlint, gitleaks(릴리스 바이너리), `scripts/check-policy.sh`, 각 composite action의 동작, 그리고 `fixtures/`의 최소 프로젝트에 각 재사용 workflow를 `cache: github`로 부르는 호출을 확인한다. 모두 통과해야 머지한다.
- 재사용 workflow는 같은 저장소의 composite action을 커밋 SHA로 부른다. action 파일은 자기 커밋의 SHA를 알 수 없으므로 두 단계로 바꾼다.
  1. `actions/` 아래를 바꾸는 PR을 머지한다.
  2. 머지된 커밋 SHA로 `.github/workflows/*.yml`의 `monotide-haus/ci/actions/...@<SHA>`를 올리는 PR을 낸다.
  
  `self-test.yml`의 `actions` job은 1단계의 변경을 이 checkout의 action으로 먼저 확인한다.
- 호출하는 저장소는 이 저장소의 새 커밋 SHA로 올려야 변경을 받는다. Renovate가 그 PR을 만든다.
- `rust.yml`과 `swift.yml`에는 팩 단계가 없다. 팩 검사가 필요한 저장소는 job에 `actions/pack-check`를 더한다.

## PR CI 예산과 빠른 도구 기준

자세한 기준과 공개 저장소 점검 색인은 [`docs/ci-speed.md`](docs/ci-speed.md)와 [`docs/audit-index.md`](docs/audit-index.md)에 둔다.
