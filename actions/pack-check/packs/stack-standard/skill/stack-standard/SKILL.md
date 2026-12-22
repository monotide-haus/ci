# stack-standard

| ID | 규칙 |
| --- | --- |
| dependencies/banned-packages | 표준 스택 정책(`reference/stack-policy.json`)이 금지한 비표준 의존성을 매니페스트와 크레이트 목록에 두지 않는다. |
| dependencies/single-schema-tool | 저장소당 허용 스키마 도구는 하나만 둔다. |
| lint-format/no-second-tool | TypeScript 린터·포맷터는 `vite-plus`(`vp lint`·`vp fmt`) 하나만 둔다. |
| dependencies/no-deprecated-scope | 이전 완료된 구 스코프(`@journeykit/*`) 패키지와 툴체인 참조를 두지 않는다. |
