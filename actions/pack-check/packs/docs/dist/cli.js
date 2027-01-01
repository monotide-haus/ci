#!/usr/bin/env bun
// @bun
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true
    });
};

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/regexes.js
var exports_regexes = {};
__export(exports_regexes, {
  anyString: () => anyString,
  base64: () => base64,
  base64url: () => base64url,
  bigint: () => bigint,
  boolean: () => boolean,
  browserEmail: () => browserEmail,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  creditCard: () => creditCard,
  cuid: () => cuid,
  cuid2: () => cuid2,
  currencyCode: () => currencyCode,
  date: () => date,
  datetime: () => datetime,
  domain: () => domain,
  duration: () => duration,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  extendedDuration: () => extendedDuration,
  guid: () => guid,
  hex: () => hex,
  hostname: () => hostname,
  html5Email: () => html5Email,
  httpProtocol: () => httpProtocol,
  iban: () => iban,
  idnEmail: () => idnEmail,
  integer: () => integer,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  ksuid: () => ksuid,
  lowercase: () => lowercase,
  mac: () => mac,
  md5_base64: () => md5_base64,
  md5_base64url: () => md5_base64url,
  md5_hex: () => md5_hex,
  nanoid: () => nanoid,
  nanoidOfLength: () => nanoidOfLength,
  null: () => _null,
  number: () => number,
  rfc5322Email: () => rfc5322Email,
  sha1_base64: () => sha1_base64,
  sha1_base64url: () => sha1_base64url,
  sha1_hex: () => sha1_hex,
  sha256_base64: () => sha256_base64,
  sha256_base64url: () => sha256_base64url,
  sha256_hex: () => sha256_hex,
  sha384_base64: () => sha384_base64,
  sha384_base64url: () => sha384_base64url,
  sha384_hex: () => sha384_hex,
  sha512_base64: () => sha512_base64,
  sha512_base64url: () => sha512_base64url,
  sha512_hex: () => sha512_hex,
  string: () => string,
  time: () => time,
  ulid: () => ulid,
  undefined: () => _undefined,
  unicodeEmail: () => unicodeEmail,
  uppercase: () => uppercase,
  uuid: () => uuid,
  uuid4: () => uuid4,
  uuid6: () => uuid6,
  uuid7: () => uuid7,
  xid: () => xid
});

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
var exports_schemas2 = {};
__export(exports_schemas2, {
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base642,
  base64url: () => base64url2,
  bigint: () => bigint2,
  boolean: () => boolean2,
  catch: () => _catch,
  check: () => check,
  cidrv4: () => cidrv42,
  cidrv6: () => cidrv62,
  codec: () => codec,
  creditCard: () => creditCard2,
  cuid: () => cuid3,
  cuid2: () => cuid22,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date2,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e1642,
  email: () => email2,
  emoji: () => emoji2,
  enum: () => _enum,
  exactOptional: () => exactOptional,
  file: () => file,
  float32: () => float32,
  float64: () => float64,
  function: () => _function,
  guid: () => guid2,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban2,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv42,
  ipv6: () => ipv62,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid2,
  lazy: () => lazy,
  literal: () => literal,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  mac: () => mac2,
  map: () => map,
  meta: () => meta2,
  nan: () => nan,
  nanoid: () => nanoid2,
  nativeEnum: () => nativeEnum,
  never: () => never,
  nonoptional: () => nonoptional,
  null: () => _null3,
  nullable: () => nullable,
  nullish: () => nullish2,
  number: () => number2,
  object: () => object,
  optional: () => optional,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  prefault: () => prefault,
  preprocess: () => preprocess,
  promise: () => promise,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  set: () => set,
  strictObject: () => strictObject,
  string: () => string2,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  transform: () => transform,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid2,
  undefined: () => _undefined3,
  union: () => union,
  unknown: () => unknown,
  url: () => url,
  uuid: () => uuid2,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  void: () => _void2,
  xid: () => xid2,
  xor: () => xor
});

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/checks.js
var exports_checks2 = {};
__export(exports_checks2, {
  endsWith: () => _endsWith,
  gt: () => _gt,
  gte: () => _gte,
  includes: () => _includes,
  length: () => _length,
  lowercase: () => _lowercase,
  lt: () => _lt,
  lte: () => _lte,
  maxLength: () => _maxLength,
  maxSize: () => _maxSize,
  mime: () => _mime,
  minLength: () => _minLength,
  minSize: () => _minSize,
  multipleOf: () => _multipleOf,
  negative: () => _negative,
  nonnegative: () => _nonnegative,
  nonpositive: () => _nonpositive,
  normalize: () => _normalize,
  overwrite: () => _overwrite,
  positive: () => _positive,
  properties: () => _properties,
  property: () => _property,
  regex: () => _regex,
  size: () => _size,
  slugify: () => _slugify,
  startsWith: () => _startsWith,
  toLowerCase: () => _toLowerCase,
  toUpperCase: () => _toUpperCase,
  trim: () => _trim,
  uppercase: () => _uppercase
});

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/iso.js
var exports_iso = {};
__export(exports_iso, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date3,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array, separator = "|") {
  return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}

class Cached {
  constructor(getter) {
    this._getter = getter;
    this._value = undefined;
  }
  get value() {
    const getter = this._getter;
    if (getter !== undefined) {
      this._value = getter();
      this._getter = undefined;
    }
    return this._value;
  }
}
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== undefined && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-3.4028234663852886e38, 3.4028234663852886e38],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({ type: "optional", innerType: value })));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({ type: "nonoptional", innerType: value }));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a;
  for (let i = start;i < issues.length; i++) {
    (_a = issues[i]).schema ?? (_a.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config) {
  var _a;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a = iss).schema ?? (_a.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : undefined;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0;i < units - 1; i++) {
    if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? undefined : proto;
}
var installing;
var broke = false;
var breaker = {
  configurable: true,
  get() {
    broke = true;
    return;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = undefined;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: undefined };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a;
var _zodDesc = { value: undefined, enumerable: false };
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition;
      }
      try {
        return new Definition;
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition;
}
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = new Set;
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && new WeakSet;
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = undefined;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    if (initialized) {
      const own = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto = _.prototype;
    for (const k in proto) {
      if (!Object.prototype.hasOwnProperty.call(proto, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = undefined;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
var _issuesDesc = { value: undefined, enumerable: false };
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = undefined;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, undefined, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node = curr[el];
            if (terminal) {
              node._errors.push(mapper(issue));
            }
            curr = node;
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError;
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var parse = /* @__PURE__ */ _parse($ZodRealError);
var _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var parseAsync = /* @__PURE__ */ _parseAsync($ZodRealError);
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
function failure(Err, issues, ctx) {
  let error;
  return {
    success: false,
    get error() {
      if (!error) {
        error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = undefined;
        ctx = undefined;
      }
      return error;
    },
    set error(e) {
      error = e;
      issues = undefined;
      ctx = undefined;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = (schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== undefined) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === undefined)
      return false;
  }
  return validateFallback(schema, value, _ctx);
};
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
var _encode = (_Err) => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decode = (_Err) => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _encodeAsync = (_Err) => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decodeAsync = (_Err) => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var uuid4 = /* @__PURE__ */ uuid(4);
var uuid6 = /* @__PURE__ */ uuid(6);
var uuid7 = /* @__PURE__ */ uuid(7);
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
var unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
var idnEmail = unicodeEmail;
var browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var mac = (delimiter) => {
  const escapedDelim = escapeRegex(delimiter ?? ":");
  return new RegExp(`^(?:[0-9A-F]{2}${escapedDelim}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${escapedDelim}){5}[0-9a-f]{2}$`);
};
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var hostname = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/;
var domain = /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var creditCard = /^\d(?:[ -]?\d){11,18}$/;
var currencyCode = /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/;
var iban = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var bigint = /^-?\d+n?$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var _undefined = /^undefined$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;
var hex = /^[0-9a-fA-F]*$/;
function fixedBase64(bodyLength, padding) {
  return new RegExp(`^[A-Za-z0-9+/]{${bodyLength}}${padding}$`);
}
function fixedBase64url(length) {
  return new RegExp(`^[A-Za-z0-9_-]{${length}}$`);
}
var md5_hex = /^[0-9a-fA-F]{32}$/;
var md5_base64 = /* @__PURE__ */ fixedBase64(22, "==");
var md5_base64url = /* @__PURE__ */ fixedBase64url(22);
var sha1_hex = /^[0-9a-fA-F]{40}$/;
var sha1_base64 = /* @__PURE__ */ fixedBase64(27, "=");
var sha1_base64url = /* @__PURE__ */ fixedBase64url(27);
var sha256_hex = /^[0-9a-fA-F]{64}$/;
var sha256_base64 = /* @__PURE__ */ fixedBase64(43, "=");
var sha256_base64url = /* @__PURE__ */ fixedBase64url(43);
var sha384_hex = /^[0-9a-fA-F]{96}$/;
var sha384_base64 = /* @__PURE__ */ fixedBase64(64, "");
var sha384_base64url = /* @__PURE__ */ fixedBase64url(64);
var sha512_hex = /^[0-9a-fA-F]{128}$/;
var sha512_base64 = /* @__PURE__ */ fixedBase64(86, "==");
var sha512_base64url = /* @__PURE__ */ fixedBase64url(86);

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var _whenHasSize = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.size !== undefined;
};
var _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.length !== undefined;
};
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckBigIntFormat = /* @__PURE__ */ $constructor("$ZodCheckBigIntFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  const [minimum, maximum] = BIGINT_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (input < minimum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxSize = /* @__PURE__ */ $constructor("$ZodCheckMaxSize", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size <= def.maximum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinSize = /* @__PURE__ */ $constructor("$ZodCheckMinSize", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size >= def.minimum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckSizeEquals = /* @__PURE__ */ $constructor("$ZodCheckSizeEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size === def.size)
      return;
    const tooBig = size > def.size;
    payload.issues.push({
      origin: getSizableOrigin(input),
      ...tooBig ? { code: "too_big", maximum: def.size } : { code: "too_small", minimum: def.size },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units > def.maximum ? codePointLength(input) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function handleCheckPropertyResult(result, payload, property) {
  if (result.issues.length) {
    payload.issues.push(...prefixIssues(property, result.issues));
  }
}
var $ZodCheckProperty = /* @__PURE__ */ $constructor("$ZodCheckProperty", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    const result = def.schema._zod.run({
      value: payload.value[def.property],
      issues: []
    }, {});
    if (result instanceof Promise) {
      return result.then((result) => handleCheckPropertyResult(result, payload, def.property));
    }
    handleCheckPropertyResult(result, payload, def.property);
    return;
  };
});
var $ZodCheckProperties = /* @__PURE__ */ $constructor("$ZodCheckProperties", (inst, def) => {
  $ZodCheck.init(inst, def);
  hide(inst, Symbol.iterator, function* () {
    yield inst;
  });
  let entries;
  inst._zod.check = (payload) => {
    if (payload.value == null) {
      payload.issues.push({ expected: "object", code: "invalid_type", input: payload.value, inst });
      return;
    }
    entries ?? (entries = Reflect.ownKeys(def.shape).map((key) => [key, def.shape[key]]));
    const input = payload.value;
    let proms;
    for (const [key, schema] of entries) {
      const result = schema._zod.run({ value: input[key], issues: [] }, {});
      if (result instanceof Promise) {
        proms ?? (proms = []);
        proms.push(result.then((result) => handleCheckPropertyResult(result, payload, key)));
      } else {
        handleCheckPropertyResult(result, payload, key);
      }
    }
    if (proms)
      return Promise.all(proms).then(() => {
        return;
      });
    return;
  };
});
var $ZodCheckMimeType = /* @__PURE__ */ $constructor("$ZodCheckMimeType", (inst, def) => {
  $ZodCheck.init(inst, def);
  const mimeSet = new Set(def.mime);
  inst._zod.check = (payload) => {
    if (mimeSet.has(payload.value.type))
      return;
    payload.issues.push({
      code: "invalid_value",
      values: def.mime,
      input: payload.value.type,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join(`
`)}
};`);
    return factory(...Object.values(this.closed));
  }
}

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {}
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var URL_BAD_FORMAT = 1;
var URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
  hostname.lastIndex = 0;
  return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url = validateURL(trimmed, def);
      if (url === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== undefined && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === undefined ? nanoid : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
});
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodMAC = /* @__PURE__ */ $constructor("$ZodMAC", (inst, def) => {
  def.pattern ?? (def.pattern = mac(def.delimiter));
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
var CC_SANITIZE = /[- ]/g;
function isLuhnAlgo(digits) {
  let length = digits.length;
  let bit = 1;
  let sum = 0;
  while (length) {
    const value = digits.charCodeAt(--length) - 48;
    bit ^= 1;
    sum += bit ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][value] : value;
  }
  return sum % 10 === 0;
}
function isValidCreditCard(input) {
  if (!creditCard.test(input))
    return false;
  return isLuhnAlgo(input.replace(CC_SANITIZE, ""));
}
var $ZodCreditCard = /* @__PURE__ */ $constructor("$ZodCreditCard", (inst, def) => {
  def.pattern ?? (def.pattern = creditCard);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidCreditCard(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "credit_card",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isIso7064Mod97(iban2) {
  let remainder = 0;
  const len = iban2.length;
  for (let i = 4;i < len; i++) {
    const code = iban2.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  for (let i = 0;i < 4; i++) {
    const code = iban2.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  return remainder === 1;
}
function isValidIBAN(input) {
  if (!iban.test(input))
    return false;
  return isIso7064Mod97(input);
}
var $ZodIBAN = /* @__PURE__ */ $constructor("$ZodIBAN", (inst, def) => {
  def.pattern ?? (def.pattern = iban);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidIBAN(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "iban",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCustomStringFormat = /* @__PURE__ */ $constructor("$ZodCustomStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (def.fn(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodBigInt = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = bigint;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = BigInt(payload.value);
      } catch (_) {}
    if (typeof payload.value === "bigint")
      return payload;
    payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodBigIntFormat = /* @__PURE__ */ $constructor("$ZodBigIntFormat", (inst, def) => {
  $ZodCheckBigIntFormat.init(inst, def);
  $ZodBigInt.init(inst, def);
});
var $ZodSymbol = /* @__PURE__ */ $constructor("$ZodSymbol", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "symbol")
      return payload;
    payload.issues.push({
      expected: "symbol",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUndefined = /* @__PURE__ */ $constructor("$ZodUndefined", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _undefined;
  inst._zod.values = new Set([undefined]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "undefined",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodAny = /* @__PURE__ */ $constructor("$ZodAny", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodVoid = /* @__PURE__ */ $constructor("$ZodVoid", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "void",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodDate = /* @__PURE__ */ $constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) {
      try {
        payload.value = new Date(payload.value);
      } catch (_err) {}
    }
    const input = payload.value;
    const isDate = input instanceof Date;
    const isValidDate = isDate && !Number.isNaN(input.getTime());
    if (isValidDate)
      return payload;
    payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input,
      ...isDate ? { received: "Invalid Date" } : {},
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse(payload, ctx);
  };
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
var mapSize = (input) => input instanceof Map ? input.size : -1;
var setSize = (input) => input instanceof Set ? input.size : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== undefined && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === undefined) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, new Set);
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== undefined)
          propValues[key].add(undefined);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== undefined;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== undefined) ? "optional" : undefined);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
function handleExclusiveUnionResults(results, final, inst, ctx) {
  const matches = [];
  for (let i = 0;i < results.length; i++) {
    if (results[i].issues.length === 0)
      matches.push(i);
  }
  if (matches.length === 1) {
    final.value = results[matches[0]].value;
    return final;
  }
  if (matches.length === 0) {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
    });
  } else {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: [],
      inclusive: false,
      matches
    });
  }
  return final;
}
var $ZodXor = /* @__PURE__ */ $constructor("$ZodXor", (inst, def) => {
  $ZodUnion.init(inst, def);
  def.inclusive = false;
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        results.push(result);
      }
    }
    if (!async)
      return handleExclusiveUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleExclusiveUnionResults(results, payload, inst, ctx);
    });
  };
});
function discriminatorMap(def) {
  const map = new Map;
  for (const option of def.options) {
    const values = option._zod.propValues?.[def.discriminator];
    if (!values || values.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values) {
      if (map.has(value)) {
        if (value !== undefined)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map.set(value, null);
      } else {
        map.set(value, option);
      }
    }
  }
  return map;
}
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if (pv[zod.def.discriminator]?.has(undefined))
        undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          assignProp(propValues, k, new Set);
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1)
      propValues[zod.def.discriminator]?.delete(undefined);
    return propValues;
  });
  def.options.forEach((option, i) => {
    const propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const value = input?.[def.discriminator];
    const opt = disc.value.get(value);
    if (opt && (value !== undefined || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  const keyIssues = new Map;
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        input,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
    const proms = [];
    const optinStart = getTupleOptStart(items, "optin");
    const optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input.length < optinStart) {
        payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
        return payload;
      }
      if (input.length > items.length) {
        payload.issues.push({
          code: "too_big",
          maximum: items.length,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
      }
    }
    const itemResults = new Array(items.length);
    const abortEarly = def.rest ? ctx?.abortEarly : undefined;
    let itemAborted = false;
    for (let i = 0;i < items.length; i++) {
      const r = items[i]._zod.run({ value: input[i], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((rr) => {
          itemResults[i] = rr;
        }));
      } else {
        itemResults[i] = r;
        if (abortEarly && !itemAborted && r.issues.length)
          itemAborted = aborted(r);
      }
    }
    if (def.rest && !itemAborted) {
      let i = items.length - 1;
      const rest = input.slice(items.length);
      let seen = payload.issues.length;
      for (const el of rest) {
        if (abortEarly && payload.issues.length !== seen) {
          if (aborted(payload, seen))
            break;
          seen = payload.issues.length;
        }
        i++;
        const result = def.rest._zod.run({ value: el, issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((r) => handleTupleResult(r, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
    }
    return handleTupleResults(itemResults, payload, items, input, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1;i >= 0; i--) {
    const omittable = key === "optin" ? items[i]._zod.optin !== undefined : items[i]._zod.optout === "optional";
    if (!omittable)
      return i + 1;
  }
  return 0;
}
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
  for (let i = 0;i < items.length; i++) {
    const r = itemResults[i];
    const isPresent = i < input.length;
    if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
      final.value.length = i;
      break;
    }
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }
  for (let i = final.value.length - 1;i >= input.length; i--) {
    if (items[i]._zod.optout === "optional" && final.value[i] === undefined) {
      final.value.length = i;
    } else {
      break;
    }
  }
  return final;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else if (values) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodMap = /* @__PURE__ */ $constructor("$ZodMap", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Map)) {
      payload.issues.push({
        expected: "map",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    payload.value = memo ? memo.alloc(inst, payload, new Map, ctx) : new Map;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const [key, value] of input) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
      const valueResult = def.valueType._zod.run({ value, issues: [] }, ctx);
      if (keyResult instanceof Promise || valueResult instanceof Promise) {
        proms.push(Promise.all([keyResult, valueResult]).then(([keyResult, valueResult]) => {
          handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
        }));
      } else {
        handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
      }
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, mapSize);
});
function handleMapResult(keyResult, valueResult, final, key, input, inst, ctx) {
  if (keyResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, keyResult.issues));
    } else {
      final.issues.push({
        code: "invalid_key",
        origin: "map",
        input,
        inst,
        issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  if (valueResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, valueResult.issues));
    } else {
      final.issues.push({
        origin: "map",
        code: "invalid_element",
        input,
        inst,
        key,
        issues: valueResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  final.value.set(keyResult.value, valueResult.value);
}
var $ZodSet = /* @__PURE__ */ $constructor("$ZodSet", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Set)) {
      payload.issues.push({
        input,
        inst,
        expected: "set",
        code: "invalid_type"
      });
      return payload;
    }
    const proms = [];
    payload.value = memo ? memo.alloc(inst, payload, new Set, ctx) : new Set;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const item of input) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      const result = def.valueType._zod.run({ value: item, issues: [] }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleSetResult(result, payload)));
      } else
        handleSetResult(result, payload);
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, setSize);
});
function handleSetResult(result, final) {
  if (result.issues.length) {
    final.issues.push(...result.issues);
  }
  final.value.add(result.value);
}
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodFile = /* @__PURE__ */ $constructor("$ZodFile", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input instanceof File)
      return payload;
    payload.issues.push({
      expected: "file",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? undefined : result.value;
  return payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values = zod.def.innerType._zod.values;
    return values ? new Set([...values, undefined]) : undefined;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === undefined) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result) => handleOptionalResult(payload, result));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? new Set([...zod.def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodSuccess = /* @__PURE__ */ $constructor("$ZodSuccess", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError("ZodSuccess");
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.issues.length === 0;
        return payload;
      });
    }
    payload.value = result.issues.length === 0;
    return payload;
  };
});
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleCatchResult(payload, result, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodNaN = /* @__PURE__ */ $constructor("$ZodNaN", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "number" || !Number.isNaN(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "nan",
        code: "invalid_type"
      });
      return payload;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodCodec = /* @__PURE__ */ $constructor("$ZodCodec", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    const direction = ctx.direction || "forward";
    if (direction === "forward") {
      const left = def.in._zod.run(payload, ctx);
      if (left instanceof Promise) {
        return left.then((left) => handleCodecAResult(left, def, ctx));
      }
      return handleCodecAResult(left, def, ctx);
    } else {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handleCodecAResult(right, def, ctx));
      }
      return handleCodecAResult(right, def, ctx);
    }
  };
});
function handleCodecAResult(result, def, ctx) {
  if (result.issues.length) {
    result.aborted = true;
    return result;
  }
  const direction = ctx.direction || "forward";
  if (direction === "forward") {
    const transformed = def.transform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.out, ctx));
    }
    return handleCodecTxResult(result, transformed, def.out, ctx);
  } else {
    const transformed = def.reverseTransform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.in, ctx));
    }
    return handleCodecTxResult(result, transformed, def.in, ctx);
  }
}
function handleCodecTxResult(left, value, nextSchema, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return nextSchema._zod.run({ value, issues: left.issues }, ctx);
}
var $ZodPreprocess = /* @__PURE__ */ $constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
});
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
function leafPattern(schema) {
  const def = schema._zod.def;
  let pattern = def.pattern;
  let isInt = !!def.format?.includes("int");
  let minimum;
  let maximum;
  for (const ch of def.checks ?? []) {
    const d = ch._zod.def;
    if (d.pattern)
      pattern = d.pattern;
    isInt || (isInt = !!d.format?.includes("int"));
    const lo = d.minimum ?? d.length;
    const hi = d.maximum ?? d.length;
    if (lo !== undefined && (minimum === undefined || lo > minimum))
      minimum = lo;
    if (hi !== undefined && (maximum === undefined || hi < maximum))
      maximum = hi;
  }
  if (pattern)
    return pattern.source;
  if (minimum !== undefined && maximum !== undefined && minimum > maximum)
    return "(?!)";
  if (minimum !== undefined || maximum !== undefined)
    return string({ minimum, maximum }).source;
  const own = schema._zod.pattern;
  return (isInt && own === number ? integer : own)?.source;
}
function partPattern(schema) {
  const def = schema._zod.def;
  const own = schema._zod.pattern?.source;
  const inner = def.innerType ?? schema._zod.innerType;
  if (inner) {
    const before = inner._zod.pattern?.source;
    const after = partPattern(inner);
    if (own && before && after && after !== before) {
      return own.replace(cleanRegex(before), () => cleanRegex(after));
    }
    return own;
  }
  if (def.options) {
    const sources = def.options.map(partPattern);
    if (sources.every(Boolean))
      return `^(${sources.map((s) => cleanRegex(s)).join("|")})$`;
  }
  return leafPattern(schema);
}
var $ZodTemplateLiteral = /* @__PURE__ */ $constructor("$ZodTemplateLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const regexParts = [];
  for (const part of def.parts) {
    if (typeof part === "object" && part !== null) {
      const source = partPattern(part);
      if (!source) {
        throw new Error(`Invalid template literal part, no pattern found: ${[...part._zod.traits].shift()}`);
      }
      regexParts.push(cleanRegex(source));
    } else if (part === null || primitiveTypes.has(typeof part)) {
      regexParts.push(escapeRegex(`${part}`));
    } else {
      throw new Error(`Invalid template literal part: ${part}`);
    }
  }
  inst._zod.pattern = new RegExp(`^${regexParts.join("")}$`);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "string") {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "string",
        code: "invalid_type"
      });
      return payload;
    }
    inst._zod.pattern.lastIndex = 0;
    if (!inst._zod.pattern.test(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        code: "invalid_format",
        format: def.format ?? "template_literal",
        pattern: inst._zod.pattern.source
      });
      return payload;
    }
    return payload;
  };
});
var $ZodFunction = /* @__PURE__ */ $constructor("$ZodFunction", (inst, def) => {
  $ZodType.init(inst, def);
  Object.defineProperty(inst, "_def", { value: def });
  inst._zod.def = def;
  inst.implement = (func) => {
    if (typeof func !== "function") {
      throw new Error("implement() must be called with a function");
    }
    return Object.defineProperty(function(...args) {
      const parsedArgs = inst._def.input ? parse(inst._def.input, args) : args;
      const result = Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return parse(inst._def.output, result);
      }
      return result;
    }, "_zod", { value: inst._zod, enumerable: false });
  };
  inst.implementAsync = (func) => {
    if (typeof func !== "function") {
      throw new Error("implementAsync() must be called with a function");
    }
    return Object.defineProperty(async function(...args) {
      const parsedArgs = inst._def.input ? await parseAsync(inst._def.input, args) : args;
      const result = await Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return await parseAsync(inst._def.output, result);
      }
      return result;
    }, "_zod", { value: inst._zod, enumerable: false });
  };
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "function") {
      payload.issues.push({
        code: "invalid_type",
        expected: "function",
        input: payload.value,
        inst
      });
      return payload;
    }
    const hasPromiseOutput = inst._def.output && inst._def.output._zod.def.type === "promise";
    if (hasPromiseOutput) {
      payload.value = inst.implementAsync(payload.value);
    } else {
      payload.value = inst.implement(payload.value);
    }
    return payload;
  };
  inst.input = (...args) => {
    const F = inst.constructor;
    if (Array.isArray(args[0])) {
      return new F({
        type: "function",
        input: new $ZodTuple({
          type: "tuple",
          items: args[0],
          rest: args[1]
        }),
        output: inst._def.output
      });
    }
    return new F({
      type: "function",
      input: args[0],
      output: inst._def.output
    });
  };
  inst.output = (output) => {
    const F = inst.constructor;
    return new F({
      type: "function",
      input: inst._def.input,
      output
    });
  };
  return inst;
});
var $ZodPromise = /* @__PURE__ */ $constructor("$ZodPromise", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    return Promise.resolve(payload.value).then((inner) => def.innerType._zod.run({ value: inner, issues: [] }, ctx));
  };
});
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazyInternal(inst, "pattern", (zod) => zod.innerType?._zod?.pattern);
  defineLazyInternal(inst, "propValues", (zod) => zod.innerType?._zod?.propValues);
  defineLazyInternal(inst, "optin", (zod) => zod.innerType?._zod?.optin ?? undefined);
  defineLazyInternal(inst, "optout", (zod) => zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
class $ZodCyclicError extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
}
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap;
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
function isRecursive(inst, stack, resolve) {
  const cached = recursive.get(inst);
  if (cached !== undefined)
    return cached ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack, resolve);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge(raw ? shape(raw, true) : ASSUMED);
      check(def.catchall);
      break;
    }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType);
      check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check(el);
      break;
    case "intersection":
      check(def.left);
      check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in);
      check(def.out);
      break;
    case "function":
      check(def.input);
      check(def.output);
      break;
    case "lazy": {
      const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : undefined);
      merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
      break;
    }
    case "template_literal":
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check(value);
        else if (Array.isArray(value))
          for (const el of value)
            check(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = new WeakMap;
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
var handoff;
var open = [];
var memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = undefined;
    const entry = { value: empty, issues: null };
    bucket.set(payload.value, entry);
    open.push(entry);
    return empty;
  },
  guard(inst) {
    var _a;
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError;
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === undefined) {
          const walked = isRecursive(inst, new Set, false);
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: new WeakMap, backEdges: undefined };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = new WeakSet);
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = undefined;
        const entry = open.length > depth ? open.pop() : undefined;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry)
              entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry)
          entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== undefined && isRef(value) && backEdges.has(value);
}
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    nan: "NaN"
  };
  function getTypeName(type, input) {
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue) => {
    switch (issue.code) {
      case "invalid_type": {
        const expected = getTypeName(issue.expected);
        const receivedType = parsedType(issue.input);
        const received = getTypeName(receivedType, issue.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
      case "too_big": {
        const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
        const sizing = getSizing(issue.origin);
        if (sizing)
          return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
        const sizing = getSizing(issue.origin);
        if (sizing) {
          return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue.origin}`;
      case "invalid_union":
        if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) {
          const opts = issue.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a2;
class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
  return new Class(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mac(Class, params) {
  return new Class({
    type: "string",
    format: "mac",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _creditCard(Class, params) {
  return new Class({
    type: "string",
    format: "credit_card",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _iban(Class, params) {
  return new Class({
    type: "string",
    format: "iban",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
  return new Class(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float64(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "int32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "uint32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _bigint(Class, params) {
  return new Class({
    type: "bigint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "int64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "uint64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _symbol(Class, params) {
  return new Class({
    type: "symbol",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _undefined2(Class, params) {
  return new Class({
    type: "undefined",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null2(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _any(Class) {
  return new Class({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _void(Class, params) {
  return new Class({
    type: "void",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _date(Class, params) {
  return new Class({
    type: "date",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nan(Class, params) {
  return new Class({
    type: "nan",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _positive(params) {
  return _gt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _negative(params) {
  return _lt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonpositive(params) {
  return _lte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonnegative(params) {
  return _gte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxSize(maximum, params) {
  return new $ZodCheckMaxSize({
    check: "max_size",
    ...normalizeParams(params),
    maximum
  });
}
// @__NO_SIDE_EFFECTS__
function _minSize(minimum, params) {
  return new $ZodCheckMinSize({
    check: "min_size",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _size(size, params) {
  return new $ZodCheckSizeEquals({
    check: "size_equals",
    ...normalizeParams(params),
    size
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _property(property, schema, params) {
  return new $ZodCheckProperty({
    check: "property",
    property,
    schema,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _properties(shape, params) {
  return new $ZodCheckProperties({
    check: "properties",
    shape,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mime(types, params) {
  return new $ZodCheckMimeType({
    check: "mime_type",
    mime: types,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _file(Class, params) {
  return new Class({
    type: "file",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _custom(Class, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// @__NO_SIDE_EFFECTS__
function describe(description) {
  const ch = new $ZodCheck({ check: "describe" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, description });
    }
  ];
  ch._zod.check = () => {};
  return ch;
}
// @__NO_SIDE_EFFECTS__
function meta(metadata) {
  const ch = new $ZodCheck({ check: "meta" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, ...metadata });
    }
  ];
  ch._zod.check = () => {};
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _stringbool(Classes, _params) {
  const params = normalizeParams(_params);
  let truthyArray = params.truthy ?? ["true", "1", "yes", "on", "y", "enabled"];
  let falsyArray = params.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  if (params.case !== "sensitive") {
    truthyArray = truthyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
    falsyArray = falsyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
  }
  const truthySet = new Set(truthyArray);
  const falsySet = new Set(falsyArray);
  const _Codec = Classes.Codec ?? $ZodCodec;
  const _Boolean = Classes.Boolean ?? $ZodBoolean;
  const _String = Classes.String ?? $ZodString;
  const stringSchema = new _String({ type: "string", error: params.error });
  const booleanSchema = new _Boolean({ type: "boolean", error: params.error });
  const codec = new _Codec({
    type: "pipe",
    in: stringSchema,
    out: booleanSchema,
    transform: (input, payload) => {
      let data = input;
      if (params.case !== "sensitive")
        data = data.toLowerCase();
      if (truthySet.has(data)) {
        return true;
      } else if (falsySet.has(data)) {
        return false;
      } else {
        payload.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...truthySet, ...falsySet],
          input: payload.value,
          inst: codec,
          continue: false
        });
        return {};
      }
    },
    reverseTransform: (input, _payload) => {
      if (input === true) {
        return truthyArray[0] || "true";
      } else {
        return falsyArray[0] || "false";
      }
    },
    error: params.error
  });
  codec._zod.bag.truthy = truthyArray;
  codec._zod.bag.falsy = falsyArray;
  codec._zod.bag.case = params.case ?? "insensitive";
  return codec;
}
// @__NO_SIDE_EFFECTS__
function _stringFormat(Class, format, fnOrRegex, _params = {}) {
  const params = normalizeParams(_params);
  const def = {
    check: "string_format",
    type: "string",
    format,
    fn: typeof fnOrRegex === "function" ? fnOrRegex : (val) => fnOrRegex.test(val),
    ...params
  };
  if (fnOrRegex instanceof RegExp) {
    def.pattern = fnOrRegex;
  }
  const inst = new Class(def);
  return inst;
}
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    sharedDefsExtractedFor: undefined,
    sharedEmitDoneFor: undefined,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? undefined
  };
}
function handleUnrepresentable(schema, ctx, json, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === undefined || result === "throw")
    throw new Error(message);
  Object.assign(json, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = undefined;
  ctx.sharedEmitDoneFor = undefined;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    assignProps(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== undefined)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = new Set(["type", "properties", "required", "additionalProperties"]);
var UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === undefined || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members) {
  const objects = [];
  for (const member of members) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required = new Set;
  for (const object of objects) {
    for (const key in object.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === undefined)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object.required ?? [])
      required.add(key);
  }
  const folded = { type: "object", properties };
  if (required.size)
    folded.required = [...required];
  if (objects.every((object) => object.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object of objects) {
      const constraint = undeclaredConstraint(object);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json) {
  const allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
    if (Object.keys(union).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union);
    const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json.allOf;
  assignProps(json, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        assignProps(schema, refSchema);
      }
      assignProps(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        compactTypeUnion(entry[1].def ?? entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = new Map;
      for (const seen of ctx.seen.values()) {
        for (const json of [seen.schema, seen.def]) {
          const allOf = json?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json);
          else
            carriers.set(allOf, [json]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json of carriers.get(allOf) ?? [])
          foldIntersection(json);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  if (agg[key] === undefined || value > agg[key])
    agg[key] = value;
};
var narrowMax = (agg, key, value) => {
  if (agg[key] === undefined || value < agg[key])
    agg[key] = value;
};
var narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = new Set);
  agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
var contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== undefined)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== undefined)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== undefined)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== undefined)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== undefined)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== undefined) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var exactPatterns = new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time" || laxFormat) {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = new Set;
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first, ...rest] = divisors;
    if (first !== undefined)
      json.multipleOf = first;
    if (rest.length)
      json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var bigintProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "BigInt cannot be represented in JSON Schema");
};
var symbolProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Symbols cannot be represented in JSON Schema");
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var undefinedProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Undefined cannot be represented in JSON Schema");
};
var voidProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Void cannot be represented in JSON Schema");
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var anyProcessor = (_schema, _ctx, _json, _params) => {};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var dateProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Date cannot be represented in JSON Schema");
};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.length === 0) {
    json.not = {};
    return;
  }
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var nanProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "NaN cannot be represented in JSON Schema");
};
var templateLiteralProcessor = (schema, _ctx, json, _params) => {
  const _json = json;
  const pattern = schema._zod.pattern;
  if (!pattern)
    throw new Error("Pattern not found in template literal");
  _json.type = "string";
  _json.pattern = pattern.source;
};
var fileProcessor = (schema, _ctx, json, _params) => {
  const _json = json;
  _json.type = "string";
  _json.format = "binary";
  _json.contentEncoding = "binary";
  const { minimum, maximum, mime } = aggregateChecks(schema);
  if (minimum !== undefined)
    _json.minLength = minimum;
  if (maximum !== undefined)
    _json.maxLength = maximum;
  if (!mime)
    return;
  if (mime.length === 0)
    _json.not = {};
  else if (mime.length === 1)
    _json.contentMediaType = mime[0];
  else
    _json.anyOf = mime.map((m) => ({ contentMediaType: m }));
};
var successProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var functionProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Function types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var mapProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Map cannot be represented in JSON Schema");
};
var setProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Set cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json.type = "object";
  json.properties = {};
  for (const key in shape) {
    assignProp(json.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === undefined : field._zod.optout === undefined) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
  ctx.intersections.push(allOf);
};
var tupleProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "array";
  const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
  const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
  const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  }));
  const rest = def.rest ? processSchema(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
  }) : null;
  let minItems = def.items.length;
  while (minItems > 0) {
    const item = def.items[minItems - 1];
    const optional = ctx.io === "input" ? inputOptin(item) !== undefined : item._zod.optout === "optional";
    if (!optional)
      break;
    minItems--;
  }
  const maxItems = def.items.length;
  const isClosed = !def.rest;
  if (ctx.target === "draft-2020-12") {
    json.prefixItems = prefixItems;
    if (isClosed) {
      json.items = false;
    } else if (rest) {
      json.items = rest;
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  } else if (ctx.target === "openapi-3.0") {
    json.items = {
      anyOf: prefixItems
    };
    if (rest) {
      json.items.anyOf.push(rest);
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  } else {
    json.items = prefixItems;
    if (isClosed) {
      json.additionalItems = false;
    } else if (rest) {
      json.additionalItems = rest;
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  }
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
};
function stringifyKeyNames(bySchema, json, visited) {
  if (json.$ref) {
    if (visited.has(json))
      return json;
    visited.add(json);
    const def = bySchema.get(json)?.def;
    if (!def)
      return json;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json = { ...json, [keyword]: mapped };
  }
  const types = Array.isArray(json.type) ? json.type : [json.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values = json.enum ?? (json.const !== undefined ? [json.const] : undefined);
  if (!numericType && !values?.some((v) => typeof v === "number"))
    return json;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values)
    rest.pattern = (types.includes("number") ? number : integer).source;
  return rest;
}
var pendingRecords = new WeakMap;
function rewriteKeyNames(ctx) {
  const bySchema = new Map;
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema))
      bySchema.set(entry.schema, entry);
  }
  const rewrites = new Map;
  for (const record of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, new Set);
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== undefined;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues.map(String);
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var promiseProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue) => {
    self.issues.push(issue);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues) => {
    self.issues.push(...issues);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodError = /* @__PURE__ */ $constructor("ZodError", initializer2);
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, undefined, {
  Parent: Error
});

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en_default());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta) {
    reg.add(this, meta);
    return this;
  },
  refine(check2, params) {
    return this.check(refine(check2, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(undefined).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  get "~standard"() {
    return hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  },
  parse: function _parse(data, params) {
    return parse3(this, data, params, { callee: _parse });
  },
  parseAsync: async function _parseAsync(data, params) {
    return await parseAsync2(this, data, params, { callee: _parseAsync });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode(data, params) {
    return encode(this, data, params, { callee: _encode });
  },
  decode: function _decode(data, params) {
    return decode(this, data, params, { callee: _decode });
  },
  encodeAsync: async function _encodeAsync(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync });
  },
  decodeAsync: async function _decodeAsync(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  get description() {
    return globalRegistry.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => stringProcessor(inst, ctx, json2, params);
}, /* @__PURE__ */ derived({
  format: (inst) => aggregateChecks(inst).format ?? null,
  minLength: (inst) => aggregateChecks(inst).minimum ?? null,
  maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
  regex(...args) {
    return this.check(_regex(...args));
  },
  includes(...args) {
    return this.check(_includes(...args));
  },
  startsWith(...args) {
    return this.check(_startsWith(...args));
  },
  endsWith(...args) {
    return this.check(_endsWith(...args));
  },
  min(...args) {
    return this.check(_minLength(...args));
  },
  max(...args) {
    return this.check(_maxLength(...args));
  },
  length(...args) {
    return this.check(_length(...args));
  },
  nonempty(...args) {
    return this.check(_minLength(1, ...args));
  },
  lowercase(params) {
    return this.check(_lowercase(params));
  },
  uppercase(params) {
    return this.check(_uppercase(params));
  },
  trim() {
    return this.check(_trim());
  },
  normalize(...args) {
    return this.check(_normalize(...args));
  },
  toLowerCase() {
    return this.check(_toLowerCase());
  },
  toUpperCase() {
    return this.check(_toUpperCase());
  },
  slugify() {
    return this.check(_slugify());
  }
}));
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email2(params) {
  return _email(ZodEmail, params);
}
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function guid2(params) {
  return _guid(ZodGUID, params);
}
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid2(params) {
  return _uuid(ZodUUID, params);
}
function uuidv4(params) {
  return _uuidv4(ZodUUID, params);
}
function uuidv6(params) {
  return _uuidv6(ZodUUID, params);
}
function uuidv7(params) {
  return _uuidv7(ZodUUID, params);
}
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodURL, params);
}
function httpUrl(params) {
  return _url(ZodURL, {
    protocol: httpProtocol,
    hostname: domain,
    ...normalizeParams(params)
  });
}
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function emoji2(params) {
  return _emoji2(ZodEmoji, params);
}
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function nanoid2(params) {
  return _nanoid(ZodNanoID, params);
}
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid3(params) {
  return _cuid(ZodCUID, params);
}
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid22(params) {
  return _cuid2(ZodCUID2, params);
}
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ulid2(params) {
  return _ulid(ZodULID, params);
}
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function xid2(params) {
  return _xid(ZodXID, params);
}
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ksuid2(params) {
  return _ksuid(ZodKSUID, params);
}
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv42(params) {
  return _ipv4(ZodIPv4, params);
}
var ZodMAC = /* @__PURE__ */ $constructor("ZodMAC", (inst, def) => {
  $ZodMAC.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function mac2(params) {
  return _mac(ZodMAC, params);
}
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv62(params) {
  return _ipv6(ZodIPv6, params);
}
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv42(params) {
  return _cidrv4(ZodCIDRv4, params);
}
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv62(params) {
  return _cidrv6(ZodCIDRv6, params);
}
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base642(params) {
  return _base64(ZodBase64, params);
}
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64url2(params) {
  return _base64url(ZodBase64URL, params);
}
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function e1642(params) {
  return _e164(ZodE164, params);
}
var ZodCreditCard = /* @__PURE__ */ $constructor("ZodCreditCard", (inst, def) => {
  $ZodCreditCard.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function creditCard2(params) {
  return _creditCard(ZodCreditCard, params);
}
var ZodIBAN = /* @__PURE__ */ $constructor("ZodIBAN", (inst, def) => {
  $ZodIBAN.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function iban2(params) {
  return _iban(ZodIBAN, params);
}
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function jwt(params) {
  return _jwt(ZodJWT, params);
}
var ZodCustomStringFormat = /* @__PURE__ */ $constructor("ZodCustomStringFormat", (inst, def) => {
  $ZodCustomStringFormat.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return _stringFormat(ZodCustomStringFormat, format, fnOrRegex, _params);
}
function hostname2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hostname", hostname, _params);
}
function hex2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hex", hex, _params);
}
function currencyCode2(_params) {
  return _stringFormat(ZodCustomStringFormat, "currency_code", currencyCode, _params);
}
function hash(alg, params) {
  const enc = params?.enc ?? "hex";
  const format = `${alg}_${enc}`;
  const regex = exports_regexes[format];
  if (!regex)
    throw new Error(`Unrecognized hash format: ${format}`);
  return _stringFormat(ZodCustomStringFormat, format, regex, params);
}
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => numberProcessor(inst, ctx, json2, params);
  inst.isFinite = true;
}, /* @__PURE__ */ derived({
  minValue: (inst) => {
    const { minimum, exclusiveMinimum } = aggregateChecks(inst);
    return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (inst) => {
    const { maximum, exclusiveMaximum } = aggregateChecks(inst);
    return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
  },
  isInt: (inst) => {
    const { isInt, multipleOf } = aggregateChecks(inst);
    return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
  },
  format: (inst) => aggregateChecks(inst).format ?? null
}, {
  gt(value, params) {
    return this.check(_gt(value, params));
  },
  gte(value, params) {
    return this.check(_gte(value, params));
  },
  min(value, params) {
    return this.check(_gte(value, params));
  },
  lt(value, params) {
    return this.check(_lt(value, params));
  },
  lte(value, params) {
    return this.check(_lte(value, params));
  },
  max(value, params) {
    return this.check(_lte(value, params));
  },
  int(params) {
    return this.check(int(params));
  },
  safe(params) {
    return this.check(int(params));
  },
  positive(params) {
    return this.check(_gt(0, params));
  },
  nonnegative(params) {
    return this.check(_gte(0, params));
  },
  negative(params) {
    return this.check(_lt(0, params));
  },
  nonpositive(params) {
    return this.check(_lte(0, params));
  },
  multipleOf(value, params) {
    return this.check(_multipleOf(value, params));
  },
  step(value, params) {
    return this.check(_multipleOf(value, params));
  },
  finite() {
    return this;
  }
}));
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
function float32(params) {
  return _float32(ZodNumberFormat, params);
}
function float64(params) {
  return _float64(ZodNumberFormat, params);
}
function int32(params) {
  return _int32(ZodNumberFormat, params);
}
function uint32(params) {
  return _uint32(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => booleanProcessor(inst, ctx, json2, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodBigInt = /* @__PURE__ */ $constructor("ZodBigInt", (inst, def) => {
  $ZodBigInt.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => bigintProcessor(inst, ctx, json2, params);
}, /* @__PURE__ */ derived({
  minValue: (inst) => aggregateChecks(inst).minimum ?? null,
  maxValue: (inst) => aggregateChecks(inst).maximum ?? null,
  format: (inst) => aggregateChecks(inst).format ?? null
}, {
  gte(value, params) {
    return this.check(_gte(value, params));
  },
  min(value, params) {
    return this.check(_gte(value, params));
  },
  gt(value, params) {
    return this.check(_gt(value, params));
  },
  lt(value, params) {
    return this.check(_lt(value, params));
  },
  lte(value, params) {
    return this.check(_lte(value, params));
  },
  max(value, params) {
    return this.check(_lte(value, params));
  },
  positive(params) {
    return this.check(_gt(BigInt(0), params));
  },
  negative(params) {
    return this.check(_lt(BigInt(0), params));
  },
  nonpositive(params) {
    return this.check(_lte(BigInt(0), params));
  },
  nonnegative(params) {
    return this.check(_gte(BigInt(0), params));
  },
  multipleOf(value, params) {
    return this.check(_multipleOf(value, params));
  }
}));
function bigint2(params) {
  return _bigint(ZodBigInt, params);
}
var ZodBigIntFormat = /* @__PURE__ */ $constructor("ZodBigIntFormat", (inst, def) => {
  $ZodBigIntFormat.init(inst, def);
  ZodBigInt.init(inst, def);
});
function int64(params) {
  return _int64(ZodBigIntFormat, params);
}
function uint64(params) {
  return _uint64(ZodBigIntFormat, params);
}
var ZodSymbol = /* @__PURE__ */ $constructor("ZodSymbol", (inst, def) => {
  $ZodSymbol.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => symbolProcessor(inst, ctx, json2, params);
});
function symbol(params) {
  return _symbol(ZodSymbol, params);
}
var ZodUndefined = /* @__PURE__ */ $constructor("ZodUndefined", (inst, def) => {
  $ZodUndefined.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => undefinedProcessor(inst, ctx, json2, params);
});
function _undefined3(params) {
  return _undefined2(ZodUndefined, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullProcessor(inst, ctx, json2, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodAny = /* @__PURE__ */ $constructor("ZodAny", (inst, def) => {
  $ZodAny.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => anyProcessor(inst, ctx, json2, params);
});
function any() {
  return _any(ZodAny);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unknownProcessor(inst, ctx, json2, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => neverProcessor(inst, ctx, json2, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodVoid = /* @__PURE__ */ $constructor("ZodVoid", (inst, def) => {
  $ZodVoid.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => voidProcessor(inst, ctx, json2, params);
});
function _void2(params) {
  return _void(ZodVoid, params);
}
var ZodDate = /* @__PURE__ */ $constructor("ZodDate", (inst, def) => {
  $ZodDate.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => dateProcessor(inst, ctx, json2, params);
  inst.min = (value, params) => inst.check(_gte(value, params));
  inst.max = (value, params) => inst.check(_lte(value, params));
}, /* @__PURE__ */ derived({
  minDate: (inst) => {
    const { minimum } = aggregateChecks(inst);
    return minimum ? new Date(minimum) : null;
  },
  maxDate: (inst) => {
    const { maximum } = aggregateChecks(inst);
    return maximum ? new Date(maximum) : null;
  }
}, {}));
function date2(params) {
  return _date(ZodDate, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => arrayProcessor(inst, ctx, json2, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
function keyof(schema) {
  const shape = schema._zod.def.shape;
  return _enum(Object.keys(shape));
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => objectProcessor(inst, ctx, json2, params);
  installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(mergeDefs(this._zod.def, { catchall: undefined }));
  },
  extend(incoming) {
    return extend(this, incoming);
  },
  safeExtend(incoming) {
    return safeExtend(this, incoming);
  },
  merge(other) {
    return merge(this, other);
  },
  pick(mask) {
    return pick(this, mask);
  },
  omit(mask) {
    return omit(this, mask);
  },
  partial(...args) {
    return partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...normalizeParams(params)
  });
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodXor = /* @__PURE__ */ $constructor("ZodXor", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodXor.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function xor(options, params) {
  return new ZodXor({
    type: "union",
    options,
    inclusive: false,
    ...normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => intersectionProcessor(inst, ctx, json2, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodTuple = /* @__PURE__ */ $constructor("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => tupleProcessor(inst, ctx, json2, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest
    });
  },
  partial() {
    const def = this._zod.def;
    if (def.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map((item) => new ZodOptional({ type: "optional", innerType: item }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...normalizeParams(params)
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => recordProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params),
    partial: true
  });
}
function looseRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    mode: "loose",
    ...normalizeParams(params)
  });
}
var ZodMap = /* @__PURE__ */ $constructor("ZodMap", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodMap.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => mapProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
  inst.min = (...args) => inst.check(_minSize(...args));
  inst.nonempty = (params) => inst.check(_minSize(1, params));
  inst.max = (...args) => inst.check(_maxSize(...args));
  inst.size = (...args) => inst.check(_size(...args));
});
function map(keyType, valueType, params) {
  return new ZodMap({
    type: "map",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodSet = /* @__PURE__ */ $constructor("ZodSet", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodSet.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => setProcessor(inst, ctx, json2, params);
  inst.min = (...args) => inst.check(_minSize(...args));
  inst.nonempty = (params) => inst.check(_minSize(1, params));
  inst.max = (...args) => inst.check(_maxSize(...args));
  inst.size = (...args) => inst.check(_size(...args));
});
function set(valueType, params) {
  return new ZodSet({
    type: "set",
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => enumProcessor(inst, ctx, json2, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
function nativeEnum(entries, params) {
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => literalProcessor(inst, ctx, json2, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodFile = /* @__PURE__ */ $constructor("ZodFile", (inst, def) => {
  $ZodFile.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => fileProcessor(inst, ctx, json2, params);
  inst.min = (size, params) => inst.check(_minSize(size, params));
  inst.max = (size, params) => inst.check(_maxSize(size, params));
  inst.mime = (types, params) => inst.check(_mime(Array.isArray(types) ? types : [types], params));
});
function file(params) {
  return _file(ZodFile, params);
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => transformProcessor(inst, ctx, json2, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullableProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
function nullish2(innerType) {
  return optional(nullable(innerType));
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => defaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => prefaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nonoptionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodSuccess = /* @__PURE__ */ $constructor("ZodSuccess", (inst, def) => {
  $ZodSuccess.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => successProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function success(innerType) {
  return new ZodSuccess({
    type: "success",
    innerType
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => catchProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
  });
}
var ZodNaN = /* @__PURE__ */ $constructor("ZodNaN", (inst, def) => {
  $ZodNaN.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nanProcessor(inst, ctx, json2, params);
});
function nan(params) {
  return _nan(ZodNaN, params);
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => pipeProcessor(inst, ctx, json2, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodCodec = /* @__PURE__ */ $constructor("ZodCodec", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodCodec.init(inst, def);
});
function codec(in_, out, params) {
  return new ZodCodec({
    type: "pipe",
    in: in_,
    out,
    transform: params.decode,
    reverseTransform: params.encode
  });
}
function invertCodec(codec2) {
  const def = codec2._zod.def;
  return new ZodCodec({
    type: "pipe",
    in: def.out,
    out: def.in,
    transform: def.reverseTransform,
    reverseTransform: def.transform
  });
}
var ZodPreprocess = /* @__PURE__ */ $constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodPreprocess.init(inst, def);
});
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => readonlyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodTemplateLiteral = /* @__PURE__ */ $constructor("ZodTemplateLiteral", (inst, def) => {
  $ZodTemplateLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => templateLiteralProcessor(inst, ctx, json2, params);
});
function templateLiteral(parts, params) {
  return new ZodTemplateLiteral({
    type: "template_literal",
    parts,
    ...normalizeParams(params)
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => lazyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodPromise = /* @__PURE__ */ $constructor("ZodPromise", (inst, def) => {
  $ZodPromise.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => promiseProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function promise(innerType) {
  return new ZodPromise({
    type: "promise",
    innerType
  });
}
var ZodFunction = /* @__PURE__ */ $constructor("ZodFunction", (inst, def) => {
  $ZodFunction.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => functionProcessor(inst, ctx, json2, params);
});
function _function(params) {
  return new ZodFunction({
    type: "function",
    input: Array.isArray(params?.input) ? tuple(params?.input) : params?.input ?? array(unknown()),
    output: params?.output ?? unknown()
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => customProcessor(inst, ctx, json2, params);
});
function check(fn) {
  const ch = new $ZodCheck({
    check: "custom"
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
var describe2 = describe;
var meta2 = meta;
var ZodInstanceOf = /* @__PURE__ */ $constructor("ZodInstanceOf", (inst, def) => {
  ZodCustom.init(inst, def);
}, {
  properties(shape, params) {
    return this.check(_properties(shape, params));
  }
});
function _instanceof(cls, params = {}) {
  const inst = new ZodInstanceOf({
    type: "custom",
    check: "custom",
    fn: (data) => data instanceof cls,
    abort: true,
    ...normalizeParams(params)
  });
  inst._zod.bag.Class = cls;
  inst._zod.check = (payload) => {
    if (!(payload.value instanceof cls)) {
      payload.issues.push({
        code: "invalid_type",
        expected: cls.name,
        input: payload.value,
        inst,
        path: [...inst._zod.def.path ?? []]
      });
    }
  };
  return inst;
}
var stringbool = (...args) => _stringbool({
  Codec: ZodCodec,
  Boolean: ZodBoolean,
  String: ZodString
}, ...args);
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/iso.js
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
function date3(params) {
  return _isoDate(ZodISODate, params);
}
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/from-json-schema.js
var z = {
  ...exports_schemas2,
  ...exports_checks2,
  iso: exports_iso
};
var RECOGNIZED_KEYS = /* @__PURE__ */ new Set([
  "$schema",
  "$ref",
  "$defs",
  "definitions",
  "$id",
  "id",
  "$comment",
  "$anchor",
  "$vocabulary",
  "$dynamicRef",
  "$dynamicAnchor",
  "type",
  "enum",
  "const",
  "anyOf",
  "oneOf",
  "allOf",
  "not",
  "properties",
  "required",
  "additionalProperties",
  "patternProperties",
  "propertyNames",
  "minProperties",
  "maxProperties",
  "items",
  "prefixItems",
  "additionalItems",
  "minItems",
  "maxItems",
  "uniqueItems",
  "contains",
  "minContains",
  "maxContains",
  "minLength",
  "maxLength",
  "pattern",
  "format",
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  "description",
  "default",
  "contentEncoding",
  "contentMediaType",
  "contentSchema",
  "unevaluatedItems",
  "unevaluatedProperties",
  "if",
  "then",
  "else",
  "dependentSchemas",
  "dependentRequired",
  "nullable",
  "readOnly"
]);
function detectVersion(schema, defaultTarget) {
  const $schema = schema.$schema;
  if ($schema === "https://json-schema.org/draft/2020-12/schema") {
    return "draft-2020-12";
  }
  if ($schema === "http://json-schema.org/draft-07/schema#") {
    return "draft-7";
  }
  if ($schema === "http://json-schema.org/draft-04/schema#") {
    return "draft-4";
  }
  return defaultTarget ?? "draft-2020-12";
}
function applyMinItems(items, minItems) {
  return items.map((item, index) => index < minItems ? item : item.optional());
}
function decodeJSONPointerSegment(segment) {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}
function resolveRef(ref, ctx) {
  if (!ref.startsWith("#")) {
    throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  }
  const path = ref.slice(1).split("/").filter(Boolean);
  if (path.length === 0) {
    return ctx.rootSchema;
  }
  const defsKey = ctx.version === "draft-2020-12" ? "$defs" : "definitions";
  if (path[0] === defsKey) {
    const key = path[1] === undefined ? undefined : decodeJSONPointerSegment(path[1]);
    if (!key || !ctx.defs[key]) {
      throw new Error(`Reference not found: ${ref}`);
    }
    return ctx.defs[key];
  }
  throw new Error(`Reference not found: ${ref}`);
}
function checkObjectGuards(objectSchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const value = payload.value;
    if (typeof value !== "object" || value === null || Array.isArray(value))
      return;
    const keys = Object.getOwnPropertyNames(value);
    if (guards.minProperties !== undefined && keys.length < guards.minProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_small",
        minimum: guards.minProperties,
        inclusive: true,
        message: `Too small: expected object to have >=${guards.minProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.maxProperties !== undefined && keys.length > guards.maxProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_big",
        maximum: guards.maxProperties,
        inclusive: true,
        message: `Too big: expected object to have <=${guards.maxProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.keySchema) {
      for (const key of keys) {
        const result = guards.keySchema.safeParse(key);
        if (result.success)
          continue;
        payload.issues.push({
          code: "invalid_key",
          origin: "record",
          issues: result.error.issues,
          input: key,
          path: [key],
          continue: true
        });
      }
    }
  });
  return guard.pipe(objectSchema);
}
function canonicalKey(value, seen) {
  if (value === null)
    return "z";
  const type = typeof value;
  if (type !== "object") {
    if (type === "number" && Number.isNaN(value))
      return null;
    const raw = String(value);
    return `${type[0]}${raw.length}:${raw}`;
  }
  if (seen.has(value))
    return null;
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      const parts = [];
      for (const item of value) {
        const key = canonicalKey(item, seen);
        if (key === null)
          return null;
        parts.push(key);
      }
      return `a${parts.length}:[${parts.join(",")}]`;
    }
    const keys = Object.keys(value).sort();
    const parts = [];
    for (const k of keys) {
      const key = canonicalKey(value[k], seen);
      if (key === null)
        return null;
      parts.push(`${k.length}:${k}=${key}`);
    }
    return `o${parts.length}:{${parts.join(",")}}`;
  } finally {
    seen.delete(value);
  }
}
var SCHEMA_KEYWORDS = /* @__PURE__ */ new Set([
  "items",
  "prefixItems",
  "additionalItems",
  "additionalProperties",
  "contains",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
  "allOf",
  "anyOf",
  "oneOf",
  "unevaluatedItems",
  "unevaluatedProperties",
  "contentSchema"
]);
var SCHEMA_MAP_KEYWORDS = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "dependentSchemas",
  "dependencies",
  "$defs",
  "definitions"
]);
function containsRef(value) {
  if (typeof value !== "object" || value === null)
    return false;
  if (Array.isArray(value))
    return value.some(containsRef);
  if (typeof value.$ref === "string")
    return true;
  return Object.entries(value).some(([key, sub]) => {
    if (SCHEMA_KEYWORDS.has(key))
      return containsRef(sub);
    if (!SCHEMA_MAP_KEYWORDS.has(key) || typeof sub !== "object" || sub === null)
      return false;
    return Object.values(sub).some(containsRef);
  });
}
function plural(n) {
  return n === 1 ? "element" : "elements";
}
function checkArrayGuards(arraySchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const items = payload.value;
    if (!Array.isArray(items))
      return;
    if (guards.uniqueItems === true) {
      const firstSeen = new Map;
      for (let i = 0;i < items.length; i++) {
        const key = canonicalKey(items[i], new Set);
        if (key === null)
          continue;
        const first = firstSeen.get(key);
        if (first === undefined) {
          firstSeen.set(key, i);
          continue;
        }
        payload.issues.push({
          code: "custom",
          message: `Array items must be unique: element at index ${i} duplicates the one at index ${first}`,
          input: items,
          path: [i],
          continue: true
        });
      }
    }
    if (guards.containsSchema) {
      const minContains = guards.minContains ?? 1;
      const ceiling = guards.maxContains !== undefined ? guards.maxContains + 1 : Number.POSITIVE_INFINITY;
      let matches = 0;
      for (const item of items) {
        if (guards.containsSchema.safeParse(item).success && ++matches >= ceiling)
          break;
      }
      if (matches < minContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at least ${minContains} matching ${plural(minContains)}; found ${matches}`,
          input: items,
          continue: true
        });
      }
      if (guards.maxContains !== undefined && matches > guards.maxContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at most ${guards.maxContains} matching ${plural(guards.maxContains)}`,
          input: items,
          continue: true
        });
      }
    }
  });
  return guard.pipe(arraySchema);
}
function getTupleRest(restSchema, ctx) {
  if (restSchema === false) {
    return;
  }
  if (restSchema === undefined || restSchema === true) {
    return z.any();
  }
  return convertSchema(restSchema, ctx);
}
var fullTime = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function convertBaseSchema(schema, ctx) {
  if (schema.not !== undefined) {
    if (typeof schema.not === "object" && Object.keys(schema.not).length === 0) {
      return z.never();
    }
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (schema.unevaluatedItems !== undefined) {
    throw new Error("unevaluatedItems is not supported");
  }
  if (schema.unevaluatedProperties !== undefined) {
    throw new Error("unevaluatedProperties is not supported");
  }
  if (schema.if !== undefined || schema.then !== undefined || schema.else !== undefined) {
    throw new Error("Conditional schemas (if/then/else) are not supported");
  }
  if (schema.dependentSchemas !== undefined || schema.dependentRequired !== undefined) {
    throw new Error("dependentSchemas and dependentRequired are not supported");
  }
  if (schema.$ref) {
    const refPath = schema.$ref;
    if (ctx.refs.has(refPath)) {
      return ctx.refs.get(refPath);
    }
    if (ctx.processing.has(refPath)) {
      return z.lazy(() => {
        if (!ctx.refs.has(refPath)) {
          throw new Error(`Circular reference not resolved: ${refPath}`);
        }
        return ctx.refs.get(refPath);
      });
    }
    ctx.processing.add(refPath);
    const resolved = resolveRef(refPath, ctx);
    const zodSchema = convertSchema(resolved, ctx);
    ctx.refs.set(refPath, zodSchema);
    ctx.processing.delete(refPath);
    return zodSchema;
  }
  if (schema.enum !== undefined) {
    const enumValues = schema.enum;
    if (ctx.version === "openapi-3.0" && schema.nullable === true && enumValues.length === 1 && enumValues[0] === null) {
      return z.null();
    }
    if (enumValues.length === 0) {
      return z.never();
    }
    if (enumValues.length === 1) {
      return z.literal(enumValues[0]);
    }
    if (enumValues.every((v) => typeof v === "string")) {
      return z.enum(enumValues);
    }
    const literalSchemas = enumValues.map((v) => z.literal(v));
    if (literalSchemas.length < 2) {
      return literalSchemas[0];
    }
    return z.union([literalSchemas[0], literalSchemas[1], ...literalSchemas.slice(2)]);
  }
  if (schema.const !== undefined) {
    return z.literal(schema.const);
  }
  const type = schema.type;
  if (Array.isArray(type)) {
    const typeSchemas = type.map((t) => {
      const typeSchema = { ...schema, type: t };
      return convertBaseSchema(typeSchema, ctx);
    });
    if (typeSchemas.length === 0) {
      return z.never();
    }
    if (typeSchemas.length === 1) {
      return typeSchemas[0];
    }
    return z.union(typeSchemas);
  }
  if (!type) {
    return z.any();
  }
  let zodSchema;
  switch (type) {
    case "string": {
      let stringSchema = z.string();
      if (schema.format) {
        const format = schema.format;
        if (format === "email") {
          stringSchema = stringSchema.check(z.email());
        } else if (format === "uri" || format === "uri-reference") {
          stringSchema = stringSchema.check(z.url());
        } else if (format === "uuid" || format === "guid") {
          stringSchema = stringSchema.check(z.uuid());
        } else if (format === "date-time") {
          stringSchema = stringSchema.check(z.iso.datetime({ offset: true }));
        } else if (format === "date") {
          stringSchema = stringSchema.check(z.iso.date());
        } else if (format === "time") {
          stringSchema = stringSchema.check(z.regex(fullTime));
        } else if (format === "duration") {
          stringSchema = stringSchema.check(z.iso.duration());
        } else if (format === "hostname") {
          stringSchema = stringSchema.check(z.hostname());
        } else if (format === "ipv4") {
          stringSchema = stringSchema.check(z.ipv4());
        } else if (format === "ipv6") {
          stringSchema = stringSchema.check(z.ipv6());
        } else if (format === "mac") {
          stringSchema = stringSchema.check(z.mac());
        } else if (format === "cidr") {
          stringSchema = stringSchema.check(z.cidrv4());
        } else if (format === "cidr-v6") {
          stringSchema = stringSchema.check(z.cidrv6());
        } else if (format === "base64") {
          stringSchema = stringSchema.check(z.base64());
        } else if (format === "base64url") {
          stringSchema = stringSchema.check(z.base64url());
        } else if (format === "e164") {
          stringSchema = stringSchema.check(z.e164());
        } else if (format === "credit_card") {
          stringSchema = stringSchema.check(z.creditCard());
        } else if (format === "iban") {
          stringSchema = stringSchema.check(z.iban());
        } else if (format === "jwt") {
          stringSchema = stringSchema.check(z.jwt());
        } else if (format === "emoji") {
          stringSchema = stringSchema.check(z.emoji());
        } else if (format === "nanoid") {
          stringSchema = stringSchema.check(z.nanoid());
        } else if (format === "cuid") {
          stringSchema = stringSchema.check(z.cuid());
        } else if (format === "cuid2") {
          stringSchema = stringSchema.check(z.cuid2());
        } else if (format === "ulid") {
          stringSchema = stringSchema.check(z.ulid());
        } else if (format === "xid") {
          stringSchema = stringSchema.check(z.xid());
        } else if (format === "ksuid") {
          stringSchema = stringSchema.check(z.ksuid());
        }
      }
      if (typeof schema.minLength === "number") {
        stringSchema = stringSchema.min(schema.minLength);
      }
      if (typeof schema.maxLength === "number") {
        stringSchema = stringSchema.max(schema.maxLength);
      }
      if (schema.pattern) {
        stringSchema = stringSchema.regex(new RegExp(schema.pattern));
      }
      zodSchema = stringSchema;
      break;
    }
    case "number":
    case "integer": {
      let numberSchema = type === "integer" ? z.number().int() : z.number();
      if (typeof schema.minimum === "number" && schema.exclusiveMinimum !== true) {
        numberSchema = numberSchema.min(schema.minimum);
      }
      if (typeof schema.maximum === "number" && schema.exclusiveMaximum !== true) {
        numberSchema = numberSchema.max(schema.maximum);
      }
      if (typeof schema.exclusiveMinimum === "number") {
        numberSchema = numberSchema.gt(schema.exclusiveMinimum);
      } else if (schema.exclusiveMinimum === true && typeof schema.minimum === "number") {
        numberSchema = numberSchema.gt(schema.minimum);
      }
      if (typeof schema.exclusiveMaximum === "number") {
        numberSchema = numberSchema.lt(schema.exclusiveMaximum);
      } else if (schema.exclusiveMaximum === true && typeof schema.maximum === "number") {
        numberSchema = numberSchema.lt(schema.maximum);
      }
      if (typeof schema.multipleOf === "number") {
        numberSchema = numberSchema.multipleOf(schema.multipleOf);
      }
      zodSchema = numberSchema;
      break;
    }
    case "boolean": {
      zodSchema = z.boolean();
      break;
    }
    case "null": {
      zodSchema = z.null();
      break;
    }
    case "object": {
      const shape = {};
      const properties = schema.properties || {};
      const requiredSet = new Set(schema.required || []);
      const additionalSchema = typeof schema.additionalProperties === "object" ? convertSchema(schema.additionalProperties, ctx) : undefined;
      for (const [key, propSchema] of Object.entries(properties)) {
        const propZodSchema = convertSchema(propSchema, ctx);
        assignProp(shape, key, requiredSet.has(key) ? propZodSchema : propZodSchema.optional());
      }
      if (schema.patternProperties) {
        const patternProps = schema.patternProperties;
        const patternKeys = Object.keys(patternProps);
        const looseRecords = [];
        for (const pattern of patternKeys) {
          const patternValue = convertSchema(patternProps[pattern], ctx);
          const keySchema = z.string().regex(new RegExp(pattern));
          looseRecords.push(z.looseRecord(keySchema, patternValue));
        }
        const schemasToIntersect = [];
        if (Object.keys(shape).length > 0) {
          schemasToIntersect.push(z.object(shape).passthrough());
        }
        schemasToIntersect.push(...looseRecords);
        if (schemasToIntersect.length === 0) {
          zodSchema = z.object({}).passthrough();
        } else if (schemasToIntersect.length === 1) {
          zodSchema = schemasToIntersect[0];
        } else {
          let result = z.intersection(schemasToIntersect[0], schemasToIntersect[1]);
          for (let i = 2;i < schemasToIntersect.length; i++) {
            result = z.intersection(result, schemasToIntersect[i]);
          }
          zodSchema = result;
        }
        if (schema.additionalProperties === false) {
          const propertyKeys = Object.keys(shape);
          const patterns = patternKeys.map((p) => new RegExp(p));
          const basePatternSchema = zodSchema;
          zodSchema = zodSchema.check((payload) => {
            if (!isPlainObject(payload.value))
              return;
            const unrecognized = [];
            for (const key of Object.keys(payload.value)) {
              if (propertyKeys.includes(key))
                continue;
              if (patterns.some((regex) => regex.test(key)))
                continue;
              unrecognized.push(key);
            }
            if (unrecognized.length) {
              payload.issues.push({
                code: "unrecognized_keys",
                keys: unrecognized,
                input: payload.value,
                inst: basePatternSchema
              });
            }
          });
        }
      } else {
        const objectSchema = z.object(shape);
        if (schema.additionalProperties === false) {
          zodSchema = objectSchema.strict();
        } else if (additionalSchema) {
          zodSchema = objectSchema.catchall(additionalSchema);
        } else {
          zodSchema = objectSchema.passthrough();
        }
      }
      const hasKeyGuard = schema.propertyNames !== undefined && schema.propertyNames !== true;
      const minProperties = typeof schema.minProperties === "number" ? schema.minProperties : undefined;
      const maxProperties = typeof schema.maxProperties === "number" ? schema.maxProperties : undefined;
      if (hasKeyGuard || minProperties !== undefined || maxProperties !== undefined) {
        let keySchema;
        if (hasKeyGuard) {
          const keyJSONSchema = typeof schema.propertyNames === "object" && schema.propertyNames.type === undefined ? { type: "string", ...schema.propertyNames } : schema.propertyNames;
          keySchema = convertSchema(keyJSONSchema, ctx);
        }
        zodSchema = checkObjectGuards(zodSchema, { keySchema, minProperties, maxProperties });
      }
      break;
    }
    case "array": {
      const prefixItems = schema.prefixItems;
      const items = schema.items;
      if (prefixItems && Array.isArray(prefixItems)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = prefixItems.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = !Array.isArray(items) ? getTupleRest(items, ctx) : undefined;
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (Array.isArray(items)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = items.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = getTupleRest(schema.additionalItems, ctx);
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (items !== undefined) {
        const element = convertSchema(items, ctx);
        let arraySchema = z.array(element);
        if (typeof schema.minItems === "number") {
          arraySchema = arraySchema.min(schema.minItems);
        }
        if (typeof schema.maxItems === "number") {
          arraySchema = arraySchema.max(schema.maxItems);
        }
        zodSchema = arraySchema;
      } else {
        zodSchema = z.array(z.any());
      }
      if (schema.uniqueItems === true || schema.contains !== undefined) {
        zodSchema = checkArrayGuards(zodSchema, {
          uniqueItems: schema.uniqueItems === true,
          containsSchema: schema.contains !== undefined ? convertSchema(schema.contains, ctx) : undefined,
          minContains: typeof schema.minContains === "number" ? schema.minContains : undefined,
          maxContains: typeof schema.maxContains === "number" ? schema.maxContains : undefined
        });
      }
      break;
    }
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
  return zodSchema;
}
function convertSchema(schema, ctx) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let baseSchema = convertBaseSchema(schema, ctx);
  const hasExplicitType = schema.type || schema.enum !== undefined || schema.const !== undefined;
  if (schema.anyOf && Array.isArray(schema.anyOf)) {
    const options = schema.anyOf.map((s) => convertSchema(s, ctx));
    const anyOfUnion = z.union(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, anyOfUnion) : anyOfUnion;
  }
  if (schema.oneOf && Array.isArray(schema.oneOf)) {
    const options = schema.oneOf.map((s) => convertSchema(s, ctx));
    const oneOfUnion = z.xor(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, oneOfUnion) : oneOfUnion;
  }
  if (schema.allOf && Array.isArray(schema.allOf)) {
    if (schema.allOf.length === 0) {
      baseSchema = hasExplicitType ? baseSchema : z.any();
    } else {
      let result = hasExplicitType ? baseSchema : convertSchema(schema.allOf[0], ctx);
      const startIdx = hasExplicitType ? 0 : 1;
      for (let i = startIdx;i < schema.allOf.length; i++) {
        result = z.intersection(result, convertSchema(schema.allOf[i], ctx));
      }
      baseSchema = result;
    }
  }
  if (schema.nullable === true && ctx.version === "openapi-3.0") {
    baseSchema = z.nullable(baseSchema);
  }
  if (schema.readOnly === true) {
    baseSchema = z.readonly(baseSchema);
  }
  if (schema.default !== undefined) {
    baseSchema = baseSchema.default(schema.default);
  }
  const extraMeta = {};
  const coreMetadataKeys = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const key of coreMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  const contentMetadataKeys = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const key of contentMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "object" && schema.$ref === undefined) {
    if (schema.propertyNames !== undefined && !containsRef(schema.propertyNames)) {
      extraMeta.propertyNames = schema.propertyNames;
    }
    for (const key of ["minProperties", "maxProperties"]) {
      if (schema[key] !== undefined)
        extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "array" && schema.$ref === undefined) {
    if (schema.contains !== undefined && !containsRef(schema.contains)) {
      extraMeta.contains = schema.contains;
    }
    for (const key of ["uniqueItems", "minContains", "maxContains"]) {
      if (schema[key] !== undefined)
        extraMeta[key] = schema[key];
    }
  }
  for (const key of Object.keys(schema)) {
    if (!RECOGNIZED_KEYS.has(key)) {
      assignProp(extraMeta, key, schema[key]);
    }
  }
  if (Object.keys(extraMeta).length > 0) {
    ctx.registry.add(baseSchema, extraMeta);
  }
  if (schema.description) {
    baseSchema = baseSchema.describe(schema.description);
  }
  return baseSchema;
}
function fromJSONSchema(schema, params) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let normalized;
  try {
    normalized = JSON.parse(JSON.stringify(schema));
  } catch {
    throw new Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
  }
  const version = detectVersion(normalized, params?.defaultTarget);
  const defs = normalized.$defs || normalized.definitions || {};
  const ctx = {
    version,
    defs,
    refs: new Map,
    processing: new Set,
    rootSchema: normalized,
    registry: params?.registry ?? globalRegistry
  };
  return convertSchema(normalized, ctx);
}
// tools/kit/src/baseline.ts
import { existsSync, readFileSync, writeFileSync } from "fs";

// tools/kit/src/errors.ts
class Unavailable extends Error {
  code;
  name = "Unavailable";
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

// tools/kit/src/ruling-schema.ts
var RULING_ID = /^(?:dir_[0-9a-f]{12}|GT-[1-9]\d*)$/;
var RULING_ID_MESSAGE = "must be dir_ and 12 hex digits, or GT-<number>";
var checkId = string2().regex(/^[a-z][a-z0-9-]*$/);
var allowance = {
  count: int().min(1),
  until: date3("must be a valid YYYY-MM-DD calendar date").optional()
};
var ExemptionRulingsSchema = array(strictObject({
  id: string2().regex(RULING_ID, RULING_ID_MESSAGE),
  words: string2().min(1),
  saidOn: date3("must be a valid YYYY-MM-DD calendar date"),
  repo: string2().regex(/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/, "must be owner/name"),
  packs: record(string2().regex(/^[a-z][a-z0-9-]*$/), union([
    strictObject({
      checks: union([literal("all"), array(checkId).min(1)]),
      ...allowance
    }),
    strictObject({ checks: record(checkId, strictObject(allowance)) })
  ]))
}));

// tools/kit/src/is-record.ts
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

// tools/kit/src/stack-waiver.ts
var WAIVER_ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
var WAIVER_ISSUE_REF = /^(?:https:\/\/github\.com\/[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+\/(?:issues|pull)\/[1-9]\d*|[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+#[1-9]\d*|#[1-9]\d*)$/;
function hasWaiverControlChar(value) {
  for (let i = 0;i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 31 || code === 127)
      return true;
  }
  return false;
}
function isValidIsoDate(value) {
  if (!WAIVER_ISO_DATE.test(value))
    return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
function isoToday(override) {
  return override ?? new Date().toISOString().slice(0, 10);
}

// tools/kit/src/baseline.ts
var MAX_BASELINE_DAYS = 90;
var latestExpiry = (today) => new Date(Date.parse(`${today}T00:00:00Z`) + MAX_BASELINE_DAYS * 86400000).toISOString().slice(0, 10);
var count = int().min(1);
var edition = string2().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/, "must be a pack version such as 27.0.0").optional();
var BaselineEntrySchema = union([
  strictObject({
    count,
    expires: date3("must be a valid YYYY-MM-DD calendar date"),
    issue: string2().regex(WAIVER_ISSUE_REF, "must be owner/repo#N, #N, or a GitHub issue/PR URL"),
    edition
  }),
  strictObject({ count, ruling: string2().regex(RULING_ID, RULING_ID_MESSAGE), edition })
]);
var BaselineSchema = record(string2(), record(string2(), BaselineEntrySchema));
function parseBaselineJson(path, code, schema) {
  try {
    return schema.safeParse(JSON.parse(readFileSync(path, "utf8")));
  } catch (error) {
    throw new Unavailable(code, `${path} is not JSON: ${String(error)}`);
  }
}
var issuesOf = (error) => error.issues.map((issue) => `${issue.path.length === 0 ? "root" : issue.path.join(".")}: ${issue.message}`).join("; ");
function readBaseline(path) {
  if (!existsSync(path))
    return {};
  const result = parseBaselineJson(path, "BASELINE_INVALID", BaselineSchema);
  if (!result.success) {
    throw new Unavailable("BASELINE_INVALID", `${path}: ${issuesOf(result.error)}; expected { "<check>": { "<key>": { "count": <int>=1, "expires": "YYYY-MM-DD", "issue": "<ref>" } } } or, for an exemption the operator allowed, { "count": <int>=1, "ruling": "<dir_... or GT-N>" }, never both (to migrate a legacy count-only baseline without absorbing new violations, run --migrate-baseline)`);
  }
  return result.data;
}
var sorted = (entries) => Object.fromEntries([...entries].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
function writeBaseline(path, baseline) {
  const ordered = sorted(Object.entries(baseline).filter(([, entries]) => Object.keys(entries).length > 0).map(([check, entries]) => [check, sorted(Object.entries(entries))]));
  writeFileSync(path, `${JSON.stringify(ordered, null, 2)}
`);
}
var keyOf = (violation) => violation.key ?? violation.path;
function counts(violations) {
  const byCheck = new Map;
  for (const violation of violations) {
    const keys = byCheck.get(violation.check) ?? new Map;
    const key = keyOf(violation);
    const prev = keys.get(key) ?? 0;
    const next = violation.metric !== undefined ? Math.max(prev, Number.isFinite(violation.metric) ? Math.max(1, Math.ceil(violation.metric)) : 1) : prev + 1;
    keys.set(key, next);
    byCheck.set(violation.check, keys);
  }
  return byCheck;
}
function compare(violations, baseline, checks, today = isoToday(), slack = () => 0) {
  const current = counts(violations);
  const failures = [];
  let known = 0;
  for (const violation of violations) {
    const entry = baseline[violation.check]?.[keyOf(violation)];
    const count = current.get(violation.check)?.get(keyOf(violation)) ?? 0;
    if (entry === undefined)
      failures.push(violation);
    else if (entry.expires !== undefined && entry.expires < today)
      failures.push({
        ...violation,
        message: `${violation.message} [baseline expired on ${entry.expires} (${entry.issue}): fix the violation and remove it from the baseline]`
      });
    else if (count > entry.count)
      failures.push({
        ...violation,
        message: `${violation.message} [baselined at ${entry.count}, now ${count}: the ratchet only goes down]`
      });
    else
      known += 1;
  }
  const stale = [];
  const expired = [];
  for (const [check, entries] of Object.entries(baseline)) {
    if (!checks.has(check))
      continue;
    for (const [key, entry] of Object.entries(entries)) {
      const count = current.get(check)?.get(key) ?? 0;
      if (entry.count <= slack(check, key))
        continue;
      if (entry.expires !== undefined && entry.expires < today)
        expired.push({ check, key, count: entry.count, current: count, expires: entry.expires, issue: entry.issue });
      else if (count < entry.count)
        stale.push({ check, key, baseline: entry.count, current: count });
    }
  }
  return { failures, stale, expired, known };
}
function ratchet(violations, baseline, checks) {
  const current = counts(violations);
  return Object.fromEntries(Object.entries(baseline).map(([check, entries]) => [
    check,
    checks.has(check) ? Object.fromEntries(Object.entries(entries).flatMap(([key, entry]) => {
      const count = current.get(check)?.get(key) ?? 0;
      return count === 0 ? [] : [[key, { ...entry, count: Math.min(entry.count, count) }]];
    })) : entries
  ]));
}
var LegacyBaselineSchema = record(string2(), record(string2(), int().min(1)));
var BaseBaselineSchema = union([
  BaselineSchema,
  LegacyBaselineSchema.transform((document) => Object.fromEntries(Object.entries(document).map(([check, entries]) => [
    check,
    Object.fromEntries(Object.entries(entries).map(([key, count]) => [key, { count, counted: true }]))
  ])))
]);
function parseBaseBaseline(text) {
  try {
    const result = BaseBaselineSchema.safeParse(JSON.parse(text));
    return result.success ? { rows: result.data } : { unread: issuesOf(result.error) };
  } catch (error) {
    return { unread: String(error) };
  }
}
function validateAdoptMeta(meta, today) {
  if (meta.ruling !== undefined && !RULING_ID.test(meta.ruling))
    throw new Unavailable("USAGE", `--ruling ${RULING_ID_MESSAGE} (got ${JSON.stringify(meta.ruling)})`);
  if (meta.expires === undefined !== (meta.issue === undefined))
    throw new Unavailable("USAGE", "--expires and --issue go together");
  if (meta.expires === undefined || meta.issue === undefined) {
    if (meta.ruling === undefined)
      throw new Unavailable("USAGE", "a row needs --ruling, or --expires and --issue");
    return;
  }
  if (!isValidIsoDate(meta.expires))
    throw new Unavailable("USAGE", `--expires must be a valid YYYY-MM-DD calendar date (got ${JSON.stringify(meta.expires)})`);
  if (meta.expires < today)
    throw new Unavailable("USAGE", `--expires ${meta.expires} is already expired (today is ${today} UTC)`);
  if (!WAIVER_ISSUE_REF.test(meta.issue))
    throw new Unavailable("USAGE", `--issue must be owner/repo#N, #N, or a GitHub issue/PR URL with N >= 1 (got ${JSON.stringify(meta.issue)})`);
  const latest = latestExpiry(today);
  if (meta.expires > latest)
    throw new Unavailable("USAGE", `--expires ${meta.expires} is more than ${MAX_BASELINE_DAYS} days ahead: give ${latest} or an earlier day (today is ${today} UTC)`);
}
function term(meta, check) {
  const { ruling, expires, issue } = meta;
  const dated = expires === undefined || issue === undefined ? undefined : { expires, issue };
  if (ruling !== undefined && (dated === undefined || meta.covers?.(check) === true))
    return { ruling };
  if (dated === undefined)
    throw new Unavailable("USAGE", "a row needs --ruling, or --expires and --issue");
  return dated;
}
function migrateBaseline(path, meta, today = isoToday(), violations = [], sized = new Set) {
  validateAdoptMeta(meta, today);
  if (!existsSync(path))
    throw new Unavailable("BASELINE_MIGRATE_INVALID", `${path} does not exist: nothing to migrate`);
  const result = parseBaselineJson(path, "BASELINE_MIGRATE_INVALID", LegacyBaselineSchema);
  if (!result.success) {
    throw new Unavailable("BASELINE_MIGRATE_INVALID", `${path} is not a legacy count-only baseline (${issuesOf(result.error)}): already migrated or malformed`);
  }
  const hasEntries = Object.values(result.data).some((entries) => Object.keys(entries).length > 0);
  if (!hasEntries)
    throw new Unavailable("BASELINE_MIGRATE_INVALID", `${path} has no legacy entries to migrate`);
  const sizes = counts(violations.filter((violation) => violation.metric !== undefined));
  const migrated = (check, key, count) => {
    const size = sizes.get(check)?.get(key);
    if (size === undefined)
      return count;
    return count === 1 && sized.has(check) ? size : Math.min(count, size);
  };
  return Object.fromEntries(Object.entries(result.data).map(([check, entries]) => [
    check,
    Object.fromEntries(Object.entries(entries).map(([key, count]) => [key, { count: migrated(check, key, count), ...term(meta, check) }]))
  ]));
}
var major = (version) => Number(version.slice(0, version.indexOf(".")));
var sameMajor = (entries, edition) => Object.values(entries).find((entry) => entry.edition !== undefined && major(entry.edition) >= major(edition));
var found = (violations, check, meta) => Object.fromEntries([...counts(violations).get(check) ?? []].map(([key, count]) => [
  key,
  { count, ...term(meta, check), ...meta.edition === undefined ? {} : { edition: meta.edition } }
]));
function adopt(violations, baseline, check, meta, today = isoToday()) {
  const entries = baseline[check];
  if (entries !== undefined && Object.keys(entries).length > 0) {
    const again = meta.edition !== undefined && sameMajor(entries, meta.edition) === undefined ? `; to take in what a new major finds, run --readopt-baseline ${check} with --ruling NUMBER or --expires YYYY-MM-DD --issue <ref>` : "";
    throw new Unavailable("BASELINE_CONFLICT", `the baseline already has ${check}: it only goes down (--update-baseline)${again}`);
  }
  validateAdoptMeta(meta, today);
  return { ...baseline, [check]: found(violations, check, meta) };
}
function readopt(violations, baseline, check, meta, today = isoToday()) {
  const entries = baseline[check] ?? {};
  if (Object.keys(entries).length === 0)
    throw new Unavailable("BASELINE_CONFLICT", `the baseline has no entry of ${check}: use --adopt-baseline`);
  const held = sameMajor(entries, meta.edition);
  if (held !== undefined)
    throw new Unavailable("BASELINE_CONFLICT", `${check} was adopted with ${held.edition} and this is ${meta.edition}: --readopt-baseline needs a higher major, until then it only goes down (--update-baseline)`);
  validateAdoptMeta(meta, today);
  const filled = Object.entries(found(violations, check, meta)).map(([key, entry]) => {
    const old = entries[key];
    if (old === undefined || entry.ruling !== undefined)
      return [key, entry];
    if (old.ruling !== undefined)
      return [key, { count: entry.count, ruling: old.ruling, edition: meta.edition }];
    const expires = old.expires < entry.expires ? old.expires : entry.expires;
    return [key, { ...entry, expires, issue: entry.count > old.count ? entry.issue : old.issue }];
  });
  return { ...baseline, [check]: Object.fromEntries(filled) };
}
// tools/kit/src/declaration.ts
import { join as join2 } from "path";

// tools/kit/src/tree.ts
import {
  existsSync as diskExists,
  lstatSync as diskLstat,
  readdirSync as diskReaddir,
  readFileSync as diskRead,
  realpathSync as diskRealpath,
  statSync as diskStat
} from "fs";
import { join, relative, sep } from "path";

class Answers {
  known = new Map;
  ask(path, read) {
    if (held === undefined || !within(path, held.root))
      return read();
    let answer = this.known.get(path);
    if (answer === undefined) {
      try {
        answer = { value: read() };
      } catch (error) {
        answer = { error };
      }
      this.known.set(path, answer);
    }
    if ("error" in answer)
      throw answer.error;
    return answer.value;
  }
  forget(stale) {
    for (const path of this.known.keys())
      if (stale(path))
        this.known.delete(path);
  }
  clear() {
    this.known.clear();
  }
}
var texts = new Answers;
var names = new Answers;
var entries = new Answers;
var stats = new Answers;
var links = new Answers;
var there = new Answers;
var real = new Answers;
var ALL = [texts, names, entries, stats, links, there, real];
var scans = new Map;
var clearedOnChange = [];
var clearedOnRelease = [];
var held;
var typeEpoch = 0;
var within = (path, dir) => path === dir || path.startsWith(dir.endsWith(sep) ? dir : `${dir}${sep}`);
function holdTree(root) {
  held = { root };
  return () => {
    held = undefined;
    for (const answers of ALL)
      answers.clear();
    scans.clear();
    for (const memo of [...clearedOnChange, ...clearedOnRelease])
      memo.clear();
  };
}
function scanStale({ cwd, pattern }, changed) {
  const literal = /^\.{0,2}\//.test(pattern);
  const glob = new Bun.Glob(pattern);
  return changed.some((path) => within(cwd, path) || within(path, cwd) && (literal || glob.match(relative(cwd, path).split(sep).join("/"))));
}
function treeChanged(changed, retypes) {
  if (retypes)
    typeEpoch++;
  for (const memo of clearedOnChange)
    memo.clear();
  const stale = (path) => changed.some((one) => within(path, one) || within(one, path));
  for (const answers of ALL)
    answers.forget(stale);
  for (const [key, scan] of scans)
    if (scanStale(scan, changed))
      scans.delete(key);
}
function memo2(cleared) {
  const known = new Map;
  cleared.push(known);
  return (key, make) => {
    if (held === undefined)
      return make();
    let answer = known.get(key);
    if (answer === undefined)
      known.set(key, answer = { value: make() });
    return answer.value;
  };
}
var whileHeld = () => memo2(clearedOnRelease);
var readFileSync2 = (path, encoding) => texts.ask(path, () => diskRead(path, encoding));
var existsSync2 = (path) => there.ask(path, () => diskExists(path));

// tools/kit/src/declaration.ts
var DECLARATION_FILE = ".agent-packs.yaml";
var DECLARATION_SCHEMA = "agent-packs/1";
var LongEntrySchema = strictObject({
  version: string2(),
  config: unknown().optional(),
  decisions: string2().optional()
});
var DeclarationSchema = object({
  schema: literal(DECLARATION_SCHEMA),
  packs: record(string2(), union([string2(), LongEntrySchema]))
});
function readPackEntry(root, pack) {
  const path = join2(root, DECLARATION_FILE);
  if (!existsSync2(path))
    throw new Unavailable("DECLARATION_REQUIRED", `${path} does not exist: declare the pack there first`);
  return parsePackEntry(readFileSync2(path, "utf8"), path, pack);
}
function parsePackEntry(text, path, pack) {
  let parsed;
  try {
    parsed = Bun.YAML.parse(text);
  } catch (error) {
    throw new Unavailable("DECLARATION_INVALID", `${path} is not YAML: ${String(error)}`);
  }
  const result = DeclarationSchema.safeParse(parsed);
  if (!result.success) {
    const why = result.error.issues.map((issue) => {
      const at = issue.path.length === 0 ? "/" : `/${issue.path.join("/")}`;
      if (issue.code === "unrecognized_keys") {
        return `${at} must NOT have additional properties (${issue.keys.join(", ")})`;
      }
      return `${at} ${issue.message}`;
    }).join("; ");
    throw new Unavailable("DECLARATION_INVALID", `${path}: ${why}`);
  }
  const entry = result.data.packs[pack];
  if (entry === undefined)
    throw new Unavailable("PACK_NOT_DECLARED", `${path} does not declare the pack ${pack}`);
  if (typeof entry === "string")
    return { version: entry, config: undefined, decisions: undefined };
  return { version: entry.version, config: entry.config, decisions: entry.decisions };
}
// tools/kit/src/walk.ts
var compiled = new Map;
function compareCodePoints(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
// tools/kit/src/negative-control.ts
import { mkdirSync, mkdtempSync, rmSync, writeFileSync as writeFileSync2 } from "fs";
import { tmpdir } from "os";
import { basename, dirname, join as join3 } from "path";
var CATCH_ALL_EXCLUDES = {
  "*": true,
  "**": true,
  "**/*": true,
  "**/*.*": true,
  "*/*": true
};
function isCatchAllExcludeGlob(pattern) {
  const normalized = pattern.trim().replace(/^\.\//, "").replace(/\/+$/, "");
  return normalized in CATCH_ALL_EXCLUDES;
}
function asPlainObject(value) {
  return isRecord(value) ? value : undefined;
}
function deepEqual(a, b) {
  if (Object.is(a, b))
    return true;
  if (typeof a !== typeof b || a === null || b === null)
    return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length)
      return false;
    return a.every((item, idx) => deepEqual(item, b[idx]));
  }
  const objA = asPlainObject(a);
  const objB = asPlainObject(b);
  if (objA === undefined || objB === undefined)
    return false;
  const keysA = Object.keys(objA).filter((k) => objA[k] !== undefined);
  const keysB = Object.keys(objB).filter((k) => objB[k] !== undefined);
  if (keysA.length !== keysB.length)
    return false;
  return keysA.every((k) => deepEqual(objA[k], objB[k]));
}
function frozenFieldsOf(config) {
  const rec = asPlainObject(config);
  const sp = asPlainObject(rec?.["stackPolicy"]);
  return {
    exclude: rec?.["exclude"],
    layerExclude: rec?.["layerExclude"],
    "stackPolicy.exclude": sp?.["exclude"],
    "stackPolicy.waivers": sp?.["waivers"],
    tsconfigs: rec?.["tsconfigs"]
  };
}
function normalizeProbeConfig(config, probe) {
  const normalized = { ...config };
  for (const key of ["baseline", "seed", "minFiles", "clippy"])
    Reflect.deleteProperty(normalized, key);
  const fields = asPlainObject(normalized);
  const patch = {};
  const sp = asPlainObject(fields?.["stackPolicy"]);
  if (sp !== undefined) {
    const nextSp = { ...sp };
    delete nextSp["waivers"];
    patch["stackPolicy"] = nextSp;
  }
  if (Array.isArray(fields?.["roots"])) {
    patch["roots"] = ["."];
  }
  if (Array.isArray(fields?.["sources"])) {
    patch["sources"] = ["**/*.rs"];
  }
  if (Array.isArray(fields?.["tsconfigs"])) {
    const probeTsconfigs = Object.keys(probe.files).filter((rel) => /^tsconfig(?:\.[^/]+)?\.json$/.test(basename(rel))).sort(compareCodePoints);
    patch["tsconfigs"] = probeTsconfigs.length > 0 ? probeTsconfigs : ["tsconfig.json"];
  }
  return Object.assign(normalized, patch);
}
function matchesExpectedMessage(actual, expected) {
  return expected instanceof RegExp ? expected.test(actual) : actual.includes(expected);
}
function runPreGuards(definition, config, off) {
  const results = [];
  const violations = [];
  const rec = asPlainObject(config);
  const checkExcludeList = (fieldName, list) => {
    if (!Array.isArray(list))
      return;
    for (const pattern of list) {
      if (typeof pattern === "string" && isCatchAllExcludeGlob(pattern)) {
        const message = `pre-guard failed: ${fieldName} contains catch-all pattern ${JSON.stringify(pattern)}, which disables scanning`;
        results.push({
          id: "pre-guard",
          check: "pre-guard",
          kind: "must-fail",
          status: "fail",
          reason: message
        });
        violations.push({
          check: "inline-negative-control",
          path: DECLARATION_FILE,
          line: 0,
          message
        });
      }
    }
  };
  checkExcludeList("exclude", rec?.["exclude"]);
  const sp = asPlainObject(rec?.["stackPolicy"]);
  checkExcludeList("stackPolicy.exclude", sp?.["exclude"]);
  if (Array.isArray(rec?.["roots"]) && rec["roots"].length === 0) {
    const message = "pre-guard failed: config.roots is empty ([]), which disables source scanning";
    results.push({
      id: "pre-guard",
      check: "pre-guard",
      kind: "must-fail",
      status: "fail",
      reason: message
    });
    violations.push({ check: "inline-negative-control", path: DECLARATION_FILE, line: 0, message });
  }
  if (Array.isArray(rec?.["sources"]) && rec["sources"].length === 0) {
    const message = "pre-guard failed: config.sources is empty ([]), which disables source scanning";
    results.push({
      id: "pre-guard",
      check: "pre-guard",
      kind: "must-fail",
      status: "fail",
      reason: message
    });
    violations.push({ check: "inline-negative-control", path: DECLARATION_FILE, line: 0, message });
  }
  for (const checkId of definition.nonBaselinableChecks ?? []) {
    if (off.has(checkId) && !definition.optInChecks?.includes(checkId)) {
      const message = `pre-guard failed: non-baselinable gate "${checkId}" is disabled by consumer config (in offChecks)`;
      results.push({
        id: `pre-guard:${checkId}`,
        check: checkId,
        kind: "must-fail",
        status: "fail",
        reason: message
      });
      violations.push({
        check: "inline-negative-control",
        path: DECLARATION_FILE,
        line: 0,
        message
      });
    }
  }
  return { results, violations };
}
async function runNegativeControls(packName, definition, config, context, resolveRules) {
  const probes = definition.negativeControls ?? [];
  const off = new Set(definition.offChecks?.(config) ?? []);
  for (const probe of probes) {
    if (probe.kind === "must-fail" && probe.expectedMessage === undefined) {
      throw new Unavailable("PROBE_CONFIG_INVALID", `must-fail probe "${probe.id}" must declare expectedMessage`);
    }
    if (Object.keys(probe.files).length === 0) {
      throw new Unavailable("PROBE_CONFIG_INVALID", `probe "${probe.id}" must declare at least one file`);
    }
  }
  const pre = runPreGuards(definition, config, off);
  if (pre.violations.length > 0) {
    return {
      summary: {
        total: pre.results.length,
        passed: 0,
        failed: pre.results.length,
        skipped: 0,
        results: pre.results
      },
      violations: pre.violations
    };
  }
  const results = [];
  const violations = [];
  const probeContext = {
    decisions: undefined,
    skillDir: context.skillDir,
    ...context.today !== undefined ? { today: context.today } : {},
    ...context.hostRoot !== undefined ? { hostRoot: context.hostRoot } : {}
  };
  for (const probe of probes) {
    if (off.has(probe.check)) {
      results.push({
        id: probe.id,
        check: probe.check,
        kind: probe.kind,
        status: "skipped",
        reason: `check "${probe.check}" is off in consumer config`
      });
      continue;
    }
    const normalized = normalizeProbeConfig(config, probe);
    let effectiveConfig = normalized;
    if (probe.configPatch !== undefined) {
      const before = frozenFieldsOf(normalized);
      const patched = probe.configPatch(structuredClone(normalized));
      const after = frozenFieldsOf(patched);
      const changed = Object.keys(before).filter((key) => !deepEqual(before[key], after[key]));
      if (changed.length > 0) {
        throw new Unavailable("PROBE_CONFIG_INVALID", `probe "${probe.id}" configPatch modified forbidden field(s): ${changed.join(", ")}`);
      }
      effectiveConfig = patched;
    }
    const probeRoot = mkdtempSync(join3(tmpdir(), "pack-kit-probe-"));
    try {
      for (const [rel, content] of Object.entries(probe.files)) {
        const full = join3(probeRoot, rel);
        mkdirSync(dirname(full), { recursive: true });
        writeFileSync2(full, content, "utf8");
      }
      let runResult;
      try {
        runResult = definition.runCheck ? await definition.runCheck(probe.check, probeRoot, effectiveConfig, probeContext) : await definition.run(probeRoot, effectiveConfig, probeContext);
      } catch (error) {
        const reason = `execution threw: ${error instanceof Error ? error.message : String(error)}`;
        results.push({
          id: probe.id,
          check: probe.check,
          kind: probe.kind,
          status: "fail",
          reason
        });
        violations.push({
          check: "inline-negative-control",
          path: `probe:${probe.id}`,
          line: 0,
          message: reason
        });
        continue;
      }
      if (runResult.analysed <= 0) {
        const reason = `expected ${probe.check} to analyse at least 1 input, got analysed=${runResult.analysed}`;
        results.push({
          id: probe.id,
          check: probe.check,
          kind: probe.kind,
          status: "fail",
          reason
        });
        violations.push({
          check: "inline-negative-control",
          path: `probe:${probe.id}`,
          line: 0,
          message: reason
        });
        continue;
      }
      if (probe.kind === "must-fail") {
        const expected = probe.expectedMessage;
        const matching = runResult.violations.filter((v) => expected !== undefined && v.check === probe.check && resolveRules(v).includes(probe.expectedRule) && matchesExpectedMessage(v.message, expected));
        if (matching.length >= 1) {
          results.push({ id: probe.id, check: probe.check, kind: probe.kind, status: "pass" });
        } else {
          const expectedDesc = expected instanceof RegExp ? expected.toString() : JSON.stringify(expected);
          const message = `expected ${probe.check} [${probe.expectedRule}] matching ${expectedDesc}, got 0 matching violation(s)`;
          results.push({
            id: probe.id,
            check: probe.check,
            kind: probe.kind,
            status: "fail",
            reason: message
          });
          violations.push({
            check: "inline-negative-control",
            path: `probe:${probe.id}`,
            line: 0,
            message
          });
        }
      } else {
        const hits = runResult.violations.filter((v) => v.check === probe.check);
        if (hits.length === 0) {
          results.push({ id: probe.id, check: probe.check, kind: probe.kind, status: "pass" });
        } else {
          const message = `expected ${probe.check} [${probe.expectedRule}] to pass with 0 violations, got ${hits.length} violation(s): ${hits.map((v) => v.message).join("; ")}`;
          results.push({
            id: probe.id,
            check: probe.check,
            kind: probe.kind,
            status: "fail",
            reason: message
          });
          violations.push({
            check: "inline-negative-control",
            path: `probe:${probe.id}`,
            line: 0,
            message
          });
        }
      }
    } finally {
      rmSync(probeRoot, { recursive: true, force: true });
    }
  }
  if (probes.length > 0 && !results.some((r) => r.kind === "must-fail" && r.status !== "skipped")) {
    throw new Unavailable("NOTHING_ANALYSED", `pack-${packName} ran 0 active must-fail negative-control probe(s): nothing proves the gate can fail`);
  }
  const passed = results.filter((r) => r.status === "pass").length;
  const failed = results.filter((r) => r.status === "fail").length;
  const skipped = results.filter((r) => r.status === "skipped").length;
  return {
    summary: {
      total: results.length,
      passed,
      failed,
      skipped,
      results
    },
    violations
  };
}
// tools/kit/src/pack-version.ts
var compatible = (version) => {
  const [major, minor] = version.split(".");
  return major === "0" ? `0.${minor}` : `${major}`;
};
var parseSemver = (version) => {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/.exec(version);
  if (match === null)
    return;
  return {
    nums: [Number(match[1]), Number(match[2]), Number(match[3])],
    prerelease: match[4]
  };
};
var compareSemver = (left, right) => {
  const a = parseSemver(left);
  const b = parseSemver(right);
  if (a === undefined || b === undefined)
    return;
  for (let i = 0;i < 3; i += 1) {
    const diff = (a.nums[i] ?? 0) - (b.nums[i] ?? 0);
    if (diff !== 0)
      return diff;
  }
  if (a.prerelease === b.prerelease)
    return 0;
  if (a.prerelease === undefined)
    return 1;
  if (b.prerelease === undefined)
    return -1;
  return a.prerelease < b.prerelease ? -1 : 1;
};
function holdVersion(pack, declared, version) {
  if (declared === version)
    return;
  if (!/^\d+\.\d+\.\d+$/.test(declared))
    throw new Unavailable("PACK_VERSION_MISMATCH", `.agent-packs.yaml declares ${pack} ${JSON.stringify(declared)}, which is no x.y.z version: this is pack-${pack} ${version}`);
  if (compatible(declared) !== compatible(version))
    throw new Unavailable("PACK_VERSION_MISMATCH", `.agent-packs.yaml declares ${pack} ${declared}, this is pack-${pack} ${version}: another major does not run`);
  const cmp = compareSemver(version, declared);
  if (cmp === undefined || cmp < 0)
    throw new Unavailable("PACK_VERSION_MISMATCH", `.agent-packs.yaml declares ${pack} ${declared}, but this is older pack-${pack} ${version}: an older pack does not run for a newer declaration`);
  console.error(`pack-${pack}: running ${version}, .agent-packs.yaml declares ${declared}`);
}
// tools/kit/src/output.ts
function formatViolation(pack, violation, rules, guide, severity = "error") {
  const at = violation.line > 0 ? `${violation.path}:${violation.line}` : violation.path;
  const cite = guide === undefined ? "" : ` (${guide})`;
  const mark = severity === "warning" ? "warning: " : "";
  return `${mark}${pack}/${violation.check} [${rules.join(",")}] ${at} ${violation.message}${cite}`;
}
function envelope(meta, ok, body) {
  return JSON.stringify({ ok, ...body, meta: { ...meta, schemaVersion: "1.0" } });
}
function formatRead(read) {
  const groups = new Map;
  for (const [check, count] of Object.entries(read))
    groups.set(count, [...groups.get(count) ?? [], check]);
  const ordered = [...groups].sort(([a], [b]) => a === 0 || b === 0 ? a - b : b - a);
  return `files read: ${ordered.map(([count, checks]) => `${count} by ${checks.join(", ")}`).join("; ")}`;
}
// tools/kit/src/program.ts
import { existsSync as existsSync6, readFileSync as readFileSync7 } from "fs";
import { isAbsolute, join as join7, normalize, posix as posix3, resolve } from "path";
import { format } from "util";

// tools/kit/src/exemptions.ts
import { readFileSync as readFileSync4, statSync } from "fs";
import { join as join4, posix } from "path";

// tools/kit/src/git.ts
import { existsSync as existsSync3, readFileSync as readFileSync3 } from "fs";
function askGit(root, args) {
  const run = Bun.spawnSync(["git", ...args], { cwd: root, stdout: "pipe", stderr: "pipe" });
  if (run.exitCode === 0)
    return { out: run.stdout.toString().trim() };
  const why = run.stderr.toString().trim().split(`
`)[0] ?? "";
  return { unread: `git ${args.join(" ")}: ${why === "" ? `exit ${run.exitCode}` : why}` };
}
function repositoryName(root, env) {
  if (env["GITHUB_REPOSITORY"])
    return env["GITHUB_REPOSITORY"];
  const remote = askGit(root, ["remote", "get-url", "origin"]);
  if ("unread" in remote)
    return;
  return /(?:^|[@/.])github\.com(?::\d+)?[:/]+([^/]+\/[^/]+?)(?:\.git)?\/?$/.exec(remote.out)?.[1];
}
var Event = object({
  before: string2().regex(/^[0-9a-f]+$/).optional(),
  repository: object({ default_branch: string2().optional() }).optional()
});
function eventOf(env) {
  const path = env["GITHUB_EVENT_PATH"];
  return path && existsSync3(path) ? Event.parse(JSON.parse(readFileSync3(path, "utf8"))) : {};
}
function pushedFrom(root, before) {
  if (before === undefined || /^0+$/.test(before))
    return;
  if (!("unread" in askGit(root, ["cat-file", "-e", `${before}^{commit}`])))
    return { rev: before };
  const fetched = askGit(root, ["fetch", "--quiet", "--no-tags", "--depth=1", "origin", before]);
  if (!("unread" in fetched))
    return { rev: before };
  return fetched.unread.includes("not our ref") ? undefined : fetched;
}
function baseRevision(root, env) {
  let spec = "HEAD^1";
  const head = askGit(root, ["rev-parse", "HEAD"]);
  if ("unread" in head)
    return head;
  if (!(env["GITHUB_EVENT_NAME"] === "pull_request" && head.out === env["GITHUB_SHA"])) {
    const event = eventOf(env);
    const main = event.repository?.default_branch ?? "main";
    const branch = env["GITHUB_BASE_REF"] || (env["GITHUB_REF"] === `refs/heads/${main}` ? undefined : main);
    if (branch !== undefined) {
      const merge = askGit(root, ["merge-base", `origin/${branch}`, "HEAD"]);
      if ("unread" in merge)
        return merge;
      spec = merge.out;
    } else if (env["GITHUB_EVENT_NAME"] === "push") {
      const from = pushedFrom(root, event.before);
      if (from !== undefined)
        return from;
    }
  }
  const commit = askGit(root, ["rev-parse", "--verify", `${spec}^{commit}`]);
  return "unread" in commit ? commit : { rev: commit.out };
}

// tools/kit/src/exemptions.ts
var EXEMPTION_CHECK = "baseline-ruling";
var rulingOf = (rulings, id, repo) => rulings.find((ruling) => ruling.id === id && ruling.repo.toLowerCase() === repo.toLowerCase());
function rulingTerms(ruling, pack, check) {
  const listed = ruling?.packs[pack];
  if (listed === undefined)
    return;
  if ("count" in listed)
    return listed.checks === "all" || listed.checks.includes(check) ? { count: listed.count, until: listed.until, of: undefined } : undefined;
  const own = listed.checks[check];
  return own === undefined ? undefined : { count: own.count, until: own.until, of: check };
}
function fileAt(root, rev, path) {
  const there = askGit(root, ["ls-tree", "--name-only", rev, "--", path]);
  if ("unread" in there)
    return there;
  if (there.out === "")
    return { text: undefined };
  const blob = askGit(root, ["cat-file", "blob", `${rev}:./${posix.normalize(path)}`]);
  return "unread" in blob ? blob : { text: blob.out };
}
var DeclaredBaseline = object({ baseline: string2().optional() });
function renamedSince(root, rev) {
  const diff = askGit(root, [
    "diff",
    "--relative",
    "--name-status",
    "-z",
    "-M",
    "--diff-filter=R",
    rev
  ]);
  if ("unread" in diff)
    return [];
  const fields = diff.out.split("\x00");
  const pairs = [];
  for (let at = 0;at + 2 < fields.length; at += 3)
    pairs.push([fields[at + 1] ?? "", fields[at + 2] ?? ""]);
  return pairs;
}
var isFolder = (path) => statSync(path, { throwIfNoEntry: false })?.isDirectory() === true;
function namesAfter(key, renamed) {
  return renamed.flatMap(([from, to]) => {
    if (from === key)
      return [to];
    if (!from.startsWith(`${key}/`))
      return [];
    const rest = from.slice(key.length);
    if (to.endsWith(rest))
      return [to.slice(0, -rest.length)];
    return posix.dirname(from) === key ? [posix.dirname(to)] : [];
  });
}
function baseRows(root, env, pack) {
  const base = baseRevision(root, env);
  if ("unread" in base)
    return base;
  const at = base.rev.slice(0, 8);
  const declaration = fileAt(root, base.rev, DECLARATION_FILE);
  if ("unread" in declaration)
    return declaration;
  const empty = {};
  const none = { rows: empty, rev: base.rev };
  if (declaration.text === undefined)
    return none;
  let file;
  try {
    file = DeclaredBaseline.parse(parsePackEntry(declaration.text, DECLARATION_FILE, pack).config ?? {}).baseline;
  } catch (error) {
    if (error instanceof Unavailable && error.code === "PACK_NOT_DECLARED")
      return none;
    return { unread: `${DECLARATION_FILE} on ${at}: ${String(error)}` };
  }
  if (file === undefined)
    return none;
  const baseline = fileAt(root, base.rev, file);
  if ("unread" in baseline)
    return baseline;
  if (baseline.text === undefined)
    return none;
  const parsed = parseBaseBaseline(baseline.text);
  return "unread" in parsed ? { unread: `${file} on ${at} is not a baseline: ${parsed.unread}` } : { ...parsed, rev: base.rev };
}
function judgeExemptions(input) {
  const { root, env, pack, file, sized, rulings } = input;
  const rows = Object.entries(input.baseline).flatMap(([check, entries]) => input.checks.has(check) ? Object.entries(entries).flatMap(([key, entry]) => entry.count > input.slack(check, key) ? [{ check, key, entry }] : []) : []);
  const violations = [];
  const notices = [];
  let lines;
  const about = ({ check, key }, message) => {
    lines ??= readFileSync4(join4(root, file), "utf8").split(`
`);
    const from = lines.findIndex((line) => line.includes(`${JSON.stringify(check)}:`));
    const at = from < 0 ? -1 : lines.findIndex((line, index) => index > from && line.includes(`${JSON.stringify(key)}:`));
    return {
      check: EXEMPTION_CHECK,
      path: file,
      line: at + 1,
      message: `${check} "${key}" ${message}`
    };
  };
  const say = (row, message) => {
    violations.push(about(row, message));
  };
  const latest = latestExpiry(input.today);
  const farther = ({ entry }) => entry.ruling === undefined && entry.expires > latest ? `expires ${entry.expires}, more than ${MAX_BASELINE_DAYS} days ahead (the latest date is ${latest})` : undefined;
  const ruled = rows.filter((row) => row.entry.ruling !== undefined);
  const totals = new Map;
  if (ruled.length > 0) {
    const repo = repositoryName(root, env);
    if (repo === undefined)
      throw new Unavailable("REPOSITORY_UNKNOWN", `${file} holds ${ruled.length} ruled row(s), and neither GITHUB_REPOSITORY nor a GitHub origin remote says which repository this is`);
    for (const row of ruled) {
      const id = row.entry.ruling ?? "";
      const here = rulingOf(rulings, id, repo);
      const terms = rulingTerms(here, pack, row.check);
      if (here === undefined)
        say(row, rulings.some((ruling) => ruling.id === id) ? `names ruling ${id}, which is not one of ${repo}` : `names ruling ${id}, which is not listed`);
      else if (terms === undefined)
        say(row, `names ruling ${id}, which does not cover ${row.check} of pack-${pack} in ${repo}`);
      else {
        if (terms.until !== undefined && input.today > terms.until)
          say(row, `names ruling ${id}, whose day ${terms.until} has passed: its rows had to be gone by then, fix them`);
        const allowance = terms.of === undefined ? id : `${id} ${terms.of}`;
        const total = totals.get(allowance) ?? { id, terms, held: 0 };
        total.held += sized.has(row.check) ? 1 : row.entry.count;
        totals.set(allowance, total);
      }
    }
    for (const { id, terms, held } of totals.values())
      if (held > terms.count)
        violations.push({
          check: EXEMPTION_CHECK,
          path: file,
          line: 0,
          message: `the rows under ruling ${id}${terms.of === undefined ? "" : ` of ${terms.of}`} hold ${held} finding(s) of pack-${pack}, and it allows ${terms.count} in ${repo}: fix findings until they fit`
        });
  }
  if (rows.length === 0)
    return { violations, notices };
  const base = baseRows(root, env, pack);
  if ("unread" in base) {
    const unread = `the base of this change cannot be read (${base.unread}), and ${rows.length} row(s) of ${file} are compared with it`;
    const depth = "write fetch-depth: 2 on the actions/checkout of a pull request or a push to main (0 for any other ref)";
    if (env["GITHUB_ACTIONS"])
      throw new Unavailable("BASE_UNREADABLE", `${unread}: ${depth}`);
    notices.push({
      check: EXEMPTION_CHECK,
      path: file,
      line: 0,
      message: `${unread}: a new or prolonged exemption is not seen here; in a workflow this stops the run (${depth})`
    });
    for (const row of rows) {
      const far = farther(row);
      if (far !== undefined)
        notices.push(about(row, far));
    }
    return { violations, notices };
  }
  for (const { id, terms, held } of totals.values()) {
    let before = 0;
    for (const [check, entries] of Object.entries(base.rows))
      if (input.checks.has(check) && (terms.of === undefined || terms.of === check)) {
        for (const [key, row] of Object.entries(entries))
          if (row.ruling === id && row.count > input.slack(check, key))
            before += sized.has(check) ? 1 : row.count;
      }
    if (before > 0 && held > before)
      violations.push({
        check: EXEMPTION_CHECK,
        path: file,
        line: 0,
        message: `the rows under ruling ${id}${terms.of === undefined ? "" : ` of ${terms.of}`} hold ${held} finding(s) of pack-${pack}, ${before} on the base: room a fix freed is not filled again`
      });
  }
  let renamed;
  const continued = new Set;
  const carried = (check, key) => {
    renamed ??= renamedSince(root, base.rev);
    if (renamed.length === 0)
      return;
    const members = input.members(check, key);
    const names = new Set([key, ...members]);
    const moved = renamed.some(([, to]) => names.has(to));
    for (const [from, row] of Object.entries(base.rows[check] ?? {})) {
      const id = `${check} ${from}`;
      if (row.ruling !== undefined || continued.has(id) || input.baseline[check]?.[from] !== undefined || isFolder(join4(root, from)))
        continue;
      if (namesAfter(from, renamed).some((name) => names.has(name)) || moved && members.includes(from)) {
        continued.add(id);
        return row;
      }
    }
    return;
  };
  for (const row of rows) {
    const { check, key, entry } = row;
    const was = base.rows[check]?.[key] ?? (entry.ruling === undefined ? carried(check, key) : undefined);
    const grown = was !== undefined && entry.count > was.count && !(sized.has(check) && was.counted && was.count === 1);
    if (entry.ruling !== undefined) {
      if (grown && (was.ruling !== undefined || sized.has(check)))
        say(row, `counts ${entry.count}, ${was.count} on the base: the count of a ruled row only goes down`);
      continue;
    }
    if (was?.ruling !== undefined) {
      say(row, `names no ruling, and it names ${was.ruling} on the base: a ruled row keeps it until the finding is fixed and the row taken out`);
      continue;
    }
    const why = was === undefined ? `is new (count ${entry.count})` : grown ? `counts ${entry.count}, ${was.count} on the base` : was.expires !== undefined && entry.expires > was.expires ? `expires ${entry.expires}, ${was.expires} on the base` : undefined;
    const far = farther(row);
    if (why !== undefined)
      say(row, `${why}${was === undefined && far !== undefined ? ` and ${far}` : ""}, without a ruling: fix the finding and take the row out; only the operator's words allow an exemption, and the row then names them ("ruling")`);
    else if (far !== undefined && was?.counted === true)
      say(row, `${far}, and names no day on the base: write a day within the limit`);
    else if (far !== undefined)
      notices.push(about(row, far));
  }
  return { violations, notices };
}

// tools/kit/src/rulings.ts
var exemptionRulings = () => [];

// tools/kit/src/rules.ts
import { existsSync as existsSync4, readdirSync as readdirSync2, readFileSync as readFileSync5 } from "fs";
import { join as join5, relative as relative2, sep as sep2 } from "path";
var RULE_ID = /^(?:(?:[A-Z]{2,8}(?:-[A-Z]{2,8})*-|[A-Z])[1-9][0-9]*|[a-z][a-z0-9-]*\/[a-z][a-z0-9-]*)$/;
function cells(line) {
  const inner = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const out = [];
  let current = "";
  for (let i = 0;i < inner.length; i++) {
    const char = inner[i];
    if (char === "\\" && inner[i + 1] === "|") {
      current += "|";
      i++;
    } else if (char === "|") {
      out.push(current.trim());
      current = "";
    } else
      current += char;
  }
  out.push(current.trim());
  return out;
}
var TITLE_LIMIT = 160;
function titleOf(cell) {
  const bold = /\*\*(.+?)\*\*/.exec(cell);
  const text = (bold?.[1] ?? cell).replace(/\s+/g, " ").trim();
  return text.length > TITLE_LIMIT ? `${text.slice(0, TITLE_LIMIT - 1)}\u2026` : text;
}
function ruleFiles(skillDir) {
  const reference = join5(skillDir, "reference");
  const nested = existsSync4(reference) ? readdirSync2(reference).filter((entry) => entry.endsWith(".md")).sort().map((entry) => join5(reference, entry)) : [];
  return [join5(skillDir, "SKILL.md"), ...nested].filter((file) => existsSync4(file));
}
function parseRuleTables(skillDir) {
  const rules = [];
  const problems = [];
  const seen = new Map;
  for (const full of ruleFiles(skillDir)) {
    const file = relative2(skillDir, full).split(sep2).join("/");
    const lines = readFileSync5(full, "utf8").split(`
`);
    let fenced = false;
    let inTable = false;
    for (let index = 0;index < lines.length; index++) {
      const line = lines[index] ?? "";
      if (/^\s*(```|~~~)/.test(line)) {
        fenced = !fenced;
        inTable = false;
        continue;
      }
      if (fenced)
        continue;
      if (!line.trim().startsWith("|")) {
        inTable = false;
        continue;
      }
      const row = cells(line);
      if (!inTable) {
        const separator = lines[index + 1] ?? "";
        if (row[0] === "ID" && /^\s*\|?\s*:?-{3,}/.test(separator)) {
          inTable = true;
          index++;
        }
        continue;
      }
      const id = row[0] ?? "";
      const at = `${file}:${index + 1}`;
      if (!RULE_ID.test(id)) {
        problems.push(`${at}: the first cell of a rule row must be a bare id like ERR-10 (got ${JSON.stringify(id)})`);
        continue;
      }
      const earlier = seen.get(id);
      if (earlier !== undefined) {
        problems.push(`${at}: rule ${id} is already defined at ${earlier}`);
        continue;
      }
      seen.set(id, at);
      rules.push({ id, file, title: titleOf(row[1] ?? ""), retired: row.slice(1).join(" | ").includes("\uD3D0\uAE30(") });
    }
  }
  return { rules, problems };
}

// tools/kit/src/seed.ts
import { existsSync as existsSync5, mkdirSync as mkdirSync2, readdirSync as readdirSync3, readFileSync as readFileSync6, rmSync as rmSync2, writeFileSync as writeFileSync3 } from "fs";
import { join as join6, posix as posix2 } from "path";
var SEED_CONFIG_SCHEMA = strictObject({
  command: array(string2()).min(1).optional(),
  dirs: record(string2(), string2()).optional()
});
var SeedSchema = strictObject({
  scope: string2(),
  file: string2().regex(/^(?!\.{1,2}$)[A-Za-z0-9_.][A-Za-z0-9_.-]*$/),
  content: string2(),
  expect: _enum(["fail", "warn", "pass"]),
  catalogOnly: boolean2().optional(),
  replaces: boolean2().optional(),
  needs: string2().optional()
}).superRefine((seed, ctx) => {
  if (seed.replaces === true && seed.catalogOnly !== true) {
    ctx.addIssue({
      code: "custom",
      path: ["catalogOnly"],
      message: "replaces: true requires catalogOnly: true"
    });
  }
});
var SeedFileSchema = strictObject({
  check: string2(),
  rules: array(string2().regex(RULE_ID)).optional(),
  seeds: array(SeedSchema).min(1)
});
function readSeedFiles(dir) {
  if (!existsSync5(dir))
    return [];
  return readdirSync3(dir).filter((name) => name.endsWith(".yaml")).sort().map((name) => {
    const parsed = Bun.YAML.parse(readFileSync6(join6(dir, name), "utf8"));
    const result = SeedFileSchema.safeParse(parsed);
    if (!result.success) {
      const why = result.error.issues.map((issue) => `${issue.path.length === 0 ? "/" : `/${issue.path.join("/")}`} ${issue.message}`).join("; ");
      throw new Unavailable("SEED_INVALID", `${join6(dir, name)}: ${why}`);
    }
    if (`${result.data.check}.yaml` !== name)
      throw new Unavailable("SEED_INVALID", `${join6(dir, name)}: names check ${result.data.check}; the file is <check>.yaml`);
    return result.data;
  });
}
var seedCaught = (expect, exitCode, named) => expect === "pass" ? !named : named && expect === "warn" === (exitCode === 0);
function seedPath(run, seed) {
  const dir = run.dirs[seed.scope];
  if (dir === undefined)
    throw new Unavailable("SEED_SCOPE_UNMAPPED", `config.seed.dirs.${seed.scope} is required: the directory a ${seed.scope} seed is written into`);
  if (posix2.isAbsolute(dir) || posix2.normalize(dir).startsWith(".."))
    throw new Unavailable("SEED_SCOPE_UNMAPPED", `config.seed.dirs.${seed.scope} names ${dir}, which is outside the repo`);
  return posix2.join(dir, seed.file);
}
function holdSignals() {
  let signalled;
  const hold = (signal) => {
    signalled = signal;
  };
  const held = ["SIGINT", "SIGTERM", "SIGHUP"];
  for (const signal of held)
    process.on(signal, hold);
  return {
    received: () => signalled,
    release: () => {
      for (const signal of held)
        process.off(signal, hold);
    }
  };
}
function assertUnplanted(run, seeds) {
  const paths = new Set(seeds.flatMap((seed) => seed.replaces === true ? [] : [seedPath(run, seed)]));
  const left = [...paths].filter((path) => existsSync5(join6(run.root, path)));
  if (left.length > 0)
    throw new Unavailable("SEED_EXISTS", `already there: ${left.join(", ")}. If a stopped seed run left them, delete them and run again`);
}
function plant(run, seed) {
  const path = seedPath(run, seed);
  const full = join6(run.root, path);
  let created;
  for (let current = posix2.dirname(path);current !== "." && current !== ""; current = posix2.dirname(current))
    if (!existsSync5(join6(run.root, current)))
      created = current;
  const original = existsSync5(full) ? readFileSync6(full) : undefined;
  if (seed.replaces === true && original === undefined)
    throw new Unavailable("SEED_TARGET_MISSING", `${path} does not exist: a replacing seed stands in for an existing file`);
  assertUnplanted(run, [seed]);
  const remove = () => {
    if (original === undefined)
      rmSync2(full, { force: true });
    else
      writeFileSync3(full, original);
    if (created !== undefined)
      rmSync2(join6(run.root, created), { recursive: true, force: true });
  };
  try {
    if (created !== undefined)
      mkdirSync2(join6(run.root, posix2.dirname(path)), { recursive: true });
    writeFileSync3(full, seed.content);
  } catch (error) {
    remove();
    throw error;
  }
  return { path, changed: [full, ...created === undefined ? [] : [join6(run.root, created)]], remove };
}
function naming(run, check, rules, path, output) {
  const qualified = `${run.pack}/${check} [`;
  return output.split(`
`).filter((line) => {
    const at = line.indexOf(qualified);
    if (at === -1 || !line.includes(path))
      return false;
    const cited = line.slice(at + qualified.length, line.indexOf("]", at)).split(",");
    return rules.every((rule) => cited.includes(rule));
  });
}
function judge(run, check, seed, rules, path, { exitCode, output }) {
  const named = naming(run, check, rules, path, output);
  const warned = seed.expect === "warn" && exitCode === 1 && named.length > 0 && named.every((line) => line.startsWith("warning: "));
  const own = `pack-${run.pack}: `;
  const stopped = output.split(`
`).find((line) => line.startsWith(own) && /^[A-Z][A-Z_]+: /.test(line.slice(own.length)));
  const caught = warned || seedCaught(seed.expect, exitCode, named.length > 0) && !(seed.expect === "pass" && stopped !== undefined);
  const outcome = { check, scope: seed.scope, path, expect: seed.expect, caught, exitCode };
  if (caught)
    return outcome;
  return { ...outcome, blockers: blockersOn(run.pack, path, output), ...stopped === undefined ? {} : { stopped } };
}
function blockersOn(pack, path, output) {
  return output.split(`
`).flatMap((line) => {
    const found = /^([^/ ]+)\/([^ ]+) \[[^\]]*\] /.exec(line);
    if (found === null || found[1] !== pack)
      return [];
    const at = line.slice(found[0].length);
    if (!at.startsWith(`${path}:`) && !at.startsWith(`${path} `))
      return [];
    const guide = line.lastIndexOf(" (");
    return [{ check: found[2] ?? "", text: line.endsWith(")") && guide !== -1 ? line.slice(0, guide) : line }];
  });
}
var stopped = (by, planted, seed) => new Unavailable("INTERRUPTED", `${by}; ${planted.path} is ${seed.replaces === true ? "restored" : "removed"}`);
var retypes = (seed, path) => seed.replaces === true || /(^|\/)tsconfig[^/]*\.json$/.test(path) || /\bdeclare\s+(global|module)\b/.test(seed.content);
function runSeed(run, check, seed, rules = []) {
  const [program, ...args] = run.command;
  if (program === undefined)
    throw new Unavailable("SEED_COMMAND_INVALID", "config.seed.command is empty");
  const signals = holdSignals();
  try {
    const planted = plant(run, seed);
    try {
      const result = Bun.spawnSync([program, ...args], { cwd: run.root, stdout: "pipe", stderr: "pipe" });
      if (["SIGINT", "SIGTERM", "SIGHUP"].includes(String(result.signalCode)) || [130, 143, 129].includes(result.exitCode ?? 0))
        throw stopped(`${run.command.join(" ")} was stopped by ${result.signalCode ?? `exit ${result.exitCode}`}`, planted, seed);
      return judge(run, check, seed, rules, planted.path, { exitCode: result.exitCode ?? -1, output: `${result.stdout.toString()}${result.stderr.toString()}` });
    } finally {
      planted.remove();
    }
  } finally {
    signals.release();
  }
}
async function overPlanted(run, seeds, use) {
  const signals = holdSignals();
  const planted = [];
  let retyped = false;
  const changed = () => treeChanged(planted.flatMap((one) => one.changed), retyped);
  try {
    for (const seed of seeds) {
      const one = plant(run, seed);
      planted.push(one);
      retyped ||= retypes(seed, one.path);
    }
    changed();
    return await use(async (ask) => {
      const said = await ask();
      await Bun.sleep(1);
      const signal = signals.received();
      if (signal !== undefined)
        throw new Unavailable("INTERRUPTED", `seed was stopped by ${signal}; what it planted is taken away`);
      return said;
    });
  } finally {
    for (const one of planted.toReversed())
      one.remove();
    changed();
    signals.release();
  }
}
function runSeedHeld(run, check, seed, rules, ask) {
  return overPlanted(run, [seed], async (told) => {
    const path = seedPath(run, seed);
    const judged = async (only) => judge(run, check, seed, rules, path, await told(() => ask(only)));
    const alone = await judged(check);
    return alone.caught ? alone : await judged(undefined);
  });
}
async function runSeedsHeld(run, check, seeds, rules, ask) {
  const together = new Map;
  for (const seed of seeds) {
    const path = seedPath(run, seed);
    if (!together.has(path) && !retypes(seed, path))
      together.set(path, seed);
  }
  if (together.size < 2)
    return new Map;
  return overPlanted(run, [...together.values()], async (told) => {
    const said = await told(() => ask(check));
    const caught = new Map;
    if (said.exitCode !== 0 && said.exitCode !== 1)
      return caught;
    for (const [path, seed] of together) {
      const exitCode = naming(run, check, rules, path, said.output).some((line) => !line.startsWith("warning: ")) ? 1 : 0;
      const outcome = judge(run, check, seed, rules, path, { exitCode, output: said.output });
      if (outcome.caught)
        caught.set(seed, outcome);
    }
    return caught;
  });
}

// tools/kit/src/program.ts
var KIT_BUILTIN_CHECKS = {
  "inline-negative-control": {
    rules: ["checks/inline-negative-control"],
    guide: "stack-standard reference/rules.gen.md checks/inline-negative-control"
  },
  "waiver-observed-match": {
    rules: ["checks/waiver-observed-and-raw-total"],
    guide: "stack-standard reference/rules.gen.md checks/waiver-observed-and-raw-total"
  },
  [EXEMPTION_CHECK]: {
    rules: ["layers/baseline-only-shrinks"],
    guide: "stack-standard reference/rules.gen.md layers/baseline-only-shrinks"
  }
};
var KIT_NON_BASELINABLE_CHECKS = [
  "inline-negative-control",
  "waiver-observed-match",
  EXEMPTION_CHECK
];
var PACKAGE_PREFIX = "pack-";
function packName(packageName) {
  if (!packageName.startsWith(PACKAGE_PREFIX))
    throw new Error(`${packageName} is not named ${PACKAGE_PREFIX}<pack>`);
  return packageName.slice(PACKAGE_PREFIX.length);
}
function skillDir(packageRoot, skill) {
  const candidates = [join7(packageRoot, "skill", skill), join7(packageRoot, "..", "skills", skill)];
  const found = candidates.find((dir) => existsSync6(join7(dir, "SKILL.md")));
  if (found === undefined)
    throw new Unavailable("GUIDE_MISSING", `no ${skill}/SKILL.md beside ${packageRoot}`);
  return found;
}
var USAGE = `usage: pack-<pack> check|seed|guide [--root DIR] [--json] [--update-baseline] [--adopt-baseline CHECK EXEMPTION] [--readopt-baseline CHECK EXEMPTION] [--migrate-baseline EXEMPTION] [--catalog] [--path PATH]
EXEMPTION is --ruling NUMBER (dir_ and 12 hex digits, or GT-<number>: the operator's words; no expiry), --expires YYYY-MM-DD --issue REF, or both (rows of a check the ruling covers take it, the others the date). The date lies at most ${MAX_BASELINE_DAYS} days ahead (UTC); check warns of a row farther ahead, and fails one the change adds.
check refuses (${EXEMPTION_CHECK}): a row without a ruling that is new, counts more or expires later than on the base of the change, so a row adopted with --expires fails until its finding is fixed; a ruled row whose ruling is not listed for this repository, pack and check or is past its until day, or whose ruling's total is passed: the listed one, and the base's once it holds rows of the ruling. In Actions a base that cannot be read stops the run (fetch-depth: 2).`;
function parseArgs(argv) {
  const [command, ...rest] = argv;
  if (command !== "check" && command !== "seed" && command !== "guide")
    throw new Unavailable("USAGE", command === undefined ? `a command is required. ${USAGE}` : `${command} is not a command. ${USAGE}`);
  let root = process.cwd();
  let json = false;
  let updateBaseline = false;
  let adoptCheck;
  let readoptCheck;
  let migrate = false;
  let expires;
  let issue;
  let ruling;
  let path = "SKILL.md";
  let catalog = false;
  for (let i = 0;i < rest.length; i++) {
    const arg = rest[i];
    const value = () => {
      const next = rest[++i];
      if (next === undefined)
        throw new Unavailable("USAGE", `${arg} needs a value. ${USAGE}`);
      return next;
    };
    if (arg === "--root")
      root = resolve(value());
    else if (arg === "--json")
      json = true;
    else if (arg === "--update-baseline" && command === "check")
      updateBaseline = true;
    else if (arg === "--adopt-baseline" && command === "check")
      adoptCheck = value();
    else if (arg === "--readopt-baseline" && command === "check")
      readoptCheck = value();
    else if (arg === "--migrate-baseline" && command === "check")
      migrate = true;
    else if (arg === "--expires" && command === "check")
      expires = value();
    else if (arg === "--issue" && command === "check")
      issue = value();
    else if (arg === "--ruling" && command === "check")
      ruling = value();
    else if (arg === "--path" && command === "guide")
      path = value();
    else if (arg === "--catalog" && command === "seed")
      catalog = true;
    else
      throw new Unavailable("USAGE", `${arg} is not an option of ${command}. ${USAGE}`);
  }
  const modeCount = Number(updateBaseline) + Number(adoptCheck !== undefined) + Number(readoptCheck !== undefined) + Number(migrate);
  if (modeCount > 1)
    throw new Unavailable("USAGE", "--update-baseline, --adopt-baseline, --readopt-baseline, and --migrate-baseline are mutually exclusive");
  const given = expires !== undefined || issue !== undefined || ruling !== undefined;
  if (adoptCheck === undefined && readoptCheck === undefined && !migrate && given)
    throw new Unavailable("USAGE", "--expires, --issue and --ruling require --adopt-baseline CHECK, --readopt-baseline CHECK or --migrate-baseline");
  const meta = (flag) => {
    if (expires === undefined !== (issue === undefined) || ruling === undefined && expires === undefined)
      throw new Unavailable("USAGE", `${flag} requires --ruling NUMBER, or --expires YYYY-MM-DD and --issue <ref>. ${USAGE}`);
    return { ruling, expires, issue };
  };
  const adoptBaseline = adoptCheck === undefined ? undefined : { check: adoptCheck, ...meta("--adopt-baseline") };
  const readoptBaseline = readoptCheck === undefined ? undefined : { check: readoptCheck, ...meta("--readopt-baseline") };
  const migrateBaselineOption = migrate ? meta("--migrate-baseline") : undefined;
  return { command, root, json, updateBaseline, adoptBaseline, readoptBaseline, migrateBaseline: migrateBaselineOption, path, catalog };
}
function expandCommand(command) {
  const self = [process.execPath, process.argv[1] ?? ""];
  return command.flatMap((token) => token === "{pack}" ? self : [token]);
}

class Pack {
  definition;
  name;
  meta;
  rulesById;
  warning = new Set;
  constructor(definition) {
    this.definition = definition;
    this.name = packName(definition.packageJson.name);
    this.meta = (command) => ({ tool: `pack-${this.name}`, toolVersion: definition.packageJson.version, command });
  }
  config(root) {
    const entry = readPackEntry(root, this.name);
    const version = this.definition.packageJson.version;
    holdVersion(this.name, entry.version, version);
    const parsed = this.definition.configSchema.safeParse(entry.config ?? {});
    if (!parsed.success) {
      const why = parsed.error.issues.map((issue) => `config${issue.path.length === 0 ? "" : `/${issue.path.join("/")}`} ${issue.message}`).join("; ");
      throw new Unavailable("CONFIG_INVALID", `packs.${this.name}.config: ${why}`);
    }
    this.warning = new Set(this.definition.warningChecks?.(parsed.data) ?? []);
    return { config: parsed.data, decisions: entry.decisions };
  }
  rules() {
    this.rulesById ??= new Map(parseRuleTables(skillDir(this.definition.packageRoot, this.definition.skill)).rules.map((rule) => [rule.id, rule]));
    return this.rulesById;
  }
  severity(check) {
    if (this.warning.has(check))
      return "warning";
    return this.definition.checks.find((one) => one.id === check)?.severity ?? "error";
  }
  line(violation, severity = this.severity(violation.check)) {
    const builtin = KIT_BUILTIN_CHECKS[violation.check];
    if (builtin !== undefined) {
      return {
        text: formatViolation(this.name, violation, builtin.rules, builtin.guide, severity),
        rules: builtin.rules,
        guide: builtin.guide,
        severity
      };
    }
    const rules = this.definition.checks.find((check) => check.id === violation.check)?.rules ?? [];
    const first = rules[0] === undefined ? undefined : this.rules().get(rules[0]);
    const guide = first === undefined ? undefined : `${this.definition.skill} ${first.file} ${first.id}`;
    return { text: formatViolation(this.name, violation, rules, guide, severity), rules, guide, severity };
  }
}
function emitCheckOutput(pack, options, config, params) {
  const { failures, warnings, stale, expired, known, waived, waiverAudits, probes, analysed } = params;
  const unsuppressedRuleViolations = failures.filter((v) => !(v.check in KIT_BUILTIN_CHECKS)).length;
  const rawFailures = unsuppressedRuleViolations + known + waived;
  const described = (violations, severity) => violations.map((violation) => ({ violation, ...pack.line(violation, severity) })).sort((a, b) => a.text.localeCompare(b.text));
  const notices = params.notices ?? [];
  const lines = [...described(warnings), ...described(notices, "warning"), ...described(failures)];
  const ok = failures.length === 0 && stale.length === 0 && expired.length === 0;
  if (options.json) {
    const data = {
      violations: lines.map(({ violation, rules, guide, severity }) => ({
        ...violation,
        severity,
        pack: pack.name,
        rules,
        ...guide === undefined ? {} : { guide }
      })),
      stale,
      expired,
      known,
      rawFailures,
      waived,
      waiverAudits,
      ...probes !== undefined ? { probes } : {},
      analysed,
      ...params.marked !== undefined ? { marked: params.marked } : {},
      ...params.read !== undefined ? { read: params.read } : {},
      ...params.skipped !== undefined ? { skipped: params.skipped } : {}
    };
    const body = ok ? { data } : {
      data,
      error: {
        code: "CHECK_FAILED",
        message: `${failures.length} violation(s), ${stale.length} stale, ${expired.length} expired baseline entr(ies)`
      }
    };
    console.log(envelope(pack.meta("check"), ok, body));
  } else {
    for (const { text } of lines)
      console.log(text);
    for (const entry of expired)
      console.log(`${config.baseline ?? ""} ${entry.check} "${entry.key}" expired on ${entry.expires} (${entry.issue}): fix and remove from baseline`);
    for (const entry of stale)
      console.log(`${config.baseline ?? ""} ${entry.check} "${entry.key}" improved (${entry.baseline} \u2192 ${entry.current}): run pack-${pack.name} check --update-baseline`);
    const warned = warnings.length + notices.length;
    const warningPart = warned > 0 ? `, ${warned} warning(s)` : "";
    const expiredPart = expired.length > 0 ? `, ${expired.length} expired` : "";
    const waivedPart = `, ${waived} waived (rawFailures=${rawFailures})`;
    const probePart = probes !== undefined ? `; ${probes.passed}/${probes.total} probe(s)${probes.skipped > 0 ? `, ${probes.skipped} skipped` : ""}` : "";
    console.error(`pack-${pack.name} ${ok ? "pass" : "FAIL"}: ${failures.length} violation(s)${warningPart}, ${stale.length} stale${expiredPart}, ${known} baselined${waivedPart}${probePart}; ${analysed} examined`);
    if (params.read !== undefined)
      console.error(`pack-${pack.name} ${formatRead(params.read)}`);
    for (const [check, count] of Object.entries(params.marked ?? {}))
      console.error(`pack-${pack.name} ${check}: ${count} marked exception(s)`);
  }
  return ok ? 0 : 1;
}
var sizeOf = (entries = {}) => {
  const rows = Object.values(entries);
  return `${rows.reduce((total, row) => total + row.count, 0)} in ${rows.length} row(s)`;
};
var probed = whileHeld();
async function check2(pack, options, { today, env, rulings, only: asked }) {
  const { config, decisions } = pack.config(options.root);
  const ids = new Set(pack.definition.checks.map((c) => c.id));
  const only = asked !== undefined && ids.has(asked) ? asked : undefined;
  const sized = new Set(pack.definition.checks.filter((c) => c.rowIsSize === true).map((c) => c.id));
  const until = new Map(Object.entries(pack.definition.baselinableUntil ?? {}));
  const nonBaselinable = new Set([...KIT_NON_BASELINABLE_CHECKS, ...pack.definition.nonBaselinableChecks ?? []].filter((id) => today > (until.get(id) ?? "")));
  const tooLate = (id, expires) => expires > (until.get(id) ?? expires);
  const assertBaselinableEntries = (path, baseline) => {
    const forbidden = Object.entries(baseline).filter(([check, entries]) => nonBaselinable.has(check) && Object.values(entries).some((entry) => entry.ruling === undefined || !until.has(check))).map(([check]) => check);
    if (forbidden.length > 0) {
      const ended = forbidden.flatMap((id) => until.has(id) ? [`${id} could stand there until ${until.get(id)}`] : []);
      throw new Unavailable("BASELINE_INVALID", `${path}: ${forbidden.join(", ")} cannot be baselined: remove those entries, run check again and fix each violation it prints where it stands${ended.length === 0 ? "" : ` (${ended.join(", ")})`}`);
    }
    for (const [check, entries] of Object.entries(baseline))
      for (const [key, entry] of Object.entries(entries))
        if (entry.expires !== undefined && tooLate(check, entry.expires))
          throw new Unavailable("BASELINE_INVALID", `${path}: ${check} "${key}" expires ${entry.expires}: ${check} may stand in a baseline until ${until.get(check)} at the latest`);
  };
  let adopting = options.adoptBaseline ?? options.readoptBaseline;
  if (adopting !== undefined && pack.severity(adopting.check) === "warning") {
    console.error(`pack-${pack.name}: ${adopting.check} only warns and needs no baseline: nothing adopted`);
    adopting = undefined;
  }
  if (config.baseline === undefined && (options.updateBaseline || adopting !== undefined || options.migrateBaseline !== undefined)) {
    throw new Unavailable("USAGE", `packs.${pack.name}.config.baseline names no baseline file`);
  }
  const covers = (ruling) => {
    const repo = ruling === undefined ? undefined : repositoryName(options.root, env);
    const listed = repo === undefined ? undefined : rulingOf(rulings, ruling ?? "", repo);
    return (id) => rulingTerms(listed, pack.name, id) !== undefined;
  };
  if (adopting !== undefined) {
    const ruled = adopting.ruling !== undefined && (adopting.expires === undefined || covers(adopting.ruling)(adopting.check));
    if (nonBaselinable.has(adopting.check) && !(ruled && until.has(adopting.check))) {
      throw new Unavailable("USAGE", `${adopting.check} cannot be baselined: fix each violation check prints where it stands`);
    }
    if (!ruled && adopting.expires !== undefined && tooLate(adopting.check, adopting.expires)) {
      throw new Unavailable("USAGE", `--expires ${adopting.expires}: ${adopting.check} may stand in a baseline until ${until.get(adopting.check)} at the latest`);
    }
    if (!ids.has(adopting.check)) {
      throw new Unavailable("USAGE", `${adopting.check} is not a check of pack-${pack.name}`);
    }
  }
  let preloadedBaseline;
  if (config.baseline !== undefined && options.migrateBaseline === undefined) {
    const baselinePath = join7(options.root, config.baseline);
    preloadedBaseline = readBaseline(baselinePath);
    assertBaselinableEntries(baselinePath, preloadedBaseline);
  }
  const runContext = {
    decisions,
    skillDir: skillDir(pack.definition.packageRoot, pack.definition.skill),
    today,
    hostRoot: options.root
  };
  let probes;
  if (pack.definition.negativeControls !== undefined && pack.definition.negativeControls.length > 0) {
    const probeRun = await probed(JSON.stringify([pack.name, config, today]), () => runNegativeControls(pack.name, pack.definition, config, runContext, (violation) => pack.line(violation).rules));
    probes = probeRun.summary;
    if (probeRun.violations.length > 0) {
      return emitCheckOutput(pack, options, config, {
        failures: probeRun.violations,
        warnings: [],
        stale: [],
        expired: [],
        known: 0,
        waived: 0,
        waiverAudits: [],
        probes,
        analysed: 0
      });
    }
  }
  const result = await pack.definition.run(options.root, config, only === undefined ? runContext : { ...runContext, only });
  if (result.analysed === 0)
    throw new Unavailable("NOTHING_ANALYSED", `pack-${pack.name} examined nothing under ${options.root}: check the config's roots`);
  const warnings = result.violations.filter((violation) => pack.severity(violation.check) === "warning");
  const errors = warnings.length === 0 ? result.violations : result.violations.filter((violation) => pack.severity(violation.check) === "error");
  let failures = errors;
  let stale = [];
  let expired = [];
  let known = 0;
  let notices = [];
  if (config.baseline !== undefined) {
    const path = join7(options.root, config.baseline);
    let baseline;
    if (options.migrateBaseline !== undefined) {
      const meta = { ...options.migrateBaseline, covers: covers(options.migrateBaseline.ruling) };
      baseline = migrateBaseline(path, meta, today, errors, sized);
      assertBaselinableEntries(path, baseline);
      writeBaseline(path, baseline);
    } else {
      baseline = preloadedBaseline ?? readBaseline(path);
      assertBaselinableEntries(path, baseline);
      if (adopting !== undefined) {
        const { check: _check, ...exemption } = adopting;
        const meta = { ...exemption, covers: covers(adopting.ruling), edition: pack.definition.packageJson.version };
        if (options.readoptBaseline === undefined)
          baseline = adopt(errors, baseline, adopting.check, meta, today);
        else {
          const before = baseline[adopting.check];
          baseline = readopt(errors, baseline, adopting.check, meta, today);
          const expired = Object.values(baseline[adopting.check] ?? {}).filter((entry) => entry.expires !== undefined && entry.expires < today).length;
          const stays = expired === 0 ? "" : `; ${expired} row(s) stay expired: readopting moves no date, fix those findings`;
          console.error(`pack-${pack.name} readopted ${adopting.check}: ${sizeOf(before)} -> ${sizeOf(baseline[adopting.check])}${stays}`);
        }
        writeBaseline(path, baseline);
      } else if (options.updateBaseline) {
        baseline = ratchet(errors, baseline, ids);
        writeBaseline(path, baseline);
      }
    }
    const failing = new Set([...ids].filter((id) => pack.severity(id) === "error" && (only === undefined || id === only)));
    ({ failures, stale, expired, known } = compare(errors, baseline, failing, today, result.slack));
    const exemptions = judgeExemptions({
      root: options.root,
      env,
      pack: pack.name,
      file: config.baseline,
      baseline,
      checks: failing,
      sized,
      slack: result.slack ?? (() => 0),
      members: (check, key) => errors.find((violation) => violation.check === check && (violation.key ?? violation.path) === key)?.members ?? [],
      rulings,
      today
    });
    failures = [...failures, ...exemptions.violations];
    notices = exemptions.notices;
  }
  return emitCheckOutput(pack, options, config, {
    failures,
    warnings,
    notices,
    stale,
    expired,
    known,
    waived: result.waived ?? 0,
    waiverAudits: result.waiverAudits ?? [],
    probes,
    analysed: result.analysed,
    marked: result.marked,
    read: result.read,
    skipped: result.skipped
  });
}
async function checkHere(definition, root, runtime) {
  const printed = [];
  const { log, warn, error } = console;
  const keep = (...parts) => {
    printed.push(format(...parts));
  };
  console.log = keep;
  console.warn = keep;
  console.error = keep;
  try {
    const exitCode = await runPack(definition, ["check", "--root", root], runtime);
    return { exitCode, output: printed.join(`
`) };
  } finally {
    console.log = log;
    console.warn = warn;
    console.error = error;
  }
}
async function seed(pack, options, runtime) {
  const { config } = pack.config(options.root);
  const declared = config.seed?.command ?? ["{pack}", "check"];
  const run = { root: options.root, pack: pack.name, command: expandCommand(declared), dirs: config.seed?.dirs ?? {} };
  const files = readSeedFiles(join7(pack.definition.packageRoot, "seeded"));
  if (files.length === 0)
    throw new Unavailable("NOTHING_ANALYSED", `pack-${pack.name} ships no seeds`);
  const planned = [];
  let catalogOnly = 0;
  const offChecks = pack.definition.offChecks?.(config) ?? [];
  for (const file of files)
    for (const one of file.seeds) {
      if (!options.catalog && one.catalogOnly === true) {
        catalogOnly++;
        continue;
      }
      const need = one.needs === undefined ? undefined : pack.definition.seedNeeds?.[one.needs];
      if (one.needs !== undefined && need === undefined)
        throw new Unavailable("SEED_INVALID", `seeded/${file.check}.yaml: pack-${pack.name} knows no needs \`${one.needs}\``);
      const expected = one.expect === "fail" && pack.severity(file.check) === "warning" ? { ...one, expect: "warn" } : one;
      planned.push({ check: file.check, seed: expected, rules: file.rules, off: offChecks.includes(file.check), need });
    }
  const nothing = () => new Unavailable("NOTHING_ANALYSED", `pack-${pack.name} runs no failing or warning seed here (the rest are catalog-only, of checks that are off or not applicable): nothing proves this repo's wiring`);
  if (!planned.some((one) => !one.off && one.seed.expect !== "pass"))
    throw nothing();
  assertUnplanted(run, planned.flatMap((one) => one.off ? [] : [one.seed]));
  const outcomes = [];
  const skipped = [];
  const judgeAll = async (runOne) => {
    for (const one of planned) {
      const { scope, file, expect, needs } = one.seed;
      const dir = run.dirs[scope];
      if (one.off) {
        const path = dir === undefined ? file : posix3.join(dir, file);
        skipped.push({ check: one.check, scope, path, expect, reason: "the config turns the check off", need: undefined });
        continue;
      }
      const folder = one.need?.folder?.(file, seedPath(run, one.seed), config, options.root);
      const outcome = await runOne(folder === undefined ? run : { ...run, dirs: { ...run.dirs, [scope]: folder } }, one);
      const { blockers, ...judged } = outcome;
      const why = judged.caught ? undefined : one.need?.excuse(judged.path, blockers ?? [], config, options.root);
      if (why === undefined)
        outcomes.push(judged);
      else
        skipped.push({ check: one.check, scope, path: judged.path, expect, reason: `not applicable here: ${why}`, need: needs });
    }
  };
  if (pack.definition.seedsHoldTree === true && declared.join(" ") === "{pack} check") {
    const from = process.cwd();
    process.chdir(options.root);
    const release = holdTree(options.root);
    try {
      const ask = (only) => checkHere(pack.definition, options.root, { ...runtime, only });
      const waiting = new Set(pack.definition.seedsTogether);
      const caught = new Map;
      await judgeAll(async (seedRun, one) => {
        if (waiting.delete(one.check)) {
          const batch = planned.flatMap((other) => other.check === one.check && !other.off && other.need === undefined ? [other.seed] : []);
          for (const [seed, outcome] of await runSeedsHeld(run, one.check, batch, one.rules ?? [], ask))
            caught.set(seed, outcome);
        }
        return caught.get(one.seed) ?? runSeedHeld(seedRun, one.check, one.seed, one.rules ?? [], ask);
      });
    } finally {
      release();
      process.chdir(from);
    }
  } else
    await judgeAll((seedRun, one) => runSeed(seedRun, one.check, one.seed, one.rules));
  if (!outcomes.some((outcome) => outcome.expect !== "pass"))
    throw nothing();
  const missed = outcomes.filter((outcome) => !outcome.caught);
  const proven = new Set(outcomes.filter((outcome) => outcome.expect !== "pass").map((outcome) => outcome.check));
  const unproven = files.map((file) => file.check).filter((check) => !proven.has(check));
  if (options.json) {
    const data = { seeds: outcomes, skipped: skipped.map(({ need: _need, ...one }) => one), unproven };
    const body = missed.length === 0 ? { data } : { data, error: { code: "SEED_MISSED", message: `${missed.length} seed(s) missed` } };
    console.log(envelope(pack.meta("seed"), missed.length === 0, body));
  } else {
    for (const o of outcomes)
      console.log(`${o.caught ? "ok  " : "MISS"} ${pack.name}/${o.check} ${o.expect} ${o.scope} ${o.path} (exit ${o.exitCode})`);
    for (const why of new Set(missed.flatMap((one) => one.stopped === undefined ? [] : [one.stopped])))
      console.error(`the check could not run: ${why}`);
    for (const o of skipped)
      console.log(`skip ${pack.name}/${o.check} ${o.expect} ${o.scope} ${o.path} (${o.reason})`);
    const off = skipped.filter((one) => one.need === undefined).length;
    const byNeed = new Map;
    for (const { need } of skipped)
      if (need !== undefined)
        byNeed.set(need, (byNeed.get(need) ?? 0) + 1);
    const skippedNote = [
      catalogOnly === 0 ? "" : `${catalogOnly} catalog-only seed(s) not run here`,
      off === 0 ? "" : `${off} seed(s) of checks this repo turns off (${offChecks.join(", ")})`,
      byNeed.size === 0 ? "" : `${skipped.length - off} seed(s) not applicable here (${[...byNeed].map(([need, count]) => `${need} ${count}`).join(", ")})`,
      unproven.length === 0 ? "" : `no failing seed ran for ${unproven.join(", ")}`
    ].filter((note) => note !== "").map((note) => `; ${note}`).join("");
    console.error(missed.length === 0 ? `pack-${pack.name} seed: every one of ${outcomes.length} seed(s) behaved as expected${skippedNote}` : `pack-${pack.name} seed: ${missed.length} of ${outcomes.length} seed(s) missed${skippedNote}`);
  }
  return missed.length === 0 ? 0 : 1;
}
function guide(pack, options) {
  const relativePath = normalize(options.path);
  if (isAbsolute(relativePath) || relativePath.startsWith(".."))
    throw new Unavailable("USAGE", `--path names a file inside the guide, such as reference/errors.md (got ${options.path})`);
  const file = join7(skillDir(pack.definition.packageRoot, pack.definition.skill), relativePath);
  if (!existsSync6(file))
    throw new Unavailable("GUIDE_FILE_NOT_FOUND", `${pack.definition.skill} has no ${options.path}`);
  process.stdout.write(readFileSync7(file));
  return 0;
}
async function runPack(definition, argv, runtime) {
  const pack = new Pack(definition);
  const json = argv.includes("--json");
  try {
    const options = parseArgs(argv);
    const today = runtime.today ?? isoToday();
    if (!isValidIsoDate(today))
      throw new Unavailable("USAGE", `today override must be a valid YYYY-MM-DD calendar date (got ${JSON.stringify(today)})`);
    if (options.command === "check")
      return await check2(pack, options, { today, env: runtime.env, rulings: runtime.rulings ?? exemptionRulings(), only: runtime.only });
    if (options.command === "seed")
      return await seed(pack, options, runtime);
    return guide(pack, options);
  } catch (error) {
    const code = error instanceof Unavailable ? error.code : "INTERNAL";
    const message = error instanceof Error ? error.message : String(error);
    if (!(error instanceof Unavailable) && error instanceof Error && error.stack !== undefined)
      console.error(error.stack);
    if (json)
      console.log(envelope(pack.meta(argv[0] ?? ""), false, { error: { code, message } }));
    else
      console.error(`pack-${pack.name}: ${code}: ${message}`);
    return 2;
  }
}
// tools/kit/src/std.ts
var nonEmptyStrings = () => array(string2().min(1));
var STD_CONFIG_PROPERTIES = {
  ciWorkflow: strictObject({
    workflows: nonEmptyStrings().min(1).default([".github/workflows/*.yml", ".github/workflows/*.yaml"]),
    commands: nonEmptyStrings().min(1).optional()
  }).optional(),
  renovatePreset: strictObject({
    files: nonEmptyStrings().min(1).default(["renovate.json", "renovate.json5", ".github/renovate.json"])
  }).optional(),
  testNames: strictObject({
    globs: nonEmptyStrings().min(1).optional(),
    exclude: nonEmptyStrings().default(["**/target/**", "**/node_modules/**"])
  }).optional()
};
var globs = () => array(string2().min(1)).default([]);
var LAYERS_CONFIG_SCHEMA = array(strictObject({
  name: string2().regex(/^[a-z][a-z0-9-]*$/),
  paths: array(string2().min(1)).min(1),
  packages: globs(),
  mayImport: globs(),
  externals: strictObject({
    allow: array(string2().min(1)).optional(),
    deny: globs()
  }).prefault({}),
  allowTypeImports: boolean2().default(false),
  isolated: boolean2().default(false),
  empty: boolean2().default(false)
})).default([]);
// packs/stack-standard/skills/stack-standard/reference/stack-policy.json
var stack_policy_default = {
  schemaVersion: 1,
  updatedAt: "2026-12-17",
  schema: {
    effectStandard: {
      package: "effect",
      minMajor: 4,
      replacement: "effect@^4 (Effect Schema)"
    },
    nonEffectStandard: {
      package: "zod",
      minMajor: 4,
      replacement: "zod@^4"
    },
    banned: [
      {
        package: "ajv",
        category: "schema",
        reason: "\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uB3C4\uAD6C\uAC00 \uC544\uB2C8\uB2E4(schema/no-ajv-dependency)",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "ajv-formats",
        category: "schema",
        reason: "ajv \uBCF4\uC870 \uD328\uD0A4\uC9C0\uB294 \uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uB3C4\uAD6C\uAC00 \uC544\uB2C8\uB2E4(schema/no-ajv-dependency)",
        replacement: "Effect Schema \uD544\uD130 \uB610\uB294 zod@^4 \uB0B4\uC7A5 format \uAC80\uC99D\uC744 \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "ajv-keywords",
        category: "schema",
        reason: "ajv \uBCF4\uC870 \uD328\uD0A4\uC9C0\uB294 \uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uB3C4\uAD6C\uAC00 \uC544\uB2C8\uB2E4(schema/no-ajv-dependency)",
        replacement: "Effect Schema \uB610\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "yup",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "joi",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "valibot",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "arktype",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "typebox",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "@sinclair/typebox",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "superstruct",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "io-ts",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uC2A4\uD0A4\uB9C8 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "class-validator",
        category: "schema",
        reason: "\uBE44\uD45C\uC900 \uB370\uCF54\uB808\uC774\uD130 \uAE30\uBC18 \uAC80\uC99D \uB3C4\uAD6C\uB2E4",
        replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect(Schema), \uBE44-Effect TypeScript \uC800\uC7A5\uC18C\uB294 zod@^4\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "zod-to-json-schema",
        category: "schema",
        reason: "Zod v4\uC5D0 z.toJSONSchema()\uAC00 \uB0B4\uC7A5\uB418\uC5B4 \uBCC4\uB3C4 \uD328\uD0A4\uC9C0\uAC00 \uBD88\uD544\uC694\uD558\uB2E4",
        replacement: "zod@^4\uC758 z.toJSONSchema() \uB610\uB294 Effect Schema.toJsonSchemaDocument()\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      }
    ]
  },
  lintFormat: {
    banned: [
      {
        package: "eslint",
        category: "lint-format",
        reason: "TypeScript \uB9B0\uD130 \uC815\uBCF8\uC740 oxlint(vp lint) \uD558\uB098\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp lint(oxlint)\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "prettier",
        category: "lint-format",
        reason: "TypeScript \uD3EC\uB9F7\uD130 \uC815\uBCF8\uC740 oxfmt(vp fmt) \uD558\uB098\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp fmt(oxfmt)\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "@biomejs/biome",
        category: "lint-format",
        reason: "TypeScript \uB9B0\uD2B8\xB7\uD3EC\uB9F7 \uC815\uBCF8\uC740 oxlint\xB7oxfmt(vite-plus) \uD558\uB098\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp lint\xB7vp fmt\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "biome",
        category: "lint-format",
        reason: "TypeScript \uB9B0\uD2B8\xB7\uD3EC\uB9F7 \uC815\uBCF8\uC740 oxlint\xB7oxfmt(vite-plus) \uD558\uB098\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp lint\xB7vp fmt\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "rome",
        category: "lint-format",
        reason: "\uD3D0\uAE30\uB41C \uBE44\uD45C\uC900 \uB9B0\uD130\xB7\uD3EC\uB9F7\uD130\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp lint\xB7vp fmt\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "tslint",
        category: "lint-format",
        reason: "\uD3D0\uAE30\uB41C \uBE44\uD45C\uC900 \uB9B0\uD130\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp lint(oxlint)\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "stylelint",
        category: "lint-format",
        reason: "\uBE44\uD45C\uC900 \uB450 \uBC88\uC9F8 \uB9B0\uD130\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp lint\xB7vp fmt\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      },
      {
        package: "standard",
        category: "lint-format",
        reason: "\uBE44\uD45C\uC900 \uB450 \uBC88\uC9F8 \uB9B0\uD130\uB2E4(lint-format/no-second-tool)",
        replacement: "vite-plus\uC758 vp lint\xB7vp fmt\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
        severity: "error"
      }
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
      "biome.jsonc"
    ]
  },
  banned: [
    {
      package: "jest",
      category: "test",
      reason: "TypeScript \uD14C\uC2A4\uD2B8 \uB7EC\uB108 \uC815\uBCF8\uC740 bun test(React \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB9CC vitest)\uB2E4",
      replacement: "bun test(React \uB77C\uC774\uBE0C\uB7EC\uB9AC \uD328\uD0A4\uC9C0\uB9CC vitest)\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "ts-jest",
      category: "test",
      reason: "\uBE44\uD45C\uC900 \uD14C\uC2A4\uD2B8 \uB7EC\uB108\uB2E4",
      replacement: "bun test\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "mocha",
      category: "test",
      reason: "\uBE44\uD45C\uC900 \uD14C\uC2A4\uD2B8 \uB7EC\uB108\uB2E4",
      replacement: "bun test\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "chai",
      category: "test",
      reason: "\uBE44\uD45C\uC900 \uB2E8\uC5B8 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB2E4",
      replacement: "bun:test\uC758 expect\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "ava",
      category: "test",
      reason: "\uBE44\uD45C\uC900 \uD14C\uC2A4\uD2B8 \uB7EC\uB108\uB2E4",
      replacement: "bun test\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "jasmine",
      category: "test",
      reason: "\uBE44\uD45C\uC900 \uD14C\uC2A4\uD2B8 \uB7EC\uB108\uB2E4",
      replacement: "bun test\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "tap",
      category: "test",
      reason: "\uBE44\uD45C\uC900 \uD14C\uC2A4\uD2B8 \uB7EC\uB108\uB2E4",
      replacement: "bun test\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "axios",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 HTTP \uD074\uB77C\uC774\uC5B8\uD2B8\uB2E4",
      replacement: "Effect \uC800\uC7A5\uC18C\uB294 effect/unstable/http(HttpClient), \uBE44-Effect\uB294 \uB0B4\uC7A5 fetch\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "got",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 HTTP \uD074\uB77C\uC774\uC5B8\uD2B8\uB2E4",
      replacement: "Effect HttpClient \uB610\uB294 \uB0B4\uC7A5 fetch\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "node-fetch",
      category: "http-util",
      reason: "Bun\xB7Node\uC5D0 \uD45C\uC900 fetch\uAC00 \uB0B4\uC7A5\uB418\uC5B4 \uC788\uB2E4",
      replacement: "\uC804\uC5ED fetch \uB610\uB294 Effect HttpClient\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "isomorphic-fetch",
      category: "http-util",
      reason: "\uD45C\uC900 fetch\uAC00 \uB0B4\uC7A5\uB418\uC5B4 \uC788\uB2E4",
      replacement: "\uC804\uC5ED fetch \uB610\uB294 Effect HttpClient\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "cross-fetch",
      category: "http-util",
      reason: "\uD45C\uC900 fetch\uAC00 \uB0B4\uC7A5\uB418\uC5B4 \uC788\uB2E4",
      replacement: "\uC804\uC5ED fetch \uB610\uB294 Effect HttpClient\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "superagent",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 HTTP \uD074\uB77C\uC774\uC5B8\uD2B8\uB2E4",
      replacement: "Effect HttpClient \uB610\uB294 \uB0B4\uC7A5 fetch\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "request",
      category: "http-util",
      reason: "\uD3D0\uAE30\uB41C \uBE44\uD45C\uC900 HTTP \uD074\uB77C\uC774\uC5B8\uD2B8\uB2E4",
      replacement: "Effect HttpClient \uB610\uB294 \uB0B4\uC7A5 fetch\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "lodash",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 \uBC94\uC6A9 \uC720\uD2F8\uB9AC\uD2F0 \uD328\uD0A4\uC9C0\uB2E4",
      replacement: "\uD45C\uC900 JS/TS \uCEEC\uB809\uC158 \uC5F0\uC0B0 \uB610\uB294 Effect Array/Record \uBAA8\uB4C8\uC744 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "lodash-es",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 \uBC94\uC6A9 \uC720\uD2F8\uB9AC\uD2F0 \uD328\uD0A4\uC9C0\uB2E4",
      replacement: "\uD45C\uC900 JS/TS \uCEEC\uB809\uC158 \uC5F0\uC0B0 \uB610\uB294 Effect Array/Record \uBAA8\uB4C8\uC744 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "underscore",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 \uBC94\uC6A9 \uC720\uD2F8\uB9AC\uD2F0 \uD328\uD0A4\uC9C0\uB2E4",
      replacement: "\uD45C\uC900 JS/TS \uCEEC\uB809\uC158 \uC5F0\uC0B0 \uB610\uB294 Effect \uBAA8\uB4C8\uC744 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "ramda",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 \uD568\uC218\uD615 \uC720\uD2F8\uB9AC\uD2F0 \uD328\uD0A4\uC9C0\uB2E4",
      replacement: "Effect pipe\xB7Array\xB7Record \uBAA8\uB4C8\uC744 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "moment",
      category: "http-util",
      reason: "\uD3D0\uAE30\uB41C \uB0A0\uC9DC \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB2E4",
      replacement: "\uC0AC\uB78C\uC5D0\uAC8C \uBCF4\uC774\uB294 \uB0A0\uC9DC \uD45C\uC2DC\xB7\uB2EC\uB825 \uACC4\uC0B0\uC740 date-fns, \uC11C\uBC84 \uB3C4\uBA54\uC778 \uC2DC\uAC01\uC740 Effect DateTime",
      severity: "error"
    },
    {
      package: "dayjs",
      category: "http-util",
      reason: "\uBE44\uD45C\uC900 \uB0A0\uC9DC \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB2E4",
      replacement: "\uC0AC\uB78C\uC5D0\uAC8C \uBCF4\uC774\uB294 \uB0A0\uC9DC \uD45C\uC2DC\xB7\uB2EC\uB825 \uACC4\uC0B0\uC740 date-fns, \uC11C\uBC84 \uB3C4\uBA54\uC778 \uC2DC\uAC01\uC740 Effect DateTime",
      severity: "error"
    },
    {
      package: "prisma",
      category: "db-orm",
      reason: "\uBE44\uD45C\uC900 ORM\uC774\uB2E4",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)\uC744 @effect/sql-pg \uC704\uC5D0\uC11C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "@prisma/client",
      category: "db-orm",
      reason: "\uBE44\uD45C\uC900 ORM \uD074\uB77C\uC774\uC5B8\uD2B8\uB2E4",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)\uC744 @effect/sql-pg \uC704\uC5D0\uC11C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "typeorm",
      category: "db-orm",
      reason: "\uBE44\uD45C\uC900 ORM\uC774\uB2E4",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)\uC744 @effect/sql-pg \uC704\uC5D0\uC11C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "sequelize",
      category: "db-orm",
      reason: "\uBE44\uD45C\uC900 ORM\uC774\uB2E4",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)\uC744 @effect/sql-pg \uC704\uC5D0\uC11C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "mongoose",
      category: "db-orm",
      reason: "\uBE44\uD45C\uC900 ODM\uC774\uB2E4",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)\uC744 @effect/sql-pg \uC704\uC5D0\uC11C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "knex",
      category: "db-orm",
      reason: "\uBE44\uD45C\uC900 \uCFFC\uB9AC \uBE4C\uB354\uB2E4",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)\uC744 @effect/sql-pg \uC704\uC5D0\uC11C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "mikro-orm",
      category: "db-orm",
      reason: "\uBE44\uD45C\uC900 ORM\uC774\uB2E4",
      replacement: "Drizzle 1.0(`drizzle-orm/effect-postgres`)\uC744 @effect/sql-pg \uC704\uC5D0\uC11C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "webpack",
      category: "bundler-runtime",
      reason: "\uBE44\uD45C\uC900 \uBC88\uB4E4\uB7EC\uB2E4",
      replacement: "vite-plus(vite) \uB610\uB294 bun build\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "parcel",
      category: "bundler-runtime",
      reason: "\uBE44\uD45C\uC900 \uBC88\uB4E4\uB7EC\uB2E4",
      replacement: "vite-plus(vite) \uB610\uB294 bun build\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "gulp",
      category: "bundler-runtime",
      reason: "\uD3D0\uAE30\uB41C \uD0DC\uC2A4\uD06C \uB7EC\uB108\uB2E4",
      replacement: "package.json \uC2A4\uD06C\uB9BD\uD2B8\uC640 bun\uC744 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "grunt",
      category: "bundler-runtime",
      reason: "\uD3D0\uAE30\uB41C \uD0DC\uC2A4\uD06C \uB7EC\uB108\uB2E4",
      replacement: "package.json \uC2A4\uD06C\uB9BD\uD2B8\uC640 bun\uC744 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "browserify",
      category: "bundler-runtime",
      reason: "\uD3D0\uAE30\uB41C \uBC88\uB4E4\uB7EC\uB2E4",
      replacement: "vite-plus(vite) \uB610\uB294 bun build\uB97C \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "ts-node",
      category: "bundler-runtime",
      reason: "Bun\uC774 TypeScript\uB97C \uC9C1\uC811 \uC2E4\uD589\uD55C\uB2E4",
      replacement: "bun\uC744 \uC9C1\uC811 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "tsx",
      category: "bundler-runtime",
      reason: "Bun\uC774 TypeScript\uB97C \uC9C1\uC811 \uC2E4\uD589\uD55C\uB2E4",
      replacement: "bun\uC744 \uC9C1\uC811 \uC0AC\uC6A9\uD55C\uB2E4",
      severity: "error"
    },
    {
      package: "@effect/language-service",
      category: "type-check",
      reason: "@effect/language-service npm \uD328\uD0A4\uC9C0\uB294 deprecated\uB2E4(Effect-TS/language-service)",
      replacement: "@effect/tsgo\uB97C \uC0AC\uC6A9\uD55C\uB2E4(tsconfig compilerOptions.plugins[].name \uBB38\uC790\uC5F4\uB9CC '@effect/language-service' \uC720\uC9C0)",
      severity: "error"
    }
  ],
  deprecatedScopes: [
    {
      prefix: "@journeykit/",
      reason: "\uACF5\uAC1C \uD328\uD0A4\uC9C0\uB294 @rhodeve/* \uB610\uB294 @monotide/*\uB85C \uC774\uC804\uC744 \uB9C8\uCCD0 \uC61B \uC2A4\uCF54\uD504\uB97C \uC4F0\uC9C0 \uC54A\uB294\uB2E4(\uADDC\uCE59 dependencies/no-deprecated-scope)",
      replacements: {
        "@journeykit/vivid-ui": "@rhodeve/rhei-ui",
        "@journeykit/atip": "@monotide/atip",
        "@journeykit/atip-check": "@monotide/atip-check",
        "@journeykit/canon": "@monotide/canon"
      },
      defaultReplacement: "@rhodeve/* \uB610\uB294 @monotide/* \uACF5\uC2DD \uC2A4\uCF54\uD504 \uD328\uD0A4\uC9C0\uB85C \uAD50\uCCB4\uD55C\uB2E4"
    }
  ],
  rustCrates: {
    banned: [
      {
        crate: "openssl",
        category: "rust-crates",
        reason: "TLS\uB294 pure-Rust rustls\uB97C \uD45C\uC900\uC73C\uB85C \uC0AC\uC6A9\uD55C\uB2E4",
        replacement: "rustls",
        severity: "error"
      },
      {
        crate: "lazy_static",
        category: "rust-crates",
        reason: "\uD45C\uC900 \uB77C\uC774\uBE0C\uB7EC\uB9AC std::sync::LazyLock\uC73C\uB85C \uB300\uCCB4\uB418\uC5C8\uB2E4",
        replacement: "std::sync::LazyLock",
        severity: "error"
      },
      {
        crate: "once_cell",
        category: "rust-crates",
        reason: "\uD45C\uC900 \uB77C\uC774\uBE0C\uB7EC\uB9AC std::sync::OnceLock\xB7LazyLock\uC73C\uB85C \uB300\uCCB4\uB418\uC5C8\uB2E4",
        replacement: "std::sync::OnceLock \uB610\uB294 std::sync::LazyLock",
        severity: "error"
      }
    ]
  }
};

// tools/kit/src/stack-oxlint.ts
function errorRules(rules) {
  const isError = (rule) => rule.severity === "error";
  if (!rules.every(isError))
    throw new Error('stack-policy.json: the severity of a banned rule must be "error"');
  return rules;
}
var DEFAULT_STACK_POLICY = {
  ...stack_policy_default,
  schema: { ...stack_policy_default.schema, banned: errorRules(stack_policy_default.schema.banned) },
  lintFormat: {
    ...stack_policy_default.lintFormat,
    banned: errorRules(stack_policy_default.lintFormat.banned)
  },
  banned: errorRules(stack_policy_default.banned),
  rustCrates: {
    ...stack_policy_default.rustCrates,
    banned: errorRules(stack_policy_default.rustCrates.banned)
  }
};
// tools/kit/src/stack-config.ts
var singleLineNonEmpty = string2().refine((v) => v.trim().length > 0 && !hasWaiverControlChar(v), "must be a non-empty single-line string without control characters");
var singleLineOptional = string2().refine((v) => !hasWaiverControlChar(v), "must be a single-line string without control characters").optional();
var STACK_POLICY_CONFIG_SCHEMA = strictObject({
  waivers: array(strictObject({
    package: singleLineNonEmpty,
    scope: singleLineOptional,
    reason: singleLineNonEmpty,
    issue: singleLineNonEmpty,
    expires: singleLineNonEmpty,
    observed: singleLineNonEmpty,
    rawFailures: int().min(1)
  })).optional(),
  exclude: array(string2().min(1)).optional()
}).optional();
// tools/kit/src/test-path.ts
var TEST_PATH = /(?:^|\/)(?:tests?|__tests__|fixtures|__fixtures__)\/|\.test\.[^/]+$/;
var isTestPath = (path) => TEST_PATH.test(path);
// tools/kit/src/index.ts
var KIT_CONFIG_PROPERTIES = {
  baseline: string2().optional(),
  seed: SEED_CONFIG_SCHEMA.optional()
};

// packs/docs/checks/src/commands/render.ts
import { existsSync as existsSync13, readFileSync as readFileSync13, rmSync as rmSync3, writeFileSync as writeFileSync4 } from "fs";
import { join as join16, resolve as resolve4 } from "path";

// packs/docs/checks/src/checks/generated.ts
import { existsSync as existsSync12, readFileSync as readFileSync12 } from "fs";
import { join as join14 } from "path";

// packs/docs/checks/src/data.ts
import { existsSync as existsSync10, readFileSync as readFileSync11, statSync as statSync4 } from "fs";
import { join as join12, posix as posix5 } from "path";

// packs/docs/checks/src/render/words.ts
var LANGUAGES = ["ko", "en"];
var WORDS = {
  ko: {
    header: (stem) => `<!-- \uC0DD\uC131\uB428: ${stem}.json\uC5D0\uC11C \`pack-docs render\`\uAC00 \uB9CC\uB4E0\uB2E4. \uC190\uC73C\uB85C \uACE0\uCE58\uC9C0 \uC54A\uB294\uB2E4. -->`,
    row: "\uD589",
    overview: (title) => `${title} \u2014 \uC601\uC5ED \uAC1C\uC694`,
    count: (count) => `${count}\uAC74`,
    rules: {
      rule: "\uADDC\uCE59",
      source: "\uADFC\uAC70",
      check: "\uAC80\uC0AC",
      priority: "\uC6B0\uC120\uC21C\uC704",
      scope: "\uBC94\uC704",
      fix: "\uACE0\uCE58\uB294 \uBC95"
    },
    retired: (version) => `\uD3D0\uAE30(${version})`
  },
  en: {
    header: (stem) => `<!-- Generated from ${stem}.json by \`pack-docs render\`. Do not edit by hand. -->`,
    row: "Row",
    overview: (title) => `${title}: areas`,
    count: (count) => String(count),
    rules: {
      rule: "Rule",
      source: "Source",
      check: "Check",
      priority: "Priority",
      scope: "Scope",
      fix: "Fix"
    },
    retired: (version) => `Retired(${version})`
  }
};

// packs/docs/checks/package.json
var name = "pack-docs";
var version2 = "14.5.3";

// packs/docs/checks/src/config.ts
var PACK = "docs";
var nonEmptyStrings2 = () => array(string2().min(1));
var DEFAULT_INCLUDE = ["docs/**/*.json", "docs/**/*.jsonl", "skills/*/reference/*.json"];
var DEFAULT_PROSE = ["**/*.md"];
var STRUCTURAL_DATA_EXCLUDE = ["node_modules", ".git", "dist", "**/*.gen.json", "**/*.gen.*.json", "docs/schemas/**"];
var STRUCTURAL_GEN_JSON_EXCLUDE = ["node_modules", ".git", "dist", "docs/schemas/**"];
var STRUCTURAL_PROSE_EXCLUDE = ["node_modules", ".git", "dist", "**/*.gen.md"];
var CONFIG_SCHEMA = strictObject({
  ...KIT_CONFIG_PROPERTIES,
  include: nonEmptyStrings2().min(1).default([...DEFAULT_INCLUDE]),
  exclude: nonEmptyStrings2().default([]),
  prose: nonEmptyStrings2().min(1).default([...DEFAULT_PROSE]),
  public: boolean2().default(false),
  language: _enum(LANGUAGES).default("ko"),
  publicDeny: nonEmptyStrings2().default([]),
  requiredFiles: array(string2().min(1).refine((path) => !path.startsWith("/") && !path.split("/").includes(".."), "must be a path inside the root")).default([]),
  uiSources: nonEmptyStrings2().default([]),
  comments: strictObject({ include: nonEmptyStrings2().min(1), exclude: nonEmptyStrings2().default([]) }).optional()
});
function loadConfig(root) {
  const entry = readPackEntry(root, PACK);
  holdVersion(PACK, entry.version, version2);
  const parsed = CONFIG_SCHEMA.safeParse(entry.config ?? {});
  if (!parsed.success) {
    const why = parsed.error.issues.map((issue) => `config${issue.path.length === 0 ? "" : `/${issue.path.join("/")}`} ${issue.message}`).join("; ");
    throw new Unavailable("CONFIG_INVALID", `packs.${PACK}.config: ${why}`);
  }
  return parsed.data;
}

// packs/docs/checks/src/files.ts
import { readdirSync as readdirSync4 } from "fs";
import { join as join8 } from "path";
var GLOB_CHARS = /[*?[\]{}]/;
function excludes(entry, path) {
  const trimmed = entry.replace(/\/+$/, "");
  if (GLOB_CHARS.test(trimmed))
    return new Bun.Glob(trimmed).match(path) || new Bun.Glob(`${trimmed}/**`).match(path);
  return `/${path}/`.includes(`/${trimmed}/`);
}
function walkFiles(root, include, exclude) {
  const globs = include.map((glob) => new Bun.Glob(glob));
  const out = [];
  const walk = (relative) => {
    for (const entry of readdirSync4(join8(root, relative), { withFileTypes: true })) {
      const path = relative === "" ? entry.name : `${relative}/${entry.name}`;
      if (exclude.some((ex) => excludes(ex, path)))
        continue;
      if (entry.isDirectory())
        walk(path);
      else if (entry.isFile() && globs.some((glob) => glob.match(path)))
        out.push(path);
    }
  };
  walk("");
  return out.sort();
}

// tools/kit/src/json-schema-resources.ts
var ANONYMOUS = "urn:schema";
var escapePointer = (segment) => segment.replaceAll("~", "~0").replaceAll("/", "~1");
var unescapePointer = (segment) => segment.replaceAll("~1", "/").replaceAll("~0", "~");
function canonicalJson(value) {
  if (Array.isArray(value))
    return `[${value.map(canonicalJson).join(",")}]`;
  if (isRecord(value))
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(",")}}`;
  return JSON.stringify(value);
}
function resolveUri(ref, baseId) {
  const hash = ref.indexOf("#");
  const rawDoc = hash === -1 ? ref : ref.slice(0, hash);
  const fragment = hash === -1 ? "" : ref.slice(hash + 1);
  if (rawDoc === "")
    return { docUri: baseId, fragment };
  return { docUri: URL.parse(rawDoc, baseId)?.href ?? rawDoc, fragment };
}
function refStandsAlone(dialect) {
  return /draft-0[467]/.test(String(dialect));
}
function resourceId(node, dialect) {
  const id = node["$id"];
  if (typeof id !== "string" || id.startsWith("#"))
    return;
  return typeof node["$ref"] === "string" && refStandsAlone(dialect) ? undefined : id;
}
function resourceOf(node, parent) {
  if (node === parent.root)
    return parent;
  const id = resourceId(node, parent.dialect);
  if (id === undefined)
    return parent;
  return {
    baseId: resolveUri(id, parent.baseId).docUri,
    root: node,
    dialect: node["$schema"] ?? parent.dialect
  };
}
var SUB_SCHEMA = new Set([
  "additionalProperties",
  "unevaluatedProperties",
  "items",
  "additionalItems",
  "unevaluatedItems",
  "contains",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
  "contentSchema"
]);
var SUB_SCHEMAS = new Set(["allOf", "anyOf", "oneOf", "prefixItems"]);
var SUB_SCHEMA_MAPS = new Set([
  "properties",
  "patternProperties",
  "$defs",
  "definitions",
  "dependentSchemas"
]);
function declaredIds(schema) {
  if (!isRecord(schema))
    return [];
  const { baseId, dialect } = documentResource(schema);
  const id = schema["$id"];
  const own = typeof id === "string" && !id.startsWith("#") ? [{ id, uri: resolveUri(id, baseId).docUri, pointer: "", schema, dialect }] : [];
  return [...own, ...embeddedIds(schema, "", dialect, baseId)];
}
function embeddedIds(schema, pointer, dialect, base) {
  const out = [];
  const visit = (node, at) => {
    if (!isRecord(node))
      return;
    if (typeof node["$ref"] === "string" && refStandsAlone(dialect))
      return;
    const id = resourceId(node, dialect);
    const inside = id === undefined ? dialect : node["$schema"] ?? dialect;
    const uri = id === undefined ? base : resolveUri(id, base).docUri;
    if (id !== undefined)
      out.push({ id, uri, pointer: at, schema: node, dialect: inside });
    out.push(...embeddedIds(node, at, inside, uri));
  };
  for (const [key, value] of Object.entries(schema)) {
    if ((key === "items" || SUB_SCHEMAS.has(key)) && Array.isArray(value))
      value.forEach((item, at) => visit(item, `${pointer}/${key}/${at}`));
    else if (SUB_SCHEMA.has(key))
      visit(value, `${pointer}/${key}`);
    else if (SUB_SCHEMA_MAPS.has(key) && isRecord(value))
      for (const [name, item] of Object.entries(value))
        visit(item, `${pointer}/${key}/${escapePointer(name)}`);
  }
  return out;
}
function documentResource(document) {
  return {
    baseId: typeof document["$id"] === "string" ? document["$id"] : ANONYMOUS,
    root: document,
    dialect: document["$schema"]
  };
}
function addDocument(resources, document) {
  const own = documentResource(document);
  const seen = new Set;
  for (const { id, uri, pointer, schema, dialect } of declaredIds(document)) {
    if (seen.has(uri))
      throw new Error(`#${pointer}/$id: schema with key or id "${id}" already exists`);
    seen.add(uri);
    resources.set(uri, { baseId: uri, root: schema, dialect });
  }
  if (!resources.has(own.baseId))
    resources.set(own.baseId, own);
}
function resolvePointer(resource, pointer) {
  let current = resource.root;
  let inside = resource;
  if (pointer === "" || pointer === "/")
    return { node: current, resource };
  for (const raw of pointer.split("/").slice(1)) {
    const part = unescapePointer(decodeURIComponent(raw));
    if (isRecord(current) && Object.hasOwn(current, part))
      current = current[part];
    else if (Array.isArray(current) && /^\d+$/.test(part))
      current = current[Number(part)];
    else
      return { node: undefined, resource: inside };
    if (isRecord(current))
      inside = resourceOf(current, inside);
  }
  return { node: current, resource: inside };
}
function followRef(document, resources, ref, from, pointer) {
  const { docUri, fragment } = resolveUri(ref, from.baseId);
  const target = docUri === from.baseId ? from : resources.get(docUri);
  if (fragment !== "" && !fragment.startsWith("/"))
    throw new Error(`${pointer}: \`$ref\`\uAC00 \uAC00\uB9AC\uD0A4\uB294 \`$anchor\` \uC774\uB984\uC740 \uC77D\uC9C0 \uBABB\uD55C\uB2E4 (${ref}): \`#/$defs/<\uC774\uB984>\` \uAF34\uB85C \uC801\uB294\uB2E4`);
  if (target !== undefined) {
    const found = resolvePointer(target, fragment);
    if (found.node !== undefined)
      return { ...found, pointer: `${target.root === document ? "" : docUri}#${fragment}` };
  }
  throw new Error(`${pointer}: can't resolve reference ${ref} from id ${from.baseId}`);
}

// tools/kit/src/json-schema.ts
var UNREADABLE = [
  "unevaluatedProperties",
  "unevaluatedItems",
  "$dynamicRef",
  "$recursiveRef",
  "dependencies"
];
var TYPES = {
  string: string2(),
  number: number2(),
  integer: number2().refine(Number.isInteger, "Invalid input: expected int, received number"),
  boolean: boolean2(),
  null: _null3(),
  array: array(unknown()),
  object: looseObject({})
};
var type = _enum(["string", "number", "integer", "boolean", "null", "array", "object"]);
var count2 = int().nonnegative();
var branches = array(unknown()).min(1);
var named = record(string2(), unknown());
var names2 = array(string2());
var bound = union([number2(), boolean2()]);
var KEYWORDS = object({
  $id: string2(),
  $ref: string2(),
  type: union([type, array(type).min(1)]),
  enum: array(unknown()),
  allOf: branches,
  anyOf: branches,
  oneOf: branches,
  prefixItems: branches,
  properties: named,
  patternProperties: named,
  dependentSchemas: named,
  dependentRequired: record(string2(), names2),
  required: names2,
  minProperties: count2,
  maxProperties: count2,
  minItems: count2,
  maxItems: count2,
  minContains: count2,
  maxContains: count2,
  uniqueItems: boolean2(),
  minLength: count2,
  maxLength: count2,
  pattern: string2(),
  format: string2(),
  minimum: number2(),
  maximum: number2(),
  exclusiveMinimum: bound,
  exclusiveMaximum: bound,
  multipleOf: number2().positive()
}).partial();
var NUMBER_KEYWORDS = [
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf"
];
var EXCLUSIVE = [
  ["exclusiveMinimum", "minimum"],
  ["exclusiveMaximum", "maximum"]
];
var URI_REFERENCE = /^(?:[\w\-.~:/?[\]@!$&'()*+,;=]|%[0-9a-f]{2})*(?:#(?:[\w\-.~:/?[\]@!$&'()*+,;=]|%[0-9a-f]{2})*)?$/i;
var ASSERTED_FORMATS = new Set(["uri", "date", "time", "duration", "hostname", "ipv4", "ipv6"]);
function formatSchema(format) {
  if (format === "uri-reference")
    return string2().refine((value) => URI_REFERENCE.test(value), "Invalid URI reference");
  if (format === "email")
    return email2({ pattern: html5Email });
  if (format === "uuid")
    return guid2();
  if (format === "date-time")
    return preprocess((value) => typeof value === "string" ? value.toUpperCase() : value, datetime2({ offset: true }));
  return ASSERTED_FORMATS.has(format) ? fromJSONSchema({ type: "string", format }) : undefined;
}
function regex(source, pointer) {
  try {
    return new RegExp(source, "u");
  } catch (error) {
    throw new Error(`${pointer}: ${error instanceof Error ? error.message : String(error)}`);
  }
}
var pointerTo = (pointer, ...at) => [pointer, ...at.map((part) => String(part).replaceAll("~", "~0").replaceAll("/", "~1"))].join("/");
var shownBranch = (node, pointer) => {
  const text = JSON.stringify(node);
  return text.length <= 80 ? text : pointer;
};
function built(slot) {
  if (slot.known === undefined)
    throw new Error(`${slot.pointer}: \uC2A4\uD0A4\uB9C8\uB97C \uB2E4 \uC77D\uAE30 \uC804\uC5D0 \uD310\uC815\uD588\uB2E4`);
  return slot.known;
}
function assertKeywords(node, pointer) {
  const shape = KEYWORDS.safeParse(node);
  if (shape.success)
    return;
  const issue = shape.error.issues[0];
  const keyword = String(issue?.path[0]);
  throw new Error(`${pointer}/${keyword}: \`${keyword}\` \uAC12\uC774 JSON Schema \uD615\uC2DD\uC774 \uC544\uB2C8\uB2E4 (${issue?.message})`);
}
function refuseEndlessRefs(slots) {
  const done = new Set;
  const walk = (slot, trail) => {
    if (done.has(slot))
      return;
    const start = trail.indexOf(slot);
    if (start !== -1) {
      const loop = [...trail.slice(start), slot].map((step) => step.pointer).join(" \u2192 ");
      throw new Error(`${slot.pointer}: \`$ref\`\uAC00 \uAC19\uC740 \uAC12\uC5D0\uC11C \uC790\uAE30 \uC790\uC2E0\uC73C\uB85C \uB3CC\uC544\uC640 \uD310\uC815\uC774 \uB05D\uB098\uC9C0 \uC54A\uB294\uB2E4 (${loop})`);
    }
    for (const next of slot.sameValue)
      walk(next, [...trail, slot]);
    done.add(slot);
  };
  for (const slot of slots)
    walk(slot, []);
}
function createCompiler(follow) {
  const compiled = new Map;
  let made = [];
  const compile = ({ node, resource: parent, pointer }, holder) => {
    if (node === true)
      return unknown();
    if (node === false)
      return never("no value is allowed here");
    if (!isRecord(node))
      throw new Error(`${pointer}: \uC2A4\uD0A4\uB9C8\uAC00 \uAC1D\uCCB4\uB098 boolean\uC774 \uC544\uB2C8\uB2E4`);
    const resource = resourceOf(node, parent);
    const slots = compiled.get(node) ?? [];
    const found = slots.find((slot) => slot.resource.root === resource.root && slot.resource.baseId === resource.baseId);
    const slot = found ?? { resource, pointer, sameValue: [] };
    holder?.sameValue.push(slot);
    if (found !== undefined)
      return found.known ?? lazy(() => built(found));
    compiled.set(node, [...slots, slot]);
    made.push(slot);
    slot.known = build(node, slot);
    return slot.known;
  };
  const build = (node, slot) => {
    const { resource, pointer } = slot;
    for (const keyword of UNREADABLE) {
      if (Object.hasOwn(node, keyword))
        throw new Error(`${pointer}/${keyword}: \`${keyword}\` \uD0A4\uC6CC\uB4DC\uB294 \uC77D\uC9C0 \uBABB\uD55C\uB2E4`);
    }
    assertKeywords(node, pointer);
    const words = node;
    for (const [exclusive, limit] of EXCLUSIVE)
      if (typeof words[exclusive] === "boolean" && words[limit] === undefined)
        throw new Error(`${pointer}/${exclusive}: \`${exclusive}\`\uC758 boolean \uAC12(draft-04)\uC740 \`${limit}\`\uC774 \uC788\uC5B4\uC57C \uC77D\uC744 \uC218 \uC788\uB2E4`);
    const part = (schema, ...at) => compile({ node: schema, resource, pointer: pointerTo(pointer, ...at) });
    const same = (schema, ...at) => compile({ node: schema, resource, pointer: pointerTo(pointer, ...at) }, slot);
    const optional = (sub, keyword) => Object.hasOwn(node, keyword) ? sub(node[keyword], keyword) : undefined;
    const rules = [];
    const whole = (schema) => void rules.push((value, apply) => apply(schema, value));
    if (words.$ref !== undefined) {
      const target = compile(follow(words.$ref, resource, `${pointer}/$ref`), slot);
      if (refStandsAlone(resource.dialect))
        return target;
      whole(target);
    }
    if (words.type !== undefined) {
      const names = Array.isArray(words.type) ? words.type : [words.type];
      const [first, ...rest] = names.map((name) => TYPES[name]);
      if (first !== undefined)
        whole(rest.length === 0 ? first : union([first, ...rest], `Invalid input: expected ${names.join(" or ")}`));
    }
    if (Object.hasOwn(node, "const")) {
      const expected = canonicalJson(node["const"]);
      rules.push((value, _, report) => {
        if (canonicalJson(value) !== expected)
          report(`Invalid input: expected ${expected}`);
      });
    }
    if (words.enum !== undefined) {
      const options = words.enum.map(canonicalJson);
      const allowed = new Set(options);
      rules.push((value, _, report) => {
        if (!allowed.has(canonicalJson(value)))
          report(`Invalid option: expected one of ${options.join("|")}`);
      });
    }
    const texts = [];
    let text = string2();
    if (words.minLength !== undefined)
      text = text.min(words.minLength);
    if (words.maxLength !== undefined)
      text = text.max(words.maxLength);
    if (words.pattern !== undefined)
      text = text.regex(regex(words.pattern, `${pointer}/pattern`));
    if ((words.minLength ?? words.maxLength ?? words.pattern) !== undefined)
      texts.push(text);
    const format = words.format === undefined ? undefined : formatSchema(words.format);
    if (format !== undefined)
      texts.push(format);
    if (texts.length > 0)
      rules.push((value, apply) => {
        if (typeof value === "string")
          for (const schema of texts)
            apply(schema, value);
      });
    if (NUMBER_KEYWORDS.some((keyword) => words[keyword] !== undefined)) {
      const number = fromJSONSchema({
        type: "number",
        ...Object.fromEntries(NUMBER_KEYWORDS.map((keyword) => [keyword, words[keyword]]))
      });
      rules.push((value, apply) => {
        if (typeof value === "number")
          apply(number, value);
      });
    }
    arrayRules(node, words, part, (keyword) => optional(part, keyword), rules);
    objectRules(pointer, words, part, same, (keyword) => optional(part, keyword), rules);
    words.allOf?.forEach((branch, index) => whole(same(branch, "allOf", index)));
    for (const keyword of ["anyOf", "oneOf"]) {
      const options = words[keyword]?.map((branch, index) => ({
        schema: same(branch, keyword, index),
        name: isRecord(branch) && typeof branch["title"] === "string" ? `${keyword}/${index} (${branch["title"]})` : `${keyword}/${index}`,
        shown: shownBranch(branch, `${pointer}/${keyword}/${index}`)
      }));
      if (options === undefined)
        continue;
      rules.push((value, _, report, forward) => {
        const parsed = options.map((option) => ({
          ...option,
          error: option.schema.safeParse(value).error
        }));
        const matched = parsed.filter((branch) => branch.error === undefined);
        if (matched.length === 0) {
          report(`must match ${keyword === "oneOf" ? "exactly" : "at least"} one schema in ${keyword}, matched none`);
          for (const branch of parsed)
            forward(branch.error, branch.name);
        } else if (keyword === "oneOf" && matched.length > 1) {
          report(`must match exactly one schema in oneOf, matched ${matched.length}: ${matched.map((branch) => branch.shown).join(" ")}`);
        }
      });
    }
    const not = optional(same, "not");
    if (not !== undefined) {
      const shown = shownBranch(node["not"], `${pointer}/not`);
      rules.push((value, _, report) => {
        if (not.safeParse(value).success)
          report(`must NOT match the schema in not: ${shown}`);
      });
    }
    const condition = optional(same, "if");
    const branch = condition === undefined ? part : same;
    const then = optional(branch, "then");
    const otherwise = optional(branch, "else");
    if (condition !== undefined)
      rules.push((value, apply) => {
        const chosen = condition.safeParse(value).success ? then : otherwise;
        if (chosen !== undefined)
          apply(chosen, value);
      });
    return unknown().check((context) => {
      const value = context.value;
      const report = (message, ...path) => void context.issues.push({ code: "custom", message, path: [...path], input: value });
      const apply = (schema, inner, ...path) => {
        for (const issue of schema.safeParse(inner).error?.issues ?? [])
          context.issues.push(Object.assign({ ...issue }, { path: [...path, ...issue.path], input: inner }));
      };
      const forward = (error, name) => {
        for (const issue of error?.issues ?? [])
          report(`${name}: ${issue.message}`, ...issue.path);
      };
      for (const rule of rules)
        rule(value, apply, report, forward);
    });
  };
  return (at) => {
    made = [];
    try {
      const schema = compile(at);
      refuseEndlessRefs(made);
      return schema;
    } catch (error) {
      compiled.clear();
      throw error;
    }
  };
}
function openSchema(schema, others = []) {
  const resources = new Map;
  for (const other of others)
    addDocument(resources, other);
  addDocument(resources, schema);
  const root = documentResource(schema);
  const compile = createCompiler((ref, from, pointer) => followRef(schema, resources, ref, from, pointer));
  return {
    compile: () => compile({ node: schema, resource: root, pointer: "#" }),
    compileAt: (pointer) => {
      const found = resolvePointer(root, pointer);
      return found.node === undefined ? undefined : compile({ ...found, pointer: `#${pointer}` });
    }
  };
}
function judge2(schema, value) {
  try {
    return schema.safeParse(value).error?.issues ?? [];
  } catch (error) {
    if (!(error instanceof RangeError))
      throw error;
    return [
      { code: "custom", path: [], message: `\uC911\uCCA9\uC774 \uB108\uBB34 \uAE4A\uC5B4 \uD310\uC815\uD558\uC9C0 \uBABB\uD588\uB2E4 (${error.message})` }
    ];
  }
}
function arrayRules(node, words, sub, optional, rules) {
  const arrays = [];
  if (words.minItems !== undefined)
    arrays.push(array(unknown()).min(words.minItems));
  if (words.maxItems !== undefined)
    arrays.push(array(unknown()).max(words.maxItems));
  if (words.uniqueItems === true)
    arrays.push(fromJSONSchema({ type: "array", uniqueItems: true }));
  const listed = Array.isArray(node["items"]) ? node["items"] : undefined;
  const prefix = (words.prefixItems ?? listed ?? []).map((item, index) => sub(item, words.prefixItems === undefined ? "items" : "prefixItems", index));
  const rest = optional(words.prefixItems === undefined && listed !== undefined ? "additionalItems" : "items");
  const contains = optional("contains");
  const least = words.minContains ?? 1;
  const most = words.maxContains ?? Number.POSITIVE_INFINITY;
  if (arrays.length === 0 && prefix.length === 0 && rest === undefined && contains === undefined)
    return;
  rules.push((value, apply, report) => {
    if (!Array.isArray(value))
      return;
    for (const schema of arrays)
      apply(schema, value);
    value.forEach((item, index) => {
      const schema = index < prefix.length ? prefix[index] : rest;
      if (schema !== undefined)
        apply(schema, item, index);
    });
    if (contains === undefined)
      return;
    const matched = value.filter((item) => contains.safeParse(item).success).length;
    if (matched < least)
      report(`Array must contain at least ${least} matching elements; found ${matched}`);
    if (matched > most)
      report(`Array must contain at most ${most} matching elements; found ${matched}`);
  });
}
function objectRules(pointer, words, part, same, optional, rules) {
  const entries = (keyword, sub) => Object.entries(words[keyword] ?? {}).map(([name, child]) => [name, sub(child, keyword, name)]);
  const properties = new Map(entries("properties", part));
  const patterns = entries("patternProperties", part).map(([pattern, schema]) => [regex(pattern, pointerTo(pointer, "patternProperties", pattern)), schema]);
  const additional = optional("additionalProperties");
  const closed = additional instanceof ZodNever;
  const propertyNames = optional("propertyNames");
  const dependentSchemas = entries("dependentSchemas", same);
  const dependentRequired = Object.entries(words.dependentRequired ?? {});
  const { required = [], minProperties = 0, maxProperties = Number.POSITIVE_INFINITY } = words;
  const rulesApply = properties.size > 0 || patterns.length > 0 || additional !== undefined || propertyNames !== undefined || dependentSchemas.length > 0 || dependentRequired.length > 0 || required.length > 0 || words.minProperties !== undefined || words.maxProperties !== undefined;
  if (!rulesApply)
    return;
  rules.push((value, apply, report) => {
    if (!isRecord(value))
      return;
    const keys = Object.keys(value);
    const demanded = dependentRequired.flatMap(([name, others]) => Object.hasOwn(value, name) ? others : []);
    for (const name of [...required, ...demanded])
      if (!Object.hasOwn(value, name))
        report(`must have required property '${name}'`);
    for (const [name, schema] of dependentSchemas)
      if (Object.hasOwn(value, name))
        apply(schema, value);
    if (keys.length < minProperties)
      report(`Too small: expected object to have >=${minProperties} properties`);
    if (keys.length > maxProperties)
      report(`Too big: expected object to have <=${maxProperties} properties`);
    const extra = [];
    for (const key of keys) {
      if (propertyNames !== undefined && !propertyNames.safeParse(key).success)
        report(`property name does not match propertyNames`, key);
      const declared = properties.get(key);
      if (declared !== undefined)
        apply(declared, value[key], key);
      let matched = declared !== undefined;
      for (const [pattern, schema] of patterns) {
        if (!pattern.test(key))
          continue;
        matched = true;
        apply(schema, value[key], key);
      }
      if (matched || additional === undefined)
        continue;
      if (closed)
        extra.push(key);
      else
        apply(additional, value[key], key);
    }
    if (extra.length > 0)
      report(`must NOT have additional properties (${extra.join(", ")})`);
  });
}

// packs/docs/checks/src/pinned.ts
import { existsSync as existsSync8, readFileSync as readFileSync9 } from "fs";
import { join as join10 } from "path";

// packs/docs/checks/src/copies.ts
import { createHash } from "crypto";
import { existsSync as existsSync7, readdirSync as readdirSync5 } from "fs";
import { join as join9 } from "path";
var SCHEMAS_DIR = "docs/schemas";
var PINS_FILE = `${SCHEMAS_DIR}/pins.json`;
var PINS_NAME = "pins.json";
var COPY_NAME = /^(?!pins\.json$)[a-z][a-z0-9.-]*\.(json|yaml)$/;
var GEN_COPY = /\.gen\.(?:json|yaml)$/;
var copiesIn = (root) => {
  const dir = join9(root, SCHEMAS_DIR);
  return existsSync7(dir) ? readdirSync5(dir, { withFileTypes: true }).filter((entry) => entry.isFile() && /\.(?:json|ya?ml)$/.test(entry.name) && entry.name !== PINS_NAME).map((entry) => entry.name).sort() : [];
};
var sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

// packs/docs/checks/src/render/schema.ts
var isRecord2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var SCALAR_TYPES = new Set(["string", "number", "integer", "boolean", "null"]);

class Resolver {
  root;
  constructor(root) {
    this.root = root;
  }
  deref(schema) {
    let current = isRecord2(schema) ? schema : {};
    const seen = new Set;
    while (typeof current["$ref"] === "string") {
      const ref = current["$ref"];
      if (seen.has(ref))
        throw new Error(`$ref\uAC00 \uB3CC\uACE0 \uB3C8\uB2E4: ${ref}`);
      seen.add(ref);
      const siblings = Object.fromEntries(Object.entries(current).filter(([key]) => key !== "$ref"));
      current = { ...this.pointer(ref), ...siblings };
    }
    return current;
  }
  pointer(ref) {
    if (!ref.startsWith("#"))
      throw new Error(`\uC2A4\uD0A4\uB9C8 \uBC16\uC758 $ref\uB294 \uB530\uB77C\uAC00\uC9C0 \uC54A\uB294\uB2E4: ${ref}`);
    let node = this.root;
    for (const raw of ref.slice(1).split("/").slice(1)) {
      const key = decodeURIComponent(raw).replaceAll("~1", "/").replaceAll("~0", "~");
      node = isRecord2(node) ? node[key] : undefined;
    }
    if (!isRecord2(node))
      throw new Error(`$ref ${ref}\uAC00 \uAC00\uB9AC\uD0A4\uB294 \uC2A4\uD0A4\uB9C8\uAC00 \uC5C6\uB2E4`);
    return node;
  }
  properties(schema) {
    const props = this.deref(schema)["properties"];
    return isRecord2(props) ? Object.entries(props).map(([key, value]) => [key, this.deref(value)]) : [];
  }
  property(schema, key) {
    return this.properties(schema).find(([name]) => name === key)?.[1] ?? {};
  }
  items(schema) {
    return this.deref(this.deref(schema)["items"]);
  }
  titleOf(schema, key) {
    const title = this.deref(schema)["title"];
    return typeof title === "string" && title !== "" ? title : key;
  }
  enumTitles(schema) {
    const titles = new Map;
    const collect = (branch, depth) => {
      const one = this.deref(branch);
      if ("const" in one) {
        if (typeof one["title"] !== "string")
          return false;
        titles.set(String(one["const"]), one["title"]);
        return true;
      }
      if (one["type"] === "null")
        return true;
      const alternatives = one["oneOf"];
      return depth < 8 && Array.isArray(alternatives) && alternatives.length > 0 && alternatives.every((alternative) => collect(this.deref(alternative), depth + 1));
    };
    const alternatives = this.deref(schema)["oneOf"];
    if (!Array.isArray(alternatives) || alternatives.length === 0)
      return;
    return alternatives.every((alternative) => collect(this.deref(alternative), 1)) && titles.size > 0 ? titles : undefined;
  }
  scalar(schema) {
    const s = this.deref(schema);
    if ("const" in s || Array.isArray(s["enum"]))
      return true;
    const alternatives = s["oneOf"] ?? s["anyOf"];
    if (Array.isArray(alternatives))
      return alternatives.length > 0 && alternatives.every((alternative) => this.scalar(this.deref(alternative)));
    const type = s["type"];
    return typeof type === "string" ? SCALAR_TYPES.has(type) : Array.isArray(type) && type.length > 0 && type.every((t) => typeof t === "string" && SCALAR_TYPES.has(t));
  }
  plain(schema) {
    if (this.scalar(schema))
      return true;
    const s = this.deref(schema);
    const alternatives = s["oneOf"] ?? s["anyOf"];
    if (Array.isArray(alternatives))
      return alternatives.length > 0 && alternatives.every((alternative) => this.plain(this.deref(alternative)));
    if (s["type"] === "array")
      return this.scalar(this.items(s));
    if (s["type"] === "object") {
      const keys = new Set(this.properties(s).map(([key]) => key));
      return keys.has("repo") && keys.has("path") || (keys.has("url") || keys.has("path") || keys.has("ref")) && (keys.has("note") || keys.has("quote"));
    }
    return false;
  }
}

// packs/docs/checks/src/json-file.ts
import { readFileSync as readFileSync8 } from "fs";
var Json = json();
var AnyJson = custom().superRefine((value, context) => {
  if (!Json.safeParse(value).success)
    context.addIssue({
      code: "custom",
      message: "a value that is not JSON (a number out of range)"
    });
});
function readJsonFile(full) {
  return AnyJson.parse(JSON.parse(readFileSync8(full, "utf8")));
}

// packs/docs/checks/src/pinned.ts
function readPinned(root) {
  const recordFile = join10(root, PINS_FILE);
  if (!existsSync8(recordFile))
    return [];
  let pins;
  try {
    const record = readJsonFile(recordFile);
    pins = isRecord2(record) ? record["pins"] : undefined;
  } catch {
    return [];
  }
  if (!Array.isArray(pins))
    return [];
  const out = [];
  for (const pin of pins) {
    const name = isRecord2(pin) ? pin["file"] : undefined;
    if (typeof name !== "string" || !COPY_NAME.test(name))
      continue;
    const file = join10(root, SCHEMAS_DIR, name);
    if (!existsSync8(file))
      continue;
    let schema;
    try {
      schema = name.endsWith(".yaml") ? Bun.YAML.parse(readFileSync9(file, "utf8")) : readJsonFile(file);
    } catch (error) {
      if (!(error instanceof SyntaxError || error instanceof ZodError))
        throw error;
      continue;
    }
    if (isRecord2(schema) && typeof schema["$id"] === "string")
      out.push({ id: schema["$id"], file, shown: `${SCHEMAS_DIR}/${name}`, schema });
  }
  return out;
}
function groupById(pinned) {
  const out = new Map;
  for (const copy of pinned)
    out.set(copy.id, [...out.get(copy.id) ?? [], copy]);
  return out;
}

// packs/docs/checks/src/schemas/index.ts
var CANONICAL_SCHEMAS = new Map;

// packs/docs/checks/src/validate.ts
var escapePointer2 = (segment) => segment.replaceAll("~", "~0").replaceAll("/", "~1");
var formatPointer = (path) => path.length === 0 ? "/" : `/${path.map((segment) => escapePointer2(String(segment))).join("/")}`;
function lookupParent(data, path) {
  let current = data;
  for (let i = 0;i < path.length - 1; i++) {
    const seg = path[i];
    if (typeof seg === "symbol" || seg === undefined)
      return;
    if (Array.isArray(current) && typeof seg === "number")
      current = current[seg];
    else if (isRecord2(current) && Object.hasOwn(current, String(seg)))
      current = current[String(seg)];
    else
      return;
  }
  return current;
}
function formatZodIssues(issues, data) {
  const lines = [];
  for (const issue of issues) {
    if (issue.code === "invalid_type" && issue.path.length > 0 && issue.message.endsWith("received undefined")) {
      const last = issue.path[issue.path.length - 1];
      const parent = lookupParent(data, issue.path);
      if (last !== undefined && typeof last !== "symbol" && isRecord2(parent) && !Object.hasOwn(parent, String(last))) {
        lines.push(`${formatPointer(issue.path.slice(0, -1))} must have required property '${String(last)}'`);
        continue;
      }
    }
    if (issue.code === "unrecognized_keys") {
      const keys = issue.keys.join(", ");
      lines.push(`${formatPointer(issue.path)} must NOT have additional properties (${keys})`);
      continue;
    }
    if (issue.code === "invalid_format" && issue.format === "regex") {
      const pattern = "pattern" in issue && typeof issue.pattern === "string" ? issue.pattern : "";
      lines.push(`${formatPointer(issue.path)} must match pattern "${pattern}"`);
      continue;
    }
    lines.push(`${formatPointer(issue.path)} ${issue.message}`);
  }
  return [...new Set(lines)].sort();
}
function validateWithZod(schema, value) {
  const parsed = schema.safeParse(value);
  return parsed.success ? [] : formatZodIssues(parsed.error.issues, value);
}
function referableCopies(root, pinned) {
  const groups = groupById(pinned);
  const own = declaredIds(root);
  for (const { id, pointer, schema: embedded } of own) {
    const copy = groups.get(id)?.[0];
    if (copy !== undefined && canonicalJson(embedded) !== canonicalJson(copy.schema))
      throw new Error(`${pointer === "" ? "\uC2A4\uD0A4\uB9C8" : pointer}\uAC00 \uACE0\uC815 \uC0AC\uBCF8 ${copy.shown}\uACFC \`$id\` ${id}\uAC00 \uAC19\uC740\uB370 \uB0B4\uC6A9\uC774 \uB2E4\uB974\uB2E4(\uB07C\uC6CC \uB123\uC740 \uC0AC\uBCF8\uC774 \uACE0\uC815 \uC0AC\uBCF8\uACFC \uB2E4\uB974\uB2E4): \uC0AC\uBCF8\uC744 \uC9C0\uC6B0\uACE0 \`{ "$ref": "${id}" }\`\uB85C \uCC38\uC870\uD55C\uB2E4`);
  }
  const embeddedIds = new Set(own.map((decl) => decl.id));
  const out = [];
  for (const [id, copies] of groups)
    if (copies.length === 1 && !embeddedIds.has(id) && copies[0] !== undefined)
      out.push(copies[0].schema);
  return out;
}
function compileSchema(schema, pinned = []) {
  const document = openSchema(schema, referableCopies(schema, pinned));
  const canonical = typeof schema["$id"] === "string" ? CANONICAL_SCHEMAS.get(schema["$id"]) : undefined;
  const zodSchema = canonical !== undefined ? canonical.schema : document.compile();
  return {
    root: schema,
    validate: (value) => formatZodIssues(judge2(zodSchema, value), value),
    at: (pointer) => {
      const sub = document.compileAt(pointer.replaceAll("%", "%25"));
      return sub === undefined ? undefined : (value) => judge2(sub, value).length === 0;
    }
  };
}
function registerPinned(all) {
  const pinned = [];
  const unregistrable = [];
  const groups = groupById(all);
  const uniqueCopies = [];
  for (const copies of groups.values()) {
    if (copies.length === 1 && copies[0] !== undefined) {
      uniqueCopies.push(copies[0]);
    } else {
      pinned.push(...copies);
    }
  }
  const topIds = new Set(uniqueCopies.map((copy) => resolveUri(copy.id, copy.id).docUri));
  const embedsForeignTopId = (copy) => declaredIds(copy.schema).some((decl) => decl.pointer !== "" && topIds.has(decl.uri));
  const ordered = [
    ...uniqueCopies.filter((copy) => !embedsForeignTopId(copy)),
    ...uniqueCopies.filter((copy) => embedsForeignTopId(copy))
  ];
  const registeredOwners = new Map;
  const idClean = [];
  for (const copy of ordered) {
    try {
      const own = declaredIds(copy.schema);
      const localIds = new Set;
      for (const decl of own) {
        if (localIds.has(decl.uri)) {
          throw new Error(`${decl.pointer || "\uC2A4\uD0A4\uB9C8"}: schema with key or id "${decl.id}" already exists`);
        }
        const owner = registeredOwners.get(decl.uri);
        if (owner !== undefined) {
          throw new Error(`${decl.pointer || "\uC2A4\uD0A4\uB9C8"}\uAC00 \uACE0\uC815 \uC0AC\uBCF8 ${owner.shown}\uACFC \`$id\` ${decl.id}\uAC00 \uACB9\uCE5C\uB2E4`);
        }
        localIds.add(decl.uri);
      }
      for (const id of localIds)
        registeredOwners.set(id, copy);
      idClean.push(copy);
    } catch (error) {
      unregistrable.push({
        copy,
        problem: error instanceof Error ? error.message : String(error)
      });
    }
  }
  for (const copy of idClean) {
    try {
      if (!CANONICAL_SCHEMAS.has(copy.id))
        compileSchema(copy.schema, idClean.filter((other) => other.file !== copy.file));
      pinned.push(copy);
    } catch (error) {
      unregistrable.push({
        copy,
        problem: error instanceof Error ? error.message : String(error)
      });
    }
  }
  return { pinned, unregistrable };
}

// packs/docs/checks/src/schemas.ts
import { existsSync as existsSync9, readdirSync as readdirSync6, readFileSync as readFileSync10, statSync as statSync3 } from "fs";
import { isAbsolute as isAbsolute2, join as join11, posix as posix4, relative as relative3, resolve as resolve2 } from "path";
var extraDirs = [];
function setSchemaDirs(dirs) {
  extraDirs = dirs.map((dir) => resolve2(dir));
}
function takeSchemasFlag(argv) {
  const rest = [];
  const dirs = [];
  for (let at = 0;at < argv.length; at++) {
    const arg = argv[at] ?? "";
    if (arg !== "--schemas")
      rest.push(arg);
    else {
      const value = argv[++at];
      if (value === undefined)
        throw new Unavailable("USAGE", "--schemas needs a folder");
      dirs.push(value);
    }
  }
  return { argv: rest, dirs };
}
var isDirectory = (path) => existsSync9(path) && statSync3(path).isDirectory();
var Identified = looseObject({ $id: string2() });
function idsIn(dir) {
  if (!isDirectory(dir))
    return [];
  return readdirSync6(dir, { withFileTypes: true }).filter((entry) => entry.isFile() && entry.name.endsWith(".json")).map((entry) => entry.name).sort().flatMap((name) => {
    const file = join11(dir, name);
    try {
      const read = Identified.safeParse(JSON.parse(readFileSync10(file, "utf8")));
      return read.success ? [[read.data.$id, file]] : [];
    } catch (error) {
      if (!(error instanceof SyntaxError))
        throw error;
      return [];
    }
  });
}
function buildIndex(root, guide) {
  for (const dir of extraDirs)
    if (!isDirectory(dir))
      throw new Unavailable("SCHEMAS_DIR_NOT_FOUND", `--schemas ${dir}\uAC00 \uD3F4\uB354\uAC00 \uC544\uB2C8\uB2E4`);
  const byId = new Map;
  for (const dir of [join11(guide, "schemas"), join11(root, SCHEMAS_DIR), ...extraDirs])
    for (const [id, file] of idsIn(dir))
      byId.set(id, file);
  return { byId };
}
function displayPath(root, full) {
  const inside = relative3(root, full).split("\\").join("/");
  return inside === "" || inside.startsWith("../") || isAbsolute2(inside) ? full : inside;
}
function resolveSchemaRef(root, index, ref, baseDir, label) {
  const bad = (problem) => ({ ok: false, problem });
  if (typeof ref !== "string" || ref === "")
    return bad(`${label}\uAC00 \uC5C6\uB2E4: \uC2A4\uD0A4\uB9C8 \uC0AC\uBCF8\uC758 \uC0C1\uB300 \uACBD\uB85C\uB97C \uBB38\uC790\uC5F4\uB85C \uC801\uB294\uB2E4`);
  if (/^[a-z][a-z0-9+.-]*:/i.test(ref)) {
    const full = index.byId.get(ref);
    if (full === undefined)
      return bad(`${label}\uC758 ${ref}\uB294 \uC544\uB294 \uC2A4\uD0A4\uB9C8\uC758 \`$id\`\uAC00 \uC544\uB2C8\uB2E4: \uC2A4\uD0AC\uC758 schemas, docs/schemas, \`--schemas\` \uD3F4\uB354 \uAC00\uC6B4\uB370 \`$id\`\uAC00 \uAC19\uC740 \uC2A4\uD0A4\uB9C8\uB97C \uB454\uB2E4`);
    return { ok: true, path: displayPath(root, full), full };
  }
  if (ref.startsWith("/"))
    return bad(`${label}\uB294 \uC2A4\uD0A4\uB9C8 \uC0AC\uBCF8\uC758 \uC0C1\uB300 \uACBD\uB85C\uB098 \uC2A4\uD0A4\uB9C8\uC758 \`$id\`\uC5EC\uC57C \uD55C\uB2E4 (${ref})`);
  const path = posix4.normalize(posix4.join(baseDir, ref));
  if (path === ".." || path.startsWith("../"))
    return bad(`${label}\uAC00 \uC800\uC7A5\uC18C \uBC16\uC744 \uAC00\uB9AC\uD0A8\uB2E4 (${ref})`);
  const full = join11(root, path);
  if (!existsSync9(full) || !statSync3(full).isFile())
    return bad(`${label}\uAC00 \uAC00\uB9AC\uD0A4\uB294 ${path}\uAC00 \uC5C6\uB2E4`);
  return { ok: true, path, full };
}

// packs/docs/checks/src/data.ts
var isFile = (path) => existsSync10(path) && statSync4(path).isFile();
var SIDECAR = /\.meta\.json$/;
var CLI_CONTRACT = /\.cli\.json$/;
var ATIP_CONTRACT = /^atip\/\d+(?:\.\d+)*$/;
var ATIP_CONTRACT_VERSION = /^\d+\.\d+(?:\.\d+)?$/;
var isAtipContract = (path, json) => CLI_CONTRACT.test(path) && isRecord2(json) && !("$schema" in json) && !("schemaVersion" in json) && typeof json["contract"] === "string" && ATIP_CONTRACT.test(json["contract"]) && typeof json["contractVersion"] === "string" && ATIP_CONTRACT_VERSION.test(json["contractVersion"]) && isRecord2(json["tree"]) && isRecord2(json["schemas"]) && (Array.isArray(json["commands"]) || isRecord2(json["operations"]));
var sidecarOf = (rowsPath) => rowsPath.replace(/\.jsonl$/, ".meta.json");
var rowsOf = (sidecarPath) => sidecarPath.replace(SIDECAR, ".jsonl");
function parseJson(text) {
  try {
    return { json: AnyJson.parse(JSON.parse(text)), parseError: undefined };
  } catch (error) {
    return { json: undefined, parseError: error instanceof Error ? error.message : String(error) };
  }
}
function readDataFile(root, path) {
  const text = readFileSync11(join12(root, path), "utf8");
  const { json, parseError } = parseJson(text);
  return { path, stem: posix5.basename(path).replace(/\.json$/, ""), dir: posix5.dirname(path), text, json, parseError, sidecar: SIDECAR.test(path), contract: isAtipContract(path, json) };
}
var dataExclude = (config) => [...STRUCTURAL_DATA_EXCLUDE, ...config.exclude];
var proseExclude = (config) => [...STRUCTURAL_PROSE_EXCLUDE, ...config.exclude];
var genJsonExclude = (config) => [...STRUCTURAL_GEN_JSON_EXCLUDE, ...config.exclude];
function openWorkspace(root, config, guide) {
  const files = walkFiles(root, config.include, dataExclude(config));
  const data = new Map(files.filter((path) => !path.endsWith(".jsonl")).map((path) => [path, readDataFile(root, path)]));
  const rows = files.filter((path) => path.endsWith(".jsonl")).map((path) => {
    const sidecarPath = sidecarOf(path);
    if (!isFile(join12(root, sidecarPath)))
      return { path, sidecarPath, sidecar: undefined };
    const sidecar = data.get(sidecarPath) ?? readDataFile(root, sidecarPath);
    data.set(sidecarPath, sidecar);
    return { path, sidecarPath, sidecar };
  });
  const { pinned, unregistrable } = registerPinned(readPinned(root));
  return {
    root,
    config,
    guide,
    schemas: buildIndex(root, guide),
    pinned,
    unregistrable,
    data: [...data.values()].sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0),
    rows,
    prose: walkFiles(root, config.prose, proseExclude(config))
  };
}
function schemaRef(workspace, file) {
  if (!isRecord2(file.json))
    return { ok: false, problem: "\uCD5C\uC0C1\uC704\uAC00 JSON \uAC1D\uCCB4\uAC00 \uC544\uB2C8\uB2E4. \uBB38\uC11C \uB370\uC774\uD130\uAC00 \uC544\uB2C8\uBA74 `docs` config\uC758 `exclude`\uC5D0 \uACBD\uB85C\uB97C \uC801\uB294\uB2E4" };
  return resolveSchemaRef(workspace.root, workspace.schemas, file.json["$schema"], file.dir, "`$schema`");
}

// packs/docs/checks/src/render-file.ts
import { existsSync as existsSync11 } from "fs";
import { basename as basename2, dirname as dirname2, join as join13 } from "path";

// packs/docs/checks/src/schemas/ids.ts
var META_SCHEMA_ID = "urn:pack-docs:meta";
var PINS_SCHEMA_ID = "urn:pack-docs:pins";
var RENDER_SCHEMA_ID = "urn:pack-docs:render";
var INVARIANTS_SCHEMA_ID = "urn:pack-docs:invariants";

// packs/docs/checks/src/schemas/render.ts
var id = string2().regex(/^[a-z0-9][a-z0-9-]*$/);
var path = string2().regex(/^\$/);
var anchorName = string2().regex(/^[a-z][a-z0-9-]*$/);
var pivot = strictObject({
  rowTitle: string2().min(1).meta({ description: "\uCCAB \uC5F4\uC758 \uBA38\uB9AC. \uC5C6\uC73C\uBA74 `\uD589`\uC774\uB2E4" }).optional(),
  rowLabel: path.meta({ description: "\uD589 \uC774\uB984\uD45C(\uD589 \uACBD\uB85C). \uC5C6\uC73C\uBA74 \uD589\uC758 `id`" }).optional(),
  cells: path.meta({ description: "\uC140 \uAC1D\uCCB4\uB4E4(\uBB38\uC11C \uACBD\uB85C)" }),
  rowKey: string2().min(1).meta({ description: "\uC140 \uAC1D\uCCB4\uC5D0\uC11C \uD589\uC758 `id`\uB97C \uAC00\uB9AC\uD0A4\uB294 \uCE78" }),
  columnKey: string2().min(1).meta({ description: "\uC140 \uAC1D\uCCB4\uC5D0\uC11C \uC5F4 \uC774\uB984\uC774 \uB418\uB294 \uCE78" }),
  value: path.meta({ description: "\uC140\uC5D0 \uBCF4\uC77C \uAC12(\uC140 \uACBD\uB85C). \uAC19\uC740 \uCE78\uC5D0 \uC140\uC774 \uB458\uC774\uBA74 \uC55E\uC758 \uAC83\uC774\uB2E4" }),
  total: string2().min(1).meta({
    description: "\uC788\uC73C\uBA74 \uC774 \uBA38\uB9AC\uC758 \uB9C8\uC9C0\uB9C9 \uC5F4\uC5D0 \uD589\uC758 \uC22B\uC790 \uAC12\uC758 \uD569\uC744 \uBCF4\uC778\uB2E4. \uB2E8\uC21C\uD55C \uD569\uC774\uB77C \uAC00\uC911\uCE58\uB294 \uACC1\uB4E4\uC774\uC9C0 \uC54A\uACE0, \uC22B\uC790 \uAC12\uC774 \uD558\uB098\uB3C4 \uC5C6\uB294 \uD589\uC740 `\u2014`\uB2E4"
  }).optional()
}).meta({
  description: "\uD589\uB82C: \uD589\uC740 `rows`\uAC00 \uACE0\uB978 \uAC1D\uCCB4, \uC5F4\uC740 \uC140\uC758 `columnKey` \uAC12(\uCC98\uC74C \uB098\uC628 \uCC28\uB840)\uC774\uB2E4. `columns`\uC640 \uD568\uAED8 \uC4F0\uC9C0 \uBABB\uD55C\uB2E4"
});
var column = strictObject({
  title: string2().min(1),
  value: path.meta({ description: "\uD589 \uACBD\uB85C. \uC5EC\uB7EC \uAC12\uC774\uBA74 \uC904\uBC14\uAFC8\uC73C\uB85C \uC787\uB294\uB2E4" }),
  link: anchorName.meta({
    description: "\uAC12\uC744 \uC774 \uC575\uCEE4 \uC811\uB450\uC0AC\uC758 \uB9C1\uD06C\uB85C \uB0B8\uB2E4(`#<link>-<\uAC12>`). \uAC12\uC774 \uC575\uCEE4\uC758 id\uC5EC\uC57C \uD558\uBBC0\uB85C `titles`\uC640 \uD568\uAED8 \uC4F0\uC9C0 \uC54A\uB294\uB2E4"
  }).optional(),
  count: boolean2().meta({
    description: "true\uBA74 \uAC12\uC744 \uB0B4\uC9C0 \uC54A\uACE0 `value`\uAC00 \uACE0\uB978 \uAC12\uC758 \uAC1C\uC218\uB97C \uB0B8\uB2E4(\uACE0\uB978 \uAC83\uC774 \uC5C6\uC73C\uBA74 0). `link`, `titles`\uC640 \uD568\uAED8 \uC4F0\uC9C0 \uBABB\uD55C\uB2E4. \uAE30\uBCF8\uAC12 false"
  }).optional(),
  titles: boolean2().meta({
    description: "\uAC12\uC774 \uC2A4\uD0A4\uB9C8\uC5D0\uC11C `oneOf: [{ const, title }]`\uC778 \uCE78\uC774\uBA74 title\uB85C \uB0B8\uB2E4. \uD589 \uACBD\uB85C\uC640 \uAC12 \uACBD\uB85C\uB97C \uC774\uB984\uACFC `[*]`, \uD544\uD130\uB85C\uB9CC \uC4F4 \uACBD\uB85C\uB9CC \uC2A4\uD0A4\uB9C8\uB97C \uB530\uB77C\uAC04\uB2E4. \uAE30\uBCF8\uAC12 false(\uAC12 \uADF8\uB300\uB85C)"
  }).optional()
}).superRefine((value, ctx) => {
  if (value.link !== undefined && value.titles !== undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["titles"],
      message: "`link`\uC640 `titles`\uB294 \uD568\uAED8 \uC4F0\uC9C0 \uBABB\uD55C\uB2E4"
    });
  }
  if (value.count !== undefined && value.link !== undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["link"],
      message: "`count`\uC640 `link`\uB294 \uD568\uAED8 \uC4F0\uC9C0 \uBABB\uD55C\uB2E4"
    });
  }
  if (value.count !== undefined && value.titles !== undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["titles"],
      message: "`count`\uC640 `titles`\uB294 \uD568\uAED8 \uC4F0\uC9C0 \uBABB\uD55C\uB2E4"
    });
  }
});
var table = strictObject({
  id,
  title: string2().min(1).meta({ description: "`.gen.md`\uC758 \uC808 \uC81C\uBAA9" }),
  rows: path.meta({ description: "\uD589\uC774 \uB420 \uAC1D\uCCB4\uB4E4" }),
  anchor: anchorName.meta({
    description: "\uC575\uCEE4 \uC811\uB450\uC0AC. \uD589\uB9C8\uB2E4 `<\uC811\uB450\uC0AC>-<id>`\uAC00 \uBD99\uB294\uB2E4. \uC5C6\uC73C\uBA74 \uD589 \uACBD\uB85C\uC758 \uB9C8\uC9C0\uB9C9 \uD0A4\uB2E4"
  }).optional(),
  sort: path.meta({ description: "\uD589\uC744 \uC774 \uAC12\uC73C\uB85C \uC815\uB82C\uD55C\uB2E4(\uD589 \uACBD\uB85C). \uC5C6\uC73C\uBA74 \uB370\uC774\uD130 \uC21C\uC11C\uB2E4" }).optional(),
  pivot: pivot.optional(),
  columns: array(column).min(1).optional()
}).superRefine((value, ctx) => {
  if (value.columns !== undefined && value.pivot !== undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["pivot"],
      message: "`columns`\uC640 `pivot`\uC740 \uD568\uAED8 \uC4F0\uC9C0 \uBABB\uD55C\uB2E4"
    });
  } else if (value.columns === undefined && value.pivot === undefined) {
    ctx.addIssue({ code: "custom", message: "`columns`\uB098 `pivot` \uC911 \uD558\uB098\uAC00 \uC788\uC5B4\uC57C \uD55C\uB2E4" });
  }
});
var graph = strictObject({
  id,
  title: string2().min(1),
  direction: _enum(["TD", "LR"]).meta({ description: "mermaid flowchart \uBC29\uD5A5. \uAE30\uBCF8\uAC12 TD" }).optional(),
  nodes: path.meta({ description: "\uB178\uB4DC \uAC1D\uCCB4\uB4E4. \uB178\uB4DC id\uB294 \uAC1D\uCCB4\uC758 `id`" }),
  label: path.meta({ description: "\uB178\uB4DC \uC774\uB984\uD45C(\uD589 \uACBD\uB85C)" }),
  group: path.meta({ description: "\uB178\uB4DC\uB97C \uBB36\uC744 \uAC12(\uD589 \uACBD\uB85C). \uAC19\uC740 \uAC12\uB07C\uB9AC subgraph\uAC00 \uB41C\uB2E4" }).optional(),
  type: path.meta({
    description: "\uB178\uB4DC \uC885\uB958(\uD589 \uACBD\uB85C). \uC601\uC5ED\uBCC4\uB85C \uB098\uB20C \uB54C `external`\uC778 \uB178\uB4DC\uB294 \uC601\uC5ED\uC5D0 \uC811\uC9C0 \uC54A\uACE0 \uB530\uB85C \uB454\uB2E4"
  }).optional(),
  edges: path.meta({ description: "\uAC04\uC120 \uAC1D\uCCB4\uB4E4" }),
  from: string2().min(1).meta({ description: "\uAC04\uC120 \uAC1D\uCCB4\uC758 \uCD9C\uBC1C id \uD544\uB4DC" }),
  to: string2().min(1).meta({ description: "\uAC04\uC120 \uAC1D\uCCB4\uC758 \uB3C4\uCC29 id \uD544\uB4DC" }),
  edgeLabel: path.meta({ description: "\uAC04\uC120 \uC774\uB984\uD45C(\uAC04\uC120 \uD589 \uACBD\uB85C)" }).optional(),
  edgeKind: path.meta({
    description: "\uAC04\uC120\uC758 \uC885\uB958(\uAC04\uC120 \uD589 \uACBD\uB85C). \uC601\uC5ED\uBCC4\uB85C \uB098\uB20C \uB54C \uD55C \uC30D\uC73C\uB85C \uD569\uCE5C \uAC04\uC120\uC758 \uC774\uB984\uD45C\uC5D0 \uC885\uB958 \uBAA9\uB85D\uC774 \uBD99\uB294\uB2E4"
  }).optional(),
  dashedWhen: path.meta({ description: "\uC774 \uACBD\uB85C\uAC00 \uAC12\uC744 \uACE0\uB974\uB294 \uAC04\uC120\uC740 \uC810\uC120\uC73C\uB85C \uADF8\uB9B0\uB2E4(\uC870\uAC74\uBD80 \uC774\uB3D9)" }).optional(),
  split: _enum(["auto", "areas", "none"]).meta({
    description: "\uD070 \uADF8\uB798\uD504\uB97C \uD398\uC774\uC9C0\uC5D0\uC11C \uC601\uC5ED\uBCC4 \uADF8\uB9BC\uC73C\uB85C\uB3C4 \uB0B8\uB2E4. `auto`(\uAE30\uBCF8\uAC12)\uB294 \uB178\uB4DC\uAC00 20\uAC1C\uB97C \uB118\uC744 \uB54C, `areas`\uB294 \uC5B8\uC81C\uB098, `none`\uC740 \uB0B4\uC9C0 \uC54A\uB294\uB2E4. \uB098\uB204\uBA74 \uADF8\uB798\uD504 \uC808\uC5D0 \uC601\uC5ED\uB9C8\uB2E4 \uB178\uB4DC \uD558\uB098\uB85C \uC904\uC778 \uAC1C\uC694\uC640 \uC601\uC5ED\uBCC4 \uADF8\uB9BC\uC774 mermaid\uB85C \uB354 \uBD99\uB294\uB2E4"
  }).optional(),
  areas: strictObject({
    rows: path.meta({ description: "\uC601\uC5ED \uAC1D\uCCB4\uB4E4" }),
    label: path.meta({ description: "\uC601\uC5ED \uC774\uB984\uD45C(\uC601\uC5ED \uD589 \uACBD\uB85C)" }),
    members: path.meta({ description: "\uC601\uC5ED\uC5D0 \uB4E0 \uB178\uB4DC\uC758 id\uB4E4(\uC601\uC5ED \uD589 \uACBD\uB85C)" })
  }).meta({ description: "`split`\uC774 \uC601\uC5ED\uC744 \uCC3E\uC744 \uC790\uB9AC. \uC601\uC5ED \uD589\uB9C8\uB2E4 `id`\uAC00 \uC788\uC5B4\uC57C \uD55C\uB2E4" }).optional()
});
var RenderSchema = strictObject({
  $schema: string2(),
  schemaVersion: literal(1),
  kind: string2().regex(/^[a-z][a-z0-9-]*$/).meta({ title: "\uC885\uB958" }),
  sections: array(id).min(1).meta({
    title: "\uC808 \uC21C\uC11C",
    description: "\uD45C\uC640 \uADF8\uB798\uD504\uC758 id\uB97C \uD398\uC774\uC9C0\uC5D0 \uB098\uC62C \uC21C\uC11C\uB85C \uC801\uB294\uB2E4. \uD45C\uC640 \uADF8\uB798\uD504\uB294 \uBAA8\uB450 \uD55C \uBC88\uC529 \uB098\uC640\uC57C \uD55C\uB2E4. \uC5C6\uC73C\uBA74 \uD45C\uAC00 \uBA3C\uC800, \uADF8\uB798\uD504\uAC00 \uADF8 \uB2E4\uC74C\uC5D0 \uB098\uC628\uB2E4"
  }).optional(),
  tables: array(table).meta({ title: "\uD45C" }).optional(),
  graphs: array(graph).meta({ title: "\uADF8\uB798\uD504" }).optional()
}).meta({
  $id: RENDER_SCHEMA_ID,
  title: "\uB80C\uB354 \uBA85\uC138",
  description: "\uD55C \uC885\uB958\uC758 \uB370\uC774\uD130\uC5D0\uC11C \uC5B4\uB5A4 \uD45C\uC640 mermaid \uADF8\uB798\uD504\uB97C \uB9CC\uB4E4\uC9C0 \uC801\uB294\uB2E4. \uC2A4\uD0A4\uB9C8 \uC606 `<\uC885\uB958>.render.json`\uC5D0 \uB450\uACE0 \uC2A4\uD0A4\uB9C8\uC640 \uD568\uAED8 \uC0AC\uBCF8\uC744 \uB454\uB2E4. \uACBD\uB85C\uB294 RFC 9535 JSONPath\uC774\uACE0, \uD589 \uACBD\uB85C\uC758 `$`\uB294 \uADF8 \uD589\uC774\uB2E4."
});

// packs/docs/checks/src/internal-marks.ts
var DATA_REF = /^(?:[a-z][a-z0-9+.-]*:\S+|[A-Z]{2}-[1-9][0-9]*)$/i;
var INTERNAL_REF = /^(?:(?!(?:git|https?):)[a-z][a-z0-9+.-]*:\S|[a-z]{2}-[1-9][0-9]*$)/i;
var MESSAGE_REF = /(?!)/g;
var PUBLIC_SUMMARY = "\uACF5\uAC1C \uC800\uC7A5\uC18C(config `public: true`)\uC758 \uB370\uC774\uD130\uC5D0 \uC788\uB294 \uBE44\uACF5\uAC1C \uCD9C\uCC98(`sources`\uC758 `visibility: internal`, `git:`\xB7`http:`\xB7`https:`\uAC00 \uC544\uB2CC `ref`), \uC0AC\uC124\uB9DD \uC8FC\uC18C(`*.intranet.*`), \uB85C\uCEEC \uACBD\uB85C(`/Users/<\uC774\uB984>`, `/Volumes/`, `/home/<\uC774\uB984>`), \uAC1D\uCCB4 \uC800\uC7A5\uC18C \uC8FC\uC18C, config `publicDeny`\uC5D0 \uC801\uC740 \uB9D0 (DATA-18)";
var STORAGE_REF = /(?<![A-Za-z0-9+.-])s3:\/\/[A-Za-z0-9._-]+/i;
var STORAGE_CODE_REF = /(s3:\/\/|\/Volumes\/(?:<[^<>`]*>|[^/\s`<>]+)\/)((?:<[^<>`]*>|[^\s`<>)"'])*)/g;
var MOUNT_MESSAGE = "\uB85C\uCEEC \uB9C8\uC6B4\uD2B8 \uACBD\uB85C(`/Volumes/<\uC774\uB984>/`)\uB294 \uBCF8\uBB38, \uAC01\uC8FC, front matter \uC5B4\uB514\uC5D0\uB3C4 \uB458 \uC218 \uC5C6\uB2E4: \uC800\uC7A5\uC18C \uC548\uC758 \uC0C1\uB300 \uACBD\uB85C\uB098 \uACF5\uAC1C URI\uB97C \uC4F4\uB2E4";
var STORAGE_MESSAGE = "\uC124\uACC4\uC11C \uBCF8\uBB38\uC5D0 \uAC1D\uCCB4 \uC800\uC7A5\uC18C \uC8FC\uC18C\uB97C \uB458 \uC218 \uC5C6\uB2E4: \uC800\uC7A5\uC18C \uC548\uC5D0\uC11C \uC790\uAE30\uC644\uACB0\uB85C \uC4F0\uACE0 \uCD9C\uCC98\uB294 \uAC01\uC8FC\uB098 sources[].ref\uB85C \uB0A8\uAE34\uB2E4";
var SELF_CONTAINED_SUMMARY = "\uC124\uACC4\uC11C \uD310 \uD3F4\uB354(spec/, product/) \uBCF8\uBB38\uC758 \uAC1D\uCCB4 \uC800\uC7A5\uC18C \uC8FC\uC18C\uC640 \uB85C\uCEEC \uB9C8\uC6B4\uD2B8 \uACBD\uB85C (DATA-19)";
var LAYOUT_SUMMARY = "\uC124\uACC4\uC11C(design) \uC7A5 \uD30C\uC77C \uBC88\uD638(00\uBD80\uD130 1\uC529 \uC5F0\uC18D)\uC640 \uC808 \uBC88\uD638, \uC190 status \uBB38\uC11C \uAE08\uC9C0; spec/\xB7product/ \uBC16\uC758 \uC7A5\uC740 \uACE0\uC815 \uC704\uACC4, \uBCF8\uBB38\uC758 \uAC1D\uCCB4 \uC800\uC7A5\uC18C \uC8FC\uC18C\uC640 \uB85C\uCEEC \uB9C8\uC6B4\uD2B8 \uACBD\uB85C \uAE08\uC9C0 (DATA-19)";
var PIN_MISSING = "\uC6D0\uBCF8\uC744 \uADF8 \uC774\uB984\uC73C\uB85C \uB2E4\uC2DC \uBCF5\uC0AC\uD558\uAC70\uB098, \uC4F0\uC9C0 \uC54A\uB294 \uC0AC\uBCF8\uC774\uBA74 pins.json\uC5D0\uC11C \uADF8 \uAE30\uB85D\uC744 \uC9C0\uC6B4\uB2E4";
var PIN_CHANGED = "\uC0AC\uBCF8\uC744 \uC190\uC73C\uB85C \uACE0\uCE58\uC9C0 \uB9D0\uACE0 \uC6D0\uBCF8\uC744 \uB2E4\uC2DC \uBCF5\uC0AC\uD55C \uB4A4 pins.json\uC758 commit\uACFC sha256\uC744 \uACE0\uCE5C\uB2E4";
var PIN_UNRECORDED = 'pins.json\uC5D0 \uAE30\uB85D\uC744 \uC190\uC73C\uB85C \uC801\uB294\uB2E4. \uD30C\uC77C \uBAA8\uC591\uC740 {"$schema": "pins.schema.json", "schemaVersion": 1, "pins": [{"id", "file", "repo", "path", "commit", "sha256"}]}\uC774\uB2E4. file\uC740 \uC0AC\uBCF8\uC758 \uD30C\uC77C \uC774\uB984, id\uB294 file\uC5D0\uC11C \uB05D\uC758 `.json`\uC774\uB098 `.yaml`(`.schema.json`, `.invariants.json`, `.render.json`, `.openapi.json`, `.asyncapi.json`\uC740 \uD1B5\uC9F8\uB85C)\uC744 \uB5C0 \uC774\uB984, repo\uB294 \uC6D0\uBCF8 \uC800\uC7A5\uC18C(owner/name), path\uB294 \uADF8 \uC548\uC758 \uACBD\uB85C, commit\uC740 40\uC790 \uCEE4\uBC0B, sha256\uC740 \uC0AC\uBCF8 \uD30C\uC77C\uC758 \uAC12(`shasum -a 256`)';
var PIN_UNREGISTRABLE = "\uC0AC\uBCF8\uC744 \uC190\uC73C\uB85C \uACE0\uCE58\uC9C0 \uB9D0\uACE0 \uC6D0\uBCF8\uC744 \uACE0\uCCD0 \uB2E4\uC2DC \uBCF5\uC0AC\uD55C \uB4A4 pins.json\uC758 commit\uACFC sha256\uC744 \uACE0\uCE5C\uB2E4";
var PIN_OLD_SPEC = "\uBCF5\uC0AC\uD574 \uC628 \uBA85\uC138\uBA74 \uC0C8 \uC6D0\uBCF8\uC744 \uB2E4\uC2DC \uBCF5\uC0AC\uD558\uACE0, \uC9C1\uC811 \uC4F4 \uBA85\uC138\uBA74 \uADF8 \uD0A4\uB97C \uC9C0\uC6B4\uB2E4";

// packs/docs/checks/src/render/cells.ts
import { posix as posix6 } from "path";
var EMPTY = "\u2014";
var oneLine = (text) => text.replace(/\r\n|\r|\n/g, "<br>");
var escapeCell = (text) => oneLine(text.replaceAll("|", "\\|"));
var text = (value) => typeof value === "string" && value !== "" ? value : undefined;
function resolveEvidencePath(path, baseDir) {
  if (baseDir === undefined || baseDir === "" || baseDir === ".")
    return path;
  if (path.startsWith("/") || path.startsWith("./") || path.startsWith("../") || path.startsWith("~/") || path.includes(":"))
    return path;
  return posix6.relative(baseDir, path);
}
function evidence(value, baseDir) {
  const ref = text(value["ref"]);
  const quote = text(value["quote"]);
  const note = text(value["note"]);
  const url = text(value["url"]);
  const path = text(value["path"]);
  const target = url ?? (path === undefined ? undefined : resolveEvidencePath(path, baseDir));
  const inference = value["inference"] === true ? " [INFERENCE]" : "";
  if (ref !== undefined || quote !== undefined) {
    const head = ref ?? path ?? url;
    return `${[head === undefined ? undefined : `\`${head}\``, quote === undefined ? undefined : `"${quote}"`, note].filter((part) => part !== undefined).join(" ")}${inference}`;
  }
  return target !== undefined && note !== undefined ? `[${note}](${target})${inference}` : undefined;
}
function fmt(value, schema, resolver, baseDir) {
  if (value === null || value === undefined)
    return EMPTY;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    const shown = String(value);
    return resolver.enumTitles(schema)?.get(shown) ?? shown;
  }
  if (Array.isArray(value))
    return value.length === 0 ? EMPTY : value.map((item) => fmt(item, resolver.items(schema), resolver, baseDir)).join(", ");
  if (isRecord2(value)) {
    const repo = text(value["repo"]);
    const path = text(value["path"]);
    if (repo !== undefined && path !== undefined)
      return `\`${repo}\` \`${path}\``;
    const shown = evidence(value, baseDir);
    if (shown !== undefined)
      return shown;
    return Object.entries(value).map(([key, inner]) => `${key}: ${fmt(inner, {}, resolver, baseDir)}`).join(", ");
  }
  return JSON.stringify(value);
}
function cell(value, schema, resolver, baseDir) {
  if (Array.isArray(value))
    return value.length === 0 ? EMPTY : escapeCell(value.map((item) => fmt(item, resolver.items(schema), resolver, baseDir)).join("<br>"));
  return escapeCell(fmt(value, schema, resolver, baseDir));
}
function bullet(title, value, schema, resolver, baseDir) {
  if (Array.isArray(value) && value.length > 0)
    return [`- ${oneLine(title)}:`, ...value.map((item) => `  - ${oneLine(fmt(item, resolver.items(schema), resolver, baseDir))}`)];
  return [`- ${oneLine(title)}: ${oneLine(fmt(value, schema, resolver, baseDir))}`];
}

// packs/docs/checks/src/render/generic.ts
var SKIPPED = new Set(["$schema", "schemaVersion"]);
var MAX_COLUMNS = 6;
var textOf = (value) => typeof value === "string" && value !== "" ? value : typeof value === "number" ? String(value) : undefined;
function anchorOf(prefix, item) {
  const id = isRecord2(item) ? textOf(item["id"]) : undefined;
  return id === undefined ? undefined : `<a id="${prefix}-${id}"></a>`;
}
function table2(prefix, records, props, resolver, baseDir) {
  const head = props.map(([key, schema]) => escapeCell(resolver.titleOf(schema, key)));
  const lines = [`| ${head.join(" | ")} |`, `| ${props.map(() => "---").join(" | ")} |`];
  for (const item of records) {
    const cells = props.map(([key, schema], at) => `${at === 0 ? anchorOf(prefix, item) ?? "" : ""}${cell(item[key], schema, resolver, baseDir)}`);
    lines.push(`| ${cells.join(" | ")} |`);
  }
  return lines;
}
function sections(prefix, records, props, resolver, baseDir) {
  return records.flatMap((item, index) => {
    const headKey = ["name", "title", "id"].find((key) => textOf(item[key]) !== undefined);
    const heading = headKey === undefined ? String(index + 1) : oneLine(textOf(item[headKey]) ?? "");
    const anchor = anchorOf(prefix, item);
    const lines = props.filter(([key]) => key !== headKey && key in item).flatMap(([key, schema]) => bullet(resolver.titleOf(schema, key), item[key], schema, resolver, baseDir));
    return [...anchor === undefined ? [] : [[anchor]], [`### ${heading}`], ...lines.length === 0 ? [] : [lines]];
  });
}
function arrayBlocks({ key, items, itemSchema, resolver, baseDir }) {
  if (items.length === 0)
    return [[EMPTY]];
  const records = items.filter(isRecord2);
  if (records.length !== items.length)
    return [items.map((item) => `- ${oneLine(fmt(item, itemSchema, resolver, baseDir))}`)];
  const declared = resolver.properties(itemSchema);
  if (declared.length > 0 && declared.length <= MAX_COLUMNS && declared.every(([, schema]) => resolver.plain(schema)))
    return [table2(key, records, declared, resolver, baseDir)];
  const keys = [...new Set(records.flatMap((item) => Object.keys(item)))];
  return sections(key, records, declared.length > 0 ? declared : keys.map((key) => [key, {}]), resolver, baseDir);
}
function objectBlocks(value, schema, resolver, baseDir) {
  const declared = resolver.properties(schema);
  const props = declared.length > 0 ? declared : Object.keys(value).map((key) => [key, {}]);
  const lines = props.filter(([key]) => key in value).flatMap(([key, inner]) => bullet(resolver.titleOf(inner, key), value[key], inner, resolver, baseDir));
  return lines.length === 0 ? [[EMPTY]] : [lines];
}
var paragraph = (text) => text.replace(/\r\n?/g, `
`).replace(/\n+$/, "") || EMPTY;
function renderGeneric(input, overrides = {}) {
  const resolver = new Resolver(input.schema);
  const root = resolver.deref(input.schema);
  const data = isRecord2(input.data) ? input.data : {};
  const declared = resolver.properties(root);
  const props = declared.length > 0 ? declared : Object.keys(data).map((key) => [key, {}]);
  const title = typeof root["title"] === "string" && root["title"] !== "" ? root["title"] : input.stem;
  const blocks = [[WORDS[input.language ?? "ko"].header(input.stem)], [`# ${oneLine(title)}`]];
  for (const [key, schema] of props) {
    if (SKIPPED.has(key) || !(key in data))
      continue;
    const value = data[key];
    blocks.push([`## ${oneLine(resolver.titleOf(schema, key))}`]);
    if (Array.isArray(value)) {
      const context = { key, items: value, itemSchema: resolver.items(schema), resolver, ...input.baseDir === undefined ? {} : { baseDir: input.baseDir }, ...input.language === undefined ? {} : { language: input.language } };
      blocks.push(...(overrides[key] ?? arrayBlocks)(context));
    } else if (isRecord2(value))
      blocks.push(...objectBlocks(value, schema, resolver, input.baseDir));
    else
      blocks.push([paragraph(fmt(value, schema, resolver, input.baseDir))]);
  }
  return `${blocks.map((block) => block.join(`
`)).join(`

`)}
`;
}

// packs/docs/checks/src/render/rules.ts
var PREFIX = "rules";
var nonEmpty = (value) => typeof value === "string" && value !== "";
function rulesTable({ items, itemSchema, resolver, baseDir, language }) {
  const words = WORDS[language ?? "ko"];
  const records = items.filter(isRecord2);
  if (records.length === 0)
    return [[EMPTY]];
  const rule = resolver.property(itemSchema, "rule");
  const source = resolver.property(itemSchema, "source");
  const priority = resolver.property(itemSchema, "priority");
  const scope = resolver.property(itemSchema, "scope");
  const fix = resolver.property(itemSchema, "fix");
  const withScope = records.some((item) => nonEmpty(item["scope"]));
  const withFix = records.some((item) => nonEmpty(item["fix"]));
  const heads = ["ID", words.rules.rule, words.rules.source, words.rules.check, words.rules.priority, ...withScope ? [words.rules.scope] : [], ...withFix ? [words.rules.fix] : []];
  const lines = [`| ${heads.join(" | ")} |`, `| ${heads.map(() => "---").join(" | ")} |`];
  for (const item of records) {
    const retired = typeof item["retired"] === "string" && item["retired"] !== "" ? ` ${words.retired(item["retired"])}` : "";
    const checks = Array.isArray(item["check"]) ? item["check"].map(String).join(", ") : "";
    const cells = [
      escapeCell(textOf(item["id"]) ?? ""),
      `${anchorOf(PREFIX, item) ?? ""}${cell(item["rule"], rule, resolver, baseDir)}${retired}`,
      cell(item["source"], source, resolver, baseDir),
      checks === "" ? EMPTY : escapeCell(checks),
      cell(item["priority"], priority, resolver, baseDir),
      ...withScope ? [cell(item["scope"], scope, resolver, baseDir)] : [],
      ...withFix ? [cell(item["fix"], fix, resolver, baseDir)] : []
    ];
    lines.push(`| ${cells.join(" | ")} |`);
  }
  return [lines];
}
var renderRules = (input) => renderGeneric(input, { rules: rulesTable });

// packs/docs/checks/src/render/index.ts
var RENDERERS = new Map([["rules", renderRules]]);
function renderDocument(input) {
  return (RENDERERS.get(input.stem) ?? renderGeneric)(input);
}

// node_modules/.bun/json-p3@3.1.0/node_modules/json-p3/dist/json-p3.esm.js
var __defProp2 = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export2 = (target, all) => {
  for (var name in all)
    __defProp2(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};
var exports_path = {};
__export2(exports_path, {
  CachingRegexFunction: () => CachingRegexFunction,
  DEFAULT_ENVIRONMENT: () => DEFAULT_ENVIRONMENT,
  DetailedJSONPathError: () => DetailedJSONPathError,
  Has: () => Has,
  JSONPathEnvironment: () => JSONPathEnvironment,
  JSONPathError: () => JSONPathError,
  JSONPathNameError: () => JSONPathNameError,
  JSONPathNode: () => JSONPathNode,
  JSONPathQuery: () => JSONPathQuery,
  JSONPathRecursionError: () => JSONPathRecursionError,
  JSONPathSyntaxError: () => JSONPathSyntaxError,
  JSONPathTypeError: () => JSONPathTypeError,
  LOGICAL_TYPE: () => LOGICAL_TYPE,
  Match: () => Match,
  NODES_TYPE: () => NODES_TYPE,
  Nothing: () => Nothing,
  Search: () => Search,
  VALUE_TYPE: () => VALUE_TYPE,
  compile: () => compile2,
  find: () => find,
  findAll: () => findAll,
  findAllIter: () => findAllIter,
  findIter: () => findIter,
  findOne: () => findOne,
  functions: () => exports_functions,
  lazyQuery: () => lazyQuery,
  match: () => match,
  query: () => query,
  test: () => test
});
var exports_functions = {};
__export2(exports_functions, {
  CachingRegexFunction: () => CachingRegexFunction,
  Count: () => Count,
  Has: () => Has,
  LOGICAL_TYPE: () => LOGICAL_TYPE,
  Length: () => Length,
  Match: () => Match,
  NODES_TYPE: () => NODES_TYPE,
  Search: () => Search,
  VALUE_TYPE: () => VALUE_TYPE,
  Value: () => Value
});
var exports_pointer = {};
__export2(exports_pointer, {
  JSONPointer: () => JSONPointer,
  JSONPointerError: () => JSONPointerError,
  JSONPointerIndexError: () => JSONPointerIndexError,
  JSONPointerKeyError: () => JSONPointerKeyError,
  JSONPointerResolutionError: () => JSONPointerResolutionError,
  JSONPointerSyntaxError: () => JSONPointerSyntaxError,
  JSONPointerTypeError: () => JSONPointerTypeError,
  RelativeJSONPointer: () => RelativeJSONPointer,
  UNDEFINED: () => UNDEFINED,
  resolve: () => resolve3
});
var exports_patch = {};
__export2(exports_patch, {
  JSONPatch: () => JSONPatch,
  JSONPatchError: () => JSONPatchError,
  JSONPatchTestFailure: () => JSONPatchTestFailure,
  apply: () => apply
});
function isPlainObject2(value) {
  return typeof value === "object" && value !== null && !isArray(value);
}
function hasStringKey(value, key) {
  return isPlainObject2(value) && Object.hasOwn(value, key);
}
function isArray(value) {
  return Array.isArray(value);
}
function isString(value) {
  return typeof value === "string";
}
function isNumber(value) {
  return typeof value === "number";
}
var Tokens = {
  AND: 1,
  ASTERISK: 2,
  AT: 3,
  COLON: 4,
  COMMA: 5,
  DOLLAR: 6,
  DOT: 7,
  DOUBLE_DOT: 8,
  DOUBLE_QUOTED_ESC_STRING: 9,
  DOUBLE_QUOTED_STRING: 10,
  EOI: 11,
  EQ: 12,
  ERROR: 13,
  EXCLAMATION: 14,
  FLOAT: 15,
  GE: 16,
  GT: 17,
  INT: 18,
  INTEGER: 19,
  LE: 20,
  LEFT_BRACKET: 21,
  LEFT_PAREN: 22,
  LT: 23,
  NE: 24,
  OR: 25,
  QUESTION: 26,
  RIGHT_BRACKET: 27,
  RIGHT_PAREN: 28,
  SINGLE_QUOTED_ESC_STRING: 29,
  SINGLE_QUOTED_STRING: 30,
  SPAN: 31,
  TRIVIA: 32,
  WORD: 33,
  HASH: 50,
  TILDE: 51,
  TILDE_QUESTION: 52
};
var REVERSE_T = {
  1: "'&&'",
  2: "'*'",
  3: "'@'",
  4: "':'",
  5: "','",
  6: "'$'",
  7: "'.'",
  8: "'..'",
  9: "STRING LITERAL",
  10: "STRING LITERAL",
  11: "END OF INPUT",
  12: "'='",
  13: "ERROR",
  14: "'!'",
  15: "FLOAT LITERAL",
  16: "'>='",
  17: "'>'",
  18: "INTEGER LITERAL",
  19: "INTEGER LITERAL",
  20: "'<='",
  21: "'['",
  22: "'('",
  23: "'<'",
  24: "'!='",
  25: "'||'",
  26: "'?'",
  27: "']'",
  28: "')'",
  29: "STRING LITERAL",
  30: "LITERAL",
  31: "SPAN",
  32: "WHITESPACE",
  33: "NAME",
  50: "'#'",
  51: "'~'",
  52: "'~?'"
};
function getTokenValue(token, source) {
  return source.slice(token.start, token.end);
}
function span(start, end) {
  return { kind: Tokens.SPAN, start: start.start, end: end.end };
}
function formatDetailedMessage(err) {
  const d = err.diagnostic;
  const lines = splitLines(d.source);
  const [line, column] = lineCol(d.span.start, lines);
  const currentLine = lines[line - 1] ?? "";
  const value = getTokenValue(d.span, d.source);
  const pad = " ".repeat(String(line).length);
  const pointer = " ".repeat(column) + "^".repeat(Math.max(value.length, 1));
  const location = `${d.source}:${line}:${column}`;
  let out = "";
  out += `${err.label}: ${err.message}
`;
  out += `${pad} -> ${location}
`;
  out += `${pad} |
`;
  out += `${line} | ${currentLine}
`;
  out += `${pad} | ${pointer} ${err.message}
`;
  return out;
}
function splitLines(source) {
  const lines = source.split(/(?<=\n)/);
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }
  return lines;
}
function lineCol(index, lines) {
  if (lines.length === 0)
    return [1, 1];
  let cumulativeLength = 0;
  let targetLineIndex = -1;
  for (const [i, line] of lines.entries()) {
    cumulativeLength += line.length;
    if (index < cumulativeLength) {
      targetLineIndex = i;
      break;
    }
  }
  if (targetLineIndex === -1)
    return [lines.length, (lines[lines.length - 1] ?? " ").length];
  const lineNumber = targetLineIndex + 1;
  const line = lines[targetLineIndex] || "";
  const columnNumber = index - (cumulativeLength - line.length);
  return [lineNumber, columnNumber];
}

class JSONPathError extends Error {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

class DiagnosticError extends JSONPathError {
  diagnostic;
  constructor(message, diagnostic) {
    super(message);
    this.diagnostic = diagnostic;
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace?.(this, new.target);
    this.stack = undefined;
  }
  render() {
    return formatDetailedMessage(this);
  }
  get label() {
    return "error";
  }
}

class DetailedJSONPathError extends DiagnosticError {
  span;
  source;
  constructor(message, span, source) {
    super(message, { span, source });
    this.span = span;
    this.source = source;
  }
}

class JSONPathSyntaxError extends DetailedJSONPathError {
  get label() {
    return "syntax error";
  }
}

class JSONPathNameError extends DetailedJSONPathError {
  get label() {
    return "name error";
  }
}

class JSONPathTypeError extends DetailedJSONPathError {
  get label() {
    return "type error";
  }
}

class JSONPathIndexError extends DetailedJSONPathError {
  get label() {
    return "index error";
  }
}

class JSONPathRecursionError extends JSONPathError {
}
var UNICODE_CATEGORIES = new Set([
  "L",
  "M",
  "N",
  "P",
  "S",
  "Z",
  "C",
  "Lu",
  "Ll",
  "Lt",
  "Lm",
  "Lo",
  "Mn",
  "Mc",
  "Me",
  "Nd",
  "Nl",
  "No",
  "Pc",
  "Pd",
  "Ps",
  "Pe",
  "Pi",
  "Pf",
  "Po",
  "Sm",
  "Sc",
  "Sk",
  "So",
  "Zs",
  "Zl",
  "Zp",
  "Cc",
  "Cf",
  "Cn",
  "Co",
  "Cs"
]);
var SINGLE_CHAR_ESCAPES = new Set("()*+-.?[\\]^nrt{|}");
function checkIRegexp(pattern) {
  const length = pattern.length;
  let byte;
  let pos = 0;
  let depth = 0;
  let expectAtom = true;
  while (pos < length) {
    byte = pattern.charCodeAt(pos);
    switch (byte) {
      case 40:
        depth += 1;
        pos += 1;
        expectAtom = true;
        break;
      case 41:
        if (depth === 0) {
          return false;
        }
        depth -= 1;
        pos += 1;
        expectAtom = false;
        break;
      case 124:
        pos += 1;
        expectAtom = true;
        break;
      case 42:
      case 43:
      case 63:
        if (expectAtom) {
          return false;
        }
        pos += 1;
        expectAtom = true;
        break;
      case 123:
        if (expectAtom) {
          return false;
        }
        pos = checkRangeQuantifier(pattern, pos + 1, length);
        if (pos === -1) {
          return false;
        }
        expectAtom = true;
        break;
      case 91:
        pos = checkCharClass(pattern, pos + 1, length);
        if (pos === -1) {
          return false;
        }
        expectAtom = false;
        break;
      case 92:
        pos = checkEscapeSequence(pattern, pos + 1, length);
        if (pos === -1) {
          return false;
        }
        expectAtom = false;
        break;
      case 93:
      case 125:
        return false;
      default:
        pos += 1;
        expectAtom = false;
    }
  }
  return depth === 0;
}
function checkCharClass(pattern, pos, length) {
  if (pos >= length) {
    return -1;
  }
  if (pattern.charCodeAt(pos) === 94) {
    pos += 1;
  }
  let ch;
  let isCCChar;
  let hasItem = false;
  if (pos < length && pattern.charCodeAt(pos) === 45) {
    hasItem = true;
    pos += 1;
  }
  while (pos < length) {
    ch = pattern.charCodeAt(pos);
    if (ch === 93) {
      return hasItem ? pos + 1 : -1;
    }
    if (ch === 45 && pos + 1 < length && pattern.charCodeAt(pos + 1) === 93) {
      return pos + 2;
    }
    [pos, isCCChar] = parseCCAtom(pattern, pos, length);
    if (pos === -1) {
      return -1;
    }
    hasItem = true;
    if (isCCChar && pos < length && pattern.charCodeAt(pos) === 45) {
      if (pos + 1 < length && pattern.charCodeAt(pos + 1) === 93) {
        return pos + 2;
      }
      pos += 1;
      [pos, isCCChar] = parseCCAtom(pattern, pos, length);
      if (pos === -1 || !isCCChar) {
        return -1;
      }
    }
  }
  return -1;
}
function parseCCAtom(pattern, pos, length) {
  if (pos >= length) {
    return [-1, false];
  }
  const ch = pattern.charCodeAt(pos);
  switch (ch) {
    case 92:
      if (pos + 1 >= length) {
        return [-1, false];
      }
      const esc = pattern.charAt(pos + 1);
      if (SINGLE_CHAR_ESCAPES.has(esc)) {
        return [pos + 2, true];
      }
      if (esc === "p" || esc === "P") {
        if (pos + 2 >= length || pattern.charCodeAt(pos + 2) !== 123) {
          return [-1, false];
        }
        const rBrace = pattern.indexOf("}", pos + 3);
        if (rBrace === -1) {
          return [-1, false];
        }
        if (!UNICODE_CATEGORIES.has(pattern.slice(pos + 3, rBrace))) {
          return [-1, false];
        }
        return [rBrace + 1, false];
      }
      return [-1, false];
    case 45:
    case 91:
    case 93:
      return [-1, false];
    default:
      return [pos + 1, true];
  }
}
function checkEscapeSequence(pattern, pos, length) {
  if (pos >= length) {
    return -1;
  }
  const esc = pattern.charAt(pos);
  if (SINGLE_CHAR_ESCAPES.has(esc)) {
    return pos + 1;
  }
  if (esc === "p" || esc === "P") {
    pos += 1;
    if (pos >= length || pattern.charCodeAt(pos) !== 123) {
      return -1;
    }
    pos += 1;
    const rBrace = pattern.indexOf("}", pos);
    if (rBrace === -1) {
      return -1;
    }
    if (!UNICODE_CATEGORIES.has(pattern.slice(pos, rBrace))) {
      return -1;
    }
    return rBrace + 1;
  }
  return -1;
}
function checkRangeQuantifier(pattern, pos, length) {
  let initialDigits = false;
  let commaFound = false;
  let byte;
  while (pos < length) {
    byte = pattern.charCodeAt(pos);
    switch (byte) {
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        if (!commaFound) {
          initialDigits = true;
        }
        pos += 1;
        break;
      case 44:
        if (commaFound || !initialDigits) {
          return -1;
        }
        commaFound = true;
        pos += 1;
        break;
      case 125:
        if (!initialDigits) {
          return -1;
        }
        return pos + 1;
      default:
        return -1;
    }
  }
  return -1;
}
function mapIRegexp(pattern, options = {}) {
  const escapeAnchors = options.escapeAnchors ?? true;
  const containsAnchors = !escapeAnchors && (pattern.startsWith("^") || pattern.endsWith("$"));
  const wrap = (options.wrap ?? true) && !containsAnchors;
  const result = wrap ? ["^(?:"] : [];
  let escaped = false;
  let inCharClass = false;
  for (const ch of pattern) {
    if (escaped) {
      result.push(ch);
      escaped = false;
      continue;
    }
    switch (ch) {
      case ".":
        if (!inCharClass) {
          result.push("[^\\n\\r]");
        } else {
          result.push(ch);
        }
        break;
      case "\\":
        escaped = true;
        result.push(ch);
        break;
      case "[":
        inCharClass = true;
        result.push(ch);
        break;
      case "]":
        inCharClass = false;
        result.push(ch);
        break;
      case "^":
      case "$":
        if (escapeAnchors && !inCharClass) {
          result.push("\\");
        }
        result.push(ch);
        break;
      default:
        result.push(ch);
        break;
    }
  }
  if (wrap) {
    result.push(")$");
  }
  return result.join("");
}

class LRUCache extends Map {
  maxSize;
  constructor(maxSize = 128, entries) {
    if (entries !== undefined) {
      super(entries);
    } else {
      super();
    }
    this.maxSize = maxSize;
  }
  get(key) {
    const val = super.get(key);
    if (this.has(key)) {
      this.delete(key);
      this.set(key, val);
    }
    return val;
  }
  set(key, value) {
    if (this.has(key)) {
      this.delete(key);
    } else if (this.size >= this.maxSize) {
      const first = this.first();
      if (first !== undefined) {
        this.delete(first);
      }
    }
    return super.set(key, value);
  }
  first() {
    return this.keys().next().value;
  }
}

class JSONPointerError extends Error {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPointerError";
  }
}

class JSONPointerResolutionError extends JSONPointerError {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPointerResolutionError";
  }
}

class JSONPointerIndexError extends JSONPointerResolutionError {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPointerIndexError";
  }
}

class JSONPointerKeyError extends JSONPointerResolutionError {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPointerKeyError";
  }
}

class JSONPointerSyntaxError extends JSONPointerError {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPointerSyntaxError";
  }
}

class JSONPointerTypeError extends JSONPointerResolutionError {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPointerTypeError";
  }
}
var UNDEFINED = Symbol.for("jsonpointer.undefined");
var RE_RELATIVE_POINTER = /(?<ORIGIN>\d+)(?<INDEX_G>(?<SIGN>[+-])(?<INDEX>\d))?(?<POINTER>.*)/s;
var RE_INT = /(0|[1-9]\d*)/;

class JSONPointer {
  tokens;
  constructor(tokens) {
    this.tokens = tokens;
  }
  static fromString(pointer) {
    if (pointer.length && !pointer.startsWith("/")) {
      throw new JSONPointerSyntaxError("pointers must start with a slash or be the empty string");
    }
    return new JSONPointer(pointer.split("/").map((token) => token.replaceAll("~1", "/").replaceAll("~0", "~")).slice(1));
  }
  static encode(tokens) {
    if (!tokens.length)
      return "";
    return "/" + tokens.map((t) => t.toString().replaceAll("~", "~0").replaceAll("/", "~1")).join("/");
  }
  toString() {
    return JSONPointer.encode(this.tokens);
  }
  resolve(data, fallback = UNDEFINED) {
    if (!this.tokens.length)
      return data;
    let result = data;
    let err;
    for (let i = 0;i < this.tokens.length; i++) {
      [result, err] = this.getItem(result, this.tokens[i], i);
      if (err) {
        if (fallback !== UNDEFINED)
          return fallback;
        throw err;
      }
    }
    return result;
  }
  resolveWithParent(data) {
    if (!this.tokens.length)
      return [UNDEFINED, data];
    let parent = data;
    let err;
    for (let i = 0;i < this.tokens.length - 1; i++) {
      [parent, err] = this.getItem(parent, this.tokens[i], i);
      if (err) {
        throw err;
      }
    }
    let result;
    [result, err] = this.getItem(parent, this.tokens[this.tokens.length - 1], this.tokens.length - 1);
    if (err instanceof JSONPointerIndexError || err instanceof JSONPointerKeyError) {
      return [parent, UNDEFINED];
    }
    if (err) {
      throw err;
    }
    return [parent, result];
  }
  exists(value) {
    try {
      this.resolve(value);
    } catch (error) {
      if (error instanceof JSONPointerResolutionError) {
        return false;
      }
      throw error;
    }
    return true;
  }
  parent() {
    if (!this.tokens.length) {
      return this;
    }
    return new JSONPointer(this.tokens.slice(0, this.tokens.length - 1));
  }
  to(rel) {
    const relativePointer = isString(rel) ? new RelativeJSONPointer(rel) : rel;
    return relativePointer.to(this);
  }
  isRelativeTo(other) {
    return other.tokens.length < this.tokens.length && this.tokens.slice(0, other.tokens.length).every((t, i) => t === other.tokens[i]);
  }
  join(...pointers) {
    if (!pointers.length) {
      return this;
    }
    let pointer = this;
    for (const token of pointers) {
      pointer = pointer.joinOne(token);
    }
    return pointer;
  }
  getItem(value, token, tokenIndex) {
    if (isArray(value)) {
      return this.getArrayItem(value, token, tokenIndex);
    }
    if (isPlainObject2(value)) {
      return this.getObjectItem(value, token, tokenIndex);
    }
    return [null, new JSONPointerTypeError(`unexpected primitive '${this.slice(tokenIndex)}'`)];
  }
  getArrayItem(value, token, tokenIndex) {
    if (token !== "length" && Object.hasOwn(value, token)) {
      return [value[Number(token)], null];
    }
    if (token.startsWith("#")) {
      return this.getRelativeArrayItem(value, token, tokenIndex);
    }
    return [null, new JSONPointerIndexError(`index out of range '${this.slice(tokenIndex)}'`)];
  }
  getObjectItem(value, token, tokenIndex) {
    if (Object.hasOwn(value, token)) {
      return [value[token], null];
    }
    if (token.startsWith("#") && Object.hasOwn(value, token.slice(1))) {
      return [token.slice(1), null];
    }
    return [null, new JSONPointerKeyError(`no such property '${this.slice(tokenIndex)}'`)];
  }
  getRelativeArrayItem(value, token, tokenIndex) {
    const index = token.slice(1);
    if (RE_INT.test(index) && Object.hasOwn(value, index)) {
      return [Number(index), null];
    }
    return [null, new JSONPointerIndexError(`index out of range '${this.slice(tokenIndex)}'`)];
  }
  slice(tokenIndex) {
    return JSONPointer.encode(this.tokens.slice(0, tokenIndex + 1));
  }
  joinOne(pointer) {
    if (!isString(pointer)) {
      throw new JSONPointerTypeError(`join() requires string arguments, found ${typeof pointer}`);
    }
    if (pointer.startsWith("/")) {
      return JSONPointer.fromString(pointer);
    }
    const tokens = this.tokens.concat(pointer.split("/").map((token) => token.replaceAll("~1", "/").replaceAll("~0", "~")));
    return new JSONPointer(tokens);
  }
}

class RelativeJSONPointer {
  origin;
  index;
  pointer;
  constructor(rel) {
    [this.origin, this.index, this.pointer] = this.parse(rel);
  }
  toString() {
    const sign = this.index > 0 ? "+" : "";
    const index = this.index === 0 ? "" : `${sign}${this.index}`;
    return `${this.origin}${index}${this.pointer.toString()}`;
  }
  to(pointer) {
    const p = isString(pointer) ? JSONPointer.fromString(pointer) : pointer;
    if (this.origin > p.tokens.length) {
      throw new JSONPointerIndexError(`origin (${this.origin}) exceeds root (${p.tokens.length})`);
    }
    const tokens = this.origin < 1 ? p.tokens.slice() : p.tokens.slice(0, -this.origin);
    if (this.index && tokens.length && this.isIntLike(tokens.at(-1))) {
      const newIndex = Number(tokens.at(-1)) + this.index;
      if (newIndex < 0) {
        throw new JSONPointerIndexError(`index offset out of range (${newIndex})`);
      }
      tokens[tokens.length - 1] = String(newIndex);
    }
    if (this.pointer instanceof JSONPointer) {
      tokens.push(...this.pointer.tokens);
    } else {
      tokens[tokens.length - 1] = `#${tokens[tokens.length - 1]}`;
    }
    return new JSONPointer(tokens);
  }
  parse(rel) {
    const match = RE_RELATIVE_POINTER.exec(rel);
    if (!match || !match.groups) {
      throw new JSONPointerSyntaxError("failed to parse relative pointer");
    }
    const origin = this.parseInt(match.groups.ORIGIN);
    let index = 0;
    if (match.groups["INDEX_G"]) {
      index = this.parseInt(match.groups.INDEX);
      if (index === 0) {
        throw new JSONPointerSyntaxError("index offset can't be zero");
      }
      if (match.groups.SIGN === "-") {
        index = -index;
      }
    }
    if (match.groups.POINTER === "#") {
      return [origin, index, "#"];
    }
    return [origin, index, JSONPointer.fromString(match.groups.POINTER)];
  }
  parseInt(s) {
    if (s.startsWith("0") && s.length > 1) {
      throw new JSONPointerSyntaxError("unexpected leading zero");
    }
    if (RE_INT.test(s)) {
      return Number(s);
    }
    throw new JSONPointerSyntaxError(`expected an integer, found '${s}'`);
  }
  isIntLike(value) {
    if (value === undefined || isNumber(value)) {
      return true;
    } else {
      return RE_INT.test(value);
    }
  }
}
function resolve3(pointer, data, fallback = UNDEFINED) {
  return JSONPointer.fromString(pointer).resolve(data, fallback);
}
var CHILD_SEGMENT = 1;
var DESCENDANT_SEGMENT = 2;
var FILTER_SELECTOR = 3;
var INDEX_SELECTOR = 4;
var KEY_SELECTOR = 5;
var KEYS_FILTER_SELECTOR = 6;
var KEYS_SELECTOR = 7;
var NAME_SELECTOR = 8;
var SLICE_SELECTOR = 9;
var WILDCARD_SELECTOR = 10;
var ABSOLUTE_QUERY_EXPRESSION = 11;
var AND_EXPRESSION = 12;
var BOOL_EXPRESSION = 13;
var CURRENT_KEY_EXPRESSION = 14;
var EQ_EXPRESSION = 15;
var NUMBER_EXPRESSION = 16;
var FUNCTION_EXPRESSION = 17;
var GE_EXPRESSION = 18;
var GT_EXPRESSION = 19;
var LE_EXPRESSION = 20;
var LT_EXPRESSION = 21;
var NE_EXPRESSION = 22;
var NOT_EXPRESSION = 23;
var NULL_EXPRESSION = 24;
var OR_EXPRESSION = 25;
var RELATIVE_QUERY_EXPRESSION = 26;
var STRING_EXPRESSION = 27;
var GROUP_EXPRESSION = 28;
var RE_IDENT = /^[\p{ID_Start}_]\p{ID_Continue}*$/u;
function canonicalString(s) {
  return `'${JSON.stringify(s).slice(1, -1).replaceAll("\\\"", '"').replaceAll("'", "\\'")}'`;
}
function shorthandString(s) {
  return s.includes("'") && !s.includes('"') ? JSON.stringify(s) : canonicalString(s);
}
function canonicalPath(segments) {
  return "$" + segments.map((s) => serializeSegment(s, false)).join("");
}
function shorthandPath(segments) {
  return "$" + segments.map((s) => serializeSegment(s, true)).join("");
}
function serializeSegment(segment, shorthand) {
  switch (segment.kind) {
    case CHILD_SEGMENT:
      if (shorthand && segment.selectors.length === 1) {
        return singleShorthandSelector(segment.selectors[0], ".");
      }
      return `[${segment.selectors.map((s) => serializeSelector(s, shorthand)).join(", ")}]`;
    case DESCENDANT_SEGMENT:
      if (shorthand && segment.selectors.length === 1) {
        return singleShorthandSelector(segment.selectors[0], "..");
      }
      return `..[${segment.selectors.map((s) => serializeSelector(s, shorthand)).join(", ")}]`;
    default:
      throw new JSONPathError("unreachable");
  }
}
function serializeSelector(selector, shorthand) {
  switch (selector.kind) {
    case NAME_SELECTOR:
      return canonicalString(selector.value);
    case INDEX_SELECTOR:
      return selector.value.toString();
    case SLICE_SELECTOR:
      return `${selector.start || ""}:${selector.end || ""}:${selector.step || "1"}`;
    case WILDCARD_SELECTOR:
      return "*";
    case FILTER_SELECTOR:
      return `?${serializeExpression(selector.expression, PRECEDENCE_LOWEST, shorthand)}`;
    case KEY_SELECTOR:
      return `~${canonicalString(selector.value)}`;
    case KEYS_SELECTOR:
      return "~";
    case KEYS_FILTER_SELECTOR:
      return `~?${serializeExpression(selector.expression, PRECEDENCE_LOWEST, shorthand)}`;
    default:
      throw new JSONPathError("unreachable");
  }
}
function singleShorthandSelector(selector, prefix) {
  const longhandPrefix = prefix === ".." ? prefix : "";
  switch (selector.kind) {
    case NAME_SELECTOR:
      if (RE_IDENT.test(selector.value)) {
        return prefix + selector.value;
      }
      return `${longhandPrefix}[${shorthandString(selector.value)}]`;
    case INDEX_SELECTOR:
      return `${longhandPrefix}[${selector.value}]`;
    case SLICE_SELECTOR:
      return `${longhandPrefix}[${selector.start || ""}:${selector.end || ""}:${selector.step || "1"}]`;
    case WILDCARD_SELECTOR:
      return prefix + "*";
    case FILTER_SELECTOR:
      return `${longhandPrefix}[?${serializeExpression(selector.expression, PRECEDENCE_LOWEST, true)}]`;
    case KEY_SELECTOR:
      return `${prefix}~${shorthandString(selector.value)}`;
    case KEYS_SELECTOR:
      return `${prefix}~`;
    case KEYS_FILTER_SELECTOR:
      return `${longhandPrefix}[~?${serializeExpression(selector.expression, PRECEDENCE_LOWEST, true)}]`;
    default:
      throw new JSONPathError("unreachable");
  }
}
var PRECEDENCE_LOWEST = 1;
var PRECEDENCE_LOGICAL_OR = 4;
var PRECEDENCE_LOGICAL_AND = 5;
var PRECEDENCE_PREFIX = 7;
var PRECEDENCE_HIGHEST = 9;
function serializeExpression(expression, precedence, shorthand) {
  let left;
  let right;
  switch (expression.kind) {
    case AND_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOGICAL_AND, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOGICAL_AND, shorthand);
      return precedence >= PRECEDENCE_LOGICAL_AND ? `(${left} && ${right})` : `${left} && ${right}`;
    case OR_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOGICAL_OR, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOGICAL_OR, shorthand);
      return precedence >= PRECEDENCE_LOGICAL_OR ? `(${left} || ${right})` : `${left} || ${right}`;
    case NOT_EXPRESSION:
      right = serializeExpression(expression.right, PRECEDENCE_PREFIX, shorthand);
      return precedence > PRECEDENCE_PREFIX ? `(!${right})` : `!${right}`;
    case NULL_EXPRESSION:
      return "null";
    case BOOL_EXPRESSION:
    case NUMBER_EXPRESSION:
      return expression.value.toString();
    case STRING_EXPRESSION:
      return shorthand ? shorthandString(expression.value) : canonicalString(expression.value);
    case EQ_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOWEST, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOWEST, shorthand);
      return `${left} == ${right}`;
    case NE_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOWEST, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOWEST, shorthand);
      return `${left} != ${right}`;
    case LT_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOWEST, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOWEST, shorthand);
      return `${left} < ${right}`;
    case LE_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOWEST, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOWEST, shorthand);
      return `${left} <= ${right}`;
    case GT_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOWEST, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOWEST, shorthand);
      return `${left} > ${right}`;
    case GE_EXPRESSION:
      left = serializeExpression(expression.left, PRECEDENCE_LOWEST, shorthand);
      right = serializeExpression(expression.right, PRECEDENCE_LOWEST, shorthand);
      return `${left} >= ${right}`;
    case GROUP_EXPRESSION:
      return serializeExpression(expression.expr, PRECEDENCE_HIGHEST, shorthand);
    case ABSOLUTE_QUERY_EXPRESSION:
      return "$" + expression.segments.map((s) => serializeSegment(s, shorthand)).join("");
    case RELATIVE_QUERY_EXPRESSION:
      return "@" + expression.segments.map((s) => serializeSegment(s, shorthand)).join("");
    case FUNCTION_EXPRESSION:
      const args = expression.arguments.map((arg) => serializeExpression(arg, PRECEDENCE_LOWEST, shorthand));
      return `${expression.name}(${args.join(", ")})`;
    case CURRENT_KEY_EXPRESSION:
      return "#";
    default:
      throw new JSONPathError("unreachable");
  }
}

class NodeList {
  nodes;
  length;
  constructor(nodes) {
    this.nodes = nodes;
    this.length = nodes.length;
  }
}

class BasicNodeList {
  nodes;
  length;
  constructor(nodes) {
    this.nodes = nodes;
    this.length = nodes.length;
  }
}

class JSONPathNode {
  value;
  location;
  parent;
  ptr;
  constructor(node) {
    this.value = node.value;
    this.location = node.location;
    this.parent = node.parent;
  }
  normalizedPath() {
    let normalized = "$";
    let part;
    for (let i = 0;i < this.location.length; i++) {
      part = this.location[i];
      if (isString(part)) {
        if (part.startsWith("~")) {
          normalized += `[~${canonicalString(part.slice(1))}]`;
        } else {
          normalized += `[${canonicalString(part)}]`;
        }
      } else {
        normalized += `[${part}]`;
      }
    }
    return normalized;
  }
  shorthandPath() {
    let path = "$";
    let part;
    for (let i = 0;i < this.location.length; i++) {
      part = this.location[i];
      if (isString(part)) {
        if (part.startsWith("~")) {
          part = part.slice(1);
          path += RE_IDENT.test(part) ? `.~${part}` : `[~${shorthandString(part)}]`;
        } else {
          path += RE_IDENT.test(part) ? `.${part}` : `[${shorthandString(part)}]`;
        }
      } else {
        path += `[${part}]`;
      }
    }
    return path;
  }
  parentNode() {
    return this.parent ? new JSONPathNode(this.parent) : undefined;
  }
  get pointer() {
    if (!this.ptr) {
      this.ptr = new JSONPointer(this.location.map(String));
    }
    return this.ptr;
  }
  toPointer() {
    return new JSONPointer(this.location.map(String));
  }
  addOp(value) {
    return { op: "add", path: this.toPointer().toString(), value };
  }
  removeOp() {
    return { op: "remove", path: this.toPointer().toString() };
  }
  replaceOp(value) {
    return { op: "replace", path: this.toPointer().toString(), value };
  }
  moveOp(to) {
    return { op: "move", from: this.toPointer().toString(), path: to.toString() };
  }
  copyOp(to) {
    return { op: "copy", from: this.toPointer().toString(), path: to.toString() };
  }
  testOp(value) {
    return { op: "test", path: this.toPointer().toString(), value };
  }
}
var Nothing = Symbol.for("jsonpath.nothing");
var LOGICAL_TYPE = 1;
var NODES_TYPE = 2;
var VALUE_TYPE = 3;

class Count {
  argTypes = [NODES_TYPE];
  returnType = VALUE_TYPE;
  call(nodes) {
    return nodes.length;
  }
}

class Length {
  argTypes = [VALUE_TYPE];
  returnType = VALUE_TYPE;
  call(value) {
    if (isArray(value))
      return value.length;
    if (isString(value))
      return Array.from(value).length;
    if (isPlainObject2(value))
      return Object.keys(value).length;
    return Nothing;
  }
}

class CachingRegexFunction {
  argTypes = [VALUE_TYPE, VALUE_TYPE];
  returnType = LOGICAL_TYPE;
  cacheCapacity;
  throwErrors;
  iRegexpCheck;
  escapeAnchors;
  cache;
  constructor(options = {}) {
    this.cacheCapacity = options.cacheCapacity ?? 300;
    this.throwErrors = options.throwErrors ?? false;
    this.iRegexpCheck = options.iRegexpCheck ?? true;
    this.escapeAnchors = options.escapeAnchors ?? false;
    this.cache = new LRUCache(this.cacheCapacity);
  }
  call(str, pattern) {
    if (!isString(pattern)) {
      return this.debugOrFalse("pattern is not a string");
    }
    let re = this.cache.get(pattern);
    if (re === null) {
      return this.debugOrFalse("invalid pattern from cache");
    }
    if (re === undefined) {
      if (this.iRegexpCheck && !checkIRegexp(pattern)) {
        this.cache.set(pattern, null);
        return this.debugOrFalse("I-Regexp check failed");
      }
      try {
        re = this.compile(pattern);
        this.cache.set(pattern, re);
      } catch (error) {
        this.cache.set(pattern, null);
        return this.debugOrFalse(error.toString());
      }
    }
    return this.go(re, str);
  }
  debugOrFalse(message) {
    if (this.throwErrors) {
      throw new JSONPathError(`${this.constructor.name}: ${message}`);
    }
    return false;
  }
}

class Match extends CachingRegexFunction {
  compile(pattern) {
    return new RegExp(mapIRegexp(pattern, { escapeAnchors: this.escapeAnchors, wrap: true }), "u");
  }
  go(re, str) {
    if (!isString(str)) {
      return this.debugOrFalse("value is not a string");
    }
    return re.test(str);
  }
}

class Search extends CachingRegexFunction {
  compile(pattern) {
    return new RegExp(mapIRegexp(pattern, { escapeAnchors: this.escapeAnchors, wrap: false }), "u");
  }
  go(re, str) {
    if (!isString(str)) {
      return this.debugOrFalse("value is not a string");
    }
    return !!str.match(re);
  }
}

class Value {
  argTypes = [NODES_TYPE];
  returnType = VALUE_TYPE;
  call(nodes) {
    if (nodes.length === 1) {
      return nodes instanceof BasicNodeList ? nodes.nodes[0] : nodes.nodes[0].value;
    }
    return Nothing;
  }
}

class Has extends CachingRegexFunction {
  search;
  constructor(options = {}) {
    super(options);
    this.search = options.search ?? true;
  }
  compile(pattern) {
    return new RegExp(mapIRegexp(pattern, { escapeAnchors: this.escapeAnchors, wrap: !this.search }), "u");
  }
  go(re, value) {
    if (isPlainObject2(value)) {
      return Object.keys(value).some((k) => !!k.match(re));
    }
    return false;
  }
}
var reFloat = /(:?-?\d+\.\d+(?:[eE][+-]?\d+)?)|(-?\d+[eE]-\d+)/y;
var reInt = /-?\d+/y;
var reInteger = /-?\d+[eE]\+?\d+/y;
var reName = /[\u0080-\u{10FFFF}a-zA-Z_][\u0080-\u{10FFFF}a-zA-Z0-9_]*/uy;
var reTrivia = /[ \n\r\t]+/;
function tokenize(source) {
  const tokens = [];
  const length = source.length;
  let pos = 0;
  let byte;
  let match;
  let token;
  let newPos;
  while (pos < length) {
    byte = source.charCodeAt(pos);
    switch (byte) {
      case 42:
        tokens.push({ kind: Tokens.ASTERISK, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 64:
        tokens.push({ kind: Tokens.AT, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 58:
        tokens.push({ kind: Tokens.COLON, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 44:
        tokens.push({ kind: Tokens.COMMA, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 36:
        tokens.push({ kind: Tokens.DOLLAR, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 40:
        tokens.push({ kind: Tokens.LEFT_PAREN, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 91:
        tokens.push({ kind: Tokens.LEFT_BRACKET, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 41:
        tokens.push({ kind: Tokens.RIGHT_PAREN, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 93:
        tokens.push({ kind: Tokens.RIGHT_BRACKET, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 63:
        tokens.push({ kind: Tokens.QUESTION, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 35:
        tokens.push({ kind: Tokens.HASH, start: pos, end: pos + 1 });
        pos += 1;
        break;
      case 38:
        if (source.charCodeAt(pos + 1) == 38) {
          tokens.push({ kind: Tokens.AND, start: pos, end: pos + 2 });
          pos += 2;
        } else {
          throw new JSONPathSyntaxError("unexpected '&', did you mean '&&'?", { kind: Tokens.ERROR, start: pos, end: pos + 1 }, source);
        }
        break;
      case 124:
        if (source.charCodeAt(pos + 1) == 124) {
          tokens.push({ kind: Tokens.OR, start: pos, end: pos + 2 });
          pos += 2;
        } else {
          throw new JSONPathSyntaxError("unexpected '|', did you mean '||'?", { kind: Tokens.ERROR, start: pos, end: pos + 1 }, source);
        }
        break;
      case 46:
        if (source.charCodeAt(pos + 1) == 46) {
          tokens.push({ kind: Tokens.DOUBLE_DOT, start: pos, end: pos + 2 });
          pos += 2;
        } else {
          tokens.push({ kind: Tokens.DOT, start: pos, end: pos + 1 });
          pos += 1;
        }
        break;
      case 61:
        if (source.charCodeAt(pos + 1) == 61) {
          tokens.push({ kind: Tokens.EQ, start: pos, end: pos + 2 });
          pos += 2;
        } else {
          throw new JSONPathSyntaxError("unexpected '=', did you mean '=='?", { kind: Tokens.ERROR, start: pos, end: pos + 1 }, source);
        }
        break;
      case 33:
        if (source.charCodeAt(pos + 1) == 61) {
          tokens.push({ kind: Tokens.NE, start: pos, end: pos + 2 });
          pos += 2;
        } else {
          tokens.push({ kind: Tokens.EXCLAMATION, start: pos, end: pos + 1 });
          pos += 1;
        }
        break;
      case 62:
        if (source.charCodeAt(pos + 1) == 61) {
          tokens.push({ kind: Tokens.GE, start: pos, end: pos + 2 });
          pos += 2;
        } else {
          tokens.push({ kind: Tokens.GT, start: pos, end: pos + 1 });
          pos += 1;
        }
        break;
      case 60:
        if (source.charCodeAt(pos + 1) == 61) {
          tokens.push({ kind: Tokens.LE, start: pos, end: pos + 2 });
          pos += 2;
        } else {
          tokens.push({ kind: Tokens.LT, start: pos, end: pos + 1 });
          pos += 1;
        }
        break;
      case 126:
        if (source.charCodeAt(pos + 1) == 63) {
          tokens.push({
            kind: Tokens.TILDE_QUESTION,
            start: pos,
            end: pos + 2
          });
          pos += 2;
        } else {
          tokens.push({ kind: Tokens.TILDE, start: pos, end: pos + 1 });
          pos += 1;
        }
        break;
      case 39:
        [token, newPos] = scanStringLiteral(source, pos + 1, 39, 34, Tokens.SINGLE_QUOTED_STRING, Tokens.SINGLE_QUOTED_ESC_STRING);
        tokens.push(token);
        pos = newPos;
        break;
      case 34:
        [token, newPos] = scanStringLiteral(source, pos + 1, 34, 39, Tokens.DOUBLE_QUOTED_STRING, Tokens.DOUBLE_QUOTED_ESC_STRING);
        tokens.push(token);
        pos = newPos;
        break;
      default:
        if (isNameFirst(byte)) {
          match = scan(reName, source, pos);
          if (match) {
            tokens.push({
              kind: Tokens.WORD,
              start: pos,
              end: pos + match.length
            });
            pos += match.length;
            continue;
          }
        }
        if (isTrivia(byte)) {
          match = scan(reTrivia, source, pos);
          if (match) {
            tokens.push({
              kind: Tokens.TRIVIA,
              start: pos,
              end: pos + match.length
            });
            pos += match.length;
            continue;
          }
        }
        if (isNumber2(byte)) {
          match = scan(reFloat, source, pos);
          if (match) {
            tokens.push({
              kind: Tokens.FLOAT,
              start: pos,
              end: pos + match.length
            });
            pos += match.length;
            continue;
          }
          match = scan(reInteger, source, pos);
          if (match) {
            tokens.push({
              kind: Tokens.INTEGER,
              start: pos,
              end: pos + match.length
            });
            pos += match.length;
            continue;
          }
          match = scan(reInt, source, pos);
          if (match) {
            tokens.push({
              kind: Tokens.INT,
              start: pos,
              end: pos + match.length
            });
            pos += match.length;
            continue;
          }
        }
        throw new JSONPathSyntaxError("unexpected '" + String.fromCharCode(byte) + "'", { kind: Tokens.ERROR, start: pos, end: pos + 1 }, source);
    }
  }
  return tokens;
}
function scan(pattern, source, pos) {
  pattern.lastIndex = pos;
  const match = pattern.exec(source);
  return match ? match[0] : undefined;
}
function scanStringLiteral(source, pos, quote, otherQuote, kind, escKind) {
  const start = pos;
  const length = source.length;
  let byte;
  while (pos < length) {
    byte = source.charCodeAt(pos);
    switch (byte) {
      case quote:
        return [{ kind, start, end: pos }, pos + 1];
      case 92:
        if (source.charCodeAt(pos + 1) === otherQuote || Number.isNaN(source.charCodeAt(pos + 1))) {
          throw new JSONPathSyntaxError("invalid escape sequence", {
            kind: Tokens.ERROR,
            start: pos,
            end: pos + 1
          }, source);
        }
        pos += 2;
        kind = escKind;
        break;
      default:
        if (byte <= 31) {
          throw new JSONPathSyntaxError("invalid character 0x" + byte.toString(16), {
            kind: Tokens.ERROR,
            start: pos,
            end: pos + 1
          }, source);
        }
        pos += 1;
    }
  }
  throw new JSONPathSyntaxError("unclosed string literal", {
    kind: Tokens.ERROR,
    start,
    end: pos
  }, source);
}
function isNumber2(byte) {
  return byte == 45 || byte >= 48 && byte <= 57;
}
function isNameFirst(byte) {
  return byte >= 65 && byte <= 90 || byte >= 97 && byte <= 122 || byte == 95 || byte >= 128 && byte <= 1114111;
}
function isTrivia(byte) {
  return byte === 32 || byte === 9 || byte === 10 || byte === 13;
}

class Parser {
  env;
  source;
  tokens;
  length;
  pos;
  depth;
  maxDepth;
  strict;
  eoi;
  constructor(env, source, tokens) {
    this.env = env;
    this.source = source;
    this.tokens = tokens;
    this.length = source.length;
    this.pos = 0;
    this.depth = 0;
    this.maxDepth = env.maxExpressionDepth;
    this.strict = env.strict;
    this.eoi = { kind: Tokens.EOI, start: this.length, end: this.length };
  }
  current() {
    return this.tokens[this.pos] || this.eoi;
  }
  kind() {
    return (this.tokens[this.pos] || this.eoi).kind;
  }
  value() {
    return getTokenValue(this.current(), this.source);
  }
  next() {
    const token = this.tokens[this.pos] || this.eoi;
    if (token) {
      this.pos += 1;
    }
    return token;
  }
  peek(n = 1) {
    return this.tokens[this.pos + n] || this.eoi;
  }
  eat(kind, message) {
    const token = this.tokens[this.pos] || this.eoi;
    if (token.kind !== kind) {
      const expected = REVERSE_T[kind];
      const got = REVERSE_T[token.kind];
      const literal = got.startsWith("'") ? "" : ` (${JSON.stringify(getTokenValue(token, this.source))})`;
      throw new JSONPathSyntaxError(message || `expected ${expected}, found ${got}${literal}`, token, this.source);
    }
    this.pos += 1;
    return token;
  }
  skip(kind) {
    if (this.kind() === kind) {
      this.pos += 1;
      return true;
    }
    return false;
  }
  tokenValue(token) {
    return getTokenValue(token, this.source);
  }
  validateFunctionSignature(token, name, args) {
    const func = this.env.functions[name];
    if (!func) {
      throw new JSONPathNameError(`unknown function '${name}'`, token, this.source);
    }
    const arity = func.argTypes.length;
    if (args.length !== arity) {
      throw new JSONPathTypeError(`${name}() takes ${arity} argument${arity === 1 ? "" : "s"} (${args.length} given)`, token, this.source);
    }
    for (let i = 0;i < arity; i++) {
      const arg = args[i];
      switch (func.argTypes[i]) {
        case VALUE_TYPE:
          if (!this.isValueTypeExpression(arg)) {
            throw new JSONPathTypeError(`${name}() argument ${i} must be a value type`, token, this.source);
          }
          break;
        case LOGICAL_TYPE:
          if (!(this.isQueryExpression(arg) || this.isInfixExpression(arg))) {
            throw new JSONPathTypeError(`${name}() argument ${i} must be a logical type`, token, this.source);
          }
          break;
        case NODES_TYPE:
          if (!(this.isQueryExpression(arg) || this.functionReturnType(arg) === NODES_TYPE)) {
            throw new JSONPathTypeError(`${name}() argument ${i} must be a nodes type`, token, this.source);
          }
          break;
      }
    }
  }
  raiseForDepth() {
    this.depth++;
    if (this.depth > this.maxDepth) {
      throw new JSONPathRecursionError("maximum recursion depth reached");
    }
  }
  raiseForNotCompared(token, expr) {
    if (this.isLiteralExpression(expr)) {
      throw new JSONPathTypeError("filter expression literals must be compared", token, this.source);
    }
    if (expr.kind !== FUNCTION_EXPRESSION) {
      return;
    }
    const name = expr.name;
    const func = this.env.functions[name];
    if (!func) {
      throw new JSONPathNameError(`unknown function '${name}'`, token, this.source);
    }
    if (func.returnType === VALUE_TYPE) {
      throw new JSONPathTypeError(`result of ${name}() must be compared`, token, this.source);
    }
  }
  raiseForNotComparable(token, expr) {
    if (this.isQueryExpression(expr)) {
      if (!this.isSingularQuery(expr)) {
        throw new JSONPathTypeError("non-singular query is not comparable", token, this.source);
      }
      return;
    }
    if (expr.kind === FUNCTION_EXPRESSION) {
      const name = expr.name;
      const func = this.env.functions[name];
      if (!func) {
        throw new JSONPathNameError(`unknown function '${name}'`, token, this.source);
      }
      if (func.returnType !== VALUE_TYPE) {
        throw new JSONPathTypeError(`result of ${name}() is not comparable`, token, this.source);
      }
      return;
    }
    if (expr.kind === CURRENT_KEY_EXPRESSION) {
      return;
    }
    if (!this.isLiteralExpression(expr)) {
      throw new JSONPathSyntaxError("expression is not comparable", token, this.source);
    }
  }
  parseInt(token) {
    const value = this.tokenValue(token);
    if (value.length > 1 && (value.startsWith("0") || value.startsWith("-0"))) {
      throw new JSONPathIndexError(`invalid index '${value}'`, token, this.source);
    }
    const n = Number(value);
    if (n < this.env.minIntIndex || n > this.env.maxIntIndex) {
      throw new JSONPathIndexError(`index out of range ${value}`, token, this.source);
    }
    return n;
  }
  isSingularQuery(query) {
    for (const { kind, selectors } of query.segments) {
      if (kind === DESCENDANT_SEGMENT) {
        return false;
      }
      if (selectors.length > 1) {
        return false;
      }
      const selector = selectors[0];
      if (selector && (selector.kind === NAME_SELECTOR || selector.kind === INDEX_SELECTOR) && selector.singularSafe) {
        continue;
      }
      return false;
    }
    return true;
  }
  isQueryExpression(expr) {
    switch (expr.kind) {
      case ABSOLUTE_QUERY_EXPRESSION:
      case RELATIVE_QUERY_EXPRESSION:
        return true;
      default:
        return false;
    }
  }
  isLiteralExpression(expr) {
    switch (expr.kind) {
      case NULL_EXPRESSION:
      case BOOL_EXPRESSION:
      case STRING_EXPRESSION:
      case NUMBER_EXPRESSION:
        return true;
      default:
        return false;
    }
  }
  isInfixExpression(expr) {
    switch (expr.kind) {
      case AND_EXPRESSION:
      case OR_EXPRESSION:
      case EQ_EXPRESSION:
      case NE_EXPRESSION:
      case GT_EXPRESSION:
      case GE_EXPRESSION:
      case LT_EXPRESSION:
      case LE_EXPRESSION:
        return true;
      default:
        return false;
    }
  }
  isValueTypeExpression(expr) {
    switch (expr.kind) {
      case NULL_EXPRESSION:
      case BOOL_EXPRESSION:
      case STRING_EXPRESSION:
      case NUMBER_EXPRESSION:
      case CURRENT_KEY_EXPRESSION:
        return true;
      case ABSOLUTE_QUERY_EXPRESSION:
      case RELATIVE_QUERY_EXPRESSION:
        return this.isSingularQuery(expr);
      default:
        return this.functionReturnType(expr) === VALUE_TYPE;
    }
  }
  functionReturnType(expr) {
    if (expr.kind === FUNCTION_EXPRESSION) {
      const func = this.env.functions[expr.name];
      if (func) {
        return func.returnType;
      }
    }
    return;
  }
  decodeStringLiteral(token) {
    const kind = token.kind;
    const value = this.tokenValue(token);
    if (kind === Tokens.SINGLE_QUOTED_STRING || kind === Tokens.DOUBLE_QUOTED_STRING) {
      return value;
    }
    if (kind === Tokens.SINGLE_QUOTED_ESC_STRING) {
      return this.unescape(token, value.replaceAll('"', "\\\"").replaceAll("\\'", "'"));
    }
    return this.unescape(token, value);
  }
  unescape(token, escaped) {
    const parts = escaped.split(/(\\u[0-9a-fA-F]{4}|\\.)/s).filter((p) => p.length > 0);
    const length = parts.length;
    let unescaped = "";
    let part;
    let nextPart;
    let pos = 0;
    let codePoint;
    let lowSurrogate;
    while (pos < length) {
      part = parts[pos];
      pos++;
      if (!part.startsWith("\\")) {
        unescaped += part;
        continue;
      }
      switch (part) {
        case "\\\"":
          unescaped += '"';
          break;
        case "\\\\":
          unescaped += "\\";
          break;
        case "\\/":
          unescaped += "/";
          break;
        case "\\b":
          unescaped += "\b";
          break;
        case "\\f":
          unescaped += "\f";
          break;
        case "\\n":
          unescaped += `
`;
          break;
        case "\\r":
          unescaped += "\r";
          break;
        case "\\t":
          unescaped += "\t";
          break;
        case "\\u":
          throw new JSONPathSyntaxError("invalid escape sequence", token, this.source);
        default:
          if (!part.startsWith("\\u")) {
            throw new JSONPathSyntaxError("invalid escape sequence", token, this.source);
          }
          codePoint = parseInt(part.slice(2), 16);
          if (this.isLowSurrogate(codePoint)) {
            throw new JSONPathSyntaxError("invalid escape sequence", token, this.source);
          }
          if (this.isHighSurrogate(codePoint)) {
            if (pos >= length) {
              throw new JSONPathSyntaxError("invalid escape sequence", token, this.source);
            }
            nextPart = parts[pos];
            pos++;
            if (!(nextPart.length == 6 && nextPart.startsWith("\\u"))) {
              throw new JSONPathSyntaxError("invalid escape sequence", token, this.source);
            }
            lowSurrogate = parseInt(nextPart.slice(2), 16);
            if (!this.isLowSurrogate(lowSurrogate)) {
              throw new JSONPathSyntaxError("invalid escape sequence", token, this.source);
            }
            unescaped += String.fromCharCode(codePoint, lowSurrogate);
          } else {
            unescaped += String.fromCharCode(codePoint);
          }
      }
    }
    return unescaped;
  }
  isHighSurrogate(codePoint) {
    return codePoint >= 55296 && codePoint <= 56319;
  }
  isLowSurrogate(codePoint) {
    return codePoint >= 56320 && codePoint <= 57343;
  }
  errorString(token) {
    const got = REVERSE_T[token.kind];
    const literal = got.startsWith("'") ? "" : ` (${JSON.stringify(getTokenValue(token, this.source))})`;
    return `${got}${literal}`;
  }
}
var PRECEDENCE_LOWEST2 = 1;
var PRECEDENCE_LOGICAL_OR2 = 4;
var PRECEDENCE_LOGICAL_AND2 = 5;
var PRECEDENCE_COMPARISON = 6;
var PRECEDENCE_PREFIX2 = 7;
var PRECEDENCES = new Map([
  [Tokens.AND, PRECEDENCE_LOGICAL_AND2],
  [Tokens.EQ, PRECEDENCE_COMPARISON],
  [Tokens.GE, PRECEDENCE_COMPARISON],
  [Tokens.GT, PRECEDENCE_COMPARISON],
  [Tokens.LE, PRECEDENCE_COMPARISON],
  [Tokens.LT, PRECEDENCE_COMPARISON],
  [Tokens.NE, PRECEDENCE_COMPARISON],
  [Tokens.EXCLAMATION, PRECEDENCE_PREFIX2],
  [Tokens.OR, PRECEDENCE_LOGICAL_OR2],
  [Tokens.RIGHT_PAREN, PRECEDENCE_LOWEST2]
]);
var INFIX_OPERATORS = new Map([
  [Tokens.AND, false],
  [Tokens.EQ, true],
  [Tokens.GE, true],
  [Tokens.GT, true],
  [Tokens.LE, true],
  [Tokens.LT, true],
  [Tokens.NE, true],
  [Tokens.OR, false]
]);
var PREFIX_KINDS = new Set([
  ABSOLUTE_QUERY_EXPRESSION,
  RELATIVE_QUERY_EXPRESSION,
  GROUP_EXPRESSION,
  FUNCTION_EXPRESSION
]);
var reInt2 = /^-?([1-9][0-9]*|0)([eE]\+?[0-9]+)?$/;
var reFloat2 = /^(-?([1-9][0-9]*|0)\.[0-9]+(?:[eE][+-]?[0-9]+)?|-?([1-9][0-9]*|0)[eE]-[0-9]+)$/;

class StandardParser extends Parser {
  parse() {
    this.eat(Tokens.DOLLAR);
    const segments = this.parseSegments();
    this.eat(Tokens.EOI);
    return segments;
  }
  parseSegments() {
    const segments = [];
    let token;
    let endToken;
    let selectors;
    this.raiseForDepth();
    for (;; ) {
      switch (this.kind()) {
        case Tokens.TRIVIA:
          this.pos += 1;
          if (this.kind() == Tokens.EOI) {
            throw new JSONPathSyntaxError("unexpected trailing whitespace", this.current(), this.source);
          }
          break;
        case Tokens.DOUBLE_DOT:
          token = this.next();
          [selectors, endToken] = this.parseDescendantSelectors();
          segments.push({ kind: DESCENDANT_SEGMENT, token: span(token, endToken), selectors });
          break;
        case Tokens.DOT:
          token = this.next();
          [selectors, endToken] = this.parseShorthandSelector();
          segments.push({ kind: CHILD_SEGMENT, token: span(token, endToken), selectors });
          break;
        case Tokens.LEFT_BRACKET:
          token = this.current();
          [selectors, endToken] = this.parseBracketedSelectors();
          segments.push({ kind: CHILD_SEGMENT, token: span(token, endToken), selectors });
          break;
        default:
          return segments;
      }
    }
  }
  parseDescendantSelectors() {
    switch (this.kind()) {
      case Tokens.WORD:
      case Tokens.ASTERISK:
      case Tokens.TILDE:
        return this.parseShorthandSelector();
      case Tokens.LEFT_BRACKET:
        return this.parseBracketedSelectors();
      default:
        throw new JSONPathSyntaxError("expected a selector", this.current(), this.source);
    }
  }
  parseShorthandSelector() {
    const token = this.next();
    switch (token.kind) {
      case Tokens.WORD:
        return [
          [{ kind: NAME_SELECTOR, token, value: this.tokenValue(token), singularSafe: true }],
          token
        ];
      case Tokens.ASTERISK:
        return [[{ kind: WILDCARD_SELECTOR, token }], token];
      case Tokens.TILDE:
        if (this.strict) {
          throw new JSONPathSyntaxError(`unexpected '~'`, token, this.source);
        }
        if (this.kind() === Tokens.WORD) {
          return [
            [{ kind: KEY_SELECTOR, token: this.current(), value: this.tokenValue(this.current()) }],
            this.next()
          ];
        }
        return [[{ kind: KEYS_SELECTOR, token }], token];
      default:
        throw new JSONPathSyntaxError(`expected a shorthand selector, found ${this.errorString(token)}`, token, this.source);
    }
  }
  parseBracketedSelectors() {
    const startToken = this.eat(Tokens.LEFT_BRACKET);
    const selectors = [];
    loop:
      for (;; ) {
        const ws = this.skip(Tokens.TRIVIA);
        switch (this.kind()) {
          case Tokens.RIGHT_BRACKET:
            break loop;
          case Tokens.INT:
            selectors.push(this.parseIndexOrSlice(ws));
            break;
          case Tokens.DOUBLE_QUOTED_STRING:
          case Tokens.DOUBLE_QUOTED_ESC_STRING:
          case Tokens.SINGLE_QUOTED_STRING:
          case Tokens.SINGLE_QUOTED_ESC_STRING:
            const nameToken = this.next();
            const singularSafe = !ws && this.kind() !== Tokens.TRIVIA;
            selectors.push({
              kind: NAME_SELECTOR,
              token: this.current(),
              value: this.decodeStringLiteral(nameToken),
              singularSafe
            });
            break;
          case Tokens.COLON:
            selectors.push(this.parseSliceSelector());
            break;
          case Tokens.ASTERISK:
            selectors.push({ kind: WILDCARD_SELECTOR, token: this.next() });
            break;
          case Tokens.QUESTION:
            selectors.push(this.parseFilterSelector());
            break;
          case Tokens.TILDE:
            const token = this.next();
            if (this.strict) {
              throw new JSONPathSyntaxError(`unexpected '~'`, token, this.source);
            }
            switch (this.kind()) {
              case Tokens.DOUBLE_QUOTED_STRING:
              case Tokens.DOUBLE_QUOTED_ESC_STRING:
              case Tokens.SINGLE_QUOTED_STRING:
              case Tokens.SINGLE_QUOTED_ESC_STRING:
                const quotedToken = this.next();
                selectors.push({
                  kind: KEY_SELECTOR,
                  token: span(token, quotedToken),
                  value: this.decodeStringLiteral(quotedToken)
                });
                break;
              default:
                selectors.push({ kind: KEYS_SELECTOR, token });
            }
            break;
          case Tokens.TILDE_QUESTION:
            if (this.strict) {
              throw new JSONPathSyntaxError(`unexpected '~'`, this.current(), this.source);
            }
            selectors.push(this.parseKeysFilterSelector());
            break;
          case Tokens.EOI:
            throw new JSONPathSyntaxError("unexpected end of query", this.current(), this.source);
          default:
            throw new JSONPathSyntaxError("unexpected token", this.current(), this.source);
        }
        this.skip(Tokens.TRIVIA);
        switch (this.kind()) {
          case Tokens.RIGHT_BRACKET:
            break loop;
          case Tokens.EOI:
            throw new JSONPathSyntaxError("unexpected end of query", this.current(), this.source);
          case Tokens.COMMA:
            this.pos++;
            this.skip(Tokens.TRIVIA);
            if (this.kind() == Tokens.RIGHT_BRACKET) {
              throw new JSONPathSyntaxError("unexpected trailing comma", this.current(), this.source);
            }
            break;
          default:
            throw new JSONPathSyntaxError("expected a comma or closing bracket", this.current(), this.source);
        }
      }
    this.skip(Tokens.TRIVIA);
    if (selectors.length === 0) {
      throw new JSONPathSyntaxError("empty bracketed segment", span(startToken, this.next()), this.source);
    }
    return [selectors, this.next()];
  }
  parseIndexOrSlice(leadingWhitespace) {
    const token = this.eat(Tokens.INT);
    const startIndex = this.parseInt(token);
    const ws = this.skip(Tokens.TRIVIA);
    if (this.kind() !== Tokens.COLON) {
      const singularSafe = !leadingWhitespace && !ws;
      return { kind: INDEX_SELECTOR, token, value: startIndex, singularSafe };
    }
    let end = undefined;
    let step = undefined;
    let endToken = this.eat(Tokens.COLON);
    this.skip(Tokens.TRIVIA);
    if (this.kind() == Tokens.INT) {
      endToken = this.next();
      end = this.parseInt(endToken);
      this.skip(Tokens.TRIVIA);
    }
    if (this.kind() == Tokens.COLON) {
      endToken = this.next();
      this.skip(Tokens.TRIVIA);
      if (this.kind() == Tokens.INT) {
        endToken = this.next();
        step = this.parseInt(endToken);
      }
    }
    return { kind: SLICE_SELECTOR, token: span(token, endToken), start: startIndex, end, step };
  }
  parseSliceSelector() {
    const token = this.eat(Tokens.COLON);
    let endToken = token;
    this.skip(Tokens.TRIVIA);
    let end = undefined;
    let step = undefined;
    if (this.kind() == Tokens.INT) {
      endToken = this.next();
      end = this.parseInt(endToken);
      this.skip(Tokens.TRIVIA);
    }
    if (this.kind() == Tokens.COLON) {
      endToken = this.next();
      this.skip(Tokens.TRIVIA);
      if (this.kind() == Tokens.INT) {
        endToken = this.next();
        step = this.parseInt(endToken);
      }
    }
    return { kind: SLICE_SELECTOR, token: span(token, endToken), start: undefined, end, step };
  }
  parseFilterSelector() {
    const token = this.eat(Tokens.QUESTION);
    const expr = this.parseFilterExpression();
    this.raiseForNotCompared(expr.token, expr);
    return { kind: FILTER_SELECTOR, token: span(token, expr.token), expression: expr };
  }
  parseKeysFilterSelector() {
    const token = this.eat(Tokens.TILDE_QUESTION);
    const expr = this.parseFilterExpression();
    this.raiseForNotCompared(expr.token, expr);
    return { kind: KEYS_FILTER_SELECTOR, token: span(token, expr.token), expression: expr };
  }
  parseFilterExpression(precedence = PRECEDENCE_LOWEST2) {
    this.raiseForDepth();
    let left = this.parsePrimary();
    let kind;
    for (;; ) {
      this.skip(Tokens.TRIVIA);
      kind = this.kind();
      if (!INFIX_OPERATORS.has(kind) || (PRECEDENCES.get(kind) || PRECEDENCE_LOWEST2) < precedence) {
        return left;
      }
      left = this.parseInfixExpression(left, kind);
    }
  }
  parsePrimary() {
    this.skip(Tokens.TRIVIA);
    switch (this.kind()) {
      case Tokens.DOUBLE_QUOTED_STRING:
      case Tokens.DOUBLE_QUOTED_ESC_STRING:
      case Tokens.SINGLE_QUOTED_STRING:
      case Tokens.SINGLE_QUOTED_ESC_STRING:
        return {
          kind: STRING_EXPRESSION,
          token: this.current(),
          value: this.decodeStringLiteral(this.next())
        };
      case Tokens.WORD:
        switch (this.value()) {
          case "null":
            return { kind: NULL_EXPRESSION, token: this.next() };
          case "true":
            return { kind: BOOL_EXPRESSION, token: this.next(), value: true };
          case "false":
            return { kind: BOOL_EXPRESSION, token: this.next(), value: false };
          default:
            return this.parseFunctionExpression();
        }
      case Tokens.LEFT_PAREN:
        return this.parseGroupedExpression();
      case Tokens.FLOAT:
        return this.parseFloatLiteral();
      case Tokens.INT:
      case Tokens.INTEGER:
        return this.parseIntegerLiteral();
      case Tokens.DOLLAR:
        return this.parseAbsoluteQuery();
      case Tokens.AT:
        return this.parseRelativeQuery();
      case Tokens.EXCLAMATION:
        return this.parsePrefixExpression();
      case Tokens.HASH:
        if (this.strict) {
          throw new JSONPathSyntaxError("unexpected '#'", this.current(), this.source);
        }
        return { kind: CURRENT_KEY_EXPRESSION, token: this.next() };
      default:
        throw new JSONPathSyntaxError(`unexpected '${REVERSE_T[this.kind()]}' (${this.value()})`, this.current(), this.source);
    }
  }
  parseInfixExpression(left, kind) {
    const opToken = this.next();
    const right = this.parseFilterExpression(PRECEDENCES.get(kind) || PRECEDENCE_LOWEST2);
    const spanToken = span(left.token, right.token);
    if (INFIX_OPERATORS.get(kind)) {
      this.raiseForNotComparable(spanToken, left);
      this.raiseForNotComparable(spanToken, right);
      switch (kind) {
        case Tokens.EQ:
          return { kind: EQ_EXPRESSION, token: spanToken, left, right };
        case Tokens.NE:
          return { kind: NE_EXPRESSION, token: spanToken, left, right };
        case Tokens.LT:
          return { kind: LT_EXPRESSION, token: spanToken, left, right };
        case Tokens.LE:
          return { kind: LE_EXPRESSION, token: spanToken, left, right };
        case Tokens.GT:
          return { kind: GT_EXPRESSION, token: spanToken, left, right };
        case Tokens.GE:
          return { kind: GE_EXPRESSION, token: spanToken, left, right };
        default:
          throw new JSONPathSyntaxError(`unknown infix operator ${this.tokenValue(opToken)}`, opToken, this.source);
      }
    }
    this.raiseForNotCompared(spanToken, left);
    this.raiseForNotCompared(spanToken, right);
    switch (kind) {
      case Tokens.AND:
        return { kind: AND_EXPRESSION, token: spanToken, left, right };
      case Tokens.OR:
        return { kind: OR_EXPRESSION, token: spanToken, left, right };
      default:
        throw new JSONPathSyntaxError(`unknown infix operator ${this.tokenValue(opToken)}`, opToken, this.source);
    }
  }
  parsePrefixExpression() {
    const token = this.eat(Tokens.EXCLAMATION);
    const expr = this.parseFilterExpression(PRECEDENCE_PREFIX2);
    this.raiseForNotCompared(expr.token, expr);
    if (!PREFIX_KINDS.has(expr.kind)) {
      throw new JSONPathSyntaxError("logical not op must be followed by a query, function or group expression", token, this.source);
    }
    return { kind: NOT_EXPRESSION, token: span(token, expr.token), right: expr };
  }
  parseGroupedExpression() {
    const token = this.eat(Tokens.LEFT_PAREN);
    if (this.kind() === Tokens.RIGHT_PAREN) {
      throw new JSONPathSyntaxError("empty paren expression", this.current(), this.source);
    }
    const expr = this.parseFilterExpression(PRECEDENCE_LOWEST2);
    this.skip(Tokens.TRIVIA);
    if (this.kind() == Tokens.EOI) {
      throw new JSONPathSyntaxError("unbalanced brackets", this.current(), this.source);
    }
    this.eat(Tokens.RIGHT_PAREN, "unbalanced brackets");
    return { kind: GROUP_EXPRESSION, token, expr };
  }
  parseFunctionExpression() {
    const nameToken = this.next();
    const name = this.tokenValue(nameToken);
    const args = [];
    this.eat(Tokens.LEFT_PAREN);
    while (this.kind() !== Tokens.RIGHT_PAREN) {
      args.push(this.parseFilterExpression(PRECEDENCE_LOWEST2));
      this.skip(Tokens.TRIVIA);
      if (this.kind() !== Tokens.RIGHT_PAREN) {
        this.skip(Tokens.TRIVIA);
        this.eat(Tokens.COMMA, "unbalanced brackets or missing comma");
      }
    }
    this.skip(Tokens.TRIVIA);
    this.eat(Tokens.RIGHT_PAREN);
    this.validateFunctionSignature(nameToken, name, args);
    const endToken = args[args.length - 1];
    return {
      kind: FUNCTION_EXPRESSION,
      token: span(nameToken, endToken.token),
      name,
      arguments: args
    };
  }
  parseIntegerLiteral() {
    const token = this.next();
    const value = this.tokenValue(token);
    if (!value.match(reInt2)) {
      throw new JSONPathSyntaxError(`invalid integer '${value}'`, token, this.source);
    }
    const n = Number(value);
    if (isNaN(n)) {
      throw new JSONPathSyntaxError(`invalid integer '${value}'`, token, this.source);
    }
    return { kind: NUMBER_EXPRESSION, token, value: n };
  }
  parseFloatLiteral() {
    const token = this.next();
    const value = this.tokenValue(token);
    if (!value.match(reFloat2)) {
      throw new JSONPathSyntaxError(`invalid float '${value}'`, token, this.source);
    }
    const n = Number(value);
    if (isNaN(n)) {
      throw new JSONPathSyntaxError(`invalid float '${value}'`, token, this.source);
    }
    return { kind: NUMBER_EXPRESSION, token, value: n };
  }
  parseAbsoluteQuery() {
    const identToken = this.next();
    const segments = this.parseSegments();
    const token = segments.length > 0 ? span(identToken, segments[segments.length - 1].token) : identToken;
    return { kind: ABSOLUTE_QUERY_EXPRESSION, token, segments };
  }
  parseRelativeQuery() {
    const identToken = this.next();
    const segments = this.parseSegments();
    const token = segments.length > 0 ? span(identToken, segments[segments.length - 1].token) : identToken;
    return { kind: RELATIVE_QUERY_EXPRESSION, token, segments };
  }
}
function deepEquals(a, b) {
  if (a === b) {
    return true;
  }
  if (Array.isArray(a)) {
    if (Array.isArray(b)) {
      if (a.length !== b.length) {
        return false;
      }
      for (let i = 0;i < a.length; i++) {
        if (!deepEquals(a[i], b[i])) {
          return false;
        }
      }
      return true;
    }
    return false;
  }
  if (isPlainObject2(a) && isPlainObject2(b)) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) {
      return false;
    }
    for (const key of keysA) {
      if (!deepEquals(a[key], b[key])) {
        return false;
      }
    }
    return true;
  }
  return false;
}

class Resolver2 {
  isTruthy(value) {
    if (value instanceof NodeList || value instanceof BasicNodeList) {
      return value.length > 0;
    }
    if (value === Nothing) {
      return false;
    }
    return !(typeof value === "boolean" && !value);
  }
  eq(left, right) {
    if (left instanceof NodeList) {
      switch (left.length) {
        case 0:
          left = Nothing;
          break;
        case 1:
          left = left.nodes[0].value;
          break;
        default:
          return false;
      }
    } else if (left instanceof BasicNodeList) {
      switch (left.length) {
        case 0:
          left = Nothing;
          break;
        case 1:
          left = left.nodes[0];
          break;
        default:
          return false;
      }
    }
    if (right instanceof NodeList) {
      switch (right.length) {
        case 0:
          right = Nothing;
          break;
        case 1:
          right = right.nodes[0].value;
          break;
        default:
          return false;
      }
    } else if (right instanceof BasicNodeList) {
      switch (right.length) {
        case 0:
          right = Nothing;
          break;
        case 1:
          right = right.nodes[0];
          break;
        default:
          return false;
      }
    }
    if (left === Nothing && right === Nothing) {
      return true;
    }
    return deepEquals(left, right);
  }
  lt(left, right) {
    if (left instanceof NodeList) {
      switch (left.length) {
        case 1:
          left = left.nodes[0].value;
          break;
        default:
          return false;
      }
    } else if (left instanceof BasicNodeList) {
      switch (left.length) {
        case 1:
          left = left.nodes[0];
          break;
        default:
          return false;
      }
    }
    if (right instanceof NodeList) {
      switch (right.length) {
        case 1:
          right = right.nodes[0].value;
          break;
        default:
          return false;
      }
    } else if (right instanceof BasicNodeList) {
      switch (right.length) {
        case 1:
          right = right.nodes[0];
          break;
        default:
          return false;
      }
    }
    if (isString(left) && isString(right)) {
      return this.compareByCodePoint(left, right) < 0;
    }
    if (isNumber(left) && isNumber(right)) {
      return left < right;
    }
    return false;
  }
  compareByCodePoint(left, right) {
    const itLeft = left[Symbol.iterator]();
    const itRight = right[Symbol.iterator]();
    while (true) {
      const a = itLeft.next();
      const b = itRight.next();
      if (a.done && b.done)
        return 0;
      if (a.done)
        return -1;
      if (b.done)
        return 1;
      const codePointA = a.value.codePointAt(0);
      const codePointB = b.value.codePointAt(0);
      if (codePointA !== undefined && codePointB !== undefined && codePointA !== codePointB) {
        return codePointA - codePointB;
      }
    }
  }
}

class BasicResolver extends Resolver2 {
  env;
  root;
  constructor(env, root) {
    super();
    this.env = env;
    this.root = root;
  }
  resolve(segments) {
    let nodes = [this.root];
    for (const segment of segments) {
      nodes = this.resolveSegment(segment, nodes);
    }
    return nodes;
  }
  resolveIter(segments) {
    let nodes = [this.root][Symbol.iterator]();
    for (const segment of segments) {
      nodes = this.resolveSegmentIter(segment, nodes);
    }
    return nodes;
  }
  resolveSegment(segment, nodes) {
    const result = [];
    switch (segment.kind) {
      case CHILD_SEGMENT:
        for (const node of nodes) {
          for (const selector of segment.selectors) {
            for (const newNode of this.resolveSelector(selector, node)) {
              result.push(newNode);
            }
          }
        }
        break;
      case DESCENDANT_SEGMENT:
        for (const node of nodes) {
          for (const descendant of this.visit(node)) {
            for (const selector of segment.selectors) {
              for (const newNode of this.resolveSelector(selector, descendant)) {
                result.push(newNode);
              }
            }
          }
        }
    }
    return result;
  }
  *resolveSegmentIter(segment, nodes) {
    switch (segment.kind) {
      case CHILD_SEGMENT:
        for (const node of nodes) {
          for (const selector of segment.selectors) {
            for (const newNode of this.resolveSelectorIter(selector, node)) {
              yield newNode;
            }
          }
        }
        break;
      case DESCENDANT_SEGMENT:
        for (const node of nodes) {
          for (const descendant of this.visit(node)) {
            for (const selector of segment.selectors) {
              for (const newNode of this.resolveSelectorIter(selector, descendant)) {
                yield newNode;
              }
            }
          }
        }
    }
  }
  resolveSelector(selector, value) {
    const result = [];
    switch (selector.kind) {
      case NAME_SELECTOR:
        if (hasStringKey(value, selector.value)) {
          result.push(value[selector.value]);
        }
        break;
      case INDEX_SELECTOR:
        if (isArray(value)) {
          const normIndex = this.normalizeIndex(selector.value, value.length);
          if (normIndex in value) {
            result.push(value[normIndex]);
          }
        }
        break;
      case SLICE_SELECTOR:
        if (isArray(value) && selector.step !== 0) {
          for (const [_i, e] of this.slice(value, selector.start, selector.end, selector.step)) {
            result.push(e);
          }
        }
        break;
      case WILDCARD_SELECTOR:
        if (isArray(value)) {
          for (let i = 0;i < value.length; i++) {
            result.push(value[i]);
          }
        } else if (isPlainObject2(value)) {
          for (const v of Object.values(value)) {
            result.push(v);
          }
        }
        break;
      case FILTER_SELECTOR:
        if (isArray(value)) {
          for (let i = 0;i < value.length; i++) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, i, value[i], false))) {
              result.push(value[i]);
            }
          }
        } else if (isPlainObject2(value)) {
          for (const [k, v] of Object.entries(value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, k, v, false))) {
              result.push(v);
            }
          }
        }
        break;
      case KEY_SELECTOR:
        if (hasStringKey(value, selector.value)) {
          result.push(selector.value);
        }
        break;
      case KEYS_SELECTOR:
        if (isPlainObject2(value)) {
          for (const k of Object.keys(value)) {
            result.push(k);
          }
        }
        break;
      case KEYS_FILTER_SELECTOR:
        if (isPlainObject2(value)) {
          for (const [k, v] of Object.entries(value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, k, v, false))) {
              result.push(k);
            }
          }
        }
    }
    return result;
  }
  *resolveSelectorIter(selector, value) {
    switch (selector.kind) {
      case NAME_SELECTOR:
        if (hasStringKey(value, selector.value)) {
          yield value[selector.value];
        }
        break;
      case INDEX_SELECTOR:
        if (isArray(value)) {
          const normIndex = this.normalizeIndex(selector.value, value.length);
          if (normIndex in value) {
            yield value[normIndex];
          }
        }
        break;
      case SLICE_SELECTOR:
        if (isArray(value) && selector.step !== 0) {
          for (const [_i, v] of this.slice(value, selector.start, selector.end, selector.step)) {
            yield v;
          }
        }
        break;
      case WILDCARD_SELECTOR:
        if (isArray(value)) {
          for (let i = 0;i < value.length; i++) {
            yield value[i];
          }
        } else if (isPlainObject2(value)) {
          for (const v of Object.values(value)) {
            yield v;
          }
        }
        break;
      case FILTER_SELECTOR:
        if (isArray(value)) {
          for (let i = 0;i < value.length; i++) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, i, value[i], false))) {
              yield value[i];
            }
          }
        } else if (isPlainObject2(value)) {
          for (const [k, v] of Object.entries(value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, k, v, false))) {
              yield v;
            }
          }
        }
        break;
      case KEY_SELECTOR:
        if (hasStringKey(value, selector.value)) {
          yield selector.value;
        }
        break;
      case KEYS_SELECTOR:
        if (isPlainObject2(value)) {
          for (const [k, _v] of Object.entries(value)) {
            yield k;
          }
        }
        break;
      case KEYS_FILTER_SELECTOR:
        if (isPlainObject2(value)) {
          for (const [k, v] of Object.entries(value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, k, v, false))) {
              yield k;
            }
          }
        }
    }
  }
  evaluateExpression(expr, currentKey, currentValue, lazy) {
    let left;
    let right;
    switch (expr.kind) {
      case NULL_EXPRESSION:
        return null;
      case BOOL_EXPRESSION:
      case STRING_EXPRESSION:
      case NUMBER_EXPRESSION:
        return expr.value;
      case NOT_EXPRESSION:
        return !this.isTruthy(this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case AND_EXPRESSION:
        return this.isTruthy(this.evaluateExpression(expr.left, currentKey, currentValue, lazy)) && this.isTruthy(this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case OR_EXPRESSION:
        return this.isTruthy(this.evaluateExpression(expr.left, currentKey, currentValue, lazy)) || this.isTruthy(this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case EQ_EXPRESSION:
        return this.eq(this.evaluateExpression(expr.left, currentKey, currentValue, lazy), this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case NE_EXPRESSION:
        return !this.eq(this.evaluateExpression(expr.left, currentKey, currentValue, lazy), this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case LT_EXPRESSION:
        return this.lt(this.evaluateExpression(expr.left, currentKey, currentValue, lazy), this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case LE_EXPRESSION:
        left = this.evaluateExpression(expr.left, currentKey, currentValue, lazy);
        right = this.evaluateExpression(expr.right, currentKey, currentValue, lazy);
        return this.lt(left, right) || this.eq(left, right);
      case GT_EXPRESSION:
        return this.lt(this.evaluateExpression(expr.right, currentKey, currentValue, lazy), this.evaluateExpression(expr.left, currentKey, currentValue, lazy));
      case GE_EXPRESSION:
        left = this.evaluateExpression(expr.left, currentKey, currentValue, lazy);
        right = this.evaluateExpression(expr.right, currentKey, currentValue, lazy);
        return this.lt(right, left) || this.eq(left, right);
      case GROUP_EXPRESSION:
        return this.evaluateExpression(expr.expr, currentKey, currentValue, lazy);
      case ABSOLUTE_QUERY_EXPRESSION:
        if (lazy) {
          return new BasicNodeList(Array.from(this.resolveIter(expr.segments)));
        }
        return new BasicNodeList(this.resolve(expr.segments));
      case RELATIVE_QUERY_EXPRESSION:
        const resolverClass = this.constructor;
        if (lazy) {
          return new BasicNodeList(Array.from(new resolverClass(this.env, currentValue).resolveIter(expr.segments)));
        }
        return new BasicNodeList(new resolverClass(this.env, currentValue).resolve(expr.segments));
      case FUNCTION_EXPRESSION:
        const func = this.env.functions[expr.name];
        const args = expr.arguments.map((arg) => {
          return this.evaluateExpression(arg, currentKey, currentValue, lazy);
        });
        let arg;
        for (let i = 0;i < args.length; i++) {
          arg = args[i];
          if (arg instanceof BasicNodeList && func?.argTypes[i] !== NODES_TYPE) {
            if (arg.length === 0) {
              args[i] = Nothing;
            } else if (arg.length == 1) {
              args[i] = arg.nodes[0];
            }
          }
        }
        return func?.call(...args);
      case CURRENT_KEY_EXPRESSION:
        return currentKey;
      default:
        throw new JSONPathError("unreachable");
    }
  }
  *visit(node, depth = 1) {
    if (depth >= this.env.maxRecursionDepth) {
      throw new JSONPathRecursionError("recursion limit reached");
    }
    yield node;
    if (isArray(node)) {
      for (let i = 0;i < node.length; i++) {
        const value = node[i];
        if (isArray(value) || isPlainObject2(value)) {
          yield* this.visit(value, depth + 1);
        }
      }
    } else if (isPlainObject2(node)) {
      for (const [_key, value] of Object.entries(node)) {
        if (isArray(value) || isPlainObject2(value)) {
          yield* this.visit(value, depth + 1);
        }
      }
    }
  }
  normalizeIndex(index, length) {
    if (index < 0 && length >= Math.abs(index))
      return length + index;
    return index;
  }
  slice(arr, start, end, step) {
    const len = arr.length;
    step = step ?? 1;
    if (step === 0 || !len)
      return [];
    const result = [];
    let i;
    if (step > 0) {
      i = this.normalizeSliceIndex(start, 0, len, step);
      const normalizedEnd = this.normalizeSliceIndex(end, len, len, step);
      for (;i < normalizedEnd; i += step) {
        result.push([i, arr[i]]);
      }
    } else {
      i = this.normalizeSliceIndex(start, len - 1, len, step);
      const normalizedEnd = this.normalizeSliceIndex(end, -1, len, step);
      for (;i > normalizedEnd; i += step) {
        result.push([i, arr[i]]);
      }
    }
    return result;
  }
  normalizeSliceIndex(n, defaultValue, length, step) {
    if (n === undefined)
      return defaultValue;
    if (n < 0)
      return step < 0 ? Math.max(n + length, -1) : Math.max(n + length, 0);
    return step < 0 ? Math.min(n, length - 1) : Math.min(n, length);
  }
}

class StandardResolver extends Resolver2 {
  env;
  root;
  constructor(env, root) {
    super();
    this.env = env;
    this.root = root;
  }
  resolve(segments) {
    let nodes = [{ value: this.root, location: [], parent: undefined }];
    for (const segment of segments) {
      nodes = this.resolveSegment(segment, nodes);
    }
    return nodes;
  }
  resolveIter(segments) {
    let nodes = [
      { value: this.root, location: [], parent: undefined }
    ][Symbol.iterator]();
    for (const segment of segments) {
      nodes = this.resolveSegmentIter(segment, nodes);
    }
    return nodes;
  }
  resolveSegment(segment, nodes) {
    const result = [];
    switch (segment.kind) {
      case CHILD_SEGMENT:
        for (const node of nodes) {
          for (const selector of segment.selectors) {
            for (const newNode of this.resolveSelector(selector, node)) {
              result.push(newNode);
            }
          }
        }
        break;
      case DESCENDANT_SEGMENT:
        for (const node of nodes) {
          for (const descendant of this.visit(node)) {
            for (const selector of segment.selectors) {
              for (const newNode of this.resolveSelector(selector, descendant)) {
                result.push(newNode);
              }
            }
          }
        }
    }
    return result;
  }
  *resolveSegmentIter(segment, nodes) {
    switch (segment.kind) {
      case CHILD_SEGMENT:
        for (const node of nodes) {
          for (const selector of segment.selectors) {
            for (const newNode of this.resolveSelectorIter(selector, node)) {
              yield newNode;
            }
          }
        }
        break;
      case DESCENDANT_SEGMENT:
        for (const node of nodes) {
          for (const descendant of this.visit(node)) {
            for (const selector of segment.selectors) {
              for (const newNode of this.resolveSelectorIter(selector, descendant)) {
                yield newNode;
              }
            }
          }
        }
    }
  }
  resolveSelector(selector, node) {
    const result = [];
    switch (selector.kind) {
      case NAME_SELECTOR:
        if (hasStringKey(node.value, selector.value)) {
          result.push({
            value: node.value[selector.value],
            location: node.location.concat(selector.value),
            parent: node
          });
        }
        break;
      case INDEX_SELECTOR:
        if (isArray(node.value)) {
          const normIndex = this.normalizeIndex(selector.value, node.value.length);
          if (normIndex in node.value) {
            result.push({
              value: node.value[normIndex],
              location: node.location.concat(normIndex),
              parent: node
            });
          }
        }
        break;
      case SLICE_SELECTOR:
        if (isArray(node.value) && selector.step !== 0) {
          for (const [i, value] of this.slice(node.value, selector.start, selector.end, selector.step)) {
            result.push({
              value,
              location: node.location.concat(i),
              parent: node
            });
          }
        }
        break;
      case WILDCARD_SELECTOR:
        if (isArray(node.value)) {
          for (let i = 0;i < node.value.length; i++) {
            result.push({
              value: node.value[i],
              location: node.location.concat(i),
              parent: node
            });
          }
        } else if (isPlainObject2(node.value)) {
          for (const [key, value] of Object.entries(node.value)) {
            result.push({
              value,
              location: node.location.concat(key),
              parent: node
            });
          }
        }
        break;
      case FILTER_SELECTOR:
        if (isArray(node.value)) {
          for (let i = 0;i < node.value.length; i++) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, i, node.value[i], false))) {
              result.push({
                value: node.value[i],
                location: node.location.concat(i),
                parent: node
              });
            }
          }
        } else if (isPlainObject2(node.value)) {
          for (const [key, value] of Object.entries(node.value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, key, value, false))) {
              result.push({
                value,
                location: node.location.concat(key),
                parent: node
              });
            }
          }
        }
        break;
      case KEY_SELECTOR:
        if (hasStringKey(node.value, selector.value)) {
          result.push({
            value: selector.value,
            location: node.location.concat("~" + selector.value),
            parent: node
          });
        }
        break;
      case KEYS_SELECTOR:
        if (isPlainObject2(node.value)) {
          for (const key of Object.keys(node.value)) {
            result.push({
              value: key,
              location: node.location.concat("~" + key),
              parent: node
            });
          }
        }
        break;
      case KEYS_FILTER_SELECTOR:
        if (isPlainObject2(node.value)) {
          for (const [key, value] of Object.entries(node.value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, key, value, false))) {
              result.push({
                value: key,
                location: node.location.concat("~" + key),
                parent: node
              });
            }
          }
        }
    }
    return result;
  }
  *resolveSelectorIter(selector, node) {
    switch (selector.kind) {
      case NAME_SELECTOR:
        if (hasStringKey(node.value, selector.value)) {
          yield {
            value: node.value[selector.value],
            location: node.location.concat(selector.value),
            parent: node
          };
        }
        break;
      case INDEX_SELECTOR:
        if (isArray(node.value)) {
          const normIndex = this.normalizeIndex(selector.value, node.value.length);
          if (normIndex in node.value) {
            yield {
              value: node.value[normIndex],
              location: node.location.concat(normIndex),
              parent: node
            };
          }
        }
        break;
      case SLICE_SELECTOR:
        if (isArray(node.value) && selector.step !== 0) {
          for (const [i, value] of this.slice(node.value, selector.start, selector.end, selector.step)) {
            yield {
              value,
              location: node.location.concat(i),
              parent: node
            };
          }
        }
        break;
      case WILDCARD_SELECTOR:
        if (isArray(node.value)) {
          for (let i = 0;i < node.value.length; i++) {
            yield {
              value: node.value[i],
              location: node.location.concat(i),
              parent: node
            };
          }
        } else if (isPlainObject2(node.value)) {
          for (const [key, value] of Object.entries(node.value)) {
            yield {
              value,
              location: node.location.concat(key),
              parent: node
            };
          }
        }
        break;
      case FILTER_SELECTOR:
        if (isArray(node.value)) {
          for (let i = 0;i < node.value.length; i++) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, i, node.value[i], true))) {
              yield {
                value: node.value[i],
                location: node.location.concat(i),
                parent: node
              };
            }
          }
        } else if (isPlainObject2(node.value)) {
          for (const [key, value] of Object.entries(node.value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, key, value, true))) {
              yield {
                value,
                location: node.location.concat(key),
                parent: node
              };
            }
          }
        }
        break;
      case KEY_SELECTOR:
        if (hasStringKey(node.value, selector.value)) {
          yield {
            value: selector.value,
            location: node.location.concat("~" + selector.value),
            parent: node
          };
        }
        break;
      case KEYS_SELECTOR:
        if (isPlainObject2(node.value)) {
          for (const key of Object.keys(node.value)) {
            yield {
              value: key,
              location: node.location.concat("~" + key),
              parent: node
            };
          }
        }
        break;
      case KEYS_FILTER_SELECTOR:
        if (isPlainObject2(node.value)) {
          for (const [key, value] of Object.entries(node.value)) {
            if (this.isTruthy(this.evaluateExpression(selector.expression, key, value, true))) {
              yield {
                value: key,
                location: node.location.concat("~" + key),
                parent: node
              };
            }
          }
        }
    }
  }
  evaluateExpression(expr, currentKey, currentValue, lazy) {
    let left;
    let right;
    switch (expr.kind) {
      case NULL_EXPRESSION:
        return null;
      case BOOL_EXPRESSION:
      case STRING_EXPRESSION:
      case NUMBER_EXPRESSION:
        return expr.value;
      case NOT_EXPRESSION:
        return !this.isTruthy(this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case AND_EXPRESSION:
        return this.isTruthy(this.evaluateExpression(expr.left, currentKey, currentValue, lazy)) && this.isTruthy(this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case OR_EXPRESSION:
        return this.isTruthy(this.evaluateExpression(expr.left, currentKey, currentValue, lazy)) || this.isTruthy(this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case EQ_EXPRESSION:
        return this.eq(this.evaluateExpression(expr.left, currentKey, currentValue, lazy), this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case NE_EXPRESSION:
        return !this.eq(this.evaluateExpression(expr.left, currentKey, currentValue, lazy), this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case LT_EXPRESSION:
        return this.lt(this.evaluateExpression(expr.left, currentKey, currentValue, lazy), this.evaluateExpression(expr.right, currentKey, currentValue, lazy));
      case LE_EXPRESSION:
        left = this.evaluateExpression(expr.left, currentKey, currentValue, lazy);
        right = this.evaluateExpression(expr.right, currentKey, currentValue, lazy);
        return this.lt(left, right) || this.eq(left, right);
      case GT_EXPRESSION:
        return this.lt(this.evaluateExpression(expr.right, currentKey, currentValue, lazy), this.evaluateExpression(expr.left, currentKey, currentValue, lazy));
      case GE_EXPRESSION:
        left = this.evaluateExpression(expr.left, currentKey, currentValue, lazy);
        right = this.evaluateExpression(expr.right, currentKey, currentValue, lazy);
        return this.lt(right, left) || this.eq(left, right);
      case GROUP_EXPRESSION:
        return this.evaluateExpression(expr.expr, currentKey, currentValue, lazy);
      case ABSOLUTE_QUERY_EXPRESSION:
        if (lazy) {
          return new NodeList(Array.from(this.resolveIter(expr.segments)));
        }
        return new NodeList(this.resolve(expr.segments));
      case RELATIVE_QUERY_EXPRESSION:
        const resolverClass = this.constructor;
        if (lazy) {
          return new NodeList(Array.from(new resolverClass(this.env, currentValue).resolveIter(expr.segments)));
        }
        return new NodeList(new resolverClass(this.env, currentValue).resolve(expr.segments));
      case FUNCTION_EXPRESSION:
        const func = this.env.functions[expr.name];
        const args = expr.arguments.map((arg) => {
          return this.evaluateExpression(arg, currentKey, currentValue, lazy);
        });
        let arg;
        for (let i = 0;i < args.length; i++) {
          arg = args[i];
          if (arg instanceof NodeList && func?.argTypes[i] !== NODES_TYPE) {
            if (arg.length === 0) {
              args[i] = Nothing;
            } else if (arg.length == 1) {
              args[i] = arg.nodes[0].value;
            }
          }
        }
        return func?.call(...args);
      case CURRENT_KEY_EXPRESSION:
        return currentKey;
      default:
        throw new JSONPathError("unreachable");
    }
  }
  *visit(node, depth = 1) {
    if (depth >= this.env.maxRecursionDepth) {
      throw new JSONPathRecursionError("recursion limit reached");
    }
    yield node;
    if (isArray(node.value)) {
      for (let i = 0;i < node.value.length; i++) {
        const value = node.value[i];
        if (isArray(value) || isPlainObject2(value)) {
          yield* this.visit({ value, location: node.location.concat(i), parent: node }, depth + 1);
        }
      }
    } else if (isPlainObject2(node.value)) {
      for (const [key, value] of Object.entries(node.value)) {
        if (isArray(value) || isPlainObject2(value)) {
          yield* this.visit({ value, location: node.location.concat(key), parent: node }, depth + 1);
        }
      }
    }
  }
  normalizeIndex(index, length) {
    if (index < 0 && length >= Math.abs(index))
      return length + index;
    return index;
  }
  slice(arr, start, end, step) {
    const len = arr.length;
    step = step ?? 1;
    if (step === 0 || !len)
      return [];
    const result = [];
    let i;
    if (step > 0) {
      i = this.normalizeSliceIndex(start, 0, len, step);
      const normalizedEnd = this.normalizeSliceIndex(end, len, len, step);
      for (;i < normalizedEnd; i += step) {
        result.push([i, arr[i]]);
      }
    } else {
      i = this.normalizeSliceIndex(start, len - 1, len, step);
      const normalizedEnd = this.normalizeSliceIndex(end, -1, len, step);
      for (;i > normalizedEnd; i += step) {
        result.push([i, arr[i]]);
      }
    }
    return result;
  }
  normalizeSliceIndex(n, defaultValue, length, step) {
    if (n === undefined)
      return defaultValue;
    if (n < 0)
      return step < 0 ? Math.max(n + length, -1) : Math.max(n + length, 0);
    return step < 0 ? Math.min(n, length - 1) : Math.min(n, length);
  }
}

class JSONPathQuery {
  environment;
  segments;
  constructor(environment, segments) {
    this.environment = environment;
    this.segments = segments;
  }
  find(data) {
    const nodes = new StandardResolver(this.environment, data).resolve(this.segments);
    return nodes.map((node) => new JSONPathNode(node));
  }
  *findIter(data) {
    const it = new StandardResolver(this.environment, data).resolveIter(this.segments);
    for (const node of it) {
      yield new JSONPathNode(node);
    }
  }
  query(data) {
    return this.find(data);
  }
  lazyQuery(data) {
    return this.findIter(data);
  }
  findAll(data) {
    return new BasicResolver(this.environment, data).resolve(this.segments);
  }
  findAllIter(data) {
    return new BasicResolver(this.environment, data).resolveIter(this.segments);
  }
  findOne(data) {
    const it = this.findIter(data);
    const rv = it.next();
    if (rv.done)
      return;
    return rv.value;
  }
  match(data) {
    return this.findOne(data);
  }
  test(data) {
    return this.findOne(data) !== undefined;
  }
  canonicalPath() {
    return canonicalPath(this.segments);
  }
  shorthandPath() {
    return shorthandPath(this.segments);
  }
}

class JSONPathEnvironment {
  strict;
  maxIntIndex;
  minIntIndex;
  maxExpressionDepth;
  maxRecursionDepth;
  parser;
  functions = /* @__PURE__ */ Object.create(null);
  constructor(options = {}) {
    this.strict = options.strict ?? true;
    this.maxIntIndex = options.maxIntIndex ?? Math.pow(2, 53) - 1;
    this.minIntIndex = options.maxIntIndex ?? -Math.pow(2, 53) + 1;
    this.maxExpressionDepth = options.maxExpressionDepth ?? 30;
    this.maxRecursionDepth = options.maxRecursionDepth ?? 100;
    this.parser = options.parser ?? StandardParser;
    this.setupFilterFunctions();
  }
  compile(expression) {
    return new JSONPathQuery(this, new this.parser(this, expression, tokenize(expression)).parse());
  }
  find(expression, data) {
    return this.compile(expression).find(data);
  }
  findIter(expression, data) {
    return this.compile(expression).findIter(data);
  }
  query(expression, data) {
    return this.compile(expression).query(data);
  }
  lazyQuery(expression, data) {
    return this.compile(expression).lazyQuery(data);
  }
  findAll(expression, data) {
    return this.compile(expression).findAll(data);
  }
  findAllIter(expression, data) {
    return this.compile(expression).findAllIter(data);
  }
  findOne(expression, data) {
    return this.compile(expression).findOne(data);
  }
  match(expression, data) {
    return this.compile(expression).match(data);
  }
  test(expression, data) {
    return this.compile(expression).test(data);
  }
  setupFilterFunctions() {
    this.functions["count"] = new Count;
    this.functions["length"] = new Length;
    this.functions["match"] = new Match;
    this.functions["search"] = new Search;
    this.functions["value"] = new Value;
  }
}
var DEFAULT_ENVIRONMENT = new JSONPathEnvironment;
function compile2(expression) {
  return DEFAULT_ENVIRONMENT.compile(expression);
}
function find(expression, data) {
  return DEFAULT_ENVIRONMENT.find(expression, data);
}
function findIter(expression, data) {
  return DEFAULT_ENVIRONMENT.findIter(expression, data);
}
function query(expression, data) {
  return DEFAULT_ENVIRONMENT.query(expression, data);
}
function lazyQuery(expression, data) {
  return DEFAULT_ENVIRONMENT.lazyQuery(expression, data);
}
function findAll(expression, data) {
  return DEFAULT_ENVIRONMENT.findAll(expression, data);
}
function findAllIter(expression, data) {
  return DEFAULT_ENVIRONMENT.findAllIter(expression, data);
}
function findOne(expression, data) {
  return DEFAULT_ENVIRONMENT.findOne(expression, data);
}
function match(expression, data) {
  return DEFAULT_ENVIRONMENT.match(expression, data);
}
function test(expression, data) {
  return DEFAULT_ENVIRONMENT.test(expression, data);
}

class JSONPatchError extends Error {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPatchError";
  }
}

class JSONPatchTestFailure extends JSONPatchError {
  message;
  constructor(message) {
    super(message);
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = "JSONPatchTestFailure";
  }
}

class OpAdd {
  path;
  value;
  name = "add";
  constructor(path, value) {
    this.path = path;
    this.value = value;
  }
  apply(value, index) {
    return add(value, this.path, this.value, this.name, index);
  }
  toObject() {
    return { op: this.name, path: this.path.toString(), value: this.value };
  }
}

class OpRemove {
  path;
  name = "remove";
  constructor(path) {
    this.path = path;
  }
  apply(value, index) {
    remove(value, this.path, this.name, index);
    return value;
  }
  toObject() {
    return { op: this.name, path: this.path.toString() };
  }
}

class OpReplace {
  path;
  value;
  name = "replace";
  constructor(path, value) {
    this.path = path;
    this.value = value;
  }
  apply(value, index) {
    const [parent, obj] = this.path.resolveWithParent(value);
    if (parent === UNDEFINED) {
      return this.value;
    }
    const target = this.path.tokens.at(-1);
    if (target === undefined) {
      throw new JSONPatchError(`unexpected operation on 'undefined' (${this.name}:${index})`);
    }
    if (isArray(parent)) {
      if (obj === UNDEFINED) {
        throw new JSONPatchError(`can't replace nonexistent item (${this.name}:${index})`);
      }
      parent.splice(Number(target), 1, this.value);
      return value;
    }
    if (isPlainObject2(parent)) {
      if (obj === UNDEFINED) {
        throw new JSONPatchError(`can't replace nonexistent property (${this.name}:${index})`);
      }
      parent[target] = this.value;
      return value;
    }
    throw new JSONPatchError(`unexpected operation on '${typeof parent}' (${this.name}:${index})`);
  }
  toObject() {
    return { op: this.name, path: this.path.toString(), value: this.value };
  }
}

class OpMove {
  from;
  path;
  name = "move";
  constructor(from, path) {
    this.from = from;
    this.path = path;
  }
  apply(value, index) {
    if (this.path.isRelativeTo(this.from)) {
      throw new JSONPatchError(`can't move object to one of its own children (${this.name}:${index})`);
    }
    const obj = remove(value, this.from, this.name, index);
    return add(value, this.path, obj, this.name, index);
  }
  toObject() {
    return {
      op: this.name,
      from: this.from.toString(),
      path: this.path.toString()
    };
  }
}

class OpCopy {
  from;
  path;
  name = "copy";
  constructor(from, path) {
    this.from = from;
    this.path = path;
  }
  apply(value, index) {
    const [_, sourceObj] = this.from.resolveWithParent(value);
    if (sourceObj === UNDEFINED) {
      throw new JSONPatchError(`source object does not exist (${this.name}:${index})`);
    }
    return add(value, this.path, this.deepCopy(sourceObj), this.name, index);
  }
  toObject() {
    return {
      op: this.name,
      from: this.from.toString(),
      path: this.path.toString()
    };
  }
  deepCopy(value) {
    return JSON.parse(JSON.stringify(value));
  }
}

class OpTest {
  path;
  value;
  name = "test";
  constructor(path, value) {
    this.path = path;
    this.value = value;
  }
  apply(value, index) {
    const [_, obj] = this.path.resolveWithParent(value);
    if (!deepEquals(obj, this.value)) {
      throw new JSONPatchTestFailure(`test failed (${this.name}:${index})`);
    }
    return value;
  }
  toObject() {
    return { op: this.name, path: this.path.toString(), value: this.value };
  }
}
function add(data, path, value, opLabel, opIndex) {
  const [parent, obj] = path.resolveWithParent(data);
  if (parent === UNDEFINED) {
    return value;
  }
  const target = path.tokens.at(-1);
  if (target === undefined) {
    throw new JSONPatchError(`unexpected operation on 'undefined' (${opLabel}:${opIndex})`);
  }
  if (isArray(parent)) {
    if (obj === UNDEFINED) {
      if (!(target === "-" || Number(target) === parent.length)) {
        throw new JSONPatchError(`index out of range (${opLabel}:${opIndex})`);
      }
      parent.push(value);
      return data;
    }
    parent.splice(Number(target), 0, value);
    return data;
  }
  if (isPlainObject2(parent)) {
    parent[target] = value;
    return data;
  }
  throw new JSONPatchError(`unexpected operation on '${typeof parent}' (${opLabel}:${opIndex})`);
}
function remove(data, path, opLabel, opIndex) {
  const [parent, obj] = path.resolveWithParent(data);
  if (parent === UNDEFINED) {
    throw new JSONPatchError(`can't remove root (${opLabel}:${opIndex})`);
  }
  const target = path.tokens.at(-1);
  if (target === undefined) {
    throw new JSONPatchError(`unexpected operation on 'undefined' (${opLabel}:${opIndex})`);
  }
  if (isArray(parent)) {
    if (obj === UNDEFINED) {
      throw new JSONPatchError(`can't ${opLabel} nonexistent item (${opLabel}:${opIndex})`);
    }
    parent.splice(Number(target), 1);
    return obj;
  }
  if (isPlainObject2(parent)) {
    if (obj === UNDEFINED) {
      throw new JSONPatchError(`can't ${opLabel} nonexistent property (${opLabel}:${opIndex})`);
    }
    delete parent[target];
    return obj;
  }
  throw new JSONPatchError(`unexpected operation on '${typeof parent}' (${opLabel}:${opIndex})`);
}

class JSONPatch {
  ops = [];
  constructor(ops) {
    if (ops) {
      this.build(ops);
    }
  }
  *[Symbol.iterator]() {
    for (const op of this.ops) {
      yield op.toObject();
    }
  }
  add(path, value) {
    this.ops.push(new OpAdd(this.ensurePointer(path, "add", this.ops.length), value));
    return this;
  }
  remove(path) {
    this.ops.push(new OpRemove(this.ensurePointer(path, "remove", this.ops.length)));
    return this;
  }
  replace(path, value) {
    this.ops.push(new OpReplace(this.ensurePointer(path, "replace", this.ops.length), value));
    return this;
  }
  move(from, path) {
    this.ops.push(new OpMove(this.ensurePointer(from, "move", this.ops.length), this.ensurePointer(path, "move", this.ops.length)));
    return this;
  }
  copy(from, path) {
    this.ops.push(new OpCopy(this.ensurePointer(from, "copy", this.ops.length), this.ensurePointer(path, "copy", this.ops.length)));
    return this;
  }
  test(path, value) {
    this.ops.push(new OpTest(this.ensurePointer(path, "test", this.ops.length), value));
    return this;
  }
  apply(value) {
    let result = value;
    for (let i = 0;i < this.ops.length; i++) {
      const op = this.ops[i];
      try {
        result = op.apply(result, i);
      } catch (error) {
        if (error instanceof JSONPointerResolutionError) {
          throw new JSONPatchError(`${error.message} (${op.name}:${i})`);
        }
        throw error;
      }
    }
    return result;
  }
  toArray() {
    return this.ops.map((op) => op.toObject());
  }
  build(ops) {
    for (let i = 0;i < ops.length; i++) {
      const operation = ops[i];
      switch (operation.op) {
        case "add":
          this.add(this.opPointer(operation, "path", "add", i), this.opValue(operation, "value", "add", i));
          break;
        case "remove":
          this.remove(this.opPointer(operation, "path", "remove", i));
          break;
        case "replace":
          this.replace(this.opPointer(operation, "path", "replace", i), this.opValue(operation, "value", "replace", i));
          break;
        case "move":
          this.move(this.opPointer(operation, "from", "move", i), this.opPointer(operation, "path", "move", i));
          break;
        case "copy":
          this.copy(this.opPointer(operation, "from", "copy", i), this.opPointer(operation, "path", "copy", i));
          break;
        case "test":
          this.test(this.opPointer(operation, "path", "test", i), this.opValue(operation, "value", "test", i));
          break;
        default:
          throw new JSONPatchError(`expected 'op' to be one of 'add', 'remove', 'replace', 'move', 'copy' or 'test' (${operation.op}:${i})`);
      }
    }
  }
  opPointer(opObj, key, op, index) {
    if (!Object.hasOwn(opObj, key)) {
      throw new JSONPatchError(`missing property '${key}' (${op}:${index})`);
    }
    const p = opObj[key];
    if (!isString(p)) {
      throw new JSONPatchError(`expected a JSON Pointer string for '${key}', found ${typeof p} (${op}:${index})`);
    }
    try {
      return JSONPointer.fromString(p);
    } catch (error) {
      if (error instanceof JSONPointerError) {
        throw new JSONPatchError(`${error.message} (${op}:${index})`);
      }
      throw error;
    }
  }
  opValue(opObj, key, op, index) {
    if (!Object.hasOwn(opObj, key)) {
      throw new JSONPatchError(`missing property '${key}' (${op}:${index})`);
    }
    return opObj[key];
  }
  ensurePointer(p, op, index) {
    if (p instanceof JSONPointer) {
      return p;
    }
    if (!isString(p)) {
      throw new JSONPatchError(`expected a JSON Pointer string, found ${typeof p} (${op}:${index})`);
    }
    try {
      return JSONPointer.fromString(p);
    } catch (error) {
      if (error instanceof JSONPointerError) {
        throw new JSONPatchError(`${error.message} (${op}:${index})`);
      }
      throw error;
    }
  }
}
function apply(ops, data) {
  return new JSONPatch(ops).apply(data);
}

// packs/docs/checks/src/render/paths.ts
var checked = new WeakSet;
function isJson(value) {
  if (typeof value !== "object")
    return value === undefined || typeof value === "string" || typeof value === "number" || typeof value === "boolean";
  if (value === null || checked.has(value))
    return true;
  const prototype = Object.getPrototypeOf(value);
  if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null)
    return false;
  if (!Object.values(value).every(isJson))
    return false;
  checked.add(value);
  return true;
}
function select(path, data) {
  try {
    if (!isJson(data))
      throw new Error("JSON\uC774 \uC544\uB2CC \uAC12\uC774\uB2E4");
    return find(path, data).map((node) => node.value);
  } catch (error) {
    throw new Error(`JSONPath ${path}\uB97C \uD480\uC9C0 \uBABB\uD588\uB2E4: ${error instanceof Error ? error.message : String(error)}`);
  }
}
function lastKey(path) {
  const segments = compile2(path).segments;
  for (let at = segments.length - 1;at >= 0; at--) {
    const selectors = segments[at]?.selectors ?? [];
    const only = selectors.length === 1 ? selectors[0] : undefined;
    if (only !== undefined && "value" in only && typeof only.value === "string")
      return only.value;
  }
  return;
}
function memberSteps(path) {
  return compile2(path).segments.map((segment) => {
    const only = segment.selectors.length === 1 ? segment.selectors[0] : undefined;
    return only !== undefined && "value" in only && typeof only.value === "string" ? only.value : undefined;
  });
}

// packs/docs/checks/src/render/graph.ts
var resolver = new Resolver({});
function textOf2(value) {
  if (value === null || value === undefined)
    return;
  const text = typeof value === "string" ? value : typeof value === "number" || typeof value === "boolean" ? String(value) : fmt(value, {}, resolver);
  return text === "" ? undefined : text;
}
var firstText = (path, row) => select(path, row).map(textOf2).find((text) => text !== undefined);
function buildGraph(spec, data) {
  const nodes = [];
  const seen = new Set;
  for (const row of select(spec.nodes, data)) {
    const id = isRecord2(row) ? textOf2(row["id"]) : undefined;
    if (!isRecord2(row) || id === undefined || seen.has(id))
      continue;
    seen.add(id);
    nodes.push({
      id,
      label: firstText(spec.label, row) ?? id,
      group: spec.group === undefined ? undefined : firstText(spec.group, row),
      type: spec.type === undefined ? undefined : firstText(spec.type, row)
    });
  }
  const edges = [];
  for (const row of select(spec.edges, data)) {
    if (!isRecord2(row))
      continue;
    const from = textOf2(row[spec.from]);
    const to = textOf2(row[spec.to]);
    if (from === undefined || to === undefined)
      continue;
    edges.push({
      id: textOf2(row["id"]),
      from,
      to,
      label: spec.edgeLabel === undefined ? undefined : firstText(spec.edgeLabel, row),
      dashed: spec.dashedWhen !== undefined && select(spec.dashedWhen, row).some((value) => value !== null && value !== undefined),
      kind: spec.edgeKind === undefined ? undefined : firstText(spec.edgeKind, row)
    });
  }
  return { id: spec.id, title: spec.title, direction: spec.direction, nodes, edges };
}
function encode2(raw, keep) {
  let out = "";
  for (const char of raw)
    out += keep.test(char) ? char : `_${(char.codePointAt(0) ?? 0).toString(16)}_`;
  return out;
}
var MERMAID_WORDS = new Set(["end", "graph", "flowchart", "subgraph", "style", "class", "classdef", "click", "default", "linkstyle", "direction", "call", "href", "interpolate", "callback"]);
var mermaidId = (raw) => /^[A-Za-z][A-Za-z0-9]*$/.test(raw) && !MERMAID_WORDS.has(raw.toLowerCase()) ? raw : `n_${encode2(raw, /[A-Za-z0-9]/)}`;
var mermaidGroupId = (raw) => `g_${encode2(raw, /[A-Za-z0-9]/)}`;
var quoted = (text) => text.replaceAll('"', "#quot;").replace(/\r\n|\r|\n/g, "<br/>");
var edgeText = (text) => /["|()[\]{}<>#;\\\r\n]/.test(text) ? `"${quoted(text)}"` : text;
function mermaidLines(graph) {
  const lines = [`flowchart ${graph.direction}`];
  const node = (item, indent) => `${indent}${mermaidId(item.id)}["${quoted(item.label)}"]`;
  for (const item of graph.nodes)
    if (item.group === undefined)
      lines.push(node(item, "  "));
  for (const group of new Set(graph.nodes.flatMap((item) => item.group === undefined ? [] : [item.group]))) {
    lines.push(`  subgraph ${mermaidGroupId(group)}["${quoted(group)}"]`);
    for (const item of graph.nodes)
      if (item.group === group)
        lines.push(node(item, "    "));
    lines.push("  end");
  }
  const named = new Set(graph.nodes.map((item) => item.id));
  for (const id of new Set(graph.edges.flatMap((edge) => [edge.from, edge.to])))
    if (!named.has(id) && mermaidId(id) !== id)
      lines.push(`  ${mermaidId(id)}["${quoted(id)}"]`);
  for (const edge of graph.edges) {
    const arrow = edge.dashed ? "-.->" : "-->";
    lines.push(`  ${mermaidId(edge.from)} ${arrow}${edge.label === undefined ? "" : `|${edgeText(edge.label)}|`} ${mermaidId(edge.to)}`);
  }
  return lines;
}

// packs/docs/checks/src/render/split.ts
var MAX_UNSPLIT_NODES = 20;
var cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
var AREA_TYPE = "cloud";
var FOLDED_TYPE = "external";
function splitGraph(model, input, data, language = "ko") {
  if (input.split === "none" || input.split === "auto" && model.nodes.length <= MAX_UNSPLIT_NODES)
    return;
  if (input.areas === undefined) {
    if (input.split === "auto")
      return;
    throw new Error(`\uADF8\uB798\uD504 ${model.id}: split\uC774 areas\uC778\uB370 areas(\uC601\uC5ED \uACBD\uB85C)\uAC00 \uC5C6\uB2E4`);
  }
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  const edgeEnds = model.edges.map((edge) => {
    const source = byId.get(edge.from);
    const target = byId.get(edge.to);
    if (source === undefined || target === undefined)
      throw new Error(`\uADF8\uB798\uD504 ${model.id}: \uAC04\uC120 ${edge.from} \u2192 ${edge.to}\uC758 \uB178\uB4DC\uAC00 \uC5C6\uB2E4`);
    return { edge, source, target };
  });
  const rows = select(input.areas.rows, data).filter(isRecord2);
  const areas = [];
  const areaOf = new Map;
  for (const row of rows) {
    const id = textOf2(row["id"]);
    if (id === undefined || areas.some((area) => area.id === id))
      continue;
    const members = [
      ...new Set(select(input.areas.members, row).flatMap((value) => Array.isArray(value) ? value : [value]).map(textOf2))
    ].flatMap((member) => {
      const node = member === undefined ? undefined : byId.get(member);
      return node === undefined ? [] : [node];
    });
    if (members.length === 0)
      continue;
    for (const node of members)
      if (!areaOf.has(node.id))
        areaOf.set(node.id, id);
    areas.push({ id, label: firstText(input.areas.label, row) ?? id, members });
  }
  if (areas.length === 0)
    return;
  const areaById = new Map(areas.map((area) => [area.id, area]));
  const areaNodeId = (id) => {
    let node = `area-${id}`;
    while (byId.has(node))
      node += "_";
    return node;
  };
  const standIn = (node, type) => {
    const area = node.type === "external" ? undefined : areaById.get(areaOf.get(node.id) ?? "");
    return area === undefined ? node : { id: areaNodeId(area.id), label: area.label, group: undefined, type };
  };
  const overviewAreaNodes = [];
  const seenOverview = new Set;
  for (const area of [...areas].sort((a, b) => cmp(a.id, b.id))) {
    const id = areaNodeId(area.id);
    seenOverview.add(id);
    overviewAreaNodes.push({ id, label: area.label, group: undefined, type: AREA_TYPE });
  }
  const overviewOuterNodes = [];
  for (const node of [...model.nodes].sort((a, b) => cmp(a.id, b.id))) {
    const stand = standIn(node, AREA_TYPE);
    if (!seenOverview.has(stand.id)) {
      seenOverview.add(stand.id);
      overviewOuterNodes.push({ ...stand, group: undefined });
    }
  }
  overviewOuterNodes.sort((a, b) => cmp(a.id, b.id));
  const merged = new Map;
  for (const { edge, source, target } of edgeEnds) {
    const from = standIn(source, AREA_TYPE).id;
    const to = standIn(target, AREA_TYPE).id;
    if (from === to)
      continue;
    const pair = merged.get(`${from}\x00${to}`) ?? { from, to, count: 0, kinds: [] };
    pair.count++;
    const kind = edge.kind;
    if (kind !== undefined && !pair.kinds.includes(kind))
      pair.kinds.push(kind);
    merged.set(`${from}\x00${to}`, pair);
  }
  const overviewEdges = [...merged.values()].sort((a, b) => cmp(a.from, b.from) || cmp(a.to, b.to)).map((pair) => {
    const kinds = [...pair.kinds].sort(cmp);
    return {
      id: undefined,
      from: pair.from,
      to: pair.to,
      label: `${WORDS[language].count(pair.count)}${kinds.length === 0 ? "" : `: ${kinds.join(", ")}`}`,
      dashed: false
    };
  });
  const overview = {
    id: model.id,
    title: WORDS[language].overview(model.title),
    direction: model.direction,
    nodes: [...overviewAreaNodes, ...overviewOuterNodes],
    edges: overviewEdges
  };
  const figures = areas.map((area) => {
    const inside = new Set(area.members.map((member) => member.id));
    const innerNodes = model.nodes.filter((node) => inside.has(node.id)).map((node) => ({ ...node, group: undefined })).sort((a, b) => cmp(a.id, b.id));
    const outerNodes = new Map;
    const edges = [];
    for (const { edge, source, target } of edgeEnds) {
      const fromIn = inside.has(edge.from);
      const toIn = inside.has(edge.to);
      if (!fromIn && !toIn)
        continue;
      const outer = (node) => {
        const stand = standIn(node, FOLDED_TYPE);
        if (!inside.has(stand.id) && !outerNodes.has(stand.id))
          outerNodes.set(stand.id, { ...stand, group: undefined });
        return stand.id;
      };
      edges.push({
        ...edge,
        from: fromIn ? edge.from : outer(source),
        to: toIn ? edge.to : outer(target)
      });
    }
    edges.sort((a, b) => cmp(a.from, b.from) || cmp(a.to, b.to) || cmp(a.id ?? "", b.id ?? "") || cmp(a.label ?? "", b.label ?? ""));
    const sortedOuter = [...outerNodes.values()].sort((a, b) => cmp(a.id, b.id));
    return {
      id: area.id,
      title: `${model.title} \u2014 ${area.label}`,
      model: {
        id: model.id,
        title: `${model.title} \u2014 ${area.label}`,
        direction: model.direction,
        nodes: [...innerNodes, ...sortedOuter],
        edges
      }
    };
  });
  return { overview, areas: figures };
}

// packs/docs/checks/src/render/spec.ts
var text2 = (record, key) => {
  const value = record[key];
  return typeof value === "string" ? value : undefined;
};
var need = (record, key) => text2(record, key) ?? "";
var records = (value) => Array.isArray(value) ? value.filter(isRecord2) : [];
function parseSpec(json) {
  const root = isRecord2(json) ? json : {};
  const spec = {
    kind: need(root, "kind"),
    sections: Array.isArray(root["sections"]) ? root["sections"].filter((id) => typeof id === "string") : undefined,
    tables: records(root["tables"]).map((table) => ({
      id: need(table, "id"),
      title: need(table, "title"),
      rows: need(table, "rows"),
      anchor: text2(table, "anchor"),
      sort: text2(table, "sort"),
      pivot: pivotOf(table["pivot"]),
      columns: records(table["columns"]).map((column) => ({
        title: need(column, "title"),
        value: need(column, "value"),
        link: text2(column, "link"),
        titles: column["titles"] === true,
        count: column["count"] === true
      }))
    })),
    graphs: records(root["graphs"]).map((graph) => ({
      id: need(graph, "id"),
      title: need(graph, "title"),
      direction: graph["direction"] === "LR" ? "LR" : "TD",
      nodes: need(graph, "nodes"),
      label: need(graph, "label"),
      group: text2(graph, "group"),
      type: text2(graph, "type"),
      edges: need(graph, "edges"),
      from: need(graph, "from"),
      to: need(graph, "to"),
      edgeLabel: text2(graph, "edgeLabel"),
      dashedWhen: text2(graph, "dashedWhen"),
      edgeKind: text2(graph, "edgeKind"),
      split: graph["split"] === "areas" || graph["split"] === "none" ? graph["split"] : "auto",
      areas: areasOf(graph["areas"])
    }))
  };
  const repeated = (what, ids) => {
    const dup = ids.find((id, at) => ids.indexOf(id) !== at);
    if (dup !== undefined)
      throw new Error(`\uB80C\uB354 \uBA85\uC138\uC758 ${what} id ${dup}\uAC00 \uB450 \uBC88 \uB098\uC628\uB2E4`);
  };
  repeated("\uD45C", spec.tables.map((table) => table.id));
  repeated("\uADF8\uB798\uD504", spec.graphs.map((graph) => graph.id));
  for (const graph of spec.graphs)
    if (graph.split === "areas" && graph.areas === undefined)
      throw new Error(`\uB80C\uB354 \uBA85\uC138\uC758 \uADF8\uB798\uD504 ${graph.id}: split\uC774 areas\uC774\uBA74 areas(\uC601\uC5ED \uACBD\uB85C)\uAC00 \uC788\uC5B4\uC57C \uD55C\uB2E4`);
  if (spec.sections !== undefined) {
    const named = [...spec.tables.map((table) => table.id), ...spec.graphs.map((graph) => graph.id)];
    repeated("\uC808(\uD45C\uC640 \uADF8\uB798\uD504)", named);
    repeated("sections\uC758 \uC808", spec.sections);
    const missing = named.find((id) => !spec.sections?.includes(id));
    if (missing !== undefined)
      throw new Error(`\uB80C\uB354 \uBA85\uC138\uC758 sections\uC5D0 ${missing}\uAC00 \uC5C6\uB2E4: \uD45C\uC640 \uADF8\uB798\uD504\uB294 \uBAA8\uB450 \uD55C \uBC88\uC529 \uB098\uC640\uC57C \uD55C\uB2E4`);
    const unknown = spec.sections.find((id) => !named.includes(id));
    if (unknown !== undefined)
      throw new Error(`\uB80C\uB354 \uBA85\uC138\uC758 sections\uC758 ${unknown}\uAC00 \uD45C\uB098 \uADF8\uB798\uD504\uC758 id\uAC00 \uC544\uB2C8\uB2E4`);
  }
  return spec;
}
function pivotOf(value) {
  return isRecord2(value) ? { rowTitle: text2(value, "rowTitle"), rowLabel: text2(value, "rowLabel"), cells: need(value, "cells"), rowKey: need(value, "rowKey"), columnKey: need(value, "columnKey"), value: need(value, "value"), total: text2(value, "total") } : undefined;
}
function areasOf(value) {
  return isRecord2(value) ? { rows: need(value, "rows"), label: need(value, "label"), members: need(value, "members") } : undefined;
}
var resolver2 = new Resolver({});
function schemaAt(walker, schema, path) {
  let current = schema;
  for (const name of memberSteps(path))
    current = name === undefined ? walker.items(current) : walker.property(current, name);
  return current;
}
var sortText = (value) => typeof value === "string" ? value : Array.isArray(value) ? value.map(sortText).join(",") : JSON.stringify(value);
function sorted2(rows, path) {
  if (path === undefined)
    return rows;
  const keyed = rows.map((row, at) => ({ row, at, key: select(path, row)[0] }));
  const order = (a, b) => {
    if (a === undefined || b === undefined)
      return a === b ? 0 : a === undefined ? 1 : -1;
    if (typeof a === "number" && typeof b === "number")
      return a - b;
    const left = sortText(a);
    const right = sortText(b);
    return left < right ? -1 : left > right ? 1 : 0;
  };
  return keyed.sort((a, b) => order(a.key, b.key) || a.at - b.at).map(({ row }) => row);
}
function cellOf(column, row, columnSchema, schemaResolver, baseDir) {
  if (column.count)
    return String(select(column.value, row).length);
  const values = select(column.value, row).flatMap((value) => Array.isArray(value) ? value : [value]).filter((value) => value !== null && value !== undefined);
  if (values.length === 0)
    return EMPTY;
  return values.map((value) => {
    const shown = column.titles ? fmt(value, columnSchema, schemaResolver, baseDir) : fmt(value, {}, resolver2, baseDir);
    return column.link === undefined ? escapeCell(shown) : `[${escapeCell(shown)}](#${column.link}-${shown})`;
  }).join("<br>");
}
var textOfValue = (value, baseDir) => typeof value === "string" || typeof value === "number" || typeof value === "boolean" ? String(value) : fmt(value, {}, resolver2, baseDir);
function pivotBlocks(table, pivot, data, language, baseDir) {
  const rows = sorted2(select(table.rows, data).filter(isRecord2), table.sort);
  if (rows.length === 0)
    return [[EMPTY]];
  const cells = select(pivot.cells, data).filter(isRecord2);
  const columns = [...new Set(cells.flatMap((cell) => typeof cell[pivot.columnKey] === "string" || typeof cell[pivot.columnKey] === "number" ? [String(cell[pivot.columnKey])] : []))];
  const prefix = table.anchor ?? lastKey(table.rows) ?? table.id;
  const head = [pivot.rowTitle ?? WORDS[language].row, ...columns, ...pivot.total === undefined ? [] : [pivot.total]];
  const lines = [`| ${head.map((title) => escapeCell(title)).join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`];
  for (const row of rows) {
    const id = row["id"];
    const own = cells.filter((cell) => String(cell[pivot.rowKey]) === String(id));
    const label = pivot.rowLabel === undefined ? undefined : select(pivot.rowLabel, row).map((value) => textOfValue(value, baseDir))[0];
    const anchor = typeof id === "string" || typeof id === "number" ? `<a id="${prefix}-${id}"></a>` : "";
    const values = columns.map((name) => {
      const found = own.find((cell) => String(cell[pivot.columnKey]) === name);
      const shown = found === undefined ? undefined : select(pivot.value, found)[0];
      return shown === undefined || shown === null ? undefined : shown;
    });
    const numbers = values.filter((value) => typeof value === "number");
    const sum = numbers.length === 0 ? EMPTY : String(Number(numbers.reduce((total, value) => total + value, 0).toFixed(10)));
    lines.push(`| ${[`${anchor}${escapeCell(label ?? String(id))}`, ...values.map((value) => value === undefined ? EMPTY : escapeCell(textOfValue(value, baseDir))), ...pivot.total === undefined ? [] : [sum]].join(" | ")} |`);
  }
  return [lines];
}
function tableBlocks(table, data, schema, language, baseDir) {
  if (table.pivot !== undefined)
    return pivotBlocks(table, table.pivot, data, language, baseDir);
  const schemaResolver = new Resolver(schema);
  const rowSchema = table.columns.some((column) => column.titles) ? schemaAt(schemaResolver, schema, table.rows) : {};
  const rows = sorted2(select(table.rows, data).filter(isRecord2), table.sort);
  if (rows.length === 0)
    return [[EMPTY]];
  const prefix = table.anchor ?? lastKey(table.rows) ?? table.id;
  const lines = [`| ${table.columns.map((column) => escapeCell(column.title)).join(" | ")} |`, `| ${table.columns.map(() => "---").join(" | ")} |`];
  const rulesShaped = table.columns.length >= 2 && table.columns[0]?.title === "ID";
  for (const row of rows) {
    const id = row["id"];
    const anchor = typeof id === "string" || typeof id === "number" ? `<a id="${prefix}-${id}"></a>` : "";
    const anchored = rulesShaped && typeof id === "string" && RULE_ID.test(id) ? 1 : 0;
    lines.push(`| ${table.columns.map((column, at) => `${at === anchored ? anchor : ""}${cellOf(column, row, column.titles ? schemaAt(schemaResolver, rowSchema, column.value) : {}, schemaResolver, baseDir)}`).join(" | ")} |`);
  }
  return [lines];
}
function renderSpec({ stem, data, schema, spec, baseDir, language = "ko" }) {
  const title = typeof schema["title"] === "string" && schema["title"] !== "" ? schema["title"] : stem;
  const models = new Map(spec.graphs.map((graph) => [graph.id, buildGraph(graph, data)]));
  const tableSection = (table) => [[`## ${oneLine(table.title)}`], ...tableBlocks(table, data, schema, language, baseDir)];
  const figure = (heading, model) => [[`## ${oneLine(heading)}`], ["```mermaid", ...mermaidLines(model), "```"]];
  const graphSection = (model) => {
    const graph = spec.graphs.find((one) => one.id === model.id);
    const split = graph === undefined ? undefined : splitGraph(model, graph, data, language);
    return [...figure(model.title, model), ...split === undefined ? [] : [figure(split.overview.title, split.overview), ...split.areas.map((area) => figure(area.title, area.model))].flat()];
  };
  const sections = spec.sections === undefined ? [...spec.tables.map(tableSection), ...[...models.values()].map(graphSection)] : spec.sections.map((id) => {
    const table = spec.tables.find((candidate) => candidate.id === id);
    const model = models.get(id);
    return table !== undefined ? tableSection(table) : model !== undefined ? graphSection(model) : [];
  });
  const blocks = [[WORDS[language].header(stem)], [`# ${oneLine(title)}`], ...sections.flat()];
  return `${blocks.map((block) => block.join(`
`)).join(`

`)}
`;
}

// packs/docs/checks/src/render-file.ts
var genPath = (file) => `${file.dir === "." ? "" : `${file.dir}/`}${file.stem}.gen.md`;
var SCHEMA_FILE = /^(.+)\.schema\.json$/;
function specBeside(schemaFile) {
  const stem = SCHEMA_FILE.exec(basename2(schemaFile))?.[1];
  if (stem === undefined)
    return;
  const file = join13(dirname2(schemaFile), `${stem}.render.json`);
  if (!existsSync11(file))
    return;
  let json;
  try {
    json = readJsonFile(file);
  } catch (error) {
    throw new Error(`${stem}.render.json\uC774 JSON\uC774 \uC544\uB2C8\uB2E4: ${error instanceof Error ? error.message : String(error)}`);
  }
  const gone = ["candidates", "views", "report"].filter((key) => isRecord2(json) && key in json);
  if (gone.length > 0)
    throw new Error(`${stem}.render.json\uC758 ${gone.join(", ")}\uB294 pack-docs 12.0.0\uC5D0\uC11C \uC5C6\uC5B4\uC84C\uB2E4: ${PIN_OLD_SPEC}`);
  const errors = validateWithZod(RenderSchema, json);
  if (errors.length > 0)
    throw new Error(`${stem}.render.json\uC774 \uB80C\uB354 \uBA85\uC138\uAC00 \uC544\uB2C8\uB2E4: ${errors.join("; ")}`);
  const spec = parseSpec(json);
  if (spec.kind !== stem)
    throw new Error(`${stem}.render.json\uC758 kind ${spec.kind}\uAC00 \uC2A4\uD0A4\uB9C8 ${stem}.schema.json\uC758 \uC885\uB958\uC640 \uB2E4\uB974\uB2E4`);
  return spec;
}
function renderFile(workspace, file) {
  if (file.parseError !== undefined)
    throw new Error(`JSON\uC774 \uC544\uB2C8\uB2E4: ${file.parseError}`);
  const ref = schemaRef(workspace, file);
  if (!ref.ok)
    throw new Error(ref.problem);
  const schema = readJsonFile(ref.full);
  if (!isRecord2(schema))
    throw new Error(`${ref.path}\uAC00 JSON \uAC1D\uCCB4\uAC00 \uC544\uB2C8\uB2E4`);
  const spec = specBeside(ref.full);
  const input = { stem: file.stem, data: file.json, schema, baseDir: file.dir, language: workspace.config.language };
  return { path: genPath(file), text: spec === undefined ? renderDocument(input) : renderSpec({ ...input, spec }) };
}

// packs/docs/checks/src/checks/generated.ts
var ID = "generated";
function leftovers(workspace) {
  const candidates = [];
  const others = [];
  for (const path of walkFiles(workspace.root, ["**/*.gen.*.json"], genJsonExclude(workspace.config))) {
    const { json } = parseJson(readFileSync12(join14(workspace.root, path), "utf8"));
    const meta = isRecord2(json) && typeof json["diagram_type"] === "string" && isRecord2(json["meta"]) ? json["meta"] : undefined;
    (typeof meta?.["subtitle"] === "string" && meta["subtitle"].includes("pack-docs render") ? candidates : others).push(path);
  }
  return { candidates, others };
}
var generatedCheck = {
  info: {
    id: ID,
    rules: ["DATA-7", "DATA-15"],
    summary: "\uB2E4\uC2DC \uB9CC\uB4E0 `<\uC885\uB958>.gen.md`(\uB80C\uB354 \uBA85\uC138\uC758 \uD45C, mermaid)\uC640 \uBC14\uC774\uD2B8\uAC00 \uB2E4\uB974\uAC70\uB098 \uC5C6\uB294 \uC0DD\uC131\uBB3C, \uC6D0\uCC9C\uC774 \uC5C6\uB294 \uC0DD\uC131\uBB3C, \uB0A8\uC544 \uC788\uB294 `.gen.<id>.json` (DATA-7, DATA-15)"
  },
  run: (workspace) => {
    const out = [];
    for (const file of workspace.data) {
      if (file.sidecar || file.contract || file.parseError !== undefined || !schemaRef(workspace, file).ok)
        continue;
      let generated;
      try {
        generated = renderFile(workspace, file);
      } catch (error) {
        out.push({ check: ID, path: file.path, line: 0, message: `\uB80C\uB354\uD558\uC9C0 \uBABB\uD588\uB2E4: ${error instanceof Error ? error.message : String(error)}` });
        continue;
      }
      const { path, text } = generated;
      const full = join14(workspace.root, path);
      if (!existsSync12(full)) {
        out.push({ check: ID, path, line: 0, message: `${file.path}\uC5D0\uC11C \uB9CC\uB4E0 \uC0DD\uC131\uBB3C\uC774 \uC5C6\uB2E4: \`pack-docs render\`\uB97C \uB3CC\uB9B0\uB2E4` });
        continue;
      }
      const actual = readFileSync12(full, "utf8");
      if (actual === text)
        continue;
      const want = text.split(`
`);
      const have = actual.split(`
`);
      const at = want.findIndex((line, index) => line !== have[index]);
      out.push({ check: ID, path, line: (at === -1 ? Math.min(want.length, have.length) : at) + 1, message: `${file.path}\uC5D0\uC11C \uB2E4\uC2DC \uB9CC\uB4E0 \uAC83\uACFC \uB2E4\uB974\uB2E4: \`pack-docs render\`\uB97C \uB3CC\uB9B0\uB2E4` });
    }
    for (const gen of walkFiles(workspace.root, ["**/*.gen.md"], dataExclude(workspace.config))) {
      const source = `${gen.slice(0, -".gen.md".length)}.json`;
      if (!isFile(join14(workspace.root, source)) || SIDECAR.test(source))
        out.push({ check: ID, path: gen, line: 0, message: SIDECAR.test(source) ? `${source}\uB294 JSONL\uC758 \uC0AC\uC774\uB4DC\uCE74\uB77C \uD398\uC774\uC9C0\uB97C \uB9CC\uB4E4\uC9C0 \uC54A\uB294\uB2E4: \uC0DD\uC131\uBB3C\uC744 \uC9C0\uC6B4\uB2E4` : `\uC6D0\uCC9C ${source}\uAC00 \uC5C6\uB2E4: \uC0DD\uC131\uBB3C\uB9CC \uB0A8\uC558\uC73C\uB2C8 \uC9C0\uC6B4\uB2E4` });
    }
    const { candidates, others } = leftovers(workspace);
    const [first] = candidates;
    if (first !== undefined)
      out.push({ check: ID, path: first, line: 0, message: `pack-docs\uB294 \`.gen.<id>.json\`\uC744 \uB354\uB294 \uB9CC\uB4E4\uC9C0 \uC54A\uB294\uB2E4. \uC9C0\uC6B8 \uD30C\uC77C ${candidates.length}\uAC1C(\`pack-docs render\`\uAC00 \uC9C0\uC6B4\uB2E4): ${candidates.join(", ")}` });
    for (const other of others)
      out.push({ check: ID, path: other, line: 0, message: "\uC0DD\uC131\uBB3C\uC758 \uC774\uB984(`.gen.`)\uC778\uB370 pack-docs\uAC00 \uB9CC\uB4E0 \uD30C\uC77C\uC774 \uC544\uB2C8\uB2E4: \uC9C0\uC6B0\uAC70\uB098 \uC774\uB984\uC744 \uBC14\uAFBC\uB2E4" });
    return out;
  }
};

// packs/docs/checks/src/guide.ts
import { join as join15 } from "path";
var PACKAGE_ROOT = join15(import.meta.dir, "..");
var SKILL = "document-standard";
var guideDir = () => skillDir(PACKAGE_ROOT, SKILL);

// packs/docs/checks/src/commands/run.ts
async function exitCode(name, run) {
  try {
    return await run();
  } catch (error) {
    const code = error instanceof Unavailable ? error.code : "INTERNAL";
    const message = error instanceof Error ? error.message : String(error);
    if (!(error instanceof Unavailable) && error instanceof Error && error.stack !== undefined)
      console.error(error.stack);
    console.error(`pack-docs ${name}: ${code}: ${message}`);
    return 2;
  }
}
function parseArgs2(argv, usage) {
  let root = process.cwd();
  const positional = [];
  for (let at = 0;at < argv.length; at++) {
    const arg = argv[at] ?? "";
    if (arg === "--root") {
      const value = argv[++at];
      if (value === undefined)
        throw new Unavailable("USAGE", `--root needs a value. ${usage}`);
      root = value;
    } else if (arg.startsWith("--"))
      throw new Unavailable("USAGE", `${arg} is not an option. ${usage}`);
    else
      positional.push(arg);
  }
  return { root, positional };
}

// packs/docs/checks/src/commands/render.ts
var USAGE2 = "usage: pack-docs render [--root DIR] [--schemas DIR]...";
function renderCommand(argv) {
  const { root: given, positional } = parseArgs2(argv, USAGE2);
  if (positional.length > 0)
    throw new Unavailable("USAGE", USAGE2);
  const root = resolve4(given);
  const workspace = openWorkspace(root, loadConfig(root), guideDir());
  const candidates = workspace.data.filter((file) => !file.sidecar && !file.contract);
  if (candidates.length === 0)
    throw new Unavailable("NOTHING_ANALYSED", `pack-docs examined no data file under ${root}: check the config's include`);
  const files = candidates.filter((file) => file.parseError !== undefined || !isRecord2(file.json) || "$schema" in file.json);
  const skipped = candidates.length - files.length;
  const problems = [];
  const outputs = [];
  for (const file of files) {
    try {
      outputs.push(renderFile(workspace, file));
    } catch (error) {
      problems.push(`${file.path}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (problems.length > 0)
    throw new Unavailable("RENDER_FAILED", problems.join(`
`));
  let written = 0;
  for (const { path, text } of outputs) {
    const full = join16(root, path);
    if (existsSync13(full) && readFileSync13(full, "utf8") === text)
      continue;
    writeFileSync4(full, text);
    written++;
    console.log(path);
  }
  const { candidates: stale } = leftovers(workspace);
  for (const path of stale) {
    rmSync3(join16(root, path));
    console.log(path);
  }
  console.error(`pack-docs render: ${outputs.length} file(s), ${written} written${stale.length === 0 ? "" : `, ${stale.length} removed`}${skipped === 0 ? "" : `, ${skipped} skipped (no $schema)`}`);
  return 0;
}

// packs/docs/checks/src/pack.ts
import { existsSync as existsSync21 } from "fs";
import { join as join29 } from "path";

// packs/docs/checks/src/checks/citations.ts
import { existsSync as existsSync14, readFileSync as readFileSync14 } from "fs";
import { dirname as dirname3, join as join17, posix as posix7 } from "path";

// packs/docs/checks/src/comments.ts
var lineEnd = (source, from) => {
  const at = source.indexOf(`
`, from);
  return at === -1 ? source.length : at;
};
var matchAt = (pattern, source, at) => {
  pattern.lastIndex = at;
  return pattern.exec(source);
};
var sticky = (pattern, source, at) => matchAt(pattern, source, at)?.[0];
var after = (source, close, from) => {
  const at = source.indexOf(close, from);
  return at === -1 ? source.length : at + close.length;
};
function quoted2(source, at) {
  const quote = source[at];
  for (let i = at + 1;i < source.length; i++) {
    if (source[i] === "\\")
      i++;
    else if (source[i] === quote)
      return i + 1;
    else if (source[i] === `
`)
      return i;
  }
  return source.length;
}
var blockComment = (source, at, out) => {
  const close = source.indexOf("*/", at + 2);
  out.push([at + 2, close === -1 ? source.length : close]);
  return close === -1 ? source.length : close + 2;
};
var WORD = /[$_#\p{ID_Start}][$\u200c\u200d\p{ID_Continue}]*/uy;
var NUMBER = /\d[\w.]*/y;
var JSX_NAME = /[$_\p{ID_Start}][$\u200c\u200d\p{ID_Continue}.:-]*/uy;
var BEFORE_EXPRESSION = {
  await: true,
  case: true,
  default: true,
  delete: true,
  do: true,
  else: true,
  extends: true,
  in: true,
  instanceof: true,
  new: true,
  of: true,
  return: true,
  throw: true,
  typeof: true,
  void: true,
  yield: true
};
function ecmaScript(jsx) {
  return (source, out) => {
    const size = source.length;
    const notElements = new Set;
    const code = (at, braced) => {
      let depth = 0;
      let value = false;
      while (at < size) {
        const char = source.charAt(at);
        const next = source[at + 1];
        if (char === "/" && next === "/") {
          const end = lineEnd(source, at);
          out.push([at + 2, end]);
          at = end;
        } else if (char === "/" && next === "*")
          at = blockComment(source, at, out);
        else if (char === '"' || char === "'") {
          at = quoted2(source, at);
          value = true;
        } else if (char === "`") {
          at = template(at);
          value = true;
        } else if (char === "/") {
          const end = value ? -1 : regularExpression(at);
          value = end !== -1;
          at = end === -1 ? at + 1 : end;
        } else if (char === "<" && jsx && !value) {
          const end = element(at);
          value = end !== -1;
          at = end === -1 ? at + 1 : end;
        } else if (char === "}") {
          if (depth === 0 && braced)
            return at;
          depth--;
          value = false;
          at++;
        } else if (/\s/.test(char))
          at++;
        else if (char === "+" && next === "+" || char === "-" && next === "-")
          at += 2;
        else if (char === "!" && value && next !== "=")
          at++;
        else {
          const word = sticky(WORD, source, at);
          const taken = word ?? sticky(NUMBER, source, at);
          if (taken !== undefined) {
            value = word === undefined || source[at - 1] === "." || !Object.hasOwn(BEFORE_EXPRESSION, word);
            at += taken.length;
          } else {
            if (char === "{")
              depth++;
            value = char === ")" || char === "]";
            at++;
          }
        }
      }
      return size;
    };
    const template = (at) => {
      for (let i = at + 1;i < size; i++) {
        if (source[i] === "\\")
          i++;
        else if (source[i] === "`")
          return i + 1;
        else if (source[i] === "$" && source[i + 1] === "{")
          i = code(i + 2, true);
      }
      return size;
    };
    const regularExpression = (at) => {
      let inClass = false;
      for (let i = at + 1;i < size && source[i] !== `
`; i++) {
        if (source[i] === "\\")
          i++;
        else if (source[i] === "[")
          inClass = true;
        else if (source[i] === "]")
          inClass = false;
        else if (source[i] === "/" && !inClass)
          return i + 1;
      }
      return -1;
    };
    const trivia = (at) => {
      for (;; ) {
        if (/\s/.test(source[at] ?? ""))
          at++;
        else if (source[at] === "/" && source[at + 1] === "/") {
          const end = lineEnd(source, at);
          out.push([at + 2, end]);
          at = end;
        } else if (source[at] === "/" && source[at + 1] === "*")
          at = blockComment(source, at, out);
        else
          return at;
      }
    };
    const element = (at) => {
      if (notElements.has(at))
        return -1;
      const mark = out.length;
      const end = openingTag(at + 1);
      if (end === -1) {
        out.length = mark;
        notElements.add(at);
      }
      return end;
    };
    const openingTag = (at) => {
      let i = trivia(at);
      if (source[i] === ">")
        return children(i + 1, "");
      const name = sticky(JSX_NAME, source, i);
      if (name === undefined)
        return -1;
      i += name.length;
      if (!/[\s/>{<]/.test(source[i] ?? "") || /^\s+extends\s+(?!=)/.test(source.slice(i, i + 40)))
        return -1;
      for (let depth = source[i] === "<" ? 1 : 0;depth > 0; ) {
        i++;
        if (i >= size)
          return -1;
        if (source[i] === "<")
          depth++;
        else if (source[i] === ">" && source[i - 1] !== "=") {
          depth--;
          if (depth === 0)
            i++;
        }
      }
      for (;; ) {
        i = trivia(i);
        if (source[i] === "/" && source[i + 1] === ">")
          return i + 2;
        if (source[i] === ">")
          return children(i + 1, name);
        if (source[i] === "{") {
          i = code(i + 1, true) + 1;
          if (i > size)
            return -1;
          continue;
        }
        const attribute = sticky(JSX_NAME, source, i);
        if (attribute === undefined)
          return -1;
        i = trivia(i + attribute.length);
        if (source[i] !== "=")
          continue;
        i = trivia(i + 1);
        const start = source[i];
        if (start === '"' || start === "'") {
          const close = source.indexOf(start, i + 1);
          if (close === -1)
            return -1;
          i = close + 1;
        } else if (start === "{") {
          i = code(i + 1, true) + 1;
          if (i > size)
            return -1;
        } else {
          i = start === "<" ? element(i) : -1;
          if (i === -1)
            return -1;
        }
      }
    };
    const children = (at, name) => {
      for (let i = at;i < size; ) {
        if (source[i] === "{") {
          i = code(i + 1, true) + 1;
        } else if (source[i] === "<") {
          let close = trivia(i + 1);
          if (source[close] === "/") {
            close = trivia(close + 1);
            const closing = sticky(JSX_NAME, source, close) ?? "";
            close = trivia(close + closing.length);
            return closing === name && source[close] === ">" ? close + 1 : -1;
          }
          i = element(i);
          if (i === -1)
            return -1;
        } else
          i++;
      }
      return -1;
    };
    code(0, false);
  };
}
var RUST_WORD = /[_\p{ID_Start}][\p{ID_Continue}]*/uy;
var RAW_STRING = /#*"/y;
var rust = (source, out) => {
  for (let at = 0;at < source.length; ) {
    const char = source.charAt(at);
    const next = source[at + 1];
    if (char === "/" && next === "/") {
      const end = lineEnd(source, at);
      out.push([at + 2, end]);
      at = end;
    } else if (char === "/" && next === "*") {
      let i = at + 2;
      let depth = 1;
      for (;i < source.length && depth > 0; i++) {
        const pair = source.slice(i, i + 2);
        if (pair === "*/" || pair === "/*") {
          depth += pair === "/*" ? 1 : -1;
          i++;
        }
      }
      out.push([at + 2, depth === 0 ? i - 2 : i]);
      at = i;
    } else if (char === '"') {
      let i = at + 1;
      while (i < source.length && source[i] !== '"')
        i += source[i] === "\\" ? 2 : 1;
      at = i + 1;
    } else if (char === "'") {
      if (next === "\\")
        at = after(source, "'", at + 3);
      else {
        const width = (source.codePointAt(at + 1) ?? 0) > 65535 ? 2 : 1;
        at += source[at + 1 + width] === "'" ? width + 2 : 1;
      }
    } else {
      const word = sticky(RUST_WORD, source, at);
      if (word === undefined) {
        at++;
        continue;
      }
      at += word.length;
      const raw = word === "r" || word === "br" || word === "cr" ? sticky(RAW_STRING, source, at) : undefined;
      if (raw !== undefined)
        at = after(source, `"${"#".repeat(raw.length - 1)}`, at + raw.length);
    }
  }
};
var toml = (source, out) => {
  for (let at = 0;at < source.length; ) {
    const char = source[at];
    if (char === "#") {
      const end = lineEnd(source, at);
      out.push([at + 1, end]);
      at = end;
    } else if (source.startsWith('"""', at) || source.startsWith("'''", at)) {
      const close = source.slice(at, at + 3);
      let i = at + 3;
      while (i < source.length && !source.startsWith(close, i))
        i += close === '"""' && source[i] === "\\" ? 2 : 1;
      i += 3;
      while (source[i] === close[0])
        i++;
      at = i;
    } else if (char === '"')
      at = quoted2(source, at);
    else if (char === "'") {
      const close = source.indexOf("'", at + 1);
      at = close === -1 ? source.length : close + 1;
    } else
      at++;
  }
};
var HELM_COMMENT = /\{\{-?\s*\/\*/y;
var BLOCK_SCALAR = /[|>][-+0-9]*(?=[ \t\r]*(?:#|\n|$))/y;
var yaml = (source, out) => {
  let block;
  let open;
  let flow = 0;
  const closing = (quote, from, end) => {
    for (let i = from;i < end; i++) {
      if (quote === '"' && source[i] === "\\")
        i++;
      else if (source[i] === quote) {
        if (quote === "'" && source[i + 1] === "'")
          i++;
        else
          return i + 1;
      }
    }
    return -1;
  };
  for (let start = 0;start < source.length; ) {
    let end = lineEnd(source, start);
    let at = start;
    while (source[at] === " ")
      at++;
    const indent = at - start;
    if (block !== undefined) {
      if (indent > block || source.slice(at, end).trim() === "") {
        start = end + 1;
        continue;
      }
      block = undefined;
    }
    let node = true;
    let key = indent;
    let parent = indent - 1;
    let afterQuote = false;
    if (open !== undefined) {
      const close = closing(open, start, end);
      if (close === -1) {
        start = end + 1;
        continue;
      }
      open = undefined;
      node = false;
      at = close;
    }
    while (at < end) {
      const char = source.charAt(at);
      const spaceAfter = /\s/.test(source[at + 1] ?? " ");
      if (sticky(HELM_COMMENT, source, at) !== undefined) {
        const from = HELM_COMMENT.lastIndex;
        const close = source.indexOf("*/", from);
        out.push([from, close === -1 ? source.length : close]);
        at = close === -1 ? source.length : close + 2;
        if (at > end)
          end = lineEnd(source, at);
      } else if (char === "#" && (at === start || /\s/.test(source.charAt(at - 1)))) {
        out.push([at + 1, end]);
        break;
      } else if (/\s/.test(char))
        at++;
      else if (node && (char === '"' || char === "'")) {
        key = at - start;
        const close = closing(char, at + 1, end);
        if (close === -1) {
          open = char;
          break;
        }
        at = close;
        node = false;
        afterQuote = true;
        continue;
      } else if (node && (char === "|" || char === ">") && sticky(BLOCK_SCALAR, source, at) !== undefined) {
        block = parent;
        at = BLOCK_SCALAR.lastIndex;
        node = false;
      } else if (node && (char === "-" || char === "?") && spaceAfter) {
        parent = at - start;
        at++;
      } else if (node && (char === "[" || char === "{")) {
        flow++;
        at++;
      } else if (node && (char === "!" || char === "&")) {
        while (at < end && !/\s/.test(source.charAt(at)))
          at++;
      } else if (char === ":" && (spaceAfter || afterQuote && flow > 0)) {
        parent = key;
        node = true;
        at++;
      } else if (flow > 0 && (char === "," || char === "]" || char === "}")) {
        if (char !== ",")
          flow--;
        node = char === ",";
        at++;
      } else {
        if (node)
          key = at - start;
        node = false;
        at++;
      }
      afterQuote = false;
    }
    start = end + 1;
  }
};
var HEREDOC = /<<(-?)[ \t]*(?:'([^'\n]*)'|"([^"\n]*)"|\\?([A-Za-z_][\w.-]*))/y;
var shell = (source, out) => {
  const size = source.length;
  const arithmetic = (at) => {
    for (let depth = 0;at < size; at++) {
      if (source[at] === "(")
        depth++;
      else if (source[at] === ")" && --depth === 0)
        return at + 1;
    }
    return size;
  };
  const doubleQuoted = (at) => {
    while (at < size && source[at] !== '"') {
      if (source[at] === "\\")
        at += 2;
      else if (source.startsWith("$((", at))
        at = arithmetic(at + 1);
      else if (source.startsWith("$(", at))
        at = commands(at + 2, true) + 1;
      else
        at++;
    }
    return at + 1;
  };
  const commands = (at, nested) => {
    let depth = 0;
    const heredocs = [];
    while (at < size) {
      const char = source.charAt(at);
      let heredocStart;
      if (char === "\\")
        at += 2;
      else if (char === "'")
        at = after(source, "'", at + 1);
      else if (char === "$" && source[at + 1] === "'") {
        at += 2;
        while (at < size && source[at] !== "'")
          at += source[at] === "\\" ? 2 : 1;
        at++;
      } else if (char === '"')
        at = doubleQuoted(at + 1);
      else if (char === "#" && (at === 0 || /[\s;&|()<>]/.test(source.charAt(at - 1)))) {
        const end = lineEnd(source, at);
        out.push([at + 1, end]);
        at = end;
      } else if (source.startsWith("((", at))
        at = arithmetic(at);
      else if (source.startsWith("<<<", at))
        at += 3;
      else if ((heredocStart = matchAt(HEREDOC, source, at)) !== null) {
        const [, dash, single, double, bare] = heredocStart;
        heredocs.push({ end: single ?? double ?? bare ?? "", tabs: dash === "-" });
        at = HEREDOC.lastIndex;
      } else if (char === `
` && heredocs.length > 0) {
        at++;
        for (const heredoc of heredocs.splice(0)) {
          while (at < size) {
            const end = lineEnd(source, at);
            const line = source.slice(at, end);
            at = end + 1;
            if ((heredoc.tabs ? line.replace(/^\t+/, "") : line) === heredoc.end)
              break;
          }
        }
      } else if (char === ")" && depth === 0 && nested)
        return at;
      else {
        if (char === "(")
          depth++;
        else if (char === ")")
          depth--;
        at++;
      }
    }
    return size;
  };
  commands(0, false);
};
var SCANNERS = {
  ts: ecmaScript(false),
  mts: ecmaScript(false),
  cts: ecmaScript(false),
  tsx: ecmaScript(true),
  js: ecmaScript(true),
  jsx: ecmaScript(true),
  mjs: ecmaScript(true),
  cjs: ecmaScript(true),
  rs: rust,
  toml,
  yaml,
  yml: yaml,
  sh: shell,
  bash: shell,
  zsh: shell
};
var COMMENT_EXTENSIONS = Object.keys(SCANNERS);
var readsComments = (path) => Object.hasOwn(SCANNERS, path.slice(path.lastIndexOf(".") + 1));
function commentLines(path, source) {
  const ranges = [];
  SCANNERS[path.slice(path.lastIndexOf(".") + 1)]?.(source, ranges);
  ranges.sort((a, b) => a[0] - b[0]);
  const out = [];
  let line = 1;
  let counted = 0;
  for (const [from, to] of ranges) {
    for (let at = source.indexOf(`
`, counted);at !== -1 && at < from; at = source.indexOf(`
`, at + 1))
      line++;
    counted = from;
    source.slice(from, to).split(`
`).forEach((text, index) => out.push({ line: line + index, text }));
  }
  return out;
}

// packs/docs/checks/src/markdown.ts
var OPENING = /^\s*(`{3,}|~{3,})(.*)/;
function fenceScanner() {
  let open;
  return (line) => {
    if (open === undefined) {
      const match = OPENING.exec(line);
      const run = match?.[1];
      if (run === undefined || run.startsWith("`") && (match?.[2] ?? "").includes("`"))
        return false;
      open = { char: run.charAt(0), size: run.length };
      return true;
    }
    const closing = new RegExp(`^\\s*${open.char === "`" ? "`" : "~"}{${open.size},}\\s*$`);
    if (closing.test(line))
      open = undefined;
    return true;
  };
}
function withoutCodeSpans(line) {
  let out = "";
  for (let at = 0;at < line.length; ) {
    if (line[at] !== "`") {
      out += line[at];
      at++;
      continue;
    }
    let size = 1;
    while (line[at + size] === "`")
      size++;
    let close = -1;
    for (let from = at + size;from < line.length; ) {
      const found = line.indexOf("`", from);
      if (found === -1)
        break;
      let run = 1;
      while (line[found + run] === "`")
        run++;
      if (run === size) {
        close = found;
        break;
      }
      from = found + run;
    }
    if (close === -1) {
      out += "`".repeat(size);
      at += size;
    } else {
      out += " ".repeat(close + size - at);
      at = close + size;
    }
  }
  return out;
}
var LIST_ITEM = /^\s*(?:[-*+]|\d{1,9}[.)])(?:\s|$)/;
var FOOTNOTE = /^ {0,3}\[\^[^\]]+\]:/;
var THEMATIC_BREAK = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
var HEADING = /^ {0,3}#{1,6}(?:\s|$)/;
var SETEXT_UNDERLINE = /^ {0,3}=+[ \t]*$/;
var INDENTED = /^(?: {4}| {0,3}\t)/;
function proseLines(text) {
  const inFence = fenceScanner();
  const out = [];
  let codeMayStart = true;
  let inContainer = false;
  text.split(/\r?\n/).forEach((raw, index) => {
    if (inFence(raw) || raw.trim() === "") {
      codeMayStart = true;
      return;
    }
    if (codeMayStart && !inContainer && INDENTED.test(raw))
      return;
    const closed = HEADING.test(raw) || THEMATIC_BREAK.test(raw) || !codeMayStart && SETEXT_UNDERLINE.test(raw);
    if (!closed && (LIST_ITEM.test(raw) || FOOTNOTE.test(raw)))
      inContainer = true;
    else if ((closed || codeMayStart) && !/^\s/.test(raw))
      inContainer = false;
    codeMayStart = closed;
    if (!/^\s*>/.test(raw))
      out.push({ line: index + 1, text: withoutCodeSpans(raw) });
  });
  return out;
}

// packs/docs/checks/src/checks/citations.ts
var ID2 = "citations";
var INLINE = /\]\(\s*<?([^()\s<>#]*\.gen\.md)#([^()\s<>]+)/g;
var DEFINITION = /^\s{0,3}\[[^\]]+\]:\s*<?([^\s<>#]*\.gen\.md)#([^\s<>]+)/;
var SCHEME = /^[a-z][a-z0-9+.-]*:/i;
var IN_COMMENT = /([^\s"'`()[\]{}<>,;|=\u300C\u300D\u300E\u300F\uFF08\uFF09\u3001\u3002\uFF0C\u00B7\u2018\u2019\u201C\u201D]*\.md)(?:#([^\s"'`()[\]{}<>,;|\u300C\u300D\u300E\u300F\uFF08\uFF09\u3001\u3002\uFF0C\u00B7\u2026\u2014\u2013\u2018\u2019\u201C\u201D]*)|:(\d+)|(?![A-Za-z0-9_#/-]|\.[A-Za-z0-9]))/gu;
var CHAPTER = /\/\d{2,3}-[^/]*$/;
var ADDRESS = /\b[a-z][a-z0-9+.-]*:\/\/\S*/gi;
var NOT_OURS = ["node_modules", ".git", "dist"];
var decode2 = (text) => {
  try {
    return decodeURIComponent(text);
  } catch (error) {
    if (!(error instanceof URIError))
      throw error;
    return text;
  }
};
var proseViolations = (workspace, textOf) => {
  const out = [];
  for (const path of workspace.prose) {
    const inFence = fenceScanner();
    readFileSync14(join17(workspace.root, path), "utf8").split(`
`).forEach((raw, index) => {
      if (inFence(raw))
        return;
      const line = withoutCodeSpans(raw);
      const found = [...line.matchAll(INLINE)].map((m) => [m[1] ?? "", m[2] ?? ""]);
      const definition = DEFINITION.exec(line);
      if (definition !== null)
        found.push([definition[1] ?? "", definition[2] ?? ""]);
      for (const [rawTarget, rawAnchor] of found) {
        if (SCHEME.test(rawTarget))
          continue;
        const target = decode2(rawTarget);
        const anchor = decode2(rawAnchor);
        const resolved = target.startsWith("/") ? posix7.normalize(target.slice(1)) : posix7.normalize(posix7.join(dirname3(path), target));
        const at = { check: ID2, path, line: index + 1 };
        if (resolved.startsWith("../"))
          out.push({ ...at, message: `${rawTarget}#${rawAnchor}: \uC800\uC7A5\uC18C \uBC16\uC758 \uD30C\uC77C\uC744 \uC778\uC6A9\uD55C\uB2E4` });
        else {
          const text = textOf(resolved);
          if (text === undefined)
            out.push({ ...at, message: `${rawTarget}#${rawAnchor}: ${resolved}\uAC00 \uC5C6\uB2E4` });
          else if (!text.includes(`id="${anchor}"`))
            out.push({ ...at, message: `${rawTarget}#${rawAnchor}: ${resolved}\uC5D0 \uC575\uCEE4 ${anchor}\uAC00 \uC5C6\uB2E4` });
        }
      }
    });
  }
  return out;
};
function commentSources(workspace) {
  const { comments, exclude } = workspace.config;
  if (comments === undefined)
    return [];
  const sources = walkFiles(workspace.root, comments.include, [...NOT_OURS, ...exclude, ...comments.exclude]);
  const unread = sources.find((path) => !readsComments(path));
  if (unread !== undefined)
    throw new Unavailable("CONFIG_INVALID", `packs.docs.config.comments.include: ${unread}\uC758 \uC8FC\uC11D\uC740 \uC77D\uC9C0 \uBABB\uD55C\uB2E4. \uC77D\uB294 \uD655\uC7A5\uC790(${COMMENT_EXTENSIONS.join(", ")})\uB9CC glob\uC5D0 \uC801\uAC70\uB098 \`comments.exclude\`\uB85C \uBE80\uB2E4`);
  return sources;
}
function resolver3(root) {
  let named;
  const documentsNamed = (name) => {
    if (named === undefined) {
      named = new Map;
      for (const path of walkFiles(root, ["**/*.md"], NOT_OURS)) {
        const base = posix7.basename(path);
        const same = named.get(base);
        if (same === undefined)
          named.set(base, [path]);
        else
          same.push(path);
      }
    }
    return named.get(name) ?? [];
  };
  return (source, target) => {
    if (!target.includes("/")) {
      const found = documentsNamed(target);
      return found.length === 0 ? undefined : found;
    }
    const absolute = target.startsWith("/");
    const beside = posix7.normalize(absolute ? target.slice(1) : posix7.join(dirname3(source), target));
    const fromRoot = posix7.normalize(absolute ? target.slice(1) : target);
    const direct = [...new Set([fromRoot, beside])].filter((path) => !path.startsWith("../") && isFile(join17(root, path)));
    if (direct.length > 0)
      return direct;
    if (absolute || beside.startsWith("../"))
      return;
    return documentsNamed(posix7.basename(fromRoot)).filter((path) => `/${path}`.endsWith(`/${fromRoot}`));
  };
}
var holds = (text, anchor) => text.includes(`id="${anchor}"`) || text.includes(`{#${anchor}}`) || text.includes(`{#${anchor} `);
var which = (target, documents) => documents.length <= 3 ? documents.join(", ") : `${posix7.basename(target)}(\uAC19\uC740 \uC774\uB984\uC758 \uBB38\uC11C ${documents.length}\uAC1C)`;
function commentViolations(workspace, textOf) {
  const out = [];
  const documentsOf = resolver3(workspace.root);
  for (const path of commentSources(workspace)) {
    const source = readFileSync14(join17(workspace.root, path), "utf8");
    if (!source.includes(".md"))
      continue;
    for (const { line, text } of commentLines(path, source)) {
      if (!text.includes(".md"))
        continue;
      const said = text.replace(ADDRESS, " ");
      for (const match of said.matchAll(IN_COMMENT)) {
        const [, written = "", rawAnchor, number] = match;
        if (/[>}\])]/.test(said[match.index - 1] ?? ""))
          continue;
        const rawTarget = written.replace(/^\*+(?![*/])/, "");
        if (/[:*$\u2026\\]|^~/.test(rawTarget) || posix7.basename(rawTarget) === ".md")
          continue;
        const mention = rawAnchor === undefined && number === undefined;
        if (mention && !CHAPTER.test(rawTarget))
          continue;
        const documents = documentsOf(path, decode2(rawTarget));
        if (documents === undefined)
          continue;
        const at = { check: ID2, path, line };
        const missing = `${rawTarget}\uB77C\uB294 \uBB38\uC11C\uAC00 \uC5C6\uB2E4`;
        if (number !== undefined) {
          const cited = `${rawTarget}:${number}`;
          out.push({ ...at, message: documents.length === 0 ? `${cited}: ${missing}` : `${cited}: ${which(rawTarget, documents)}\uB97C \uC904 \uBC88\uD638\uB85C \uC778\uC6A9\uD55C\uB2E4(\uC904\uC740 \uC62E\uACA8 \uAC04\uB2E4). \`#<\uC575\uCEE4>\`\uB85C \uC778\uC6A9\uD55C\uB2E4` });
          continue;
        }
        if (mention) {
          if (documents.length === 0)
            out.push({ ...at, message: `${rawTarget}: ${missing}` });
          continue;
        }
        const cited = (rawAnchor ?? "").replace(/[.:!?*~\\/]+$/, "");
        if (cited === "" || cited.includes("$"))
          continue;
        const anchor = decode2(cited);
        const bare = anchor.replace(/(?<=[A-Za-z0-9])[\uAC00-\uD7A3]+$/, "");
        const citation = `${rawTarget}#${cited}`;
        if (documents.length === 0)
          out.push({ ...at, message: `${citation}: ${missing}` });
        else if (!documents.some((document) => holds(textOf(document) ?? "", anchor) || holds(textOf(document) ?? "", bare)))
          out.push({ ...at, message: `${citation}: ${which(rawTarget, documents)}\uC5D0 \uC575\uCEE4 ${anchor}\uAC00 \uC5C6\uB2E4` });
      }
    }
  }
  return out;
}
var citationsCheck = {
  info: {
    id: ID2,
    rules: ["DATA-8"],
    summary: "\uC11C\uC220\uC758 `<\uC885\uB958>.gen.md#<\uC575\uCEE4>` \uB9C1\uD06C\uC640 `comments`\uC5D0 \uC801\uC740 \uC18C\uC2A4\uC758 \uC8FC\uC11D \uC778\uC6A9\uC774 \uC5C6\uB294 \uBB38\uC11C\xB7\uC575\uCEE4\uB97C \uAC00\uB9AC\uD0A4\uAC70\uB098 \uBB38\uC11C\uB97C \uC904 \uBC88\uD638\uB85C \uC778\uC6A9\uD568 (DATA-8)"
  },
  run: (workspace) => {
    const texts = new Map;
    const textOf = (path) => {
      if (!texts.has(path))
        texts.set(path, existsSync14(join17(workspace.root, path)) ? readFileSync14(join17(workspace.root, path), "utf8") : undefined);
      return texts.get(path);
    };
    return [...proseViolations(workspace, textOf), ...commentViolations(workspace, textOf)];
  }
};

// packs/docs/checks/src/checks/design-layout.ts
import { existsSync as existsSync15, readdirSync as readdirSync7, readFileSync as readFileSync15 } from "fs";
import { join as join18 } from "path";
var ID3 = "design-layout";
var SELF_CONTAINED_ID = "design-self-contained";
var CHAPTER_FILE = /^(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
var REQUIRED_SECTIONS = [
  "\uC694\uC57D",
  "\uBC94\uC704\uC640 \uC77D\uB294 \uBC95",
  "\uC774\uB860",
  "\uC804\uB7B5",
  "\uC804\uCCB4 \uAD6C\uC870",
  "\uC138\uBD80",
  "\uAC80\uC99D"
];
var H2_HEADING = /^##\s+(.+?)\s*$/;
var NUMBERED_H2 = /^(\d+)\.(\d+)\s+(.+)$/;
var LOCAL_MOUNT_REF = /\/Volumes\/[^\s)`"']+/i;
var FOOTNOTE_DEF = /^\[\^[^\]]+\]:/;
var FOOTNOTE_CONT = /^(?: {2,}|\t)/;
var BLOCKQUOTE = /^\s*>/;
var TABLE_ROW = /^\s*\|/;
var CODE_SPAN = /`[^`]*`/g;
var PLACEHOLDER = /^<[^<>]+>$/;
var FRONT_MATTER_OPEN = /^---\s*$/;
var FRONT_MATTER_CLOSE = /^(?:---|\.\.\.)\s*$/;
function chapterFolders(workspace) {
  const designRoot = join18(workspace.root, "docs", "design");
  if (!existsSync15(designRoot))
    return [];
  const exclude = proseExclude(workspace.config);
  const read = (path) => !exclude.some((ex) => excludes(ex, path));
  const folders = [];
  const add = (relDir, edition) => {
    const entries = readdirSync7(join18(workspace.root, relDir), { withFileTypes: true });
    const files = entries.filter((e) => e.isFile() && e.name.endsWith(".md") && !e.name.endsWith(".gen.md") && read(`${relDir}/${e.name}`)).map((e) => e.name).sort();
    folders.push({ relDir, edition, files });
    return entries;
  };
  for (const target of readdirSync7(designRoot, { withFileTypes: true })) {
    const relDir = `docs/design/${target.name}`;
    if (!target.isDirectory() || !read(relDir))
      continue;
    for (const entry of add(relDir, false)) {
      const sub = `${relDir}/${entry.name}`;
      if (entry.isDirectory() && (entry.name === "spec" || entry.name === "product") && read(sub))
        add(sub, true);
    }
  }
  return folders;
}
var readText = (workspace, path) => readFileSync15(join18(workspace.root, path), "utf8");
function frontMatterEnd(lines) {
  if (!FRONT_MATTER_OPEN.test(lines[0] ?? ""))
    return -1;
  return lines.findIndex((line, i) => i > 0 && FRONT_MATTER_CLOSE.test(line));
}
function isFormat(path) {
  const segments = path.split("/").filter((segment) => segment !== "");
  return segments.some((segment) => PLACEHOLDER.test(segment)) && segments.slice(1).every((segment) => PLACEHOLDER.test(segment));
}
function checkNasRefs(check, path, text) {
  const violations = [];
  const lines = text.split(`
`);
  const inFence = fenceScanner();
  let inFootnote = false;
  const yamlEnd = frontMatterEnd(lines);
  for (let i = 0;i < lines.length; i++) {
    const line = lines[i] ?? "";
    const inFrontMatter = i <= yamlEnd;
    if (!inFrontMatter && inFence(line))
      continue;
    const read = TABLE_ROW.test(line) ? line.replace(CODE_SPAN, (span) => span.replace(STORAGE_CODE_REF, (ref, _root, path) => isFormat(path) ? "" : ref)) : line;
    if (FOOTNOTE_DEF.test(line)) {
      inFootnote = true;
    } else if (inFootnote) {
      if (!FOOTNOTE_CONT.test(line) && !/^\s*$/.test(line)) {
        inFootnote = false;
      }
    }
    if (LOCAL_MOUNT_REF.test(read)) {
      violations.push({
        check,
        path,
        line: i + 1,
        message: MOUNT_MESSAGE
      });
    } else if (!inFrontMatter && !inFootnote && !BLOCKQUOTE.test(line) && STORAGE_REF.test(read)) {
      violations.push({
        check,
        path,
        line: i + 1,
        message: STORAGE_MESSAGE
      });
    }
  }
  return violations;
}
function h2Headings(text) {
  const lines = text.split(`
`);
  const inFence = fenceScanner();
  const headings = [];
  for (let i = frontMatterEnd(lines) + 1;i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (inFence(line))
      continue;
    const raw = H2_HEADING.exec(line)?.[1];
    if (raw === undefined)
      continue;
    const numbered = NUMBERED_H2.exec(raw);
    headings.push(numbered ? {
      line: i + 1,
      raw,
      number: {
        ch: Number.parseInt(numbered[1] ?? "", 10),
        sec: Number.parseInt(numbered[2] ?? "", 10),
        title: (numbered[3] ?? "").trim()
      }
    } : { line: i + 1, raw });
  }
  return headings;
}
function checkFixedSections(path, chapterNum, text) {
  const violations = [];
  const headings = h2Headings(text);
  for (const [idx, expectedTitle] of REQUIRED_SECTIONS.entries()) {
    const expectedSec = idx + 1;
    const found = headings[idx];
    if (!found) {
      violations.push({
        check: ID3,
        path,
        line: 1,
        message: `\uC124\uACC4\uC11C \uC7A5\uC758 \uACE0\uC815 \uC704\uACC4\uAC00 \uBE60\uC84C\uB2E4: '## ${chapterNum}.${expectedSec} ${expectedTitle}' \uC808\uC774 \uD544\uC694\uD558\uB2E4`
      });
      break;
    }
    const { number } = found;
    if (number?.ch !== chapterNum || number.sec !== expectedSec || number.title !== expectedTitle) {
      violations.push({
        check: ID3,
        path,
        line: found.line,
        message: `\uC124\uACC4\uC11C \uC7A5\uC758 \uC808 \uBC88\uD638\xB7\uC704\uACC4\uAC00 \uC5B4\uAE0B\uB0AC\uB2E4: '## ${found.raw}' \uB300\uC2E0 '## ${chapterNum}.${expectedSec} ${expectedTitle}' \uC774\uC5B4\uC57C \uD55C\uB2E4`
      });
    }
  }
  return violations;
}
function checkSectionNumbers(path, chapterNum, text) {
  const violations = [];
  let expected = 1;
  for (const { line, raw, number } of h2Headings(text)) {
    if (number === undefined) {
      violations.push({
        check: ID3,
        path,
        line,
        message: `${/^\d+\./.test(raw) ? "\uC124\uACC4\uC11C \uC808 \uBC88\uD638\uC758 \uAF34\uC774 \uB2E4\uB974\uB2E4" : "\uC124\uACC4\uC11C \uC808\uC5D0 \uBC88\uD638\uAC00 \uC5C6\uB2E4"}: '## ${raw}' \uB300\uC2E0 '## ${chapterNum}.${expected} <\uC81C\uBAA9>' \uAF34\uC774\uC5B4\uC57C \uD55C\uB2E4`
      });
      continue;
    }
    if (number.ch !== chapterNum || number.sec !== expected) {
      violations.push({
        check: ID3,
        path,
        line,
        message: `\uC124\uACC4\uC11C \uC808 \uBC88\uD638\uAC00 \uC5B4\uAE0B\uB0AC\uB2E4: '## ${raw}' \uC790\uB9AC\uC5D0\uB294 ${chapterNum}.${expected}\uC808\uC774 \uC640\uC57C \uD55C\uB2E4`
      });
    }
    expected = number.sec + 1;
  }
  return violations;
}
var designLayoutCheck = {
  info: {
    id: ID3,
    rules: ["DATA-19"],
    summary: LAYOUT_SUMMARY
  },
  run: (workspace) => {
    const violations = [];
    for (const folder of chapterFolders(workspace)) {
      const chapters = [];
      for (const name of folder.files) {
        const path = `${folder.relDir}/${name}`;
        if (name === "README.md") {
          if (!folder.edition)
            violations.push(...checkNasRefs(ID3, path, readText(workspace, path)));
          continue;
        }
        if (/^status\.md$/i.test(name)) {
          violations.push({
            check: ID3,
            path,
            line: 1,
            message: "design \uD3F4\uB354\uC5D0 \uC190\uC73C\uB85C \uC4F4 status \uBB38\uC11C\uB97C \uB450\uC9C0 \uC54A\uB294\uB2E4: \uC9C4\uD589\uC740 \uC124\uACC4\uC11C\uC5D0 \uC62E\uACA8 \uC801\uC9C0 \uC54A\uB294\uB2E4. \uB3C4\uAD6C\uAC00 \uB9CC\uB4DC\uB294 \uC81C\uD488 \uD604\uD669\uC5D0\uC11C \uC77D\uB294\uB2E4"
          });
          continue;
        }
        const match = CHAPTER_FILE.exec(name);
        if (!match) {
          violations.push({
            check: ID3,
            path,
            line: 1,
            message: `\uC124\uACC4\uC11C \uC7A5 \uD30C\uC77C \uC774\uB984\uC774 \uADDC\uCE59(00-<slug>.md)\uC5D0 \uB9DE\uC9C0 \uC54A\uB294\uB2E4: ${name}`
          });
          continue;
        }
        chapters.push({ num: Number.parseInt(match[1] ?? "0", 10), file: name, path });
      }
      for (const [i, ch] of chapters.entries()) {
        if (ch.num !== i) {
          violations.push({
            check: ID3,
            path: ch.path,
            line: 1,
            message: `\uC124\uACC4\uC11C \uC7A5 \uBC88\uD638\uB294 00\uBD80\uD130 1\uC529 \uC5F0\uC18D\uC774\uC5B4\uC57C \uD55C\uB2E4: ${String(i).padStart(2, "0")}\uBC88 \uCC28\uB840\uC5D0 ${ch.file}\uAC00 \uC788\uB2E4`
          });
          break;
        }
      }
      for (const ch of chapters) {
        const text = readText(workspace, ch.path);
        if (folder.edition)
          violations.push(...checkSectionNumbers(ch.path, ch.num, text));
        else
          violations.push(...checkNasRefs(ID3, ch.path, text), ...checkFixedSections(ch.path, ch.num, text));
      }
    }
    return violations;
  }
};
var designSelfContainedCheck = {
  info: {
    id: SELF_CONTAINED_ID,
    rules: ["DATA-19"],
    summary: SELF_CONTAINED_SUMMARY
  },
  run: (workspace) => chapterFolders(workspace).filter((folder) => folder.edition).flatMap((folder) => folder.files.flatMap((name) => {
    const path = `${folder.relDir}/${name}`;
    return checkNasRefs(SELF_CONTAINED_ID, path, readText(workspace, path));
  }))
};

// packs/docs/checks/src/checks/doc-numbering.ts
import { existsSync as existsSync16 } from "fs";
import { join as join19, posix as posix8 } from "path";
var ID4 = "doc-numbering";
var DOCS_PREFIX = "docs/";
var DOCS_SCHEMAS_PREFIX = "docs/schemas/";
var DESIGN_LAYOUT_DOC = /^docs\/design\/[^/]+\/(?:(?:spec|product)\/)?[^/]+\.md$/;
var FIXED_NAMES_LOWER = new Set([
  "readme.md",
  "agents.md",
  "claude.md",
  "changelog.md",
  "contributing.md",
  "license.md",
  "security.md",
  "summary.md",
  "index.md"
]);
var NUMBERED_DOC = /^(\d{3})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;
var SPEC_SERIAL_DOC = /^[A-Z][A-Z0-9]*-\d{4}(?:-[a-z0-9]+)*\.md$/;
var DATED_DOC = /^\d{4}-\d{2}-\d{2}(?:-[a-z0-9]+)*\.md$/;
var SEMVER_DOC = /^v?\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?\.md$/;
var ADR_DOC = /^(\d{4})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
var LETTER_SUFFIX_PREFIX = /^(\d+)[a-zA-Z]+-/;
var DIGITS_PREFIX = /^(\d+)-/;
var MAX_DOC_NUM = 999;
var formatThree = (n) => String(n).padStart(3, "0");
var formatFour = (n) => String(n).padStart(4, "0");
function inDocsSite(root, dir, cache) {
  let current = dir;
  const visited = [];
  while (current === "docs" || current.startsWith(DOCS_PREFIX)) {
    const cached = cache.get(current);
    if (cached !== undefined) {
      for (const item of visited)
        cache.set(item, cached);
      return cached;
    }
    visited.push(current);
    if (existsSync16(join19(root, current, "meta.json"))) {
      for (const item of visited)
        cache.set(item, true);
      return true;
    }
    if (current === "docs")
      break;
    current = posix8.dirname(current);
  }
  for (const item of visited)
    cache.set(item, false);
  return false;
}
function nextAppendNumber(used) {
  if (used.size === 0)
    return 0;
  let max = 0;
  for (const n of used) {
    if (n > max)
      max = n;
  }
  const nextDecade = (Math.floor(max / 10) + 1) * 10;
  if (nextDecade <= 990)
    return nextDecade;
  for (let n = max + 1;n <= MAX_DOC_NUM; n++) {
    if (!used.has(n))
      return n;
  }
  return;
}
function nextInsertAfter(used, anchor) {
  const upper = Math.min((Math.floor(anchor / 10) + 1) * 10, MAX_DOC_NUM + 1);
  if (anchor + 1 >= upper)
    return { kind: "none", anchor };
  for (let n = anchor + 1;n < upper; n++) {
    if (!used.has(n))
      return { kind: "slot", anchor, num: n };
  }
  return { kind: "full", anchor, upper: upper - 1 };
}
function folderInsertExample(used) {
  if (used.size === 0)
    return;
  const sorted = [...used].sort((a, b) => a - b);
  const checkedDecades = new Set;
  for (const n of sorted) {
    const decade = Math.floor(n / 10) * 10;
    if (checkedDecades.has(decade))
      continue;
    checkedDecades.add(decade);
    const base = used.has(decade) ? decade : n;
    const suggestion = nextInsertAfter(used, base);
    if (suggestion.kind === "slot")
      return suggestion;
  }
  const first = sorted[0];
  return first === undefined ? undefined : nextInsertAfter(used, first);
}
function numberingGuidance(used, anchorHint) {
  if (used.size === 0) {
    return "\uC774 \uD3F4\uB354\uC758 \uCCAB \uBB38\uC11C\uB294 '000-', \uB2E4\uC74C \uBB38\uC11C\uB294 '010-', \uC0AC\uC774 \uB07C\uC6CC \uB123\uAE30 \uBC88\uD638\uB294 '001-'\uC774\uB2E4";
  }
  const next = nextAppendNumber(used);
  const nextPart = next !== undefined ? `\uB2E4\uC74C \uBB38\uC11C \uBC88\uD638\uB294 '${formatThree(next)}-'` : "'999' \uB4A4\uB85C \uC774\uC5B4 \uBD99\uC77C \uBC88\uD638\uAC00 \uC5C6\uB2E4";
  const insert = anchorHint !== undefined ? nextInsertAfter(used, anchorHint) : folderInsertExample(used);
  if (insert === undefined)
    return next !== undefined ? `${nextPart}\uC774\uB2E4` : nextPart;
  if (insert.kind === "slot") {
    const insertPart = anchorHint !== undefined ? `'${formatThree(insert.anchor)}' \uB4A4\uC5D0 \uB07C\uC6CC \uB123\uC744 \uBC88\uD638\uB294 '${formatThree(insert.num)}-'\uC774\uB2E4` : `\uC0AC\uC774\uC5D0 \uB07C\uC6CC \uB123\uC744 \uBC88\uD638\uB294 '${formatThree(insert.anchor)}' \uB4A4 '${formatThree(insert.num)}-'\uCC98\uB7FC 1\uC529 \uC62C\uB9B0\uB2E4`;
    return next !== undefined ? `${nextPart}\uC774\uACE0, ${insertPart}` : `${nextPart}. ${insertPart}`;
  }
  const blockedPart = insert.kind === "none" ? `'${formatThree(insert.anchor)}' \uB4A4\uC5D0 \uB07C\uC6CC \uB123\uC744 \uBC88\uD638\uAC00 \uC5C6\uB2E4` : `'${formatThree(insert.anchor)}'~'${formatThree(insert.upper)}' \uC0AC\uC774 \uB07C\uC6CC \uB123\uAE30 \uBC88\uD638\uAC00 \uB2E4 \uCC3C\uB2E4`;
  return next !== undefined ? `${nextPart}\uC774\uACE0, ${blockedPart}` : `${nextPart}. ${blockedPart}`;
}
function inferAnchorFromLegacy(digits, used) {
  const parsed = Number.parseInt(digits, 10);
  if (Number.isNaN(parsed))
    return;
  if (digits.length === 3 && parsed <= MAX_DOC_NUM && used.has(parsed))
    return parsed;
  if (digits.length <= 2) {
    const scaled = parsed * 10;
    if (scaled <= MAX_DOC_NUM && used.has(scaled))
      return scaled;
  }
  return;
}
function invalidNameMessage(name, used) {
  const letterMatch = LETTER_SUFFIX_PREFIX.exec(name);
  if (letterMatch?.[1] !== undefined) {
    const anchor = inferAnchorFromLegacy(letterMatch[1], used);
    return `\uBC88\uD638 \uB4A4 \uC601\uBB38 \uC811\uBBF8\uC0AC(NNa-)\uB294 \uC4F0\uC9C0 \uC54A\uB294\uB2E4: ${name}. \uC138 \uC790\uB9AC \uC22B\uC790(NNN-<slug>.md)\uB9CC \uC4F4\uB2E4. ${numberingGuidance(used, anchor)}`;
  }
  const digitsMatch = DIGITS_PREFIX.exec(name);
  if (digitsMatch?.[1] !== undefined) {
    if (digitsMatch[1].length !== 3) {
      const anchor = inferAnchorFromLegacy(digitsMatch[1], used);
      return `\uBB38\uC11C \uBC88\uD638 \uC811\uB450\uC0AC\uB294 \uC138 \uC790\uB9AC \uC22B\uC790(000~999, 10\uB2E8\uC704 \uC99D\uAC00\xB7\uB07C\uC6CC \uB123\uAE30\uB294 1\uB2E8\uC704)\uC5EC\uC57C \uD55C\uB2E4: ${name}. ${numberingGuidance(used, anchor)}`;
    }
    const existingNum = Number.parseInt(digitsMatch[1], 10);
    const conflictNote = used.has(existingNum) ? `. '${digitsMatch[1]}' \uBC88\uD638\uB3C4 \uC774\uBBF8 \uC4F0\uC774\uACE0 \uC788\uC5B4 ${numberingGuidance(used, existingNum)}` : "";
    return `\uBB38\uC11C \uD30C\uC77C \uC774\uB984\uC758 \uC2AC\uB7EC\uADF8\uB294 \uC18C\uBB38\uC790 kebab-case(NNN-<slug>.md)\uC5EC\uC57C \uD55C\uB2E4: ${name}${conflictNote}`;
  }
  if (/^\d/.test(name)) {
    return `\uBB38\uC11C \uD30C\uC77C \uC774\uB984\uC774 \uADDC\uCE59(NNN-<slug>.md)\uC5D0 \uB9DE\uC9C0 \uC54A\uB294\uB2E4: ${name}. ${numberingGuidance(used)}`;
  }
  return `\uBB38\uC11C \uD30C\uC77C \uC774\uB984\uC5D0 \uC138 \uC790\uB9AC \uBC88\uD638 \uC811\uB450\uC0AC(NNN-<slug>.md)\uAC00 \uC5C6\uB2E4: ${name}. ${numberingGuidance(used)}`;
}
var docNumberingCheck = {
  info: {
    id: ID4,
    rules: ["DATA-24"],
    summary: "docs/ \uC544\uB798 \uC0AC\uB78C\uC774 \uC77D\uB294 \uB9C8\uD06C\uB2E4\uC6B4 \uBB38\uC11C\uC758 \uC138 \uC790\uB9AC \uBC88\uD638 \uC811\uB450\uC0AC(NNN-<slug>.md, 10\uB2E8\uC704\xB7\uB07C\uC6CC \uB123\uAE30 1\uB2E8\uC704, \uC601\uBB38 \uC811\uBBF8\uC0AC \uAE08\uC9C0)\uC640 \uAC19\uC740 \uD3F4\uB354 \uC548 \uBC88\uD638 \uC911\uBCF5 \uAE08\uC9C0 (DATA-24)"
  },
  run: (workspace) => {
    const docsSiteCache = new Map;
    const candidates = [];
    const usedNumbersByDir = new Map;
    const usedAdrsByDir = new Map;
    const usedNumbersOf = (dir) => {
      let set = usedNumbersByDir.get(dir);
      if (set === undefined) {
        set = new Set;
        usedNumbersByDir.set(dir, set);
      }
      return set;
    };
    const usedAdrsOf = (dir) => {
      let set = usedAdrsByDir.get(dir);
      if (set === undefined) {
        set = new Set;
        usedAdrsByDir.set(dir, set);
      }
      return set;
    };
    for (const path of workspace.prose) {
      if (!path.startsWith(DOCS_PREFIX) || !path.endsWith(".md") || path.endsWith(".gen.md") || path.startsWith(DOCS_SCHEMAS_PREFIX) || DESIGN_LAYOUT_DOC.test(path)) {
        continue;
      }
      const dir = posix8.dirname(path);
      if (inDocsSite(workspace.root, dir, docsSiteCache))
        continue;
      const name = posix8.basename(path);
      if (FIXED_NAMES_LOWER.has(name.toLowerCase()) || name.startsWith("_") || name === "STATUS.md" && existsSync16(join19(workspace.root, dir, "status.json"))) {
        continue;
      }
      if (SPEC_SERIAL_DOC.test(name) || DATED_DOC.test(name) || SEMVER_DOC.test(name)) {
        continue;
      }
      const adrMatch = ADR_DOC.exec(name);
      if (adrMatch?.[1] !== undefined) {
        const num = Number.parseInt(adrMatch[1], 10);
        usedAdrsOf(dir).add(num);
        candidates.push({ dir, path, name, kind: "adr", prefix: adrMatch[1], num });
        continue;
      }
      const numberedMatch = NUMBERED_DOC.exec(name);
      if (numberedMatch?.[1] !== undefined) {
        const num = Number.parseInt(numberedMatch[1], 10);
        usedNumbersOf(dir).add(num);
        candidates.push({ dir, path, name, kind: "numbered", prefix: numberedMatch[1], num });
        continue;
      }
      candidates.push({ dir, path, name, kind: "invalid" });
    }
    const violations = [];
    const seenByDir = new Map;
    for (const item of candidates) {
      const used = usedNumbersOf(item.dir);
      if (item.kind === "invalid") {
        violations.push({
          check: ID4,
          path: item.path,
          line: 1,
          message: invalidNameMessage(item.name, used)
        });
        continue;
      }
      let seen = seenByDir.get(item.dir);
      if (seen === undefined) {
        seen = new Map;
        seenByDir.set(item.dir, seen);
      }
      const prefix = item.prefix ?? "";
      const first = seen.get(prefix);
      if (first === undefined) {
        seen.set(prefix, item.name);
        continue;
      }
      if (item.kind === "adr") {
        const adrs = usedAdrsOf(item.dir);
        let maxAdr = 0;
        for (const n of adrs) {
          if (n > maxAdr)
            maxAdr = n;
        }
        const adrHint = maxAdr < 9999 ? `\uB2E4\uC74C ADR \uBC88\uD638\uB294 '${formatFour(maxAdr + 1)}-'\uC774\uB2E4` : "\uACB9\uCE58\uC9C0 \uC54A\uB294 4\uC790\uB9AC ADR \uBC88\uD638\uB97C \uC4F4\uB2E4";
        violations.push({
          check: ID4,
          path: item.path,
          line: 1,
          message: `\uAC19\uC740 \uD3F4\uB354\uC5D0 ADR \uBC88\uD638 \uC811\uB450\uC0AC '${prefix}'\uAC00 \uC911\uBCF5\uB41C\uB2E4: '${first}'\uC640 \uACB9\uCE5C\uB2E4. ${adrHint}`
        });
        continue;
      }
      violations.push({
        check: ID4,
        path: item.path,
        line: 1,
        message: `\uAC19\uC740 \uD3F4\uB354\uC5D0 \uBC88\uD638 \uC811\uB450\uC0AC '${prefix}'\uAC00 \uC911\uBCF5\uB41C\uB2E4: '${first}'\uC640 \uACB9\uCE5C\uB2E4. ${numberingGuidance(used, item.num)}`
      });
    }
    return violations;
  }
};

// packs/docs/checks/src/checks/external-drop.ts
import { readFileSync as readFileSync16 } from "fs";
import { basename as basename3, join as join20 } from "path";
var ID5 = "external-drop";
var DOCS_PROSE = new Bun.Glob("docs/**/*.md");
var DROP_URL = /https?:\/\/[^/\s)>"]+\/drop\/[^\s)>"`]+/g;
var externalDropCheck = {
  info: {
    id: ID5,
    rules: ["DATA-23"],
    summary: "docs/**/*.md \uBCF8\uBB38(\uCF54\uB4DC \uD39C\uC2A4\uC640 \uC778\uC6A9\uBB38 \uC81C\uC678)\uC5D0 \uC801\uD78C \uC678\uBD80 drop \uC8FC\uC18C(\uB8E8\uD2B8 `/drop/` \uACBD\uB85C)\uC758 \uB2E8\uB3C5 \uCD9C\uCC98 (DATA-23)"
  },
  run: (workspace) => workspace.prose.filter((path) => DOCS_PROSE.match(path) && basename3(path).toUpperCase() !== "CHANGELOG.MD").flatMap((path) => {
    const out = [];
    const inFence = fenceScanner();
    readFileSync16(join20(workspace.root, path), "utf8").split(`
`).forEach((line, at) => {
      if (inFence(line) || /^\s*>/.test(line))
        return;
      for (const [url] of line.matchAll(DROP_URL))
        out.push({
          check: ID5,
          path,
          line: at + 1,
          message: `\uC678\uBD80 drop \uC8FC\uC18C\uAC00 \uCD9C\uCC98\uB85C \uC801\uD600 \uC788\uB2E4: drop\uC740 \uB9CC\uB8CC\uB418\uBBC0\uB85C \uC6D0\uBCF8\uC744 \uC800\uC7A5\uC18C\uB098 \uC815\uBCF8 \uBCF4\uAD00\uC18C\uC5D0 \uB450\uACE0 \uADF8 \uACBD\uB85C\uB97C \uC778\uC6A9\uD55C\uB2E4 (${url})`
        });
    });
    return out;
  })
};

// packs/docs/checks/src/checks/hand-tables.ts
import { readdirSync as readdirSync8, readFileSync as readFileSync17 } from "fs";
import { join as join21 } from "path";
var ID6 = "hand-tables";
var DELIMITER = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;
function tableLines(text) {
  const lines = text.split(`
`);
  const out = [];
  const inFence = fenceScanner();
  for (let at = 0;at < lines.length; at++) {
    const line = lines[at] ?? "";
    if (inFence(line))
      continue;
    const next = lines[at + 1] ?? "";
    if (line.includes("|") && next.includes("|") && DELIMITER.test(next)) {
      out.push(at + 1);
      at++;
      while ((lines[at + 1] ?? "").includes("|"))
        at++;
    }
  }
  return out;
}
var handTablesCheck = {
  info: { id: ID6, rules: ["DATA-8"], summary: "\uB370\uC774\uD130 \uD30C\uC77C\uC774 \uC788\uB294 \uD3F4\uB354\uC758 \uC11C\uC220 \uB9C8\uD06C\uB2E4\uC6B4\uC5D0 \uC190\uC73C\uB85C \uC4F4 \uD45C (DATA-8)" },
  run: (workspace) => {
    const exclude = proseExclude(workspace.config);
    const dirs = [...new Set(workspace.data.filter((file) => !file.contract).map((file) => file.dir))].sort();
    const statusDirs = new Set(workspace.data.filter((file) => !file.contract && file.stem === "status").map((file) => file.dir));
    return dirs.flatMap((dir) => readdirSync8(join21(workspace.root, dir), { withFileTypes: true }).filter((entry) => entry.isFile() && entry.name.endsWith(".md") && !entry.name.endsWith(".gen.md") && !(entry.name === "STATUS.md" && statusDirs.has(dir))).map((entry) => dir === "." ? entry.name : `${dir}/${entry.name}`).filter((path) => !exclude.some((entry) => excludes(entry, path))).sort().flatMap((path) => {
      const text = readFileSync17(join21(workspace.root, path), "utf8");
      const lines = text.split(`
`);
      return tableLines(text).map((line) => ({ check: ID6, path, line, message: `\uB370\uC774\uD130 \uD3F4\uB354\uC758 \uC11C\uC220\uC5D0 \uC190\uC73C\uB85C \uC4F4 \uD45C\uAC00 \uC788\uB2E4: \uD45C\uB294 \uB370\uC774\uD130\uC5D0 \uCE78\uC744 \uB354\uD574 render\uB85C \uB9CC\uB4E0\uB2E4 (${(lines[line - 1] ?? "").trim().slice(0, 60)})` }));
    }));
  }
};

// packs/docs/checks/src/checks/vocabulary.ts
import { existsSync as existsSync17, readdirSync as readdirSync9, readFileSync as readFileSync18 } from "fs";
import { basename as basename4, join as join22 } from "path";

// packs/docs/checks/src/source-text.ts
var JSON_STRING = /"((?:[^"\\]|\\.)*)"(\s*:)?/g;
function jsonValues(line) {
  const out = [];
  for (const match of line.matchAll(JSON_STRING))
    if (match[2] === undefined)
      out.push(match[1] ?? "");
  return out;
}
function closingQuote(source, from) {
  for (let at = from + 1;at < source.length && source[at] !== `
`; at++) {
    if (source[at] === "\\")
      at++;
    else if (source[at] === source[from])
      return at;
  }
  return from;
}
function withoutComments(source) {
  const out = [];
  let kept = 0;
  const open = [];
  let template = false;
  for (let at = 0;at < source.length; at++) {
    const char = source[at];
    if (char === "\\") {
      at++;
    } else if (template) {
      if (char === "`")
        template = false;
      else if (char === "$" && source[at + 1] === "{") {
        open.push("${");
        template = false;
        at++;
      }
    } else if (char === "/" && (source[at + 1] === "/" || source[at + 1] === "*")) {
      const block = source[at + 1] === "*";
      const found = source.indexOf(block ? "*/" : `
`, at + 2);
      const end = found === -1 ? source.length : block ? found + 2 : found;
      out.push(source.slice(kept, at), source.slice(at, end).replace(/[^\n]/g, " "));
      kept = end;
      at = end - 1;
    } else if (char === '"' || char === "'") {
      at = closingQuote(source, at);
    } else if (char === "`") {
      template = true;
    } else if (char === "{") {
      open.push("{");
    } else if (char === "}" && open.pop() === "${") {
      template = true;
    }
  }
  out.push(source.slice(kept));
  return out.join("");
}

// packs/docs/checks/src/checks/vocabulary.ts
var ID7 = "vocabulary";
var RECORDS = [
  "docs/schemas/**",
  "registry/vocabulary/**",
  "docs/annals/**",
  "docs/verification/**",
  "docs/decision-log/**",
  "docs/lost-tech/**",
  "**/CHANGELOG.md"
];
var CATALOGS = "**/messages/*.json";
var GENERATED_SOURCE = ["**/paraglide/**", "**/*.gen.ts", "**/*.gen.tsx"];
var HANGUL = /[\uAC00-\uD7A3]/;
function buildPattern(word, isPattern) {
  if (isPattern)
    return new RegExp(word);
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (/^[A-Za-z0-9_.-]+$/.test(word)) {
    return new RegExp(`(?<![A-Za-z0-9_])${escaped}(?![A-Za-z0-9_])`, "i");
  }
  return new RegExp(escaped);
}
var matched = (entry, found) => entry.pattern ? found.groups?.["word"] ?? found[0] : entry.banned;
function preferredTerm(prefLabel, lang, replacement, fallbackId) {
  if (typeof replacement === "string")
    return replacement;
  if (prefLabel) {
    const byLang = prefLabel[lang];
    if (typeof byLang === "string" && byLang.length > 0)
      return byLang;
    if (typeof prefLabel["ko"] === "string" && prefLabel["ko"].length > 0)
      return prefLabel["ko"];
    if (typeof prefLabel["en"] === "string" && prefLabel["en"].length > 0)
      return prefLabel["en"];
    for (const v of Object.values(prefLabel)) {
      if (typeof v === "string" && v.length > 0)
        return v;
    }
  }
  return fallbackId;
}
function loadVocabulary(root, dataPaths) {
  const vocabFiles = new Set;
  for (const path of dataPaths) {
    const name = basename4(path);
    if (name === "vocabulary.json" || name.endsWith(".vocabulary.json") || path.startsWith("registry/vocabulary/")) {
      vocabFiles.add(path);
    }
  }
  const schemasDir = join22(root, "docs", "schemas");
  if (existsSync17(schemasDir)) {
    for (const entry of readdirSync9(schemasDir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith(".json") || entry.name === "pins.json")
        continue;
      if (entry.name.endsWith(".schema.json") || entry.name.endsWith(".invariants.json") || entry.name.endsWith(".render.json"))
        continue;
      vocabFiles.add(`docs/schemas/${entry.name}`);
    }
  }
  const entries = [];
  const labels = new Set;
  for (const relPath of vocabFiles) {
    const { json: parsed } = parseJson(readFileSync18(join22(root, relPath), "utf8"));
    if (!isRecord2(parsed))
      continue;
    const schema = parsed["$schema"];
    const concepts = parsed["concepts"];
    if (typeof schema !== "string" || !schema.endsWith("vocabulary.schema.json") || !Array.isArray(concepts))
      continue;
    for (const concept of concepts) {
      if (!isRecord2(concept))
        continue;
      const prefLabel = isRecord2(concept["prefLabel"]) ? concept["prefLabel"] : undefined;
      for (const label of Object.values(prefLabel ?? {}))
        if (typeof label === "string")
          labels.add(label);
      const altLabel = concept["altLabel"];
      if (Array.isArray(altLabel)) {
        for (const alt of altLabel)
          if (isRecord2(alt) && typeof alt["value"] === "string")
            labels.add(alt["value"]);
      }
      const hiddenLabel = concept["hiddenLabel"];
      if (!Array.isArray(hiddenLabel))
        continue;
      const fallbackId = typeof concept["id"] === "string" ? concept["id"] : "";
      for (const hidden of hiddenLabel) {
        if (!isRecord2(hidden))
          continue;
        const value = hidden["value"];
        if (typeof value !== "string" || value.length === 0)
          continue;
        const scope = hidden["scope"];
        const prose = !Array.isArray(scope) || scope.includes("design");
        const ui = !Array.isArray(scope) || scope.includes("ui");
        if (!prose && !ui)
          continue;
        const lang = typeof hidden["lang"] === "string" ? hidden["lang"] : "ko";
        const status = hidden["status"] === "deprecated" ? "deprecated" : "superseded";
        const replacement = preferredTerm(prefLabel, lang, hidden["replacement"], fallbackId);
        const pattern = hidden["pattern"] === true;
        entries.push({
          banned: value,
          replacement,
          status,
          regex: buildPattern(value, pattern),
          pattern,
          prose,
          ui
        });
      }
    }
  }
  const terms = [...labels].filter((term) => entries.some((entry) => {
    const found = entry.regex.exec(term);
    return found !== null && matched(entry, found) !== term;
  }));
  return { entries, terms };
}
function findIn(path, lines, entries, terms) {
  const out = [];
  for (const { line, text } of lines) {
    let cleaned = text.replace(/https?:\/\/[^\s)>'"]+/g, " ");
    for (const term of terms)
      cleaned = cleaned.replaceAll(term, " ");
    for (const entry of entries) {
      const found = entry.regex.exec(cleaned);
      if (found === null)
        continue;
      const kind = entry.status === "deprecated" ? "\uBE44\uAD8C\uC7A5" : "\uAE08\uC9C0";
      const guidance = entry.replacement === "" ? "\uB300\uCCB4\uC5B4 \uC5C6\uC774 \uC0AD\uC81C\uD55C\uB2E4" : `\uC815\uBCF8 \uD45C\uAE30 '${entry.replacement}'\uC744 \uC4F4\uB2E4`;
      out.push({
        check: ID7,
        path,
        line,
        message: `${kind} \uD45C\uAE30 '${matched(entry, found)}'\uB97C \uC37C\uB2E4: ${guidance}`
      });
    }
  }
  return out;
}
var isRead = (path) => !isTestPath(path) && !RECORDS.some((entry) => excludes(entry, path));
var numbered = (text) => text.split(`
`).map((line, index) => ({ line: index + 1, text: line }));
function findInUi(workspace, { entries, terms }) {
  const ui = entries.filter((entry) => entry.ui);
  if (ui.length === 0)
    return [];
  const { root, config } = workspace;
  const exclude = proseExclude(config);
  const read = (path) => readFileSync18(join22(root, path), "utf8");
  const catalogs = walkFiles(root, [CATALOGS], exclude).filter(isRead).flatMap((path) => findIn(path, numbered(read(path)).flatMap(({ line, text }) => jsonValues(text).map((value) => ({ line, text: value }))), ui, terms));
  if (config.uiSources.length === 0)
    return catalogs;
  const hangul = ui.filter((entry) => HANGUL.test(entry.banned));
  const sources = walkFiles(root, config.uiSources, [...exclude, ...GENERATED_SOURCE]).filter((path) => /\.[cm]?tsx?$/.test(path) && isRead(path)).flatMap((path) => findIn(path, numbered(withoutComments(read(path))), hangul, terms));
  return [...catalogs, ...sources];
}
var vocabularyCheck = {
  info: {
    id: ID7,
    rules: ["DATA-20"],
    summary: "\uC5B4\uD718 \uC815\uBCF8(vocabulary.schema.json)\uC758 \uAE08\uC9C0 \uD45C\uAE30(hiddenLabel)\uAC00 \uC11C\uC220 \uB9C8\uD06C\uB2E4\uC6B4\uACFC UI \uBB38\uAD6C(\uBA54\uC2DC\uC9C0 \uCE74\uD0C8\uB85C\uADF8, `uiSources`\uC758 TS\xB7TSX)\uC5D0 \uC4F0\uC600\uB294\uC9C0 \uAC80\uC0AC. \uC2DC\uD5D8, \uC8FC\uC11D, \uCF54\uB4DC \uBE14\uB85D, \uC778\uB77C\uC778 \uCF54\uB4DC, \uC778\uC6A9\uBB38\uC740 \uC77D\uC9C0 \uC54A\uB294\uB2E4 (DATA-20)",
    severity: "warning"
  },
  run: (workspace) => {
    const vocabulary = loadVocabulary(workspace.root, workspace.data.map((f) => f.path));
    if (vocabulary.entries.length === 0)
      return [];
    const prose = vocabulary.entries.filter((entry) => entry.prose);
    const inProse = prose.length === 0 ? [] : workspace.prose.filter(isRead).flatMap((path) => findIn(path, proseLines(readFileSync18(join22(workspace.root, path), "utf8")), prose, vocabulary.terms));
    return [...inProse, ...findInUi(workspace, vocabulary)];
  }
};

// packs/docs/checks/src/checks/invariants.ts
import { existsSync as existsSync18 } from "fs";
import { posix as posix9 } from "path";

// packs/docs/checks/src/schemas/invariants.ts
var path2 = string2().regex(/^\$/);
var rowPath = string2().regex(/^\$/).meta({ description: "\uD589 \uACBD\uB85C: `$`\uAC00 \uBB38\uC11C\uAC00 \uC544\uB2C8\uB77C \uADF8 \uD589(\uB610\uB294 join\uD55C \uD589)\uC774\uB2E4." });
var join23 = strictObject({
  field: string2().min(1),
  in: path2,
  key: string2().min(1)
}).meta({
  description: "\uD589\uC758 `field` \uAC12\uACFC `in`\uC774 \uACE0\uB978 \uAC1D\uCCB4\uC758 `key` \uAC12\uC774 \uAC19\uC740 \uAC1D\uCCB4\uB97C \uADF8 \uD589\uC758 \uC9DD\uC73C\uB85C \uC0BC\uB294\uB2E4."
});
var base = {
  id: string2().regex(/^[a-z0-9][a-z0-9-]*$/).meta({ title: "id" }),
  rule: string2().min(1).meta({ title: "\uB73B", description: "\uC5B4\uAE30\uBA74 \uBB34\uC5C7\uC774 \uD2C0\uB9AC\uB294\uC9C0 \uD55C \uBB38\uC7A5." })
};
var invariant = discriminatedUnion("type", [
  strictObject({
    ...base,
    type: literal("references").meta({ title: "\uCC38\uC870: \uAC12\uB9C8\uB2E4 \uB2E4\uB978 \uBAA9\uB85D\uC758 id\uC5D0 \uC788\uB2E4" }),
    values: path2.meta({ description: "\uAC80\uC0AC\uD560 \uAC12\uB4E4" }),
    in: path2.meta({ description: "\uD5C8\uC6A9\uB418\uB294 \uAC12\uB4E4" })
  }),
  strictObject({
    ...base,
    type: literal("covered").meta({ title: "\uD3EC\uD568: id\uB9C8\uB2E4 \uC5B4\uB518\uAC00\uC5D0\uC11C \uC778\uC6A9\uB41C\uB2E4" }),
    ids: path2.meta({ description: "\uC778\uC6A9\uB418\uC5B4\uC57C \uD560 id\uB4E4" }),
    by: array(path2).min(1).meta({ description: "\uC778\uC6A9\uD558\uB294 \uAC12\uB4E4" })
  }),
  strictObject({
    ...base,
    type: literal("reachable").meta({ title: "\uB3C4\uB2EC: \uBFCC\uB9AC\uC5D0\uC11C \uAC04\uC120\uC744 \uB530\uB77C \uBAA8\uB4E0 \uB178\uB4DC\uC5D0 \uB2FF\uB294\uB2E4" }),
    nodes: path2.meta({ description: "\uB178\uB4DC id\uB4E4" }),
    roots: path2.meta({ description: "\uBFCC\uB9AC id\uB4E4" }),
    edges: path2.meta({ description: "\uAC04\uC120 \uAC1D\uCCB4\uB4E4" }),
    from: string2().min(1).meta({ description: "\uAC04\uC120 \uAC1D\uCCB4\uC5D0\uC11C \uCD9C\uBC1C id\uC758 \uD544\uB4DC \uC774\uB984" }),
    to: string2().min(1).meta({ description: "\uAC04\uC120 \uAC1D\uCCB4\uC5D0\uC11C \uB3C4\uCC29 id\uC758 \uD544\uB4DC \uC774\uB984" })
  }),
  strictObject({
    ...base,
    type: literal("unique").meta({ title: "\uC720\uC77C: \uAC12\uC774 \uC11C\uB85C \uB2E4\uB974\uB2E4" }),
    values: path2.meta({ description: "\uC11C\uB85C \uB2EC\uB77C\uC57C \uD560 \uAC12\uB4E4" }),
    fields: array(string2().min(1)).min(1).meta({
      description: "\uC788\uC73C\uBA74 `values`\uAC00 \uACE0\uB978 \uAC1D\uCCB4\uB9C8\uB2E4 \uC774 \uCE78\uB4E4\uC758 \uAC12 \uBB36\uC74C\uC774 \uC11C\uB85C \uB2EC\uB77C\uC57C \uD55C\uB2E4(\uC608: \uAC19\uC740 \uB300\uC0C1\uC5D0 \uAC19\uC740 \uCC28\uC6D0\uC758 \uC810\uC218\uAC00 \uB458 \uC5C6\uB2E4)"
    }).optional()
  }),
  strictObject({
    ...base,
    type: literal("disjoint-patterns").meta({ title: "\uC8FC\uC18C \uBD84\uB9AC: \uB450 \uC8FC\uC18C \uD328\uD134\uC774 \uAC19\uC740 URL\uC5D0 \uB9DE\uC9C0 \uC54A\uB294\uB2E4" }),
    patterns: path2.meta({ description: "\uC8FC\uC18C \uD328\uD134 \uBB38\uC790\uC5F4\uB4E4" }),
    syntax: literal("url-pattern").meta({ description: "`/`\uB85C \uB098\uB208 \uB9C8\uB514\uAC00 \uAE00\uC790 \uADF8\uB300\uB85C, `:\uC774\uB984`, \uB610\uB294 \uB9C8\uC9C0\uB9C9 `*`\uC778 \uD328\uD134" })
  }),
  strictObject({
    ...base,
    type: literal("covered-per-row").meta({ title: "\uD589\uB9C8\uB2E4 \uD3EC\uD568: \uD589\uC758 \uC9DD\uC774 \uC694\uAD6C\uD558\uB294 \uAC12\uC744 \uD589\uC774 \uBAA8\uB450 \uC900\uB2E4" }),
    rows: path2,
    join: join23.optional(),
    ids: rowPath.meta({
      description: "\uC694\uAD6C\uB418\uB294 \uAC12\uB4E4. join\uC774 \uC788\uC73C\uBA74 \uC9DD \uD589\uC5D0\uC11C, \uC5C6\uC73C\uBA74 \uADF8 \uD589\uC5D0\uC11C \uACE0\uB978\uB2E4"
    }),
    by: rowPath.meta({ description: "\uADF8 \uD589\uC774 \uC8FC\uB294 \uAC12\uB4E4" }),
    byKeys: boolean2().meta({ description: "true\uBA74 `by`\uAC00 \uACE0\uB978 \uAC1D\uCCB4\uC758 \uD0A4 \uC774\uB984\uC744 \uAC12\uC73C\uB85C \uC13C\uB2E4" }).optional()
  }),
  strictObject({
    ...base,
    type: literal("required-when").meta({ title: "\uC870\uAC74\uBD80 \uD544\uC218: \uC870\uAC74\uC774 \uB9DE\uB294 \uD589\uC758 \uC9DD\uC740 \uC870\uAC74\uC2DD\uC744 \uB9CC\uC871\uD55C\uB2E4" }),
    rows: path2,
    join: join23.optional(),
    when: strictObject({
      left: rowPath.meta({ description: "\uC9DD \uD589(join\uC774 \uC5C6\uC73C\uBA74 \uADF8 \uD589)\uC758 \uAC12" }),
      op: _enum(["==", "!="]),
      right: rowPath.meta({ description: "\uADF8 \uD589\uC758 \uAC12" })
    }),
    then: rowPath.meta({
      description: "\uC9DD \uD589(join\uC774 \uC5C6\uC73C\uBA74 \uADF8 \uD589) \uD558\uB098\uB97C \uB2F4\uC740 \uBC30\uC5F4\uC744 `$`\uB85C \uB450\uACE0 \uD3C9\uAC00\uD574 \uD558\uB098 \uC774\uC0C1 \uACE8\uB77C\uC57C \uD558\uB294 \uD544\uD130 \uACBD\uB85C(`$[?@.back.kind == 'previous']`)."
    })
  }),
  strictObject({
    ...base,
    type: literal("in-range").meta({ title: "\uBC94\uC704: \uAC12\uC774 \uCD5C\uC19F\uAC12\uACFC \uCD5C\uB313\uAC12 \uC0AC\uC774\uC5D0 \uC788\uB2E4" }),
    values: path2.meta({ description: "\uBC94\uC704 \uC548\uC5D0 \uC788\uC5B4\uC57C \uD560 \uC218\uB4E4" }),
    min: path2.meta({ description: "\uCD5C\uC19F\uAC12 \uD558\uB098\uB97C \uACE0\uB974\uB294 \uACBD\uB85C" }),
    max: path2.meta({ description: "\uCD5C\uB313\uAC12 \uD558\uB098\uB97C \uACE0\uB974\uB294 \uACBD\uB85C" })
  })
]);
var InvariantsSchema = strictObject({
  $schema: string2(),
  schemaVersion: literal(1),
  kind: string2().regex(/^[a-z][a-z0-9-]*$/).meta({ title: "\uC885\uB958" }),
  invariants: array(invariant).min(1).meta({ title: "\uBD88\uBCC0\uC2DD" })
}).meta({
  $id: INVARIANTS_SCHEMA_ID,
  title: "\uBD88\uBCC0\uC2DD",
  description: "\uD55C \uC885\uB958\uC758 \uB370\uC774\uD130\uAC00 \uC2A4\uD0A4\uB9C8 \uBC16\uC5D0\uC11C \uC9C0\uCF1C\uC57C \uD558\uB294 \uAD00\uACC4. \uC2A4\uD0A4\uB9C8 \uC606 `<\uC885\uB958>.invariants.json`\uC5D0 \uB450\uACE0, \uACBD\uB85C\uB294 RFC 9535 JSONPath\uB85C \uC4F4\uB2E4. \uD589 \uACBD\uB85C(rowPath)\uC758 `$`\uB294 \uADF8 \uD589\uC774\uB2E4. `pack-docs check`\uAC00 \uB3CC\uB9B0\uB2E4."
});

// packs/docs/checks/src/url-pattern.ts
function segments(pattern) {
  const parts = pattern.split("/");
  return parts.map((text, at) => {
    if (text === "*" && at === parts.length - 1)
      return { kind: "rest" };
    if (text.startsWith(":") && text.length > 1)
      return { kind: "param" };
    return { kind: "literal", text };
  });
}
function overlaps(left, right) {
  const a = segments(left);
  const b = segments(right);
  for (let at = 0;; at++) {
    const x = a[at];
    const y = b[at];
    if (x === undefined || y === undefined)
      return x === undefined && y === undefined;
    if (x.kind === "rest" || y.kind === "rest")
      return true;
    if (x.kind === "literal" && y.kind === "literal") {
      if (x.text !== y.text)
        return false;
    } else if (x.kind === "literal" && x.text === "" || y.kind === "literal" && y.text === "")
      return false;
  }
}

// packs/docs/checks/src/checks/invariants.ts
var ID8 = "invariants";
function key(value) {
  if (Array.isArray(value))
    return `[${value.map(key).join(",")}]`;
  if (isRecord2(value))
    return `{${Object.keys(value).sort().map((name) => `${JSON.stringify(name)}:${key(value[name])}`).join(",")}}`;
  return JSON.stringify(value) ?? "undefined";
}
var show = (value) => typeof value === "string" ? value : JSON.stringify(value);
function nodes(path, data) {
  return find(path, data).map((node) => ({ value: node.value, path: node.normalizedPath() }));
}
var within2 = (path, row) => find(path, row).map((node) => node.value);
var rowName = (hit) => {
  const id = isRecord2(hit.value) ? hit.value["id"] : undefined;
  return typeof id === "string" || typeof id === "number" ? String(id) : hit.path;
};
function joinOf(invariant) {
  const join = invariant["join"];
  if (!isRecord2(join))
    return;
  return { field: String(join["field"]), in: String(join["in"]), key: String(join["key"]) };
}
function pairs(invariant, data) {
  const join = joinOf(invariant);
  const partners = join === undefined ? [] : nodes(join.in, data).map((hit) => hit.value);
  return nodes(String(invariant["rows"]), data).flatMap((row) => {
    if (!isRecord2(row.value))
      return [];
    if (join === undefined)
      return [{ row, partner: row.value }];
    const wanted = row.value[join.field];
    if (wanted === null || wanted === undefined)
      return [];
    const partner = partners.find((candidate) => isRecord2(candidate) && key(candidate[join.key]) === key(wanted));
    return partner === undefined ? [] : [{ row, partner }];
  });
}
function runInvariant(invariant, data) {
  const str = (name) => String(invariant[name]);
  switch (invariant["type"]) {
    case "references": {
      const allowed = new Set(nodes(str("in"), data).map((hit) => key(hit.value)));
      return nodes(str("values"), data).filter((hit) => !allowed.has(key(hit.value)));
    }
    case "covered": {
      const by = Array.isArray(invariant["by"]) ? invariant["by"].map(String) : [];
      const cited = new Set(by.flatMap((path) => nodes(path, data).map((hit) => key(hit.value))));
      return nodes(str("ids"), data).filter((hit) => !cited.has(key(hit.value)));
    }
    case "reachable": {
      const from = str("from");
      const to = str("to");
      const next = new Map;
      for (const edge of nodes(str("edges"), data)) {
        if (!isRecord2(edge.value))
          continue;
        const start = edge.value[from];
        const end = edge.value[to];
        if (start === null || start === undefined || end === null || end === undefined)
          continue;
        const list = next.get(key(start)) ?? [];
        list.push(key(end));
        next.set(key(start), list);
      }
      const reached = new Set;
      const queue = nodes(str("roots"), data).map((hit) => key(hit.value));
      for (let at = 0;at < queue.length; at++) {
        const current = queue[at] ?? "";
        if (reached.has(current))
          continue;
        reached.add(current);
        queue.push(...next.get(current) ?? []);
      }
      return nodes(str("nodes"), data).filter((hit) => !reached.has(key(hit.value)));
    }
    case "unique": {
      const first = new Map;
      const fields = Array.isArray(invariant["fields"]) ? invariant["fields"].map(String) : undefined;
      const identity = (value) => fields === undefined ? key(value) : key(fields.map((name) => isRecord2(value) ? value[name] : undefined));
      return nodes(str("values"), data).flatMap((hit) => {
        const at = first.get(identity(hit.value));
        if (at === undefined) {
          first.set(identity(hit.value), hit.path);
          return [];
        }
        return [{ ...hit, detail: `\uC55E\uC11C ${at}\uC5D0\uB3C4 \uC788\uB2E4` }];
      });
    }
    case "in-range": {
      const bound = (path) => {
        const value = nodes(path, data)[0]?.value;
        return typeof value === "number" ? value : undefined;
      };
      const min = bound(str("min"));
      const max = bound(str("max"));
      return nodes(str("values"), data).flatMap((hit) => {
        if (typeof hit.value !== "number")
          return [];
        const low = min !== undefined && hit.value < min;
        const high = max !== undefined && hit.value > max;
        return low || high ? [{ ...hit, detail: `${min ?? "(\uC5C6\uC74C)"}\uBD80\uD130 ${max ?? "(\uC5C6\uC74C)"}\uAE4C\uC9C0\uC5EC\uC57C \uD55C\uB2E4` }] : [];
      });
    }
    case "disjoint-patterns": {
      const patterns = nodes(str("patterns"), data).filter((hit) => typeof hit.value === "string");
      return patterns.flatMap((hit, at) => patterns.slice(0, at).filter((earlier) => overlaps(earlier.value, hit.value)).map((earlier) => ({ value: `${earlier.value} \u2194 ${hit.value}`, path: hit.path, detail: `\uC55E\uC11C ${earlier.path}\uC640 \uAC19\uC740 URL\uC5D0 \uB9DE\uB294\uB2E4` })));
    }
    case "covered-per-row": {
      const byKeys = invariant["byKeys"] === true;
      return pairs(invariant, data).flatMap(({ row, partner }) => {
        const given = new Set(within2(str("by"), row.value).flatMap((value) => byKeys ? isRecord2(value) ? Object.keys(value) : [] : [value]).map(key));
        const missing = new Map(within2(str("ids"), partner).map((value) => [key(value), value]));
        return [...missing].filter(([name]) => !given.has(name)).map(([, value]) => ({ value, path: row.path, row: rowName(row), detail: `\uC8FC\uC9C0 \uC54A\uC740 \uAC12 ${show(value)}` }));
      });
    }
    case "required-when": {
      const when = isRecord2(invariant["when"]) ? invariant["when"] : {};
      const op = String(when["op"]);
      return pairs(invariant, data).flatMap(({ row, partner }) => {
        const left = within2(String(when["left"]), partner)[0];
        const right = within2(String(when["right"]), row.value)[0];
        const equal = left === undefined || right === undefined ? left === right : key(left) === key(right);
        if (op === "==" ? !equal : equal)
          return [];
        if (find(str("then"), [partner]).length > 0)
          return [];
        const shown = (value) => value === undefined ? "(\uC5C6\uC74C)" : show(value);
        return [{ value: partner, path: row.path, row: rowName(row), detail: `${shown(left)} ${op} ${shown(right)}\uC778 \uD589\uC758 \uC9DD\uC774 \`${str("then")}\`\uC5D0 \uB9DE\uC9C0 \uC54A\uB294\uB2E4` }];
      });
    }
    default:
      return [];
  }
}
var describe3 = (found) => found.row === undefined ? `${found.invariant}: ${found.rule} \uC5B4\uAE0B\uB09C \uAC12 ${show(found.value)} (${found.path})${found.detail === undefined ? "" : ` ${found.detail}`}` : `${found.invariant}: ${found.rule} \uD589 ${found.row}: ${found.detail ?? ""} (${found.path})`;
var invariantsCheck = {
  info: {
    id: ID8,
    rules: ["DATA-13"],
    summary: "\uC2A4\uD0A4\uB9C8 \uC606 `<\uC885\uB958>.invariants.json`\uC758 \uCC38\uC870\xB7\uD3EC\uD568\xB7\uB3C4\uB2EC\xB7\uC720\uC77C\xB7\uC8FC\uC18C \uBD84\uB9AC\xB7\uD589\uBCC4 \uD3EC\uD568\xB7\uC870\uAC74\uBD80 \uD544\uC218 \uBD88\uBCC0\uC2DD\uC744 \uC5B4\uAE30\uB294 \uB370\uC774\uD130 (DATA-13)"
  },
  run: (workspace) => {
    const out = [];
    const files = new Map;
    const invariantsOf = (full, shown) => {
      if (!files.has(full)) {
        let parsed;
        try {
          parsed = readJsonFile(full);
        } catch (error) {
          out.push({ check: ID8, path: shown, line: 0, message: `JSON\uC774 \uC544\uB2C8\uB2E4: ${error instanceof Error ? error.message : String(error)}` });
          files.set(full, undefined);
          return [];
        }
        const errors = validateWithZod(InvariantsSchema, parsed);
        if (errors.length > 0) {
          for (const line of errors)
            out.push({ check: ID8, path: shown, line: 0, message: `\uBD88\uBCC0\uC2DD \uD30C\uC77C\uC774 \uD2C0\uB838\uB2E4: ${line}` });
          files.set(full, undefined);
        } else
          files.set(full, { invariants: isRecord2(parsed) && Array.isArray(parsed["invariants"]) ? parsed["invariants"].filter(isRecord2) : [] });
      }
      return files.get(full)?.invariants ?? [];
    };
    for (const file of workspace.data) {
      if (file.sidecar)
        continue;
      const ref = schemaRef(workspace, file);
      if (!ref.ok || file.json === undefined || !isJson(file.json))
        continue;
      const full = ref.full.replace(/\.schema\.json$/, ".invariants.json");
      if (full === ref.full || !existsSync18(full))
        continue;
      const shown = displayPath(workspace.root, full);
      const found = [];
      for (const invariant of invariantsOf(full, shown)) {
        const id = String(invariant["id"]);
        const rule = String(invariant["rule"]);
        try {
          for (const hit of runInvariant(invariant, file.json))
            found.push({ ...hit, invariant: id, rule });
        } catch (error) {
          out.push({ check: ID8, path: file.path, line: 0, message: `${id}: JSONPath\uB97C \uD480\uC9C0 \uBABB\uD588\uB2E4 ${error instanceof Error ? error.message : String(error)} (${posix9.basename(shown)})` });
        }
      }
      for (const f of found)
        out.push({ check: ID8, path: file.path, line: 0, message: `${describe3(f)} \uBD88\uBCC0\uC2DD ${shown}` });
    }
    return out;
  }
};

// packs/docs/checks/src/render/report-doc.ts
var LABEL_ROOM = 18;
function labelWidth(label) {
  let width = 0;
  for (const char of label)
    width += char > "\u2E7F" ? 2 : 1;
  return width;
}
var records2 = (value) => Array.isArray(value) ? value.filter(isRecord2) : [];
var str = (record, key) => {
  const value = record[key];
  return typeof value === "string" && value !== "" ? value : undefined;
};
var strings = (value) => Array.isArray(value) ? value.filter((one) => typeof one === "string") : [];

// packs/docs/checks/src/render/overview.ts
function overviewOf(data) {
  const overview = data["overview"];
  if (!isRecord2(overview))
    return;
  const blocks = records2(overview["blocks"]).map((block) => {
    const at = isRecord2(block["position"]) ? block["position"] : {};
    return {
      id: str(block, "id") ?? "",
      name: str(block, "name") ?? "",
      summary: str(block, "summary") ?? "",
      areaIds: strings(block["areaIds"]),
      position: { column: Number(at["column"]), row: Number(at["row"]) }
    };
  });
  return {
    blocks: blocks.sort((a, b) => a.position.row - b.position.row || a.position.column - b.position.column),
    links: records2(overview["links"]).map((link) => ({
      from: str(link, "from") ?? "",
      to: str(link, "to") ?? "",
      label: str(link, "label") ?? ""
    })),
    others: strings(overview["others"])
  };
}
function overviewProblems(data) {
  const overview = overviewOf(data);
  if (overview === undefined)
    return [];
  const { blocks, links, others } = overview;
  const problems = [];
  const areas = records2(data["areas"]);
  const ids = areas.map((area) => str(area, "id") ?? "");
  const held = [...blocks.flatMap((block) => block.areaIds), ...others];
  for (const id of ids)
    if (held.filter((one) => one === id).length !== 1)
      problems.push(`\uC601\uC5ED ${id}\uB294 \uBB36\uC74C \uD558\uB098\uB098 others\uC5D0 \uC815\uD655\uD788 \uD55C \uBC88 \uC788\uC5B4\uC57C \uD55C\uB2E4`);
  for (const id of new Set(held))
    if (!ids.includes(id))
      problems.push(`\uC5C6\uB294 \uC601\uC5ED ${id}\uB97C \uC801\uC5C8\uB2E4`);
  for (const { id, name } of blocks)
    if (name.split(/\s+/).length > 3)
      problems.push(`\uBB36\uC74C ${id}\uC758 \uC774\uB984 \u300C${name}\u300D\uC774 \uC138 \uB0B1\uB9D0\uC744 \uB118\uB294\uB2E4`);
  const byId = new Map(blocks.map((block) => [block.id, block]));
  if (byId.size !== blocks.length)
    problems.push("\uBB36\uC74C id\uAC00 \uACB9\uCE5C\uB2E4");
  const cells = new Map;
  for (const { id, position } of blocks) {
    const cell = `${position.column},${position.row}`;
    const other = cells.get(cell);
    if (other !== undefined)
      problems.push(`\uBB36\uC74C ${other}\uC640 ${id}\uAC00 \uAC19\uC740 \uC790\uB9AC(column ${position.column}, row ${position.row})\uB2E4`);
    cells.set(cell, id);
  }
  const areaBlock = new Map(blocks.flatMap((block) => block.areaIds.map((id) => [id, block.id])));
  const blocksOf = new Map;
  for (const area of areas) {
    const block = areaBlock.get(str(area, "id") ?? "");
    if (block === undefined)
      continue;
    for (const member of strings(area["componentIds"]))
      blocksOf.set(member, (blocksOf.get(member) ?? new Set).add(block));
  }
  const at = (connection, end) => Array.from(blocksOf.get(str(connection, end) ?? "") ?? []);
  const joined = new Set(records2(data["connections"]).flatMap((one) => at(one, "from").flatMap((from) => at(one, "to").map((to) => `${from}\x00${to}`))));
  const linked = new Set;
  for (const { from, to, label } of links) {
    const shown = `links\uC758 ${from} \u2192 ${to} \u300C${label}\u300D`;
    const width = labelWidth(label);
    if (width > LABEL_ROOM)
      problems.push(`${shown}: \uD654\uC0B4\uD45C\uC5D0\uC11C \uC798\uB9B0\uB2E4. \uD55C\uAE00 \uC544\uD649 \uC790(\uD3ED ${LABEL_ROOM}) \uC548\uC73C\uB85C \uC4F4\uB2E4(\uC9C0\uAE08 ${width})`);
    if (!byId.has(from) || !byId.has(to))
      problems.push(`${shown}: \uC5C6\uB294 \uBB36\uC74C\uC744 \uC787\uB294\uB2E4`);
    else if (from === to)
      problems.push(`${shown}: \uC790\uAE30 \uC790\uC2E0\uC744 \uC787\uB294\uB2E4`);
    else if (!joined.has(`${from}\x00${to}`) && !joined.has(`${to}\x00${from}`))
      problems.push(`${shown}: \uB450 \uBB36\uC74C\uC758 \uAD6C\uC131 \uC694\uC18C\uB97C \uC787\uB294 \uC5F0\uACB0\uC774 connections\uC5D0 \uC5C6\uB2E4`);
    const pair = from < to ? `${from}\x00${to}` : `${to}\x00${from}`;
    if (linked.has(pair))
      problems.push(`${shown}: \uB450 \uBB36\uC74C\uC744 \uB450 \uBC88 \uC787\uB294\uB2E4`);
    linked.add(pair);
  }
  return problems;
}

// packs/docs/checks/src/checks/overview.ts
var ID9 = "overview";
var overviewCheck = {
  info: {
    id: ID9,
    rules: ["DATA-19"],
    summary: "\uC124\uACC4\uC11C\uC758 `overview`: \uC601\uC5ED\uB9C8\uB2E4 \uBB36\uC74C \uD558\uB098\uB098 `others`\uC5D0 \uC815\uD655\uD788 \uD55C \uBC88, \uACB9\uCE58\uC9C0 \uC54A\uB294 \uC790\uB9AC, \uC138 \uB0B1\uB9D0 \uC548\uC758 \uC774\uB984, \uC2E4\uC81C \uC5F0\uACB0\uC774 \uC788\uACE0 \uC798\uB9AC\uC9C0 \uC54A\uB294 `links` (DATA-19)"
  },
  run: (workspace) => workspace.data.flatMap((file) => file.stem !== "design" || file.sidecar || !isRecord2(file.json) ? [] : overviewProblems(file.json).map((message) => ({
    check: ID9,
    path: file.path,
    line: 0,
    message
  })))
};

// packs/docs/checks/src/checks/pins.ts
import { existsSync as existsSync19, readFileSync as readFileSync19 } from "fs";
import { join as join24 } from "path";

// packs/docs/checks/src/schemas/pins.ts
var pin = strictObject({
  id: string2().regex(/^[a-z][a-z0-9.-]*$/).meta({
    title: "id",
    description: "\uC0AC\uBCF8 \uD30C\uC77C \uC774\uB984\uC5D0\uC11C `.schema.json`, `.invariants.json`, `.render.json`, `.openapi.json`, `.asyncapi.json`\uC744 \uB5BC\uACE0, \uADF8 \uBC16\uC758 \uC815\uBCF8 \uB370\uC774\uD130 \uC0AC\uBCF8\uC740 `.json`\uC774\uB098 `.yaml`\uC744 \uB5C0 id. \uC810\uC774 \uB4E0 \uC774\uB984(`atip.cli`)\uB3C4 \uB41C\uB2E4. \uBAA9\uB85D \uC548\uC5D0\uC11C \uACB9\uCE60 \uC218 \uC788\uB2E4(`kinds.schema.json`\uACFC `kinds.json`). \uAE30\uB85D\uC744 \uAD6C\uBCC4\uD558\uB294 \uAC12\uC740 `file`\uC774\uB2E4."
  }),
  file: string2().regex(/^(?!pins\.json$)[a-z][a-z0-9.-]*\.(json|yaml)$/).meta({
    title: "\uC0AC\uBCF8",
    description: "`docs/schemas/` \uC548\uC758 \uC0AC\uBCF8 \uD30C\uC77C \uC774\uB984. \uC815\uBCF8 \uB370\uC774\uD130 \uC0AC\uBCF8\uC740 \uC6D0\uBCF8 \uD30C\uC77C \uC774\uB984(`kinds.json`)\uC774\uACE0, `pin --as`\uB85C \uB2E4\uB978 \uC774\uB984(`writing-standard.rules.json`)\uC744 \uC904 \uC218 \uC788\uB2E4. YAML \uC815\uBCF8 \uB370\uC774\uD130 \uC0AC\uBCF8\uC740 `<\uC774\uB984>.yaml`\uC774\uB2E4. \uBAA9\uB85D \uD30C\uC77C \uC774\uB984\uC778 `pins.json`\uC740 \uC0AC\uBCF8 \uC774\uB984\uC774 \uB420 \uC218 \uC5C6\uB2E4. \uBAA9\uB85D \uC548\uC5D0\uC11C \uACB9\uCE58\uC9C0 \uC54A\uB294\uB2E4."
  }),
  repo: string2().regex(/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/).meta({ title: "\uC815\uBCF8 \uC800\uC7A5\uC18C" }),
  path: string2().min(1).meta({ title: "\uC815\uBCF8 \uACBD\uB85C" }),
  commit: string2().regex(/^[0-9a-f]{40}$/).meta({ title: "\uCEE4\uBC0B" }),
  sha256: string2().regex(/^[0-9a-f]{64}$/).meta({ title: "sha256" })
});
var PinsSchema = strictObject({
  $schema: string2(),
  schemaVersion: literal(1),
  pins: array(pin).meta({ title: "\uC0AC\uBCF8" })
}).meta({
  $id: PINS_SCHEMA_ID,
  title: "\uACE0\uC815 \uC0AC\uBCF8 \uAE30\uB85D",
  description: "\uC81C\uD488 \uC800\uC7A5\uC18C\uC758 `docs/schemas/pins.json`. \uB2E4\uB978 \uC800\uC7A5\uC18C\uAC00 \uC815\uBCF8\uC778 \uC2A4\uD0A4\uB9C8, \uBD88\uBCC0\uC2DD, \uB80C\uB354 \uBA85\uC138, OpenAPI, AsyncAPI, \uC815\uBCF8 \uB370\uC774\uD130(JSON, YAML)\uC758 \uC0AC\uBCF8\uB9C8\uB2E4 \uCD9C\uCC98\uC640 \uD574\uC2DC\uB97C \uC801\uB294\uB2E4. `pack-docs pin`\uB9CC \uC774 \uD30C\uC77C\uACFC \uC0AC\uBCF8\uC744 \uC4F4\uB2E4."
});

// packs/docs/checks/src/checks/pins.ts
var ID10 = "pins";
var pinsCheck = {
  info: { id: ID10, rules: ["DATA-9"], summary: "`docs/schemas/pins.json`\uC774 \uD2C0\uB838\uAC70\uB098, \uC2A4\uD0A4\uB9C8\xB7\uBD88\uBCC0\uC2DD\xB7\uB80C\uB354 \uBA85\uC138\xB7OpenAPI\xB7AsyncAPI\xB7\uC815\uBCF8 \uB370\uC774\uD130(JSON\xB7YAML) \uC0AC\uBCF8\uC758 sha256\uC774 \uAE30\uB85D\uACFC \uB2E4\uB974\uAC70\uB098, \uAE30\uB85D \uC5C6\uB294 \uC0AC\uBCF8 (DATA-9)" },
  run: (workspace) => {
    const out = [];
    const dir = join24(workspace.root, SCHEMAS_DIR);
    const copies = copiesIn(workspace.root);
    const add = (path, message) => void out.push({ check: ID10, path, line: 0, message });
    const recorded = new Set;
    if (existsSync19(join24(workspace.root, PINS_FILE))) {
      let parsed;
      try {
        parsed = readJsonFile(join24(workspace.root, PINS_FILE));
      } catch (error) {
        add(PINS_FILE, `JSON\uC774 \uC544\uB2C8\uB2E4: ${error instanceof Error ? error.message : String(error)}`);
        return out;
      }
      const errors = validateWithZod(PinsSchema, parsed);
      if (errors.length > 0) {
        for (const line of errors)
          add(PINS_FILE, line);
        return out;
      }
      const pins = isRecord2(parsed) && Array.isArray(parsed["pins"]) ? parsed["pins"] : [];
      for (const pin of pins) {
        if (!isRecord2(pin))
          continue;
        const file = String(pin["file"]);
        if (recorded.has(file))
          add(PINS_FILE, `${file}\uC758 \uAE30\uB85D\uC774 \uB450 \uBC88 \uC774\uC0C1 \uC788\uB2E4: \uC0AC\uBCF8\uB9C8\uB2E4 \uAE30\uB85D \uD558\uB098\uB9CC \uB454\uB2E4`);
        recorded.add(file);
        const full = join24(dir, file);
        if (!existsSync19(full))
          add(PINS_FILE, `\uAE30\uB85D\uD55C \uC0AC\uBCF8 ${SCHEMAS_DIR}/${file}\uAC00 \uC5C6\uB2E4: ${PIN_MISSING}`);
        else if (sha256(readFileSync19(full)) !== pin["sha256"])
          add(PINS_FILE, `${SCHEMAS_DIR}/${file}\uC758 sha256\uC774 \uAE30\uB85D\uACFC \uB2E4\uB974\uB2E4: ${PIN_CHANGED}`);
      }
    }
    const byId = groupById(workspace.pinned);
    for (const [id, same] of byId)
      if (same.length > 1)
        add(PINS_FILE, `${same.map((copy) => copy.shown).join(", ")}\uAC00 \uAC19\uC740 \`$id\` ${id}\uB97C \uAC00\uC9C4\uB2E4: \`$id\`\uB85C \uCC38\uC870\uD560 \uC0AC\uBCF8\uC740 \uD558\uB098\uC5EC\uC57C \uD55C\uB2E4. \uD558\uB098\uB294 \`$id\`\uB97C \uBC14\uAFBC \uC6D0\uBCF8\uC5D0\uC11C \uB2E4\uC2DC \uBC1B\uB294\uB2E4`);
    for (const copy of copies) {
      if (recorded.has(copy))
        continue;
      if (COPY_NAME.test(copy) && !GEN_COPY.test(copy))
        add(`${SCHEMAS_DIR}/${copy}`, `\uC0AC\uBCF8\uC5D0 ${PINS_FILE} \uAE30\uB85D\uC774 \uC5C6\uB2E4: ${PIN_UNRECORDED}`);
      else
        add(`${SCHEMAS_DIR}/${copy}`, `\uC0AC\uBCF8 \uC774\uB984\uC774 \uB420 \uC218 \uC5C6\uB294 \uD30C\uC77C\uC774\uB2E4(\uC18C\uBB38\uC790\uB85C \uC2DC\uC791\uD558\uB294 \uC18C\uBB38\uC790\xB7\uC22B\uC790\xB7\uC810\xB7\uD558\uC774\uD508 \`.json\`\uC774\uB098 \`.yaml\`, \`.gen.json\`\xB7\`.gen.yaml\`\uACFC \`.yml\` \uC81C\uC678): ${SCHEMAS_DIR} \uBC16\uC73C\uB85C \uC62E\uAE34\uB2E4`);
    }
    return out;
  }
};

// packs/docs/checks/src/checks/public.ts
import { readFileSync as readFileSync20 } from "fs";
import { join as join25 } from "path";
var ID11 = "public";
var INTERNAL_HOST = new RegExp(String.raw`(?:(?:(?<=:\/\/)|(?<=(?:^|[\s"'(<=[])\/\/)|(?<![A-Za-z0-9._~%/*-]))(?:[A-Za-z0-9-]+\.)+|(?<=(?:^|[^A-Za-z0-9._~%/-])\*\.)(?:[A-Za-z0-9-]+\.)*)intranet(?:(?:\.[A-Za-z0-9-]+){2,}|\.(?:local|internal|lan|corp|home|localdomain|intra|private)(?![A-Za-z0-9-]))`, "gi");
var FILE_EXTENSION = new Set("md markdown mdx json jsonl yaml yml toml txt csv tsv html htm xml ts tsx js jsx mjs cjs py rs go sh lock log pdf png jpg jpeg gif svg webp mp4 zip gz tgz tar ini conf cfg env sql css scss proto".split(" "));
function isFileName(host, before, after) {
  const dot = host.lastIndexOf(".");
  return FILE_EXTENSION.has(host.slice(dot + 1).toLowerCase()) && PRIVATE_SUFFIX_STEM.test(host.slice(0, dot)) && !before.endsWith("//") && !before.endsWith("@") && !/^:\d/.test(after);
}
var PRIVATE_SUFFIX_STEM = /\.intranet\.(?:local|internal|lan|corp|home|localdomain|intra|private)$/i;
var LOCAL_PATH = /(?:(?<=file:\/\/)|(?<![A-Za-z0-9._~%/-]))(?:\/(?:Users|home)\/[A-Za-z0-9._-]+(?:\/|(?=$|[\s"'`)\]>,;]))|\/Volumes\/)/g;
var S3_URL = /(?<![A-Za-z0-9+.-])s3:\/\/[A-Za-z0-9._-]*/gi;
function scan2(value, pointer, deny, out) {
  if (typeof value === "string") {
    for (const found of value.matchAll(INTERNAL_HOST)) {
      const host = found[0];
      const end = found.index + host.length;
      if (!isFileName(host, value.slice(Math.max(0, found.index - 2), found.index), value.slice(end, end + 2)))
        out.push({ pointer, what: `\uC0AC\uB0B4 \uC8FC\uC18C ${host}` });
    }
    for (const [path] of value.matchAll(LOCAL_PATH))
      out.push({ pointer, what: `\uB85C\uCEEC \uACBD\uB85C ${path}` });
    for (const [url] of value.matchAll(S3_URL))
      out.push({ pointer, what: `s3 \uC8FC\uC18C ${url}` });
    for (const [message] of value.matchAll(MESSAGE_REF))
      out.push({ pointer, what: `\uBA54\uC2DC\uC9C0 \uBC88\uD638 ${message}` });
    for (const pattern of deny)
      for (const [hit] of value.matchAll(pattern))
        out.push({
          pointer,
          what: `config\uC758 publicDeny ${pattern.source}\uC5D0 \uAC78\uB9B0 \uB9D0 ${hit}`
        });
  } else if (Array.isArray(value))
    value.forEach((item, at) => scan2(item, `${pointer}/${at}`, deny, out));
  else if (isRecord2(value)) {
    const ref = value["ref"];
    if (typeof ref === "string" && INTERNAL_REF.test(ref))
      out.push({ pointer: `${pointer}/ref`, what: `\uC0AC\uB0B4 \uC0AC\uB8CC\uB97C \uAC00\uB9AC\uD0A4\uB294 ref ${ref}` });
    for (const [key, inner] of Object.entries(value)) {
      const at = `${pointer}/${key.replaceAll("~", "~0").replaceAll("/", "~1")}`;
      if (key === "sources" && Array.isArray(inner))
        inner.forEach((source, index) => {
          if (isRecord2(source) && source["visibility"] === "internal")
            out.push({
              pointer: `${at}/${index}/visibility`,
              what: "\uACF5\uAC1C \uBC94\uC704\uAC00 internal\uC778 \uADFC\uAC70"
            });
        });
      scan2(inner, at, deny, out);
    }
  }
}
function pointerOffsets(text) {
  const offsets = new Map;
  let at = 0;
  const skip = () => {
    while (at < text.length && /\s/.test(text.charAt(at)))
      at++;
  };
  const string = () => {
    const start = at++;
    while (at < text.length && text.charAt(at) !== '"')
      at += text.charAt(at) === "\\" ? 2 : 1;
    at++;
    const { json } = parseJson(text.slice(start, at));
    return typeof json === "string" ? json : "";
  };
  const value = (pointer) => {
    skip();
    offsets.set(pointer, at);
    const first = text.charAt(at);
    if (first === '"')
      string();
    else if (first === "{" || first === "[") {
      at++;
      for (let index = 0;; index++) {
        skip();
        if (text.charAt(at) === (first === "{" ? "}" : "]"))
          break;
        if (first === "{") {
          const key = string();
          skip();
          at++;
          value(`${pointer}/${key.replaceAll("~", "~0").replaceAll("/", "~1")}`);
        } else
          value(`${pointer}/${index}`);
        skip();
        if (text.charAt(at) === ",")
          at++;
      }
      at++;
    } else
      while (at < text.length && !/[\s,\]}]/.test(text.charAt(at)))
        at++;
  };
  value("");
  return offsets;
}
var publicCheck = {
  info: {
    id: ID11,
    rules: ["DATA-18"],
    summary: PUBLIC_SUMMARY
  },
  run: (workspace) => {
    if (!workspace.config.public)
      return [];
    const deny = workspace.config.publicDeny.map((source) => {
      try {
        return new RegExp(source, "gi");
      } catch (error) {
        throw new Unavailable("CONFIG_INVALID", `packs.docs.config.publicDeny ${JSON.stringify(source)}\uAC00 \uC815\uADDC\uC2DD\uC774 \uC544\uB2C8\uB2E4: ${error instanceof Error ? error.message : String(error)}`);
      }
    });
    const out = [];
    const report = (path, value, source, firstLine) => {
      const found = [];
      scan2(value, "", deny, found);
      if (found.length === 0)
        return;
      const offsets = pointerOffsets(source);
      for (const one of found) {
        const at = offsets.get(one.pointer);
        out.push({
          check: ID11,
          path,
          line: at === undefined ? 0 : firstLine + source.slice(0, at).split(`
`).length - 1,
          message: `${one.pointer || "/"}: ${one.what}: \uACF5\uAC1C \uC800\uC7A5\uC18C\uC758 \uB370\uC774\uD130\uC5D0\uB294 \uB458 \uC218 \uC5C6\uB2E4`
        });
      }
    };
    for (const file of workspace.data)
      if (file.json !== undefined)
        report(file.path, file.json, file.text, 1);
    for (const rows of workspace.rows)
      readFileSync20(join25(workspace.root, rows.path), "utf8").split(`
`).forEach((raw, at) => {
        if (raw.trim() === "")
          return;
        const { json } = parseJson(raw);
        if (json !== undefined)
          report(rows.path, json, raw, at + 1);
      });
    return out;
  }
};

// packs/docs/checks/src/checks/required-files.ts
import { existsSync as existsSync20, readdirSync as readdirSync10, readFileSync as readFileSync21 } from "fs";
import { join as join26 } from "path";
var ID12 = "required-files";
var CONTRACTS = [
  { kind: "ia", file: "ia.json" },
  { kind: "flow-ia", file: "ia.json" },
  { kind: "brand-platform", file: "brand-platform.json" },
  { kind: "service-blueprint", file: "service-blueprint.json" }
];
var BRAND_FILE = "brand-platform.json";
var BLUEPRINT_FILE = "service-blueprint.json";
var UNSETTLED = ["proposed-for-adopt", "open"];
var violation = (path, message, line = 0) => ({
  check: ID12,
  path,
  line,
  message
});
var subdirs = (root, dir) => existsSync20(join26(root, dir)) ? readdirSync10(join26(root, dir), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort() : [];
function contractFolders(workspace) {
  const exclude = dataExclude(workspace.config);
  const skipped = (path) => exclude.some((entry) => excludes(entry, path));
  return CONTRACTS.flatMap(({ kind, file }) => subdirs(workspace.root, `docs/${kind}`).flatMap((app) => {
    const dir = `docs/${kind}/${app}`;
    if (skipped(dir))
      return [];
    const markdown = readdirSync10(join26(workspace.root, dir), { withFileTypes: true }).filter((entry) => entry.isFile() && entry.name.endsWith(".md")).map((entry) => `${dir}/${entry.name}`).filter((path) => !skipped(path)).sort()[0];
    return markdown === undefined ? [] : [{ dir, file, markdown }];
  }));
}
function defect(root, path) {
  const full = join26(root, path);
  if (!isFile(full))
    return "\uC5C6\uB2E4";
  return readFileSync21(full, "utf8").trim().length === 0 ? "\uBE44\uC5B4 \uC788\uB2E4" : undefined;
}
function lineOf(text, pattern, from = 0) {
  const lines = text.split(`
`);
  for (let at = from;at < lines.length; at++)
    if (pattern.test(lines[at] ?? ""))
      return at + 1;
  return 0;
}
var hasText = (value) => typeof value === "string" ? value.trim().length > 0 : isRecord2(value) && Object.values(value).some((inner) => typeof inner === "string" && inner.trim().length > 0);
function readJson(root, path) {
  const text = readFileSync21(join26(root, path), "utf8");
  return { text, json: parseJson(text).json };
}
function unsettled(path, text, json) {
  if (!isRecord2(json))
    return [];
  const out = [];
  const top = json["status"];
  if (typeof top === "string" && UNSETTLED.includes(top))
    out.push(violation(path, `\uCD5C\uC0C1\uC704 status\uAC00 "${top}"\uB85C \uB0A8\uC544 \uC788\uB2E4: \uCC44\uD0DD \uB610\uB294 \uAE30\uAC01\uC774 \uD655\uC815\uB41C \uACB0\uACFC\uB85C \uACE0\uCE5C\uB2E4`, lineOf(text, /^[ \t]{0,2}"status"\s*:/)));
  const identity = json["identity"];
  const status = isRecord2(identity) ? identity["status"] : undefined;
  if (typeof status === "string" && UNSETTLED.includes(status)) {
    const from = Math.max(lineOf(text, /"identity"\s*:/) - 1, 0);
    out.push(violation(path, `identity.status\uAC00 "${status}"\uB85C \uB0A8\uC544 \uC788\uB2E4: \uCC44\uD0DD \uB610\uB294 \uAE30\uAC01\uC774 \uD655\uC815\uB41C \uACB0\uACFC\uB85C \uACE0\uCE5C\uB2E4`, lineOf(text, /"status"\s*:/, from)));
  }
  const decisions = Array.isArray(json["openDecisions"]) ? json["openDecisions"] : [];
  const open = decisions.flatMap((entry, at) => isRecord2(entry) && entry["status"] === "open" ? [typeof entry["id"] === "string" ? entry["id"] : `#${at}`] : []);
  if (open.length > 0)
    out.push(violation(path, `openDecisions\uC5D0 status\uAC00 open\uC778 \uACB0\uC815 ${open.length}\uAC74\uC774 \uB0A8\uC544 \uC788\uB2E4: \uACB0\uC815\uD558\uACE0 \uB2EB\uB294\uB2E4 (${open.join(", ")})`, lineOf(text, /"openDecisions"\s*:/)));
  return out;
}
var requiredFilesCheck = {
  info: {
    id: ID12,
    rules: ["DATA-22"],
    summary: "config.requiredFiles\uC758 \uD544\uC218 \uC815\uBCF8 \uD30C\uC77C, docs/(ia|flow-ia|brand-platform|service-blueprint)/<\uC571>/\uC758 \uC815\uBCF8 JSON, \uC11C\uBE44\uC2A4 \uBE14\uB8E8\uD504\uB9B0\uD2B8\uC758 brandPlatformRef\uC640 \uBE0C\uB79C\uB4DC \uD50C\uB7AB\uD3FC\uC758 \uBBF8\uACB0 \uC0C1\uD0DC \uBC29\uCE58 (DATA-22)"
  },
  run: (workspace) => {
    const { root, config } = workspace;
    const out = [];
    for (const path of config.requiredFiles) {
      const why = defect(root, path);
      if (why !== undefined)
        out.push(violation(path, `config.requiredFiles\uAC00 \uC694\uAD6C\uD558\uB294 \uD30C\uC77C\uC774 ${why}: \uC815\uBCF8 \uB370\uC774\uD130\uB97C \uC800\uC7A5\uC18C\uC5D0 \uB450\uACE0 \uCC44\uC6B4\uB2E4`));
    }
    for (const { dir, file, markdown } of contractFolders(workspace)) {
      const why = defect(root, `${dir}/${file}`);
      if (why !== undefined)
        out.push(violation(markdown, `\uAC19\uC740 \uD3F4\uB354\uC758 \uC815\uBCF8 ${file}\uC774 ${why}: \uD45C\xB7\uBAA9\uB85D\xB7\uAD00\uACC4\uB294 \uC815\uBCF8 JSON\uC5D0 \uB450\uACE0 \uC11C\uC220\uC740 \uADF8 \uB370\uC774\uD130\uC5D0\uC11C \uC4F4\uB2E4`));
    }
    const exclude = dataExclude(config);
    for (const app of subdirs(root, "docs/service-blueprint")) {
      const blueprint = `docs/service-blueprint/${app}/${BLUEPRINT_FILE}`;
      const brand = `docs/brand-platform/${app}/${BRAND_FILE}`;
      if (exclude.some((entry) => excludes(entry, blueprint) || excludes(entry, brand)))
        continue;
      if (defect(root, blueprint) !== undefined || defect(root, brand) !== undefined)
        continue;
      const plan = readJson(root, blueprint);
      if (isRecord2(plan.json) && !hasText(plan.json["brandPlatformRef"]))
        out.push(violation(blueprint, `brandPlatformRef\uAC00 \uC5C6\uAC70\uB098 \uBE44\uC5B4 \uC788\uB2E4: ${brand}\uB97C \uAC00\uB9AC\uD0A4\uB294 \uCC38\uC870\uB97C \uC801\uC5B4 \uBE0C\uB79C\uB4DC\uC5D0\uC11C \uBE14\uB8E8\uD504\uB9B0\uD2B8\uB85C \uC774\uC5B4 \uB454\uB2E4`, lineOf(plan.text, /"brandPlatformRef"\s*:/)));
      const platform = readJson(root, brand);
      out.push(...unsettled(brand, platform.text, platform.json));
    }
    return out;
  }
};

// packs/docs/checks/src/checks/prose-lint.ts
import { readFileSync as readFileSync22 } from "fs";
import { basename as basename5, join as join27 } from "path";
var ID13 = "prose-lint";
var DESIGN_FINAL_DOC = /^docs\/design\/[^/]+\/(?:(?:spec|product)\/)?[^/]+\.md$/;
var ValeRuleFile = looseObject({
  rules: array(looseObject({ message: unknown().optional(), tokens: unknown().optional() })).nullish()
});
function loadProseRules(guideDir) {
  const rulePath = join27(guideDir, "reference", "prose-lint.vale.yaml");
  const parsed = ValeRuleFile.parse(Bun.YAML.parse(readFileSync22(rulePath, "utf8")));
  const out = [];
  for (const rule of parsed.rules ?? []) {
    if (typeof rule.message !== "string" || !Array.isArray(rule.tokens))
      continue;
    const patterns = rule.tokens.filter((t) => typeof t === "string" && t.length > 0);
    if (patterns.length === 0)
      continue;
    out.push({
      pattern: new RegExp(`(?:${patterns.join("|")})`),
      message: rule.message
    });
  }
  return out;
}
var proseLintCheck = {
  info: {
    id: ID13,
    rules: ["DATA-21"],
    summary: "\uC124\uACC4\uC11C \uCD5C\uC885\uD310(docs/design/<\uB300\uC0C1>/\uACFC \uADF8 spec/\xB7product/\uC758 *.md)\uC758 \uBCC0\uACBD \uC774\uB825 \uBB38\uAD6C \uAE08\uC9C0 \uAC80\uC0AC (DATA-21); \uBB38\uC7A5 \uADDC\uC57D(BAN-3, TRNS-7, SLOP-2)\uC740 writing-standard \uB3C5\uB9BD \uC2EC\uC0AC \uCC38\uC870",
    severity: "warning"
  },
  run: (workspace) => {
    const rules = loadProseRules(workspace.guide);
    const violations = [];
    for (const relPath of workspace.prose) {
      if (!DESIGN_FINAL_DOC.test(relPath))
        continue;
      if (relPath.endsWith(".gen.md") || basename5(relPath).toUpperCase() === "CHANGELOG.MD") {
        continue;
      }
      const text = readFileSync22(join27(workspace.root, relPath), "utf8");
      for (const { line, text: prose } of proseLines(text))
        for (const rule of rules)
          if (rule.pattern.test(prose))
            violations.push({ check: ID13, path: relPath, line, message: rule.message });
    }
    return violations;
  }
};

// packs/docs/checks/src/checks/schema.ts
import { readFileSync as readFileSync23 } from "fs";
import { join as join28 } from "path";

// packs/docs/checks/src/schemas/common.ts
var URI_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]*:[^\s]*$/;
var isValidUri = (value) => URI_SCHEME.test(value) && (!/^https?:/i.test(value) || URL.canParse(value));
var uriString = (meta) => string2().refine(isValidUri, { message: 'must match format "uri"' }).meta({ format: "uri", ...meta });
var isoDateTime = (meta) => meta === undefined ? datetime2({ offset: true }) : datetime2({ offset: true }).meta(meta);

// packs/docs/checks/src/schemas/meta.ts
var SOURCE_LOCATORS = ["url", "path", "ref"];
var source = strictObject({
  id: string2().regex(/^[a-z0-9][a-z0-9-]*$/),
  url: uriString().optional(),
  path: string2().min(1).optional(),
  ref: string2().regex(DATA_REF).optional(),
  fetchedAt: isoDateTime().optional(),
  note: string2().optional()
}).superRefine((value, ctx) => {
  const present = SOURCE_LOCATORS.filter((key) => value[key] !== undefined);
  if (present.length !== 1) {
    ctx.addIssue({
      code: "custom",
      message: `must have exactly one of: ${SOURCE_LOCATORS.join(", ")}`
    });
  }
});
var MetaSchema = strictObject({
  $schema: string2(),
  schemaVersion: literal(1),
  kind: string2().regex(/^[a-z][a-z0-9-]*$/).meta({ title: "\uC885\uB958" }),
  desc: string2().min(1).meta({ title: "\uC124\uBA85", description: "\uBB34\uC5C7\uC758 \uB370\uC774\uD130\uC778\uC9C0 \uD55C \uBB38\uC7A5" }).optional(),
  rowSchema: string2().min(1).meta({
    title: "\uD589 \uC2A4\uD0A4\uB9C8",
    description: "\uD55C \uC904\uC774 \uB530\uB974\uB294 \uC2A4\uD0A4\uB9C8. git\uC5D0\uC11C\uB294 \uC0AC\uBCF8\uC758 \uC0C1\uB300 \uACBD\uB85C, NAS\uC5D0\uC11C\uB294 \uC815\uBCF8 `$id`"
  }),
  rows: int({ error: "must be integer" }).min(0).meta({ title: "\uD589 \uC218" }),
  sha256: string2().regex(/^[0-9a-f]{64}$/).meta({
    title: "sha256",
    description: "JSONL \uD30C\uC77C \uBC14\uC774\uD2B8\uC758 sha256. \uB2E4\uB978 \uC0C9\uC778\uC774 \uC774\uBBF8 \uAC16\uACE0 \uC788\uC73C\uBA74 \uADF8 \uC0C9\uC778\uC774 \uC815\uBCF8\uC774\uBBC0\uB85C \uC801\uC9C0 \uC54A\uB294\uB2E4"
  }).optional(),
  sources: array(source).meta({ title: "\uCD9C\uCC98" }).optional()
}).meta({
  $id: META_SCHEMA_ID,
  title: "\uD589 \uB370\uC774\uD130 \uC0AC\uC774\uB4DC\uCE74",
  description: "JSONL \uD30C\uC77C `<\uC774\uB984>.jsonl` \uC606\uC758 `<\uC774\uB984>.meta.json`. \uBCF8\uBB38\uC744 \uC5F4\uC9C0 \uC54A\uACE0 \uADF8 \uB370\uC774\uD130\uAC00 \uBB34\uC5C7\uC778\uC9C0, \uD589\uC774 \uC5B4\uB5A4 \uC2A4\uD0A4\uB9C8\uB97C \uB530\uB974\uB294\uC9C0, \uC5B4\uB514\uC11C \uC654\uB294\uC9C0 \uC54C\uAC8C \uD55C\uB2E4."
});

// packs/docs/checks/src/readonly.ts
var escape2 = (key) => key.replaceAll("~", "~0").replaceAll("/", "~1");
var unescape = (key) => key.replaceAll("~1", "/").replaceAll("~0", "~");
function localPointer(ref) {
  if (typeof ref !== "string" || !ref.startsWith("#"))
    return;
  const pointer = ref.slice(1);
  if (pointer !== "" && !pointer.startsWith("/"))
    return;
  return pointer.split("/").map((part) => {
    try {
      return decodeURIComponent(part);
    } catch (error) {
      if (!(error instanceof URIError))
        throw error;
      return part;
    }
  }).join("/");
}
function readOnlyProperties(schema, instance) {
  const found = new Set;
  const node = (pointer) => {
    let current = schema.root;
    for (const part of pointer === "" ? [] : pointer.split("/").slice(1))
      current = isRecord2(current) ? current[unescape(part)] : Array.isArray(current) ? current[Number(part)] : undefined;
    return current;
  };
  const valid = (value, pointer) => schema.at(pointer)?.(value) ?? false;
  const readOnly = (pointer, seen = new Set) => {
    const at = node(pointer);
    if (!isRecord2(at) || seen.has(pointer))
      return false;
    if (at["readOnly"] === true)
      return true;
    const target = localPointer(at["$ref"]);
    return target !== undefined && readOnly(target, new Set([...seen, pointer]));
  };
  const walk = (value, pointer, path, seen) => {
    const at = node(pointer);
    if (!isRecord2(at) || seen.has(pointer))
      return;
    seen.add(pointer);
    const target = localPointer(at["$ref"]);
    if (target !== undefined)
      walk(value, target, path, seen);
    if (Array.isArray(at["allOf"]))
      at["allOf"].forEach((_, index) => walk(value, `${pointer}/allOf/${index}`, path, seen));
    for (const keyword of ["oneOf", "anyOf"]) {
      const branches = at[keyword];
      if (Array.isArray(branches))
        branches.forEach((_, index) => valid(value, `${pointer}/${keyword}/${index}`) && walk(value, `${pointer}/${keyword}/${index}`, path, seen));
    }
    if (isRecord2(at["if"])) {
      if (valid(value, `${pointer}/if`))
        walk(value, `${pointer}/then`, path, seen);
      else
        walk(value, `${pointer}/else`, path, seen);
    }
    if (isRecord2(value)) {
      const declared = isRecord2(at["properties"]) ? at["properties"] : {};
      for (const key of Object.keys(value)) {
        const inner = `${path}/${escape2(key)}`;
        const propertyPointer = Object.hasOwn(declared, key) ? `${pointer}/properties/${escape2(key)}` : isRecord2(at["additionalProperties"]) ? `${pointer}/additionalProperties` : undefined;
        if (propertyPointer === undefined)
          continue;
        if (readOnly(propertyPointer))
          found.add(inner);
        walk(value[key], propertyPointer, inner, new Set);
      }
    } else if (Array.isArray(value)) {
      const prefix = Array.isArray(at["prefixItems"]) ? at["prefixItems"].length : 0;
      value.forEach((item, index) => {
        const itemPointer = index < prefix ? `${pointer}/prefixItems/${index}` : isRecord2(at["items"]) ? `${pointer}/items` : undefined;
        if (itemPointer !== undefined)
          walk(item, itemPointer, `${path}/${index}`, new Set);
      });
    }
  };
  walk(instance, "", "", new Set);
  return [...found].sort();
}

// packs/docs/checks/src/checks/schema.ts
var ID14 = "schema";
var ROW_LIMIT = 20;
function exampleArguments(file) {
  const answers = CLI_CONTRACT.test(file.path) && isRecord2(file.json) ? file.json["answers"] : undefined;
  if (!Array.isArray(answers))
    return new Set;
  return new Set(answers.flatMap((answer, at) => isRecord2(answer) && isRecord2(answer["arguments"]) && isRecord2(answer["data"]) && answer["data"]["kind"] === "operation" ? [`/answers/${at}/data/examples`] : []));
}
function duplicateIds(value, skip, pointer = "") {
  if (skip.has(pointer))
    return [];
  if (Array.isArray(value)) {
    const seen = new Set;
    const reported = new Set;
    const out = [];
    for (const item of value) {
      const id = isRecord2(item) ? item["id"] : undefined;
      if (typeof id !== "string" && typeof id !== "number")
        continue;
      const key = String(id);
      if (seen.has(key) && !reported.has(key)) {
        reported.add(key);
        out.push({ pointer: pointer === "" ? "/" : pointer, id: key });
      }
      seen.add(key);
    }
    return [...out, ...value.flatMap((item, at) => duplicateIds(item, skip, `${pointer}/${at}`))];
  }
  if (isRecord2(value))
    return Object.entries(value).flatMap(([key, inner]) => duplicateIds(inner, skip, `${pointer}/${key}`));
  return [];
}
function secondLine(text, id) {
  const pattern = new RegExp(`"id"\\s*:\\s*"?${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"?`);
  const hits = text.split(`
`).flatMap((line, at) => pattern.test(line) ? [at + 1] : []);
  return hits[1] ?? 0;
}
function jsonlLines(text) {
  const lines = text.split(`
`);
  if (lines[lines.length - 1] === "")
    lines.pop();
  return lines;
}
var schemaCheck = {
  info: {
    id: ID14,
    rules: ["DATA-2", "DATA-3", "DATA-16", "DATA-17"],
    summary: "\uB370\uC774\uD130 JSON\uC758 `$schema`\uC640 \uC815\uC218 `schemaVersion`, \uC2A4\uD0A4\uB9C8 \uAC80\uC99D, \uBAA9\uB85D \uC548 `id` \uC911\uBCF5, `readOnly` \uCE78, JSONL\uC758 \uC0AC\uC774\uB4DC\uCE74\uC640 \uD589 (DATA-2, DATA-3, DATA-16, DATA-17)"
  },
  run: (workspace) => {
    const validators = new Map;
    const validatorFor = (full, shown) => {
      let found = validators.get(full);
      if (found === undefined) {
        try {
          const schema = readJsonFile(full);
          found = isRecord2(schema) ? compileSchema(schema, workspace.pinned.filter((copy) => copy.file !== full)) : `${shown}\uAC00 JSON \uAC1D\uCCB4\uAC00 \uC544\uB2C8\uB2E4`;
        } catch (error) {
          found = `${shown}\uB97C \uC2A4\uD0A4\uB9C8\uB85C \uC77D\uC9C0 \uBABB\uD588\uB2E4: ${error instanceof Error ? error.message : String(error)}`;
        }
        validators.set(full, found);
      }
      return found;
    };
    const out = [];
    const add = (path, message, line = 0) => void out.push({ check: ID14, path, line, message });
    const readOnly = (path, compiled, value, line = 0) => {
      for (const pointer of readOnlyProperties(compiled, value))
        add(path, `${pointer}\uB294 \uC2A4\uD0A4\uB9C8\uAC00 readOnly\uB85C \uC815\uD55C \uCE78\uC774\uB2E4: \uACC4\uC0B0\uB418\uB294 \uAC12\uC740 \uB370\uC774\uD130\uC5D0 \uC4F0\uC9C0 \uC54A\uACE0 \uC0DD\uC131\uBB3C\uC5D0\uB9CC \uB0B8\uB2E4`, line);
    };
    const validateSidecar = (value) => validateWithZod(MetaSchema, value);
    for (const { copy, problem } of workspace.unregistrable)
      add(copy.shown, `\`$id\` ${copy.id}\uB85C \uB4F1\uB85D\uD558\uC9C0 \uBABB\uD588\uB2E4: ${problem}. ${PIN_UNREGISTRABLE}`);
    for (const file of workspace.data) {
      if (file.parseError !== undefined) {
        add(file.path, `JSON\uC774 \uC544\uB2C8\uB2E4: ${file.parseError}`);
        continue;
      }
      if (file.contract)
        continue;
      const ref = schemaRef(workspace, file);
      if (!ref.ok)
        add(file.path, ref.problem);
      if (isRecord2(file.json) && !Number.isInteger(file.json["schemaVersion"]))
        add(file.path, "`schemaVersion`\uC774 \uC815\uC218\uAC00 \uC544\uB2C8\uB2E4");
      if (file.sidecar) {
        for (const line of validateSidecar(file.json))
          add(file.path, line);
      } else {
        const validator = ref.ok ? validatorFor(ref.full, ref.path) : undefined;
        if (typeof validator === "string")
          add(file.path, validator);
        else if (validator !== undefined) {
          for (const line of validator.validate(file.json))
            add(file.path, line);
          readOnly(file.path, validator, file.json);
        }
      }
      for (const dup of duplicateIds(file.json, exampleArguments(file)))
        add(file.path, `${dup.pointer} \uBAA9\uB85D\uC5D0 id "${dup.id}"\uAC00 \uB450 \uBC88 \uB098\uC628\uB2E4`, secondLine(file.text, dup.id));
      if (file.sidecar && !isFile(join28(workspace.root, rowsOf(file.path))))
        add(file.path, `\uC0AC\uC774\uB4DC\uCE74\uAC00 \uC124\uBA85\uD558\uB294 ${rowsOf(file.path)}\uAC00 \uC5C6\uB2E4: \uB370\uC774\uD130\uB97C \uB450\uAC70\uB098 \uC0AC\uC774\uB4DC\uCE74\uB97C \uC9C0\uC6B4\uB2E4`);
    }
    for (const rows of workspace.rows)
      checkRows(workspace, rows, validatorFor, add);
    return out;
  }
};
function checkRows(workspace, rows, validatorFor, add) {
  if (rows.sidecar === undefined) {
    add(rows.path, `JSONL\uC5D0 \uC0AC\uC774\uB4DC\uCE74\uAC00 \uC5C6\uB2E4: ${rows.sidecarPath}\uB97C \uB450\uACE0 \uD589 \uC2A4\uD0A4\uB9C8(\`rowSchema\`), \uD589 \uC218, \uCD9C\uCC98\uB97C \uC801\uB294\uB2E4`);
    return;
  }
  const meta = rows.sidecar.json;
  if (rows.sidecar.parseError !== undefined || !isRecord2(meta))
    return;
  const bytes = readFileSync23(join28(workspace.root, rows.path));
  const lines = jsonlLines(bytes.toString("utf8"));
  const sidecar = rows.sidecar.path;
  if (Number.isInteger(meta["rows"]) && meta["rows"] !== lines.length)
    add(sidecar, `\`rows\`\uAC00 ${String(meta["rows"])}\uC778\uB370 ${rows.path}\uB294 ${lines.length}\uC904\uC774\uB2E4`);
  if (typeof meta["sha256"] === "string" && meta["sha256"] !== sha256(bytes))
    add(sidecar, `\`sha256\`\uC774 ${rows.path}\uC758 \uBC14\uC774\uD2B8\uC640 \uB2E4\uB974\uB2E4: \uB370\uC774\uD130\uB97C \uACE0\uCCE4\uC73C\uBA74 \uC0AC\uC774\uB4DC\uCE74\uC758 sha256\uB3C4 \uB2E4\uC2DC \uC801\uB294\uB2E4`);
  const ref = resolveSchemaRef(workspace.root, workspace.schemas, meta["rowSchema"], rows.sidecar.dir, "`rowSchema`");
  if (!ref.ok) {
    add(sidecar, ref.problem);
    return;
  }
  const validator = validatorFor(ref.full, ref.path);
  if (typeof validator === "string") {
    add(sidecar, validator);
    return;
  }
  let wrong = 0;
  lines.forEach((text, index) => {
    const line = index + 1;
    const problems = [];
    let row;
    try {
      row = AnyJson.parse(JSON.parse(text));
    } catch (error) {
      problems.push(`JSON\uC774 \uC544\uB2C8\uB2E4: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (problems.length === 0) {
      problems.push(...validator.validate(row));
      problems.push(...readOnlyProperties(validator, row).map((pointer) => `${pointer}\uB294 \uC2A4\uD0A4\uB9C8\uAC00 readOnly\uB85C \uC815\uD55C \uCE78\uC774\uB2E4: \uACC4\uC0B0\uB418\uB294 \uAC12\uC740 \uB370\uC774\uD130\uC5D0 \uC4F0\uC9C0 \uC54A\uACE0 \uC0DD\uC131\uBB3C\uC5D0\uB9CC \uB0B8\uB2E4`));
    }
    if (problems.length === 0)
      return;
    wrong++;
    if (wrong <= ROW_LIMIT)
      for (const problem of problems)
        add(rows.path, problem, line);
  });
  if (wrong > ROW_LIMIT)
    add(rows.path, `\uADF8 \uBC16\uC5D0 ${wrong - ROW_LIMIT}\uC904\uC774 \uB354 \uD2C0\uB838\uB2E4`);
}

// packs/docs/checks/src/pack.ts
var CHECKS = [
  schemaCheck,
  generatedCheck,
  citationsCheck,
  pinsCheck,
  handTablesCheck,
  invariantsCheck,
  overviewCheck,
  publicCheck,
  designLayoutCheck,
  designSelfContainedCheck,
  vocabularyCheck,
  proseLintCheck,
  requiredFilesCheck,
  externalDropCheck,
  docNumberingCheck
];
var definition = {
  packageJson: { name, version: version2 },
  packageRoot: PACKAGE_ROOT,
  skill: SKILL,
  checks: CHECKS.map((check) => check.info),
  configSchema: CONFIG_SCHEMA,
  offChecks: (config) => config.public ? [] : ["public"],
  run: (root, config, context) => {
    const workspace = openWorkspace(root, config, context.skillDir);
    const violations = CHECKS.flatMap((check) => check.run(workspace, context));
    const ownInclude = config.include.length !== DEFAULT_INCLUDE.length || config.include.some((glob, at) => glob !== DEFAULT_INCLUDE[at]);
    const pinned = ownInclude ? 0 : copiesIn(root).length + (existsSync21(join29(root, PINS_FILE)) ? 1 : 0);
    const read = workspace.data.length + workspace.rows.length;
    const contract = () => ownInclude ? 0 : config.requiredFiles.length + contractFolders(workspace).length;
    return { violations, analysed: read > 0 ? read : pinned > 0 ? pinned : contract() };
  }
};

// packs/docs/checks/src/cli.ts
var NOT_CARRIED = [
  "DATA-2: no built-in schema of a document kind; a data file is checked only against the schema copy its `$schema` names",
  "DATA-17: a sidecar's `sources[].ref` accepts any `scheme:value`",
  "DATA-18: message numbers written in running text are not looked for, and a `ref` may only be git:, http: or https: (add other words to config `publicDeny`)",
  "DATA-19: of storage addresses only s3 and local mount paths are looked for",
  "commands `seed`, `report`, `pin` and `loss` are not in this build"
];
var argv;
try {
  const taken = takeSchemasFlag(process.argv.slice(2));
  setSchemaDirs(taken.dirs);
  argv = taken.argv;
} catch (error) {
  console.error(`pack-docs: ${error instanceof Unavailable ? error.code : "INTERNAL"}: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(2);
}
var [command = ""] = argv;
if (["seed", "report", "pin", "loss"].includes(command)) {
  console.error(`pack-docs: USAGE: ${command} is not in the public build: it has check, guide and render`);
  process.exit(2);
}
if (command === "check")
  for (const line of NOT_CARRIED)
    console.error(`pack-docs public build, not carried: ${line}`);
if (command === "render")
  process.exit(await exitCode("render", () => renderCommand(argv.slice(1))));
process.exit(await runPack(definition, argv, { env: process.env }));
