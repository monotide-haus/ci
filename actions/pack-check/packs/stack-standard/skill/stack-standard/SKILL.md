# stack-standard

| ID | 규칙 |
| --- | --- |
| toolchain/single-source-file | 툴체인 버전은 [스택별 선택](stack-matrix.gen.md#choice-toolchain-ssot) 표의 정본 파일 하나에만 적는다. CI, Dockerfile, 러너 이미지 같은 다른 위치는 그 파일을 읽거나, 팩 설정 `toolchainFiles`에 등록해 팩이 일치를 확인한다. |
| checks/agents-md-concise | 저장소 루트 `AGENTS.md`는 관리 블록(`<!-- canon:begin -->`부터 `<!-- canon:end -->`까지)을 제외하고 200줄 이하로 유지한다. 저장소 지침이 길어지면 핵심 규칙의 주목도가 떨어지므로 세부 절차와 참고 자료는 하위 문서나 스킬로 분리한다. 루트 `AGENTS.md`만 검사하며, 200줄을 넘으면 비차단 경고로 알린다. |
| dependencies/banned-packages | 표준 스택 정책(`reference/stack-policy.json`)이 금지한 비표준 의존성을 매니페스트와 크레이트 목록에 두지 않는다. |
| dependencies/single-schema-tool | 저장소당 허용 스키마 도구는 하나만 둔다. |
| lint-format/no-second-tool | TypeScript 린터·포맷터는 `vite-plus`(`vp lint`·`vp fmt`) 하나만 둔다. |
| dependencies/no-deprecated-scope | 이전 완료된 구 스코프(`@journeykit/*`) 패키지와 툴체인 참조를 두지 않는다. |
