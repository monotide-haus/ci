# effect-ts

| ID | 규칙 |
| --- | --- |
| ARC-1 | 의존은 안쪽으로만. |
| ARC-10 | 한 모듈 한 책임. |
| ARC-14 | 레포의 공개 모듈·내부 import 관례를 따른다. |
| ARC-24 | 머지 뒤에는 잃은 줄과 함께 늘어난 줄을 본다. |
| ENF-1 | `@effect/tsgo`를 단일 빌드 게이트로 돌린다. |
| ENF-3 | suggestion은 `tsc` 종료 코드에 영향이 없다 |
| ENF-4 | 의존 방향은 `pack-effect-ts`의 `layers:`가 고정한다 |
| ENF-5 | 검사가 아무것도 분석하지 않았으면 실패해야 한다 |
| ENF-9 | 의존 버전은 루트 `package.json`의 `catalog`(묶음이 여럿이면 `catalogs`) 한 곳에만 적고 패키지는 `"dep": "catalog:"`를 쓴다. 필수다 |
| ENF-12 | `_tag` 중복 검사: |
| ENF-13 | 루트 tsconfig는 팩의 바탕과 같은 설정을 갖는다: 사내 저장소는 바탕을 `extends`하고, 팩을 설치할 수 없는 저장소(공개 저장소, 루트 패키지를 공개 npm에 발행하는 저장소)는 같은 컴파일러 설정과 차단형 plugin block을 자기 tsconfig에 둔다. |
| ENF-14 | `renovate.json`은 `github>monotide-haus/ci//renovate/default`를 `extends`하고 그 레포에만 있는 묶음만 더한다 |
| ENF-15 | 검사 job은 `monotide-haus/ci`의 `ts.yml`을 커밋 SHA로 부르고, 레포의 `check` 스크립트가 검사 입구다 |
| ENF-16 | `prepare`의 `effect-tsgo patch`는 설치된 linter의 flag를 모두 넘기고, 뒤에 `\|\| true`를 붙이지 않는다. `vp lint`는 type-aware로 돌린다. |
| ENF-17 | `vp lint`·`oxlint`는 저장소의 모든 JS/TS 코드 파일을 검사하며, 생성물이나 승인 번호가 있는 제외만 인정한다(`lint-scope`, `nonBaselinableChecks`). |
| dependencies/banned-packages | 표준 스택 정책(`stack-policy.json`)이 금지한 비표준 의존성을 매니페스트에 두지 않는다. |
| dependencies/single-schema-tool | Effect 저장소는 Effect Schema(`effect@^4`) 하나만 둔다. |
| lint-format/no-second-tool | 린터·포맷터는 `vite-plus`(`vp lint`·`vp fmt`) 하나만 둔다. |
| dependencies/no-deprecated-scope | 이전 완료된 구 스코프(`@journeykit/*`) 패키지와 `mise.toml` 참조를 두지 않는다. |
| architecture-review/api-no-inline-ui | 서버·모듈·패키지 코드는 HTML 화면을 렌더링하지 않는다. |
| enforcement/no-direct-tsc | 타입 검사는 `effect-tsgo tsc`로 부르고 `tsc`를 직접 부르지 않는다. |
| enforcement/no-parallel-typecheck | 타입 검사 프로세스는 한 번에 하나만 띄운다. |
| enforcement/required-imports | 저장소가 정한 라이브러리는 그 영역의 코드가 실제로 import한다. |
| enforcement/sleep-loop | 잠을 두고 도는 일은 `Schedule`로 적는다. |
| enforcement/listener-set | 구독자 모음을 손으로 만들지 않는다. |
| enforcement/jose-call | Effect 안에서 `jose`를 부르지 않는다. |
| enforcement/node-fs-call | Effect 안에서 `node:fs`를 부르지 않는다. |
| enforcement/node-crypto-call | Effect 안에서 `node:crypto`를 부르지 않는다. |
| ERR-2 | 도메인 에러는 tagged error class로 정의한다. |
| ERR-9 | 실패를 숨기지 않는다. |
| ERR-10 | Promise·throw 경계는 typed로 감싼다. |
| ERR-17 | 보고용 결과 값은 실패를 숨긴 것이 아니다. |
| FE-2 | 값 하나에 소유자 하나를 두고, 앱이나 서브트리마다 공유 `AtomRegistry` 1개만 생성한다. |
| FE-3 | Lynx 패키지에서는 `"react"`의 `useSyncExternalStore`와 `"@effect/atom-react"`를 쓰지 않는다. |
| FE-6 | 취소된 실행의 결과 반영은 `Scope` 종료와 Fiber 인터럽트로 막고, `useEffect` 안에 수동 취소 플래그를 두지 않는다. |
| OBS-1 | 이름 있는 연산은 `Effect.fn("Svc.method")`. |
| OBS-7 | 비밀·원문 body·개인 정보를 로그나 span 속성에 넣지 않는다. |
| OBS-8 | 의도적으로 버리는 실패는 원래 Cause를 로그로 남긴 뒤 버린다 |
| SCHED-1 | `setTimeout`/`setInterval`/`Date.now` 대신 `Effect.sleep`, `Schedule`, `Effect.timeout`, `Clock`/`DateTime`. |
| SCHED-3 | 재시도는 일시적이고 멱등인 실패만, 상한 있게, 재시도 주인은 하나. |
| SCHED-9 | 끝없이 반복하는 일은 회차 안쪽에서 defect까지 받는다. |
| SCHED-10 | 기다림, 수명, 되풀이 간격 같은 길이는 `Duration`으로 적는다. |
| SCH-1 | 검증과 도메인 모델은 모두 `Schema`. |
| SCH-2 | 가장자리(HTTP body, CLI 입력, 파일, 환경, 외부 API 응답, DB 행)에서 실제 schema로 decode하고 |
| SCH-4 | JSON은 `Schema.fromJsonString(S)`로 |
| SCH-6 | 의미 있는 원시값은 brand: |
| LAY-7 | adapter import는 composition root에만. |
| CFG-1 | 환경 읽기는 경계 한 곳에서. |
| RUN-1 | `Effect.run*`은 진짜 경계에서만 |
| STY-8 | 타입 단언 금지. |
| STY-14 | 닫힌 합집합(글자, 태그)을 셋 이상으로 가르면 새 경우를 타입이 막는 꼴로 쓴다. |
| TST-13 | 테스트 파일과 이름은 동작으로 짓는다. 리뷰 라운드, 날짜, 작업 순서로 짓지 않는다 |
| TST-14 | 전역에 깐 가짜는 `afterEach`·`afterAll`·`finally`에서 치운다. |
| VAL-7 | 서로 바꿔 넣을 수 있는 원시값 |
