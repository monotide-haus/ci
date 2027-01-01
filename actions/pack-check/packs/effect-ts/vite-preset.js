// packs/stack-standard/skills/stack-standard/reference/stack-policy.json
var stack_policy_default = {
  schemaVersion: 1,
  updatedAt: "2026-12-17",
  schema: {
    effectStandard: {
      package: "effect",
      minMajor: 4,
      replacement: "effect@^4 (Effect Schema)",
    },
    nonEffectStandard: {
      package: "zod",
      minMajor: 4,
      replacement: "zod@^4",
    },
    banned: [
      {
        package: "ajv",
        category: "schema",
        reason: "표준 스키마 도구가 아니다(schema/no-ajv-dependency)",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "ajv-formats",
        category: "schema",
        reason: "ajv 보조 패키지는 표준 스키마 도구가 아니다(schema/no-ajv-dependency)",
        replacement: "Effect Schema 필터 또는 zod@^4 내장 format 검증을 사용한다",
        severity: "error",
      },
      {
        package: "ajv-keywords",
        category: "schema",
        reason: "ajv 보조 패키지는 표준 스키마 도구가 아니다(schema/no-ajv-dependency)",
        replacement: "Effect Schema 또는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "yup",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "joi",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "valibot",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "arktype",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "typebox",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "@sinclair/typebox",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "superstruct",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "io-ts",
        category: "schema",
        reason: "비표준 스키마 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "class-validator",
        category: "schema",
        reason: "비표준 데코레이터 기반 검증 도구다",
        replacement:
          "Effect 저장소는 effect(Schema), 비-Effect TypeScript 저장소는 zod@^4를 사용한다",
        severity: "error",
      },
      {
        package: "zod-to-json-schema",
        category: "schema",
        reason: "Zod v4에 z.toJSONSchema()가 내장되어 별도 패키지가 불필요하다",
        replacement:
          "zod@^4의 z.toJSONSchema() 또는 Effect Schema.toJsonSchemaDocument()를 사용한다",
        severity: "error",
      },
    ],
  },
  lintFormat: {
    banned: [
      {
        package: "eslint",
        category: "lint-format",
        reason: "TypeScript 린터 정본은 oxlint(vp lint) 하나다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp lint(oxlint)를 사용한다",
        severity: "error",
      },
      {
        package: "prettier",
        category: "lint-format",
        reason: "TypeScript 포맷터 정본은 oxfmt(vp fmt) 하나다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp fmt(oxfmt)를 사용한다",
        severity: "error",
      },
      {
        package: "@biomejs/biome",
        category: "lint-format",
        reason:
          "TypeScript 린트·포맷 정본은 oxlint·oxfmt(vite-plus) 하나다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp lint·vp fmt를 사용한다",
        severity: "error",
      },
      {
        package: "biome",
        category: "lint-format",
        reason:
          "TypeScript 린트·포맷 정본은 oxlint·oxfmt(vite-plus) 하나다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp lint·vp fmt를 사용한다",
        severity: "error",
      },
      {
        package: "rome",
        category: "lint-format",
        reason: "폐기된 비표준 린터·포맷터다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp lint·vp fmt를 사용한다",
        severity: "error",
      },
      {
        package: "tslint",
        category: "lint-format",
        reason: "폐기된 비표준 린터다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp lint(oxlint)를 사용한다",
        severity: "error",
      },
      {
        package: "stylelint",
        category: "lint-format",
        reason: "비표준 두 번째 린터다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp lint·vp fmt를 사용한다",
        severity: "error",
      },
      {
        package: "standard",
        category: "lint-format",
        reason: "비표준 두 번째 린터다(lint-format/no-second-tool)",
        replacement: "vite-plus의 vp lint·vp fmt를 사용한다",
        severity: "error",
      },
    ],
    bannedConfigFiles: [
      ".eslintrc",
      ".eslintrc.js",
      ".eslintrc.cjs",
      ".eslintrc.json",
      ".eslintrc.yaml",
      ".eslintrc.yml",
      "eslint.config.js",
      "eslint.config.mjs",
      "eslint.config.cjs",
      "eslint.config.ts",
      ".prettierrc",
      ".prettierrc.js",
      ".prettierrc.cjs",
      ".prettierrc.json",
      ".prettierrc.yaml",
      ".prettierrc.yml",
      "prettier.config.js",
      "prettier.config.mjs",
      "prettier.config.cjs",
      "biome.json",
      "biome.jsonc",
    ],
  },
  banned: [
    {
      package: "jest",
      category: "test",
      reason: "TypeScript 테스트 러너 정본은 bun test(React 라이브러리만 vitest)다",
      replacement: "bun test(React 라이브러리 패키지만 vitest)를 사용한다",
      severity: "error",
    },
    {
      package: "ts-jest",
      category: "test",
      reason: "비표준 테스트 러너다",
      replacement: "bun test를 사용한다",
      severity: "error",
    },
    {
      package: "mocha",
      category: "test",
      reason: "비표준 테스트 러너다",
      replacement: "bun test를 사용한다",
      severity: "error",
    },
    {
      package: "chai",
      category: "test",
      reason: "비표준 단언 라이브러리다",
      replacement: "bun:test의 expect를 사용한다",
      severity: "error",
    },
    {
      package: "ava",
      category: "test",
      reason: "비표준 테스트 러너다",
      replacement: "bun test를 사용한다",
      severity: "error",
    },
    {
      package: "jasmine",
      category: "test",
      reason: "비표준 테스트 러너다",
      replacement: "bun test를 사용한다",
      severity: "error",
    },
    {
      package: "tap",
      category: "test",
      reason: "비표준 테스트 러너다",
      replacement: "bun test를 사용한다",
      severity: "error",
    },
    {
      package: "axios",
      category: "http-util",
      reason: "비표준 HTTP 클라이언트다",
      replacement:
        "Effect 저장소는 effect/unstable/http(HttpClient), 비-Effect는 내장 fetch를 사용한다",
      severity: "error",
    },
    {
      package: "got",
      category: "http-util",
      reason: "비표준 HTTP 클라이언트다",
      replacement: "Effect HttpClient 또는 내장 fetch를 사용한다",
      severity: "error",
    },
    {
      package: "node-fetch",
      category: "http-util",
      reason: "Bun·Node에 표준 fetch가 내장되어 있다",
      replacement: "전역 fetch 또는 Effect HttpClient를 사용한다",
      severity: "error",
    },
    {
      package: "isomorphic-fetch",
      category: "http-util",
      reason: "표준 fetch가 내장되어 있다",
      replacement: "전역 fetch 또는 Effect HttpClient를 사용한다",
      severity: "error",
    },
    {
      package: "cross-fetch",
      category: "http-util",
      reason: "표준 fetch가 내장되어 있다",
      replacement: "전역 fetch 또는 Effect HttpClient를 사용한다",
      severity: "error",
    },
    {
      package: "superagent",
      category: "http-util",
      reason: "비표준 HTTP 클라이언트다",
      replacement: "Effect HttpClient 또는 내장 fetch를 사용한다",
      severity: "error",
    },
    {
      package: "request",
      category: "http-util",
      reason: "폐기된 비표준 HTTP 클라이언트다",
      replacement: "Effect HttpClient 또는 내장 fetch를 사용한다",
      severity: "error",
    },
    {
      package: "lodash",
      category: "http-util",
      reason: "비표준 범용 유틸리티 패키지다",
      replacement: "표준 JS/TS 컬렉션 연산 또는 Effect Array/Record 모듈을 사용한다",
      severity: "error",
    },
    {
      package: "lodash-es",
      category: "http-util",
      reason: "비표준 범용 유틸리티 패키지다",
      replacement: "표준 JS/TS 컬렉션 연산 또는 Effect Array/Record 모듈을 사용한다",
      severity: "error",
    },
    {
      package: "underscore",
      category: "http-util",
      reason: "비표준 범용 유틸리티 패키지다",
      replacement: "표준 JS/TS 컬렉션 연산 또는 Effect 모듈을 사용한다",
      severity: "error",
    },
    {
      package: "ramda",
      category: "http-util",
      reason: "비표준 함수형 유틸리티 패키지다",
      replacement: "Effect pipe·Array·Record 모듈을 사용한다",
      severity: "error",
    },
    {
      package: "moment",
      category: "http-util",
      reason: "폐기된 날짜 라이브러리다",
      replacement:
        "사람에게 보이는 날짜 표시·달력 계산은 date-fns, 서버 도메인 시각은 Effect DateTime",
      severity: "error",
    },
    {
      package: "dayjs",
      category: "http-util",
      reason: "비표준 날짜 라이브러리다",
      replacement:
        "사람에게 보이는 날짜 표시·달력 계산은 date-fns, 서버 도메인 시각은 Effect DateTime",
      severity: "error",
    },
    {
      package: "prisma",
      category: "db-orm",
      reason: "비표준 ORM이다",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)을 @effect/sql-pg 위에서 사용한다",
      severity: "error",
    },
    {
      package: "@prisma/client",
      category: "db-orm",
      reason: "비표준 ORM 클라이언트다",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)을 @effect/sql-pg 위에서 사용한다",
      severity: "error",
    },
    {
      package: "typeorm",
      category: "db-orm",
      reason: "비표준 ORM이다",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)을 @effect/sql-pg 위에서 사용한다",
      severity: "error",
    },
    {
      package: "sequelize",
      category: "db-orm",
      reason: "비표준 ORM이다",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)을 @effect/sql-pg 위에서 사용한다",
      severity: "error",
    },
    {
      package: "mongoose",
      category: "db-orm",
      reason: "비표준 ODM이다",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)을 @effect/sql-pg 위에서 사용한다",
      severity: "error",
    },
    {
      package: "knex",
      category: "db-orm",
      reason: "비표준 쿼리 빌더다",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)을 @effect/sql-pg 위에서 사용한다",
      severity: "error",
    },
    {
      package: "mikro-orm",
      category: "db-orm",
      reason: "비표준 ORM이다",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)을 @effect/sql-pg 위에서 사용한다",
      severity: "error",
    },
    {
      package: "webpack",
      category: "bundler-runtime",
      reason: "비표준 번들러다",
      replacement: "vite-plus(vite) 또는 bun build를 사용한다",
      severity: "error",
    },
    {
      package: "parcel",
      category: "bundler-runtime",
      reason: "비표준 번들러다",
      replacement: "vite-plus(vite) 또는 bun build를 사용한다",
      severity: "error",
    },
    {
      package: "gulp",
      category: "bundler-runtime",
      reason: "폐기된 태스크 러너다",
      replacement: "package.json 스크립트와 bun을 사용한다",
      severity: "error",
    },
    {
      package: "grunt",
      category: "bundler-runtime",
      reason: "폐기된 태스크 러너다",
      replacement: "package.json 스크립트와 bun을 사용한다",
      severity: "error",
    },
    {
      package: "browserify",
      category: "bundler-runtime",
      reason: "폐기된 번들러다",
      replacement: "vite-plus(vite) 또는 bun build를 사용한다",
      severity: "error",
    },
    {
      package: "ts-node",
      category: "bundler-runtime",
      reason: "Bun이 TypeScript를 직접 실행한다",
      replacement: "bun을 직접 사용한다",
      severity: "error",
    },
    {
      package: "tsx",
      category: "bundler-runtime",
      reason: "Bun이 TypeScript를 직접 실행한다",
      replacement: "bun을 직접 사용한다",
      severity: "error",
    },
    {
      package: "@effect/language-service",
      category: "type-check",
      reason: "@effect/language-service npm 패키지는 deprecated다(Effect-TS/language-service)",
      replacement:
        "@effect/tsgo를 사용한다(tsconfig compilerOptions.plugins[].name 문자열만 '@effect/language-service' 유지)",
      severity: "error",
    },
  ],
  deprecatedScopes: [
    {
      prefix: "@journeykit/",
      reason:
        "공개 패키지는 @rhodeve/* 또는 @monotide/*로 이전을 마쳐 옛 스코프를 쓰지 않는다(규칙 dependencies/no-deprecated-scope)",
      replacements: {
        "@journeykit/vivid-ui": "@rhodeve/rhei-ui",
        "@journeykit/atip": "@monotide/atip",
        "@journeykit/atip-check": "@monotide/atip-check",
        "@journeykit/canon": "@monotide/canon",
      },
      defaultReplacement: "@rhodeve/* 또는 @monotide/* 공식 스코프 패키지로 교체한다",
    },
  ],
  rustCrates: {
    banned: [
      {
        crate: "openssl",
        category: "rust-crates",
        reason: "TLS는 pure-Rust rustls를 표준으로 사용한다",
        replacement: "rustls",
        severity: "error",
      },
      {
        crate: "lazy_static",
        category: "rust-crates",
        reason: "표준 라이브러리 std::sync::LazyLock으로 대체되었다",
        replacement: "std::sync::LazyLock",
        severity: "error",
      },
      {
        crate: "once_cell",
        category: "rust-crates",
        reason: "표준 라이브러리 std::sync::OnceLock·LazyLock으로 대체되었다",
        replacement: "std::sync::OnceLock 또는 std::sync::LazyLock",
        severity: "error",
      },
    ],
  },
};

// tools/kit/src/is-record.ts
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

// tools/kit/src/stack-waiver.ts
var WAIVER_ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
var WAIVER_ISSUE_REF =
  /^(?:https:\/\/github\.com\/[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+\/(?:issues|pull)\/[1-9]\d*|[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+#[1-9]\d*|#[1-9]\d*)$/;
var ALLOWED_WAIVER_KEYS = {
  package: true,
  scope: true,
  reason: true,
  issue: true,
  expires: true,
  observed: true,
  rawFailures: true,
};
function hasWaiverControlChar(value) {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 31 || code === 127) return true;
  }
  return false;
}
function isValidIsoDate(value) {
  if (!WAIVER_ISO_DATE.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
function isoToday(override) {
  return override ?? new Date().toISOString().slice(0, 10);
}
function isForbiddenWaiverWildcard(pattern) {
  const trimmed = pattern.trim();
  if (trimmed === "*" || trimmed === "@*" || trimmed === "@/*") return true;
  const star = trimmed.indexOf("*");
  if (star !== -1) {
    if (star !== trimmed.length - 1) return true;
    const prefix = trimmed.slice(0, -1);
    if (prefix === "" || prefix === "@" || prefix === "@/") return true;
  }
  return false;
}
function matchWaiverPackage(pattern, pkg) {
  const trimmed = pattern.trim();
  if (trimmed === "" || isForbiddenWaiverWildcard(trimmed)) return false;
  return trimmed.endsWith("*") ? pkg.startsWith(trimmed.slice(0, -1)) : trimmed === pkg;
}
function validateWaiverRecord(waiver, today, subjectPkg) {
  if (!isRecord(waiver)) {
    return "waiver entry must be an object { package, scope?, reason, issue, expires, observed, rawFailures }";
  }
  const record = waiver;
  const rawPkg = record["package"];
  const pkg = typeof rawPkg === "string" ? rawPkg.trim() : "";
  const label = subjectPkg ?? (pkg || "(unknown)");
  const unknownKeys = Object.keys(record).filter((k) => !(k in ALLOWED_WAIVER_KEYS));
  if (unknownKeys.length > 0) {
    return `waiver for ${label} has unknown field(s): ${unknownKeys.join(", ")}`;
  }
  if (typeof rawPkg !== "string" || pkg === "") {
    return "waiver is missing non-empty `package`";
  }
  if (hasWaiverControlChar(rawPkg)) {
    return `waiver for ${label} has control character in \`package\``;
  }
  if (isForbiddenWaiverWildcard(pkg)) {
    return `waiver for ${label} uses forbidden wildcard ${JSON.stringify(pkg)}: standalone "*" or "@*" is not allowed`;
  }
  const rawReason = record["reason"];
  if (typeof rawReason !== "string" || rawReason.trim() === "") {
    return `waiver for ${label} is missing non-empty \`reason\``;
  }
  if (hasWaiverControlChar(rawReason)) {
    return `waiver for ${label} has control character in \`reason\``;
  }
  const rawIssue = record["issue"];
  const issue = typeof rawIssue === "string" ? rawIssue.trim() : "";
  if (
    typeof rawIssue !== "string" ||
    hasWaiverControlChar(rawIssue) ||
    !WAIVER_ISSUE_REF.test(issue)
  ) {
    return `waiver for ${label} has invalid issue reference ${JSON.stringify(rawIssue)}: use #<number>, owner/repo#<number>, or a GitHub issue URL`;
  }
  const rawExpires = record["expires"];
  const expires = typeof rawExpires === "string" ? rawExpires.trim() : "";
  if (
    typeof rawExpires !== "string" ||
    hasWaiverControlChar(rawExpires) ||
    !isValidIsoDate(expires)
  ) {
    return `waiver for ${label} has invalid expires date ${JSON.stringify(rawExpires)}: use a valid YYYY-MM-DD calendar date`;
  }
  const rawObserved = record["observed"];
  if (typeof rawObserved !== "string" || rawObserved.trim() === "") {
    return `waiver for ${label} is missing non-empty \`observed\``;
  }
  if (hasWaiverControlChar(rawObserved)) {
    return `waiver for ${label} has control character in \`observed\``;
  }
  const rawFailures = record["rawFailures"];
  if (typeof rawFailures !== "number" || !Number.isInteger(rawFailures) || rawFailures < 1) {
    return `waiver for ${label} has invalid \`rawFailures\` ${JSON.stringify(rawFailures)}: must be an integer >= 1`;
  }
  if (record["scope"] !== undefined) {
    const rawScope = record["scope"];
    if (typeof rawScope !== "string" || hasWaiverControlChar(rawScope)) {
      return `waiver for ${label} has invalid \`scope\``;
    }
    const scope = rawScope.trim().replace(/\/+$/, "");
    if (scope === "") return `waiver for ${label} has empty \`scope\``;
  }
  if (today > expires) {
    return `waiver for ${label} expired on ${expires} (${issue}): remove ${label} or renew the waiver with a tracked issue`;
  }
  return;
}
function partitionActiveWaivers(waivers, today) {
  const globalPatterns = [];
  const scopedMap = new Map();
  for (const w of waivers ?? []) {
    const error = validateWaiverRecord(w, today);
    if (error !== undefined) throw new Error(error);
    const pattern = w.package.trim();
    if (w.scope !== undefined) {
      const scope = w.scope.trim().replace(/\/+$/, "");
      let list = scopedMap.get(scope);
      if (!list) {
        list = [];
        scopedMap.set(scope, list);
      }
      list.push(pattern);
    } else {
      globalPatterns.push(pattern);
    }
  }
  return { globalPatterns, scopedPatterns: scopedMap };
}

// tools/kit/src/stack-oxlint.ts
function errorRules(rules) {
  const isError = (rule) => rule.severity === "error";
  if (!rules.every(isError))
    throw new Error('stack-policy.json: the severity of a banned rule must be "error"');
  return rules;
}
var DEFAULT_STACK_POLICY = {
  ...stack_policy_default,
  schema: {
    ...stack_policy_default.schema,
    banned: errorRules(stack_policy_default.schema.banned),
  },
  lintFormat: {
    ...stack_policy_default.lintFormat,
    banned: errorRules(stack_policy_default.lintFormat.banned),
  },
  banned: errorRules(stack_policy_default.banned),
  rustCrates: {
    ...stack_policy_default.rustCrates,
    banned: errorRules(stack_policy_default.rustCrates.banned),
  },
};
function buildRuleForPatterns(policy, usesEffect, waivedPatterns) {
  const isWaived = (pkg) => waivedPatterns.some((pattern) => matchWaiverPackage(pattern, pkg));
  const paths = [];
  const patterns = [];
  const allRules = [...policy.schema.banned, ...policy.lintFormat.banned, ...policy.banned];
  for (const rule of allRules) {
    if (isWaived(rule.package)) continue;
    const message = `${rule.reason}. hint: ${rule.replacement}`;
    paths.push({ name: rule.package, message });
    patterns.push({ group: [`${rule.package}/*`], message });
  }
  if (usesEffect && !isWaived(policy.schema.nonEffectStandard.package)) {
    const pkg = policy.schema.nonEffectStandard.package;
    const message = `Effect repository allows only one schema tool (${policy.schema.effectStandard.replacement}). hint: replace ${pkg} with Effect Schema`;
    paths.push({ name: pkg, message });
    patterns.push({ group: [`${pkg}/*`], message });
  }
  for (const scope of policy.deprecatedScopes) {
    const scopeWildcard = `${scope.prefix}*`;
    if (isWaived(scopeWildcard) || isWaived(scope.prefix)) continue;
    patterns.push({
      group: [scopeWildcard],
      message: `${scope.reason}. hint: ${scope.defaultReplacement}`,
    });
  }
  paths.sort((a, b) => a.name.localeCompare(b.name));
  patterns.sort((a, b) => (a.group[0] ?? "").localeCompare(b.group[0] ?? ""));
  return ["error", { paths, patterns }];
}
function buildOxlintRestrictedOverrides(policy = DEFAULT_STACK_POLICY, options = {}) {
  const now = isoToday(options.today);
  const usesEffect = options.usesEffect ?? false;
  const { globalPatterns, scopedPatterns } = partitionActiveWaivers(options.waivers, now);
  const rule = buildRuleForPatterns(policy, usesEffect, globalPatterns);
  const overrides = [...scopedPatterns.entries()].map(([scope, patterns]) => ({
    files: [scope, `${scope}/**`],
    rules: {
      "no-restricted-imports": buildRuleForPatterns(policy, usesEffect, [
        ...globalPatterns,
        ...patterns,
      ]),
    },
  }));
  return { rule, overrides };
}

// packs/effect-ts/checks/src/effect-tsgo-rules.ts
import {
  existsSync as existsSync3,
  readFileSync as readFileSync3,
  statSync as statSync2,
} from "node:fs";
import { dirname as dirname3, join as join3, resolve as resolve2 } from "node:path";
import { fileURLToPath } from "node:url";
// packs/effect-ts/checks/tsconfig.base.json
var tsconfig_base_default = {
  extends: "./tsconfig.compiler.json",
  compilerOptions: {
    plugins: [
      {
        name: "@effect/language-service",
        includeSuggestionsInTsc: true,
        ignoreEffectErrorsInTscExitCode: false,
        ignoreEffectWarningsInTscExitCode: false,
        keyPatterns: [{ target: "service", pattern: "default", skipLeadingPath: ["src/"] }],
        diagnosticSeverity: {
          deterministicKeys: "error",
          outdatedApi: "error",
          duplicatePackage: "error",
          floatingEffect: "error",
          missingEffectContext: "error",
          missingEffectError: "error",
          missingLayerContext: "error",
          missingReturnYieldStar: "error",
          missingStarInYieldEffectGen: "error",
          runEffectInsideEffect: "error",
          tryCatchInEffectGen: "error",
          globalErrorInEffectFailure: "error",
          globalErrorInEffectCatch: "error",
          unknownInEffectCatch: "error",
          anyUnknownInErrorContext: "error",
          extendsNativeError: "error",
          promiseAllInEffect: "error",
          classSelfMismatch: "error",
          unsafeEffectTypeAssertion: "error",
          effectFnIife: "error",
          lazyPromiseInEffectSync: "error",
          effectFnOpportunity: "warning",
          leakingRequirements: "warning",
          multipleEffectProvide: "warning",
          strictEffectProvide: "warning",
          catchAllToMapError: "warning",
          catchAllTagDispatchToCatchTag: "warning",
          catchIfTagToCatchTag: "warning",
          promiseInEffectSuccess: "warning",
          unstableApiUsage: "off",
          experimentalApiUsage: "error",
          schemaNumber: "error",
          preferTypedSchemaDecoder: "error",
          schemaClassMissingBrand: "error",
        },
        brandedSchemaClasses: ["Class", "Error", "Opaque"],
        allowedExperimentalApis: ["effect/ai/AgUi", "effect/ai/AgUiSchema", "effect/ai/AgUiServer"],
        overrides: [
          {
            include: [
              "${configDir}/modules/*/src/**/*.ts",
              "${configDir}/modules/*/src/**/*.tsx",
              "${configDir}/packages/*/src/**/*.ts",
              "${configDir}/packages/*/src/**/*.tsx",
              "${configDir}/apps/*/src/**/*.ts",
              "${configDir}/apps/*/src/**/*.tsx",
              "${configDir}/../../modules/*/src/**/*.ts",
              "${configDir}/../../modules/*/src/**/*.tsx",
              "${configDir}/../../packages/*/src/**/*.ts",
              "${configDir}/../../packages/*/src/**/*.tsx",
              "${configDir}/../../apps/*/src/**/*.ts",
              "${configDir}/../../apps/*/src/**/*.tsx",
            ],
            exclude: [
              "${configDir}/**/main.ts",
              "${configDir}/**/app-layer*.ts",
              "${configDir}/**/adapters/**",
              "${configDir}/**/test/**",
              "${configDir}/**/*.test.ts",
              "${configDir}/**/*.test.tsx",
              "${configDir}/**/*.spec.ts",
              "${configDir}/**/*.spec.tsx",
              "${configDir}/../../modules/**/main.ts",
              "${configDir}/../../modules/**/app-layer*.ts",
              "${configDir}/../../modules/**/adapters/**",
              "${configDir}/../../modules/**/test/**",
              "${configDir}/../../modules/**/*.test.ts",
              "${configDir}/../../modules/**/*.test.tsx",
              "${configDir}/../../modules/**/*.spec.ts",
              "${configDir}/../../modules/**/*.spec.tsx",
              "${configDir}/../../packages/**/main.ts",
              "${configDir}/../../packages/**/app-layer*.ts",
              "${configDir}/../../packages/**/adapters/**",
              "${configDir}/../../packages/**/test/**",
              "${configDir}/../../packages/**/*.test.ts",
              "${configDir}/../../packages/**/*.test.tsx",
              "${configDir}/../../packages/**/*.spec.ts",
              "${configDir}/../../packages/**/*.spec.tsx",
              "${configDir}/../../apps/**/main.ts",
              "${configDir}/../../apps/**/app-layer*.ts",
              "${configDir}/../../apps/**/adapters/**",
              "${configDir}/../../apps/**/test/**",
              "${configDir}/../../apps/**/*.test.ts",
              "${configDir}/../../apps/**/*.test.tsx",
              "${configDir}/../../apps/**/*.spec.ts",
              "${configDir}/../../apps/**/*.spec.tsx",
            ],
            options: {
              diagnosticSeverity: {
                asyncFunction: "error",
                newPromise: "error",
                globalDate: "error",
                globalDateInEffect: "error",
                globalRandom: "error",
                globalRandomInEffect: "error",
                globalTimers: "error",
                globalTimersInEffect: "error",
                globalConsole: "error",
                globalConsoleInEffect: "error",
                globalFetch: "error",
                globalFetchInEffect: "error",
                processEnv: "error",
                processEnvInEffect: "error",
                cryptoRandomUUID: "error",
                cryptoRandomUUIDInEffect: "error",
                nodeBuiltinImport: "error",
                globalJson: "error",
                globalJsonInEffect: "error",
                schemaSync: "error",
              },
            },
          },
          {
            include: [
              "${configDir}/apps/*/src/main.ts",
              "${configDir}/apps/*/src/**/app-layer.ts",
              "${configDir}/../../apps/*/src/main.ts",
              "${configDir}/../../apps/*/src/**/app-layer.ts",
            ],
            options: {
              diagnosticSeverity: {
                strictEffectProvide: "off",
              },
            },
          },
          {
            include: [
              "${configDir}/**/test/**/*.ts",
              "${configDir}/../../modules/**/test/**/*.ts",
              "${configDir}/../../packages/**/test/**/*.ts",
              "${configDir}/../../apps/**/test/**/*.ts",
            ],
            options: {
              diagnosticSeverity: {
                strictEffectProvide: "off",
              },
            },
          },
        ],
      },
    ],
  },
};

// packs/effect-ts/checks/src/install.ts
import {
  existsSync as existsSync2,
  globSync,
  readFileSync as readFileSync2,
  realpathSync,
} from "node:fs";
import { dirname as dirname2, join as join2, matchesGlob } from "node:path";

// packs/effect-ts/checks/src/tsconfig.ts
import { existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, isAbsolute, join, posix, resolve } from "node:path";
var field = (value, key) =>
  typeof value === "object" && value !== null && key in value ? Reflect.get(value, key) : undefined;
var isFile = (path) => existsSync(path) && statSync(path).isFile();
function parseJsonc(text) {
  let pos = 0;
  const len = text.length;
  const skipWsAndComments = () => {
    while (pos < len) {
      const ch = text[pos];
      if (
        ch === " " ||
        ch === "\t" ||
        ch ===
          `
` ||
        ch === "\r"
      ) {
        pos += 1;
        continue;
      }
      if (ch === "/" && text[pos + 1] === "/") {
        pos += 2;
        while (
          pos < len &&
          text[pos] !==
            `
`
        )
          pos += 1;
        continue;
      }
      if (ch === "/" && text[pos + 1] === "*") {
        pos += 2;
        while (pos < len && !(text[pos] === "*" && text[pos + 1] === "/")) pos += 1;
        if (pos >= len) throw new Error("Unterminated block comment in JSONC");
        pos += 2;
        continue;
      }
      break;
    }
  };
  const parseString = () => {
    pos += 1;
    let out = "";
    while (pos < len) {
      const ch = text[pos];
      if (ch === '"') {
        pos += 1;
        return out;
      }
      if (ch === "\\") {
        pos += 1;
        const esc = text[pos];
        if (esc === undefined) throw new Error("Unterminated escape in JSONC string");
        if (esc === '"' || esc === "\\" || esc === "/") {
          out += esc;
          pos += 1;
        } else if (esc === "b") {
          out += "\b";
          pos += 1;
        } else if (esc === "f") {
          out += "\f";
          pos += 1;
        } else if (esc === "n") {
          out += `
`;
          pos += 1;
        } else if (esc === "r") {
          out += "\r";
          pos += 1;
        } else if (esc === "t") {
          out += "\t";
          pos += 1;
        } else if (esc === "u") {
          const hex = text.slice(pos + 1, pos + 5);
          if (!/^[0-9a-fA-F]{4}$/.test(hex)) {
            throw new Error(`Invalid unicode escape \\u${hex} in JSONC`);
          }
          out += String.fromCharCode(Number.parseInt(hex, 16));
          pos += 5;
        } else {
          throw new Error(`Invalid escape \\${esc} in JSONC string`);
        }
        continue;
      }
      out += ch;
      pos += 1;
    }
    throw new Error("Unterminated string in JSONC");
  };
  const parseNumber = () => {
    const start = pos;
    if (text[pos] === "-") pos += 1;
    while (pos < len && /[0-9]/.test(text[pos] ?? "")) pos += 1;
    if (text[pos] === ".") {
      pos += 1;
      while (pos < len && /[0-9]/.test(text[pos] ?? "")) pos += 1;
    }
    if (text[pos] === "e" || text[pos] === "E") {
      pos += 1;
      if (text[pos] === "+" || text[pos] === "-") pos += 1;
      while (pos < len && /[0-9]/.test(text[pos] ?? "")) pos += 1;
    }
    const raw = text.slice(start, pos);
    const num = Number(raw);
    if (!Number.isFinite(num)) throw new Error(`Invalid number ${raw} in JSONC`);
    return num;
  };
  const parseValue = () => {
    skipWsAndComments();
    const ch = text[pos];
    if (ch === undefined) throw new Error("Unexpected end of JSONC input");
    if (ch === '"') return parseString();
    if (ch === "{") {
      pos += 1;
      const obj = {};
      skipWsAndComments();
      if (text[pos] === "}") {
        pos += 1;
        return obj;
      }
      while (pos < len) {
        skipWsAndComments();
        if (text[pos] === "}") {
          pos += 1;
          return obj;
        }
        if (text[pos] !== '"') {
          throw new Error(`Expected object key string at position ${pos} in JSONC`);
        }
        const key = parseString();
        skipWsAndComments();
        if (text[pos] !== ":") throw new Error(`Expected ':' at position ${pos} in JSONC`);
        pos += 1;
        obj[key] = parseValue();
        skipWsAndComments();
        if (text[pos] === ",") {
          pos += 1;
          continue;
        }
        if (text[pos] === "}") {
          pos += 1;
          return obj;
        }
        throw new Error(`Expected ',' or '}' at position ${pos} in JSONC`);
      }
      throw new Error("Unterminated object in JSONC");
    }
    if (ch === "[") {
      pos += 1;
      const arr = [];
      skipWsAndComments();
      if (text[pos] === "]") {
        pos += 1;
        return arr;
      }
      while (pos < len) {
        skipWsAndComments();
        if (text[pos] === "]") {
          pos += 1;
          return arr;
        }
        arr.push(parseValue());
        skipWsAndComments();
        if (text[pos] === ",") {
          pos += 1;
          continue;
        }
        if (text[pos] === "]") {
          pos += 1;
          return arr;
        }
        throw new Error(`Expected ',' or ']' at position ${pos} in JSONC`);
      }
      throw new Error("Unterminated array in JSONC");
    }
    if (text.startsWith("true", pos)) {
      pos += 4;
      return true;
    }
    if (text.startsWith("false", pos)) {
      pos += 5;
      return false;
    }
    if (text.startsWith("null", pos)) {
      pos += 4;
      return null;
    }
    if (ch === "-" || (ch >= "0" && ch <= "9")) return parseNumber();
    throw new Error(`Unexpected token ${JSON.stringify(ch)} at position ${pos} in JSONC`);
  };
  const result = parseValue();
  skipWsAndComments();
  if (pos !== len) throw new Error(`Unexpected trailing content at position ${pos} in JSONC`);
  return result;
}
function holdsPackage(dir, spec) {
  const name = spec
    .split("/")
    .slice(0, spec.startsWith("@") ? 2 : 1)
    .join("/");
  for (let current = resolve(dir); ; current = dirname(current)) {
    if (isFile(join(current, "node_modules", name, "package.json"))) return true;
    if (dirname(current) === current) return false;
  }
}
var isPath = (spec) => spec.startsWith(".") || isAbsolute(spec);
function resolveExtends(dir, spec, fromFile) {
  const within = (base) => [base, `${base}.json`, join(base, "tsconfig.json")].find(isFile);
  if (isPath(spec)) return within(resolve(dir, spec));
  for (let current = resolve(dir); ; current = dirname(current)) {
    const found = within(join(current, "node_modules", spec));
    if (found !== undefined) return found;
    if (dirname(current) === current) break;
  }
  if (fromFile !== undefined && holdsPackage(dir, spec)) {
    const req = createRequire(fromFile);
    const candidates = spec.endsWith(".json")
      ? [spec]
      : [spec, `${spec}.json`, `${spec}/tsconfig.json`];
    for (const candidate of candidates) {
      try {
        return req.resolve(candidate);
      } catch {}
    }
  }
  return;
}
var EFFECT_LANGUAGE_SERVICE_PLUGIN = "@effect/language-service";
var isRecord2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function mergePlugins(base, own) {
  if (own === undefined) return base;
  if (!Array.isArray(own) || !Array.isArray(base)) return own;
  const baseEffect = base.find(
    (entry) => isRecord2(entry) && entry["name"] === EFFECT_LANGUAGE_SERVICE_PLUGIN,
  );
  const ownIndex = own.findIndex(
    (entry) => isRecord2(entry) && entry["name"] === EFFECT_LANGUAGE_SERVICE_PLUGIN,
  );
  if (!isRecord2(baseEffect) || ownIndex === -1) return own;
  const ownEffect = own[ownIndex];
  if (!isRecord2(ownEffect)) return own;
  const merged = { ...baseEffect, ...ownEffect };
  const baseSeverity = baseEffect["diagnosticSeverity"];
  const ownSeverity = ownEffect["diagnosticSeverity"];
  if (isRecord2(baseSeverity) || isRecord2(ownSeverity)) {
    merged["diagnosticSeverity"] = {
      ...(isRecord2(baseSeverity) ? baseSeverity : {}),
      ...(isRecord2(ownSeverity) ? ownSeverity : {}),
    };
  }
  const baseOverrides = baseEffect["overrides"];
  const ownOverrides = ownEffect["overrides"];
  if (Array.isArray(baseOverrides) || Array.isArray(ownOverrides)) {
    merged["overrides"] = [
      ...(Array.isArray(baseOverrides) ? baseOverrides : []),
      ...(Array.isArray(ownOverrides) ? ownOverrides : []),
    ];
  }
  return own.map((entry, idx) => (idx === ownIndex ? merged : entry));
}
var toPosix = (value) => value.replaceAll("\\", "/");
var CONFIG_DIR = "${configDir}";
function rebaseGlob(pattern, fromDir, toDir) {
  if (isAbsolute(pattern) || pattern.startsWith(CONFIG_DIR)) return pattern;
  const rel = posix.relative(toPosix(toDir), toPosix(fromDir));
  if (rel === "" || rel === ".") return pattern;
  const joined = posix.normalize(posix.join(rel, toPosix(pattern)));
  return joined === "." ? "" : joined;
}
function mapOverrideGlobs(plugins, rewrite) {
  if (!Array.isArray(plugins)) return plugins;
  return plugins.map((entry) => {
    if (!isRecord2(entry) || entry["name"] !== EFFECT_LANGUAGE_SERVICE_PLUGIN) return entry;
    const overrides = entry["overrides"];
    if (!Array.isArray(overrides)) return entry;
    const rewritten = overrides.flatMap((override) => {
      if (!isRecord2(override)) return [override];
      const next = { ...override };
      const { include, exclude } = override;
      if (Array.isArray(include)) {
        const globs = rewrite(include);
        if (include.length > 0 && globs.length === 0) return [];
        next["include"] = globs;
      }
      if (Array.isArray(exclude)) {
        const globs = rewrite(exclude);
        if (exclude.length > 0 && globs.length === 0) delete next["exclude"];
        else next["exclude"] = globs;
      }
      return [next];
    });
    return { ...entry, overrides: rewritten };
  });
}
function rebasePluginOverrides(plugins, fromDir, toDir) {
  if (resolve(fromDir) === resolve(toDir)) return plugins;
  return mapOverrideGlobs(plugins, (globs) =>
    globs.map((glob) => (typeof glob === "string" ? rebaseGlob(glob, fromDir, toDir) : glob)),
  );
}
var segmentMatches = (glob, name) =>
  new RegExp(
    `^${glob
      .replace(/[.+^${}()|[\]\\]/g, "\\$&")
      .replaceAll("*", "[^/]*")
      .replaceAll("?", "[^/]")}$`,
  ).test(name);
function below(glob, dirs) {
  const [dir, ...deeper] = dirs;
  if (dir === undefined) return glob.length === 0 ? [] : [glob.join("/")];
  const [segment, ...rest] = glob;
  if (segment === undefined) return [];
  if (segment === "**") return [...below(rest, dirs), ...below(glob, deeper)];
  return segmentMatches(segment, dir) ? below(rest, deeper) : [];
}
function resolveLeafOverrides(plugins, leafDir) {
  const parents = leafDir === undefined ? [] : toPosix(resolve(leafDir)).split("/").slice(1);
  return mapOverrideGlobs(plugins, (globs) => [
    ...new Set(
      globs.flatMap((glob) => {
        if (typeof glob !== "string" || isAbsolute(glob)) return [glob];
        const own = glob.startsWith(CONFIG_DIR)
          ? glob.slice(CONFIG_DIR.length).replace(/^\/+/, "")
          : glob;
        const segments = posix.normalize(toPosix(own)).split("/");
        const climbs = segments.findIndex((segment) => segment !== "..");
        if (climbs === 0) return [own];
        if (climbs === -1 || climbs > parents.length) return [];
        return below(segments.slice(climbs), parents.slice(-climbs));
      }),
    ),
  ]);
}
function readChain(path, options) {
  const chain = readLinks(path, options);
  return { ...chain, plugins: resolveLeafOverrides(chain.plugins, dirname(resolve(path))) };
}
function readLinks(path, options, seen = new Set()) {
  const full = resolve(path);
  if (seen.has(full)) {
    if (options?.strictExtends === true) {
      throw new Error(`Circular tsconfig extends detected at ${full}`);
    }
    return { specs: [], plugins: undefined, compilerOptions: {}, unresolved: [] };
  }
  const parsed = parseJsonc(readFileSync(full, "utf8"));
  const raw = field(parsed, "extends");
  const rawSpecs = Array.isArray(raw) ? raw : raw === undefined ? [] : [raw];
  const specs = [];
  for (const [idx, entry] of rawSpecs.entries()) {
    if (typeof entry === "string") {
      specs.push(entry);
    } else if (options?.strictExtends === true) {
      throw new Error(`tsconfig extends[${idx}] in ${full} must be a string`);
    }
  }
  const ownOptions = field(parsed, "compilerOptions");
  const own = field(ownOptions, "plugins");
  let plugins;
  const compilerOptions = {};
  const all = [...specs];
  const unresolved = [];
  const owned = !full.split(/[\\/]/).includes("node_modules");
  const nextSeen = new Set([...seen, full]);
  const bundled =
    options?.packBase === undefined
      ? []
      : Array.isArray(options.packBase)
        ? options.packBase
        : [options.packBase];
  for (const spec of specs) {
    const matchedBundled = bundled.find((entry) => entry.specs.includes(spec));
    if (matchedBundled !== undefined) {
      plugins = mergePlugins(plugins, matchedBundled.plugins);
      continue;
    }
    const target = resolveExtends(dirname(full), spec, full);
    if (target === undefined) {
      if (options?.strictExtends === true) {
        throw new Error(`Unable to resolve tsconfig extends "${spec}" from ${full}`);
      }
      if (owned) {
        const uninstalled = !isPath(spec) && !holdsPackage(dirname(full), spec);
        unresolved.push({ spec, from: full, uninstalled });
      }
      continue;
    }
    const base = readLinks(target, options, nextSeen);
    all.push(...base.specs);
    unresolved.push(...base.unresolved);
    Object.assign(compilerOptions, base.compilerOptions);
    plugins = mergePlugins(
      plugins,
      rebasePluginOverrides(base.plugins, dirname(target), dirname(full)),
    );
  }
  Object.assign(compilerOptions, isRecord2(ownOptions) ? ownOptions : {});
  return { specs: all, plugins: mergePlugins(plugins, own), compilerOptions, unresolved };
}

// packs/effect-ts/checks/src/install.ts
var record = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value))
    : {};
function read(root, path) {
  const text = readFileSync2(join2(root, path), "utf8");
  return { path, text, json: record(parseJsonc(text)) };
}
function manifests(root) {
  if (!existsSync2(join2(root, "package.json"))) return [];
  const top = read(root, "package.json");
  const declared = top.json["workspaces"];
  const nested = record(declared)["packages"];
  const globs = Array.isArray(declared) ? declared : Array.isArray(nested) ? nested : [];
  return [top, ...membersOf(root, globs)];
}
function membersOf(root, globs) {
  const patterns = globs.filter((glob) => typeof glob === "string");
  const excluded = patterns.filter((glob) => glob.startsWith("!")).map((glob) => glob.slice(1));
  const members = new Set();
  for (const glob of patterns.filter((glob) => !glob.startsWith("!")))
    for (const match of globSync(`${glob.replace(/\/$/, "")}/package.json`, { cwd: root })) {
      const found = match.replaceAll("\\", "/");
      const dir = found.slice(0, -"/package.json".length);
      if (
        !found.split("/").includes("node_modules") &&
        !excluded.some((pattern) => matchesGlob(dir, pattern))
      )
        members.add(found);
    }
  return [...members].sort((a, b) => (a < b ? -1 : 1)).map((path) => read(root, path));
}
var PATCH = /effect-tsgo\s+patch\b([^&;|]*)/;
var RUN_SCRIPT = /(?<![\w-])(?:bun|npm|pnpm|yarn)\s+run\s+(?:-\S+\s+)*([^\s&;|"']+)/g;
function patchScripts(manifest) {
  const scripts = record(manifest.json["scripts"]);
  const onInstall = new Set(["preinstall", "install", "postinstall", "prepare"]);
  for (const script of onInstall) {
    const command = scripts[script];
    if (typeof command === "string") {
      for (const [, next] of command.matchAll(RUN_SCRIPT))
        if (next !== undefined) onInstall.add(next);
    }
  }
  return Object.entries(scripts).flatMap(([script, command]) => {
    if (typeof command !== "string") return [];
    const runs = [...command.matchAll(new RegExp(PATCH, "g"))].map((match) => match[1] ?? "");
    return runs.length === 0 ? [] : [{ script, command, runs, onInstall: onInstall.has(script) }];
  });
}
var turnsOff = (args, flag) =>
  new RegExp(`(?<!\\S)(?:--no-${flag}(?![\\w-])|--${flag}[= ]false\\b)`).test(args);
function installed(from, name) {
  for (let dir = from; ; dir = dirname2(dir)) {
    const folder = join2(dir, "node_modules", name);
    if (existsSync2(join2(folder, "package.json"))) {
      const { version } = read(folder, "package.json").json;
      return { dir: realpathSync(folder), version: typeof version === "string" ? version : "" };
    }
    if (dir === dirname2(dir)) return;
  }
}
function lintScopes(cwd) {
  const vitePlus = installed(cwd, "vite-plus");
  return vitePlus === undefined ? [cwd] : [cwd, vitePlus.dir];
}
function repositoryRoot(cwd) {
  let nearest;
  for (let dir = cwd; ; dir = dirname2(dir)) {
    if (existsSync2(join2(dir, "package.json"))) {
      if (read(dir, "package.json").json["workspaces"] !== undefined) return dir;
      nearest ??= dir;
    }
    if (existsSync2(join2(dir, ".git")) || dir === dirname2(dir)) return nearest;
  }
}
function declinesTsrs(cwd, version) {
  const root = repositoryRoot(cwd);
  if (root === undefined) return false;
  return manifests(root).some(
    (manifest, index) =>
      patchScripts(manifest).some(
        ({ onInstall, runs }) => onInstall && runs.some((args) => turnsOff(args, "tsrs")),
      ) &&
      (index === 0 ||
        lintScopes(realpathSync(join2(root, dirname2(manifest.path)))).some(
          (from) => installed(from, "tsrs")?.version === version,
        )),
  );
}
function lintingTsrs(env, argv) {
  if (argv.includes("--lsp")) return;
  const launcher = env["OXLINT_TSGOLINT_PATH"];
  if (launcher !== undefined)
    return /(?:^|[\\/])tsrs-lint(?:\.cmd|\.exe)?$/.test(launcher) && existsSync2(launcher)
      ? dirname2(dirname2(launcher))
      : undefined;
  const [, program, command] = argv;
  if (command !== "check" || program === undefined || !existsSync2(program)) return;
  const vitePlus = /^(.*[\\/]vite-plus)[\\/](?:bin[\\/]vp|dist[\\/]bin\.js)$/.exec(
    realpathSync(program),
  )?.[1];
  return vitePlus === undefined ? undefined : installed(vitePlus, "tsrs")?.dir;
}
function unpatchedTsrs(env, argv, cwd) {
  if (env["EFFECT_TSGO_OXLINT_BINDING"] !== undefined || env["TSRS_BINARY"] !== undefined) return;
  const folder = lintingTsrs(env, argv);
  if (folder === undefined) return;
  const tsrs = realpathSync(folder);
  const linux = process.platform === "linux";
  const platform = installed(
    tsrs,
    `@tsrs/${process.platform}-${process.arch}${linux ? "-gnu" : ""}`,
  );
  if (platform === undefined) return;
  const binary = join2(platform.dir, process.platform === "win32" ? "tsrs.exe" : "tsrs");
  if (existsSync2(`${binary}.original`)) return;
  if (
    linux &&
    record(record(process.report.getReport())["header"])["glibcVersionRuntime"] === undefined
  )
    return;
  return declinesTsrs(cwd, platform.version) ? undefined : binary;
}

// packs/effect-ts/checks/src/effect-tsgo-rules.ts
function buildEffectTsgoSeverityMap(options) {
  return {
    error: options.ignoreEffectErrorsInTscExitCode ? "off" : "error",
    warning: options.ignoreEffectWarningsInTscExitCode ? "off" : "error",
    suggestion:
      options.includeSuggestionsInTsc && !options.ignoreEffectSuggestionsInTscExitCode
        ? "error"
        : "off",
    message: "off",
    off: "off",
  };
}
var PACK_BASE_SPECS = [
  "pack-effect-ts/tsconfig.base.json",
  "pack-effect-ts/tsconfig.base",
];
var PACK_COMPILER_BASE_SPECS = [
  "pack-effect-ts/tsconfig.compiler.json",
  "pack-effect-ts/tsconfig.compiler",
];
var VALID_EFFECT_SEVERITIES = {
  error: "error",
  warning: "warning",
  suggestion: "suggestion",
  message: "message",
  off: "off",
};
var field2 = (value, key) =>
  typeof value === "object" && value !== null && key in value ? Reflect.get(value, key) : undefined;
var isRecord3 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isFile2 = (filePath) => existsSync3(filePath) && statSync2(filePath).isFile();
function toEffectTsgoRuleName(diagnosticKey) {
  const kebab = diagnosticKey
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
  return `effecttsgo/${kebab}`;
}
function parseEffectSeverity(diagnosticKey, severity) {
  if (typeof severity === "string") {
    const parsed = VALID_EFFECT_SEVERITIES[severity];
    if (parsed !== undefined) return parsed;
  }
  throw new Error(
    `tsconfig diagnosticSeverity.${diagnosticKey} has unsupported severity ${JSON.stringify(severity)}`,
  );
}
function readExitCodeOptions(plugin) {
  const readBool = (key, defaultValue) => {
    const val = field2(plugin, key);
    if (val === undefined) return defaultValue;
    if (typeof val !== "boolean") {
      throw new Error(`tsconfig @effect/language-service.${key} must be a boolean`);
    }
    return val;
  };
  return {
    ignoreEffectErrorsInTscExitCode: readBool("ignoreEffectErrorsInTscExitCode", false),
    ignoreEffectWarningsInTscExitCode: readBool("ignoreEffectWarningsInTscExitCode", false),
    ignoreEffectSuggestionsInTscExitCode: readBool("ignoreEffectSuggestionsInTscExitCode", true),
    includeSuggestionsInTsc: readBool("includeSuggestionsInTsc", true),
  };
}
function mapSeverityRecord(value, severityMap) {
  const out = {};
  if (!isRecord3(value)) return out;
  for (const [key, severity] of Object.entries(value)) {
    out[toEffectTsgoRuleName(key)] = severityMap[parseEffectSeverity(key, severity)];
  }
  return out;
}
function stringList(value, label) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    throw new Error(`tsconfig ${label} must be an array of strings`);
  }
  return value.map((entry, idx) => {
    if (typeof entry !== "string") {
      throw new Error(`tsconfig ${label}[${idx}] must be a string`);
    }
    return entry;
  });
}
function resolveEffectTsgoSchemaPath(fromFile) {
  const files = [
    ...(fromFile !== undefined ? [resolve2(fromFile)] : []),
    join3(process.cwd(), "package.json"),
    fileURLToPath(import.meta.url),
  ];
  for (const file of files) {
    const tsgo = installed(dirname3(file), "@effect/tsgo");
    const schemaPath = tsgo === undefined ? undefined : join3(tsgo.dir, "schema.json");
    if (schemaPath !== undefined && isFile2(schemaPath)) return schemaPath;
  }
  throw new Error(
    "Unable to resolve @effect/tsgo/schema.json; install @effect/tsgo to use effectTsgo",
  );
}
function loadEffectTsgoSchemaDefaults(fromFile) {
  const schemaPath = resolveEffectTsgoSchemaPath(fromFile);
  const parsed = parseJsonc(readFileSync3(schemaPath, "utf8"));
  const props = field2(
    field2(
      field2(parsed, "definitions"),
      "effectLanguageServicePluginDiagnosticSeverityDefinition",
    ),
    "properties",
  );
  if (!isRecord3(props) || Object.keys(props).length === 0) {
    throw new Error(
      `@effect/tsgo/schema.json at ${schemaPath} is missing diagnosticSeverity default definitions`,
    );
  }
  const defaults = {};
  for (const [diagnosticKey, spec] of Object.entries(props)) {
    defaults[toEffectTsgoRuleName(diagnosticKey)] = parseEffectSeverity(
      diagnosticKey,
      field2(spec, "default"),
    );
  }
  return defaults;
}
function deriveFromPlugins(plugins, rawSchemaDefaults) {
  const plugin = Array.isArray(plugins)
    ? plugins.find((entry) => field2(entry, "name") === "@effect/language-service")
    : undefined;
  if (plugin === undefined) {
    throw new Error("tsconfig is missing the @effect/language-service plugin entry");
  }
  const severityMap = buildEffectTsgoSeverityMap(readExitCodeOptions(plugin));
  const rules = {};
  for (const [ruleName, defaultSev] of Object.entries(rawSchemaDefaults)) {
    rules[ruleName] = severityMap[defaultSev];
  }
  Object.assign(rules, mapSeverityRecord(field2(plugin, "diagnosticSeverity"), severityMap));
  const rawOverrides = field2(plugin, "overrides");
  const overrides = [];
  if (Array.isArray(rawOverrides)) {
    for (const [idx, override] of rawOverrides.entries()) {
      const files = stringList(field2(override, "include"), `overrides[${idx}].include`);
      const excludeFiles = stringList(field2(override, "exclude"), `overrides[${idx}].exclude`);
      const overrideRules = mapSeverityRecord(
        field2(field2(override, "options"), "diagnosticSeverity"),
        severityMap,
      );
      if (Object.keys(overrideRules).length === 0) continue;
      const effectiveFiles = files.length > 0 ? files : ["**/*"];
      overrides.push(
        excludeFiles.length > 0
          ? { files: effectiveFiles, excludeFiles, rules: overrideRules }
          : { files: effectiveFiles, rules: overrideRules },
      );
    }
  }
  return { rules, overrides };
}
function deriveEffectTsgoOxlint(tsconfig, rawSchemaDefaults) {
  const plugins = resolveLeafOverrides(field2(field2(tsconfig, "compilerOptions"), "plugins"));
  return deriveFromPlugins(plugins, rawSchemaDefaults ?? loadEffectTsgoSchemaDefaults());
}
function loadDefaultEffectTsgoOxlint() {
  return deriveEffectTsgoOxlint(tsconfig_base_default, loadEffectTsgoSchemaDefaults());
}
function loadEffectTsgoOxlint(tsconfigPath) {
  const fullPath = resolve2(tsconfigPath);
  const rawSchemaDefaults = loadEffectTsgoSchemaDefaults(fullPath);
  const chain = readChain(fullPath, {
    strictExtends: true,
    packBase: [
      {
        specs: PACK_BASE_SPECS,
        plugins: field2(field2(tsconfig_base_default, "compilerOptions"), "plugins"),
      },
      {
        specs: PACK_COMPILER_BASE_SPECS,
        plugins: undefined,
      },
    ],
  });
  if (chain.plugins === undefined) {
    throw new Error(
      `tsconfig ${fullPath} (and its extends chain) is missing the @effect/language-service plugin entry`,
    );
  }
  return deriveFromPlugins(chain.plugins, rawSchemaDefaults);
}

// packs/effect-ts/checks/src/vite-preset.ts
var ignorePatterns = [
  "node_modules/**",
  "dist/**",
  "packages/*/dist/**",
  "apps/*/dist/**",
  "modules/*/dist/**",
  "tools/*/dist/**",
  "plugins/*/dist/**",
  "site/dist/**",
  "repos/**",
  ".agent-packs.seeds/**",
  ".canon/**",
  ".omp/**",
  "canon.yaml",
  "AGENTS.md",
];
var LOCKED_RULE_CANONICAL = {
  "typescript/no-explicit-any": "typescript/no-explicit-any",
  "@typescript-eslint/no-explicit-any": "typescript/no-explicit-any",
  "no-explicit-any": "typescript/no-explicit-any",
  "react-hooks/exhaustive-deps": "react-hooks/exhaustive-deps",
  "react/exhaustive-deps": "react-hooks/exhaustive-deps",
};
function canonicalLockedRule(key) {
  return LOCKED_RULE_CANONICAL[key] ?? (key.startsWith("effecttsgo/") ? key : undefined);
}
function isLoweredRuleLevel(level) {
  if (level === "off" || level === "allow" || level === "warn" || level === 0 || level === 1) {
    return true;
  }
  if (Array.isArray(level) && level.length > 0) return isLoweredRuleLevel(level[0]);
  return false;
}
function assertLockedRulesIntact(rules, where) {
  if (typeof rules !== "object" || rules === null || Array.isArray(rules)) return;
  for (const [key, level] of Object.entries(rules)) {
    const canonical = canonicalLockedRule(key);
    if (canonical !== undefined && isLoweredRuleLevel(level)) {
      throw new Error(
        `definePreset: ${where} lowers locked rule "${key}" (${canonical}) to ${JSON.stringify(level)}: remove the override so "${canonical}" stays "error"`,
      );
    }
  }
}
var ALLOWED_OPTION_KEYS = {
  ignore: true,
  fmtIgnore: true,
  lintIgnore: true,
  schemaTool: true,
  react: true,
  effectTsgo: true,
  waivers: true,
  today: true,
  lint: true,
};
function definePreset(options = {}) {
  const unknownKeys = Object.keys(options).filter((key) => !(key in ALLOWED_OPTION_KEYS));
  if (unknownKeys.length > 0) {
    throw new Error(
      `definePreset received unknown option(s): ${unknownKeys.join(", ")}. Allowed options: ${Object.keys(ALLOWED_OPTION_KEYS).join(", ")}`,
    );
  }
  const {
    ignore = [],
    fmtIgnore = [],
    lintIgnore = [],
    schemaTool = "effect",
    react = false,
    effectTsgo = false,
    waivers = [],
    today,
    lint = {},
  } = options;
  if (schemaTool !== "effect" && schemaTool !== "zod") {
    throw new Error(
      `definePreset invalid schemaTool ${JSON.stringify(schemaTool)}: expected "effect" or "zod"`,
    );
  }
  if (typeof react !== "boolean") {
    throw new Error(`definePreset invalid react ${JSON.stringify(react)}: expected boolean`);
  }
  const {
    options: lintOptions = {},
    plugins: lintPlugins,
    rules: lintRules = {},
    overrides: lintOverrides = [],
    ...lintRest
  } = lint;
  const formatOnly = lintOptions["typeCheck"] === false && process.argv.includes("--no-lint");
  const unpatched =
    !formatOnly && (schemaTool === "effect" || effectTsgo !== false)
      ? unpatchedTsrs(process.env, process.argv, process.cwd())
      : undefined;
  if (unpatched !== undefined) {
    throw new Error(
      `definePreset: tsrs is not patched (${unpatched}), so the lint reports no Effect diagnostic and a floating Effect passes. Add --tsrs to the \`effect-tsgo patch\` of the prepare script in package.json and run \`bun run prepare\` (without such a script: \`bunx effect-tsgo patch --typescript --oxlint --tsrs\`). A repository that means to lint without the diagnostics writes --no-tsrs in that script.`,
    );
  }
  const { rule, overrides: scopedOverrides } = buildOxlintRestrictedOverrides(
    DEFAULT_STACK_POLICY,
    {
      usesEffect: schemaTool === "effect",
      waivers,
      today,
    },
  );
  let effectTsgoConfig;
  if (effectTsgo === true) {
    effectTsgoConfig = loadDefaultEffectTsgoOxlint();
  } else if (typeof effectTsgo === "object" && effectTsgo !== null) {
    const keys = Object.keys(effectTsgo);
    const badKeys = keys.filter((k) => k !== "tsconfig");
    if (badKeys.length > 0) {
      throw new Error(
        `definePreset effectTsgo received unknown option(s): ${badKeys.join(", ")}. Allowed options: tsconfig`,
      );
    }
    if (typeof effectTsgo.tsconfig !== "string" || effectTsgo.tsconfig.trim().length === 0) {
      throw new Error("definePreset effectTsgo.tsconfig must be a non-empty path string");
    }
    effectTsgoConfig = loadEffectTsgoOxlint(effectTsgo.tsconfig);
  } else if (effectTsgo !== false) {
    throw new Error(
      `definePreset invalid effectTsgo ${JSON.stringify(effectTsgo)}: expected boolean or { tsconfig: string }`,
    );
  }
  const effectTsgoEnabled = effectTsgoConfig !== undefined;
  const existingOverrides = Array.isArray(lintOverrides) ? lintOverrides : [];
  assertLockedRulesIntact(lintRules, "lint.rules");
  for (const ov of existingOverrides) {
    if (typeof ov === "object" && ov !== null && "rules" in ov) {
      assertLockedRulesIntact(Reflect.get(ov, "rules"), "lint.overrides[].rules");
    }
  }
  if (Array.isArray(lintPlugins)) {
    const pluginNames = lintPlugins.filter((p) => typeof p === "string");
    if (!pluginNames.includes("typescript")) {
      throw new Error(
        `definePreset: lint.plugins omits required plugin "typescript": keep "typescript" enabled so typescript/no-explicit-any and TypeScript rules run`,
      );
    }
  }
  const effectTsgoRules = effectTsgoConfig ? effectTsgoConfig.rules : {};
  const effectTsgoOverrides = effectTsgoConfig ? effectTsgoConfig.overrides : [];
  const combinedOverrides = [...scopedOverrides, ...effectTsgoOverrides, ...existingOverrides];
  const needExplicitPlugins = react || effectTsgoEnabled;
  const basePlugins = Array.isArray(lintPlugins)
    ? [...lintPlugins]
    : ["eslint", "typescript", "unicorn", "oxc"];
  const mergedPlugins = needExplicitPlugins
    ? [
        ...basePlugins,
        ...(react && !basePlugins.includes("react") ? ["react"] : []),
        ...(effectTsgoEnabled && !basePlugins.includes("effecttsgo") ? ["effecttsgo"] : []),
      ]
    : lintPlugins;
  return {
    fmt: {
      ignorePatterns: [...ignorePatterns, ...ignore, ...fmtIgnore],
    },
    lint: {
      ignorePatterns: [...ignorePatterns, ...ignore, ...lintIgnore],
      options: { typeAware: true, typeCheck: true, ...lintOptions },
      ...(mergedPlugins !== undefined ? { plugins: mergedPlugins } : {}),
      rules: {
        "no-restricted-imports": rule,
        "no-unused-private-class-members": "off",
        "typescript/no-explicit-any": "error",
        "react-hooks/exhaustive-deps": "error",
        ...effectTsgoRules,
        ...(typeof lintRules === "object" && lintRules !== null ? lintRules : {}),
      },
      ...(combinedOverrides.length > 0 ? { overrides: combinedOverrides } : {}),
      ...lintRest,
    },
    run: { cache: true },
  };
}
var preset = definePreset();
export { definePreset, ignorePatterns, preset };
