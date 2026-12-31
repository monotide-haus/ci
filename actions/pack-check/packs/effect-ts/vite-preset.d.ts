export interface StackPolicyWaiver {
  readonly package: string;
  readonly scope?: string | undefined;
  readonly reason: string;
  readonly issue: string;
  readonly expires: string;
  readonly observed: string;
  readonly rawFailures: number;
}

export interface PresetOptions {
  /** Added to the ignore patterns of both tools. */
  readonly ignore?: ReadonlyArray<string>;
  readonly fmtIgnore?: ReadonlyArray<string>;
  readonly lintIgnore?: ReadonlyArray<string>;
  /** Approved schema library of this repo: `"effect"` (default, bans `zod`) or `"zod"` (non-Effect TS repos). */
  readonly schemaTool?: "effect" | "zod";
  /** Enable the Oxlint `react` plugin so `react-hooks/exhaustive-deps` and React rules run on JSX/TSX code. */
  readonly react?: boolean;
  /** Enable Oxlint `effecttsgo` plugin + rules/overrides derived from the pack's `tsconfig.base.json` (`true`) or a consumer tsconfig (`{ tsconfig: "./tsconfig.base.json" }`). */
  readonly effectTsgo?: boolean | { readonly tsconfig: string };
  /** Dated waivers matching `stackPolicy.waivers` (`{ package, scope?, reason, issue, expires, observed, rawFailures }`); throws when expired or malformed. */
  readonly waivers?: ReadonlyArray<StackPolicyWaiver>;
  /** Override current ISO date (`YYYY-MM-DD`) for deterministic testing of waiver expiry. */
  readonly today?: string;
  /** Merged over the lint block; `options` is merged key by key. */
  readonly lint?: { readonly options?: Readonly<Record<string, unknown>> } & Readonly<Record<string, unknown>>;
}

export interface Preset {
  readonly fmt: { readonly ignorePatterns: Array<string> };
  readonly lint: { readonly ignorePatterns: Array<string>; readonly options: Record<string, unknown> } & Record<string, unknown>;
  readonly run: { readonly cache: boolean };
}

export const ignorePatterns: ReadonlyArray<string>;
export function definePreset(options?: PresetOptions): Preset;
export const preset: Preset;
