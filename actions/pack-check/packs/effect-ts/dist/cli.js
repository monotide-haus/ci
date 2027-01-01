#!/usr/bin/env bun
// @bun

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
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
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
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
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
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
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
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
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
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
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
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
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
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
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
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, undefined, {
  Parent: Error
});

// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/parse.js
var parse2 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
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
  refine(check, params) {
    return this.check(refine(check, params));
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
    return parse2(this, data, params, { callee: _parse });
  },
  parseAsync: async function _parseAsync(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync });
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
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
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
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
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
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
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
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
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
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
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
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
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
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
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
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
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
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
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
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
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
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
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
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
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
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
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
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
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
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
// node_modules/.bun/zod@4.6.7/node_modules/zod/v4/classic/iso.js
function date2(params) {
  return _isoDate(ZodISODate, params);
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
  until: date2("must be a valid YYYY-MM-DD calendar date").optional()
};
var ExemptionRulingsSchema = array(strictObject({
  id: string2().regex(RULING_ID, RULING_ID_MESSAGE),
  words: string2().min(1),
  saidOn: date2("must be a valid YYYY-MM-DD calendar date"),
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
var ALLOWED_WAIVER_KEYS = {
  package: true,
  scope: true,
  reason: true,
  issue: true,
  expires: true,
  observed: true,
  rawFailures: true
};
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
function isForbiddenWaiverWildcard(pattern) {
  const trimmed = pattern.trim();
  if (trimmed === "*" || trimmed === "@*" || trimmed === "@/*")
    return true;
  const star = trimmed.indexOf("*");
  if (star !== -1) {
    if (star !== trimmed.length - 1)
      return true;
    const prefix = trimmed.slice(0, -1);
    if (prefix === "" || prefix === "@" || prefix === "@/")
      return true;
  }
  return false;
}
function matchWaiverPackage(pattern, pkg) {
  const trimmed = pattern.trim();
  if (trimmed === "" || isForbiddenWaiverWildcard(trimmed))
    return false;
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
  if (typeof rawIssue !== "string" || hasWaiverControlChar(rawIssue) || !WAIVER_ISSUE_REF.test(issue)) {
    return `waiver for ${label} has invalid issue reference ${JSON.stringify(rawIssue)}: use #<number>, owner/repo#<number>, or a GitHub issue URL`;
  }
  const rawExpires = record["expires"];
  const expires = typeof rawExpires === "string" ? rawExpires.trim() : "";
  if (typeof rawExpires !== "string" || hasWaiverControlChar(rawExpires) || !isValidIsoDate(expires)) {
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
    if (scope === "")
      return `waiver for ${label} has empty \`scope\``;
  }
  if (today > expires) {
    return `waiver for ${label} expired on ${expires} (${issue}): remove ${label} or renew the waiver with a tracked issue`;
  }
  return;
}

// tools/kit/src/baseline.ts
var MAX_BASELINE_DAYS = 90;
var latestExpiry = (today) => new Date(Date.parse(`${today}T00:00:00Z`) + MAX_BASELINE_DAYS * 86400000).toISOString().slice(0, 10);
var count = int().min(1);
var edition = string2().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/, "must be a pack version such as 27.0.0").optional();
var BaselineEntrySchema = union([
  strictObject({
    count,
    expires: date2("must be a valid YYYY-MM-DD calendar date"),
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
var treeHeld = () => held !== undefined;
var treeTypeEpoch = () => typeEpoch;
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
var untilChange = () => memo2(clearedOnChange);
var whileHeld = () => memo2(clearedOnRelease);
var readFileSync2 = (path, encoding) => texts.ask(path, () => diskRead(path, encoding));
var existsSync2 = (path) => there.ask(path, () => diskExists(path));
var realpathSync = (path) => real.ask(path, () => diskRealpath(path));
function statSync(path, options) {
  const found = stats.ask(path, () => diskStat(path, { throwIfNoEntry: false }));
  return found === undefined && options === undefined ? diskStat(path) : found;
}
function lstatSync(path, options) {
  const found = links.ask(path, () => diskLstat(path, { throwIfNoEntry: false }));
  return found === undefined && options === undefined ? diskLstat(path) : found;
}
function readdirSync(path, options) {
  return options === undefined ? names.ask(path, () => diskReaddir(path)).slice() : entries.ask(path, () => diskReaddir(path, options)).slice();
}
function scanSync(pattern, options) {
  const scan = () => [...new Bun.Glob(pattern).scanSync(options)];
  if (held === undefined || !within(join(options.cwd), held.root))
    return scan();
  const key = JSON.stringify([
    pattern,
    options.cwd,
    options.onlyFiles ?? true,
    options.dot ?? false
  ]);
  let known = scans.get(key);
  if (known === undefined)
    scans.set(key, known = { cwd: join(options.cwd), pattern, paths: scan() });
  return known.paths;
}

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
import { join as join3, relative as relative2, sep as sep2 } from "path";
var DEFAULT_IGNORED_DIRS = {
  node_modules: true,
  ".git": true,
  target: true,
  dist: true,
  ".next": true,
  build: true,
  ".canon": true,
  vendor: true,
  vendors: true,
  scratch: true,
  ".turbo": true,
  fixtures: true,
  "test-fixtures": true,
  examples: true
};
var compiled = new Map;
function globOf(pattern) {
  const known = compiled.get(pattern);
  if (known !== undefined)
    return known;
  const glob = new Bun.Glob(pattern);
  compiled.set(pattern, glob);
  return glob;
}
var matchesExclude = (relPath, exclude) => exclude.some((glob) => globOf(glob).match(relPath));
var isWalkedFile = (entry) => entry.isFile() || entry.isSymbolicLink() && (entry.name === "package.json" || entry.name === "Cargo.toml");
function compareCodePoints(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function walkFirstPartyFiles(root, predicate, exclude = []) {
  const out = [];
  const visit = (dir) => {
    const entries = readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      if (ent.isDirectory()) {
        if (ent.name in DEFAULT_IGNORED_DIRS)
          continue;
        const relDir = relative2(root, join3(dir, ent.name)).split(sep2).join("/");
        if (matchesExclude(relDir, exclude) || matchesExclude(`${relDir}/`, exclude))
          continue;
        visit(join3(dir, ent.name));
      } else if (isWalkedFile(ent) && predicate(ent.name)) {
        const rel = relative2(root, join3(dir, ent.name)).split(sep2).join("/");
        if (!matchesExclude(rel, exclude))
          out.push(rel);
      }
    }
  };
  visit(root);
  return out.sort(compareCodePoints);
}

// tools/kit/src/file-lines.ts
var CATCH_ALL_WILDCARD = /^(?:(?:\*\*|\*)\/)*\*+(?:\.\*+)?$/;
var BARE_EXTENSION_WILDCARD = /^(?:(?:\*\*|\*)\/)*\*\.(?:\{[a-z0-9,]+\}|[a-z0-9]+)$/i;
function isBroadExemptGlob(glob) {
  const normalized = glob.trim().replace(/\\/g, "/").replace(/^(?:\.\/)+/, "").replace(/\/+/g, "/").replace(/\/+$/, "");
  if (normalized.length === 0)
    return true;
  return CATCH_ALL_WILDCARD.test(normalized) || BARE_EXTENSION_WILDCARD.test(normalized);
}
function createMaxFileLinesSchema(defaultLimit, defaultExempt, warns = false) {
  const exemptGlob = string2().min(1).refine((value) => !isBroadExemptGlob(value), {
    message: "broad catch-all glob cannot exempt all sources from max-file-lines; configure limit/overrides or scope exempt to generated/test paths"
  });
  const schema = strictObject({
    limit: int().min(1).default(defaultLimit),
    exempt: array(exemptGlob).default([...defaultExempt]),
    overrides: array(strictObject({
      files: array(string2().min(1)).min(1),
      limit: int().min(1),
      reason: string2().trim().min(1)
    })).default([])
  });
  if (!warns)
    return schema.prefault({});
  return schema.extend({ warn: int().min(1).optional() }).refine((config) => config.warn === undefined || config.warn <= config.limit, {
    message: "warn must not be above limit",
    path: ["warn"]
  }).prefault({});
}
function resolveFileLineLimit(path, config) {
  if (config.exempt.some((glob) => globOf(glob).match(path)))
    return;
  let limit = config.limit;
  for (const override of config.overrides) {
    if (override.files.some((glob) => globOf(glob).match(path)))
      limit = override.limit;
  }
  return limit;
}
function countPosixLines(text) {
  if (text.length === 0)
    return 0;
  const raw = text.split(`
`).length;
  return text.endsWith(`
`) ? raw - 1 : raw;
}
// tools/kit/src/negative-control.ts
import { mkdirSync, mkdtempSync, rmSync, writeFileSync as writeFileSync2 } from "fs";
import { tmpdir } from "os";
import { basename, dirname, join as join4 } from "path";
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
    const probeRoot = mkdtempSync(join4(tmpdir(), "pack-kit-probe-"));
    try {
      for (const [rel, content] of Object.entries(probe.files)) {
        const full = join4(probeRoot, rel);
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
import { isAbsolute, join as join8, normalize, posix as posix3, resolve } from "path";
import { format } from "util";

// tools/kit/src/exemptions.ts
import { readFileSync as readFileSync4, statSync as statSync2 } from "fs";
import { join as join5, posix } from "path";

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
var isFolder = (path) => statSync2(path, { throwIfNoEntry: false })?.isDirectory() === true;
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
    lines ??= readFileSync4(join5(root, file), "utf8").split(`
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
      if (row.ruling !== undefined || continued.has(id) || input.baseline[check]?.[from] !== undefined || isFolder(join5(root, from)))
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
import { join as join6, relative as relative3, sep as sep3 } from "path";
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
  const reference = join6(skillDir, "reference");
  const nested = existsSync4(reference) ? readdirSync2(reference).filter((entry) => entry.endsWith(".md")).sort().map((entry) => join6(reference, entry)) : [];
  return [join6(skillDir, "SKILL.md"), ...nested].filter((file) => existsSync4(file));
}
function parseRuleTables(skillDir) {
  const rules = [];
  const problems = [];
  const seen = new Map;
  for (const full of ruleFiles(skillDir)) {
    const file = relative3(skillDir, full).split(sep3).join("/");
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
import { join as join7, posix as posix2 } from "path";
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
    const parsed = Bun.YAML.parse(readFileSync6(join7(dir, name), "utf8"));
    const result = SeedFileSchema.safeParse(parsed);
    if (!result.success) {
      const why = result.error.issues.map((issue) => `${issue.path.length === 0 ? "/" : `/${issue.path.join("/")}`} ${issue.message}`).join("; ");
      throw new Unavailable("SEED_INVALID", `${join7(dir, name)}: ${why}`);
    }
    if (`${result.data.check}.yaml` !== name)
      throw new Unavailable("SEED_INVALID", `${join7(dir, name)}: names check ${result.data.check}; the file is <check>.yaml`);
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
  const left = [...paths].filter((path) => existsSync5(join7(run.root, path)));
  if (left.length > 0)
    throw new Unavailable("SEED_EXISTS", `already there: ${left.join(", ")}. If a stopped seed run left them, delete them and run again`);
}
function plant(run, seed) {
  const path = seedPath(run, seed);
  const full = join7(run.root, path);
  let created;
  for (let current = posix2.dirname(path);current !== "." && current !== ""; current = posix2.dirname(current))
    if (!existsSync5(join7(run.root, current)))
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
      rmSync2(join7(run.root, created), { recursive: true, force: true });
  };
  try {
    if (created !== undefined)
      mkdirSync2(join7(run.root, posix2.dirname(path)), { recursive: true });
    writeFileSync3(full, seed.content);
  } catch (error) {
    remove();
    throw error;
  }
  return { path, changed: [full, ...created === undefined ? [] : [join7(run.root, created)]], remove };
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
  const candidates = [join8(packageRoot, "skill", skill), join8(packageRoot, "..", "skills", skill)];
  const found = candidates.find((dir) => existsSync6(join8(dir, "SKILL.md")));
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
async function check(pack, options, { today, env, rulings, only: asked }) {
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
    const baselinePath = join8(options.root, config.baseline);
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
    const path = join8(options.root, config.baseline);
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
  const files = readSeedFiles(join8(pack.definition.packageRoot, "seeded"));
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
  const file = join8(skillDir(pack.definition.packageRoot, pack.definition.skill), relativePath);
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
      return await check(pack, options, { today, env: runtime.env, rulings: runtime.rulings ?? exemptionRulings(), only: runtime.only });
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
import { join as join9 } from "path";
var lineMatching = (text, pattern) => {
  const index = text.split(`
`).findIndex((line) => pattern.test(line));
  return index === -1 ? 0 : index + 1;
};
var escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var matchesAny = (path, globs) => globs.some((glob) => globOf(glob).match(path));
function scanFiles(root, globs, exclude) {
  const out = new Set;
  for (const glob of globs)
    for (const path of scanSync(glob, { cwd: root, onlyFiles: true, dot: true })) {
      const normal = path.split("\\").join("/");
      if (!matchesAny(normal, exclude))
        out.add(normal);
    }
  return [...out].sort();
}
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
var stdOffChecks = (config) => [
  ...config.ciWorkflow === undefined ? ["ci-workflow"] : [],
  ...config.renovatePreset === undefined ? ["renovate-preset"] : [],
  ...config.testNames === undefined ? ["test-names"] : []
];
var SUMMARIES = {
  "ci-workflow": "\uACF5\uC6A9 workflow\uB97C \uCEE4\uBC0B SHA\uB85C \uBD80\uB974\uC9C0 \uC54A\uB294 \uC2A4\uD0DD \uAC80\uC0AC job, secrets: inherit, \uACF5\uC6A9 workflow \uB2E8\uACC4\uC758 \uB85C\uCEEC \uBCF5\uC0AC (ci/shared-workflow-by-sha, ci/runner-label-and-named-secrets)",
  "renovate-preset": "\uACF5\uC6A9 Renovate preset(monotide-haus/ci//renovate/default)\uC744 extends\uD558\uC9C0 \uC54A\uB294 renovate \uC124\uC815 (packs/renovate-shared-preset)",
  "test-names": "\uB9AC\uBDF0 \uB77C\uC6B4\uB4DC\xB7\uB0A0\uC9DC\uB85C \uC9C0\uC740 \uD14C\uC2A4\uD2B8 \uD30C\uC77C \uC774\uB984 (testing/behavior-names)"
};
var stdCheckInfo = (id, rules) => ({ id, rules, summary: SUMMARIES[id] });
var SHA = /^[0-9a-f]{40}$/;
var isRecord2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var codeLines = (script) => script.split(`
`).filter((line) => !line.trim().startsWith("#"));
var commandPattern = (command) => new RegExp(`(^|[^\\w-])${command.trim().split(/\s+/).map(escape).join("\\s+")}(?![\\w-])`);
function ciWorkflow(root, input) {
  const check = "ci-workflow";
  const shared = `monotide-haus/ci/.github/workflows/${input.stack}.yml`;
  const patterns = (input.config.commands ?? input.commands).map((command) => ({ command, pattern: commandPattern(command) }));
  const files = scanFiles(root, input.config.workflows, []);
  const out = [];
  let called = false;
  for (const path of files) {
    const text = readFileSync2(join9(root, path), "utf8");
    let parsed;
    try {
      parsed = Bun.YAML.parse(text);
    } catch (error) {
      throw new Unavailable("YAML_INVALID", `${path} is not YAML: ${String(error)}`);
    }
    const jobs = isRecord2(parsed) && isRecord2(parsed["jobs"]) ? parsed["jobs"] : {};
    for (const [name, job] of Object.entries(jobs)) {
      if (!isRecord2(job))
        continue;
      const at = lineMatching(text, new RegExp(`^\\s+["']?${escape(name)}["']?\\s*:`));
      const uses = job["uses"];
      if (typeof uses === "string" && uses.startsWith(`${shared}@`)) {
        called = true;
        const ref = uses.slice(shared.length + 1).split(/\s/)[0] ?? "";
        if (!SHA.test(ref))
          out.push({ check, path, line: lineMatching(text, /^\s+uses\s*:\s*monotide-haus\/ci\//), message: `job ${name} calls ${shared}@${ref}: pin it to a 40-hex commit SHA, never a tag or branch (Renovate raises the SHA)` });
        if (job["secrets"] === "inherit")
          out.push({ check, path, line: lineMatching(text, /^\s+secrets\s*:\s*inherit/), message: `job ${name} passes \`secrets: inherit\`: pass only the secrets it needs by name` });
        continue;
      }
      if (typeof uses === "string")
        continue;
      const steps = Array.isArray(job["steps"]) ? job["steps"] : [];
      const copied = new Set;
      for (const step of steps) {
        const run = isRecord2(step) ? step["run"] : undefined;
        if (typeof run !== "string")
          continue;
        for (const line of codeLines(run))
          for (const { command, pattern } of patterns)
            if (pattern.test(line))
              copied.add(command);
      }
      if (copied.size > 0)
        out.push({ check, path, line: at, message: `job ${name} runs ${[...copied].join(", ")} itself: call \`uses: ${shared}@<40-hex SHA>\` instead of copying the shared workflow's steps` });
    }
  }
  if (!called)
    out.push({
      check,
      path: files[0] ?? ".github/workflows",
      line: 0,
      message: `no job calls ${shared}@<40-hex SHA>${files.length === 0 ? " (no workflow file matches ciWorkflow.workflows)" : ""}: the stack check job runs the shared workflow`
    });
  return out;
}
var RENOVATE_PRESET = "github>monotide-haus/ci//renovate/default";
function renovatePreset(root, config) {
  const check = "renovate-preset";
  const first = config.files[0] ?? "renovate.json";
  const path = config.files.find((file) => existsSync2(join9(root, file)));
  if (path === undefined)
    return [{ check, path: first, line: 0, message: `no Renovate config (${config.files.join(", ")}): add ${first} extending ${RENOVATE_PRESET}` }];
  const text = readFileSync2(join9(root, path), "utf8");
  let parsed;
  try {
    parsed = Bun.JSON5.parse(text);
  } catch (error) {
    throw new Unavailable("JSON_INVALID", `${path} is not JSON: ${String(error)}`);
  }
  const extendsList = isRecord2(parsed) && Array.isArray(parsed["extends"]) ? parsed["extends"] : [];
  const has = extendsList.some((entry) => typeof entry === "string" && (entry === RENOVATE_PRESET || entry.startsWith(`${RENOVATE_PRESET}#`)));
  return has ? [] : [{ check, path, line: lineMatching(text, /"?extends"?\s*:/), message: `extends does not contain ${RENOVATE_PRESET}: add it to \`extends\`` }];
}
var ROUND = /(?:^|[^a-z0-9])(?:round[-_]?\d+|r\d+)(?![a-z0-9])/i;
var DATE = /(?:^|[^0-9])(?:19|20)\d{2}-?(?:0[1-9]|1[0-2])-?(?:0[1-9]|[12]\d|3[01])(?![0-9])/;
function testNames(root, config, defaults) {
  const check = "test-names";
  return scanFiles(root, config.globs ?? defaults, config.exclude).flatMap((path) => {
    const base = path.split("/").at(-1) ?? path;
    const stem = base.includes(".") ? base.slice(0, base.indexOf(".")) : base;
    const why = ROUND.test(stem) ? "a review round" : DATE.test(stem) ? "a date" : undefined;
    return why === undefined ? [] : [{ check, path, line: 0, message: `the test file name ${base} names ${why}: rename it after the behavior it guards (testing/behavior-names)` }];
  });
}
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
var isolationUnit = (layer, path) => {
  const glob = layer.paths.find((candidate) => globOf(candidate).match(path));
  if (glob === undefined)
    return;
  const segments = glob.split("/");
  const last = segments.findLastIndex((segment) => segment.includes("*") && segment !== "**");
  if (last < 0)
    return glob;
  const unit = segments.slice(0, last + 1).join("/");
  const parts = path.split("/");
  for (let length = 1;length <= parts.length; length++) {
    const prefix = parts.slice(0, length).join("/");
    if (globOf(unit).match(prefix))
      return prefix;
  }
  return path;
};
var layerConfigProblems = (layers) => {
  const names = new Set(layers.map((layer) => layer.name));
  const duplicates = layers.filter((layer, index) => layers.findIndex((other) => other.name === layer.name) !== index).map((layer) => `layers names ${layer.name} twice`);
  return [
    ...duplicates,
    ...layers.flatMap((layer) => layer.mayImport.filter((name) => !names.has(name)).map((name) => `layers.${layer.name}.mayImport names ${name}, which is not a layer`))
  ];
};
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
// tools/kit/src/stack-scans.ts
import { join as join13 } from "path";

// tools/kit/src/manifests.ts
import { basename as basename2, join as join10, relative as relative4, sep as sep4 } from "path";
var unreadable = (path, what, error) => new Unavailable("MANIFEST_UNREADABLE", `${path} cannot be ${what}: ${error instanceof Error ? error.message : String(error)}`);
function readManifest(root, file) {
  let text;
  try {
    text = readFileSync2(join10(root, file), "utf8");
  } catch (error) {
    throw unreadable(file, "read", error);
  }
  try {
    if (basename2(file) === "Cargo.toml")
      Bun.TOML.parse(text);
    else {
      const parsed = Bun.JSONC.parse(text);
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed))
        throw new Error("not a JSON object");
      if (!Bun.deepEquals(parsed, Bun.YAML.parse(text)))
        throw new Error('the checks read it as YAML and get other data than Bun does: remove its comments and its "<<" keys (a YAML merge key)');
    }
  } catch (error) {
    throw unreadable(file, "parsed", error);
  }
  return text;
}
function requireReadableManifests(root, exclude) {
  const visit = (dir) => {
    const under = relative4(root, dir).split(sep4).join("/");
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch (error) {
      throw unreadable(under === "" ? "." : under, "read", error);
    }
    for (const entry of entries) {
      const path = under === "" ? entry.name : `${under}/${entry.name}`;
      if (entry.isDirectory()) {
        if (entry.name in DEFAULT_IGNORED_DIRS)
          continue;
        if (matchesExclude(path, exclude) || matchesExclude(`${path}/`, exclude))
          continue;
        visit(join10(dir, entry.name));
      } else if (isWalkedFile(entry) && (entry.name === "package.json" || entry.name === "Cargo.toml") && !matchesExclude(path, exclude))
        readManifest(root, path);
    }
  };
  visit(root);
}

// tools/kit/src/stack-waiver-audit.ts
import { join as join11 } from "path";
function formatObservedEntry(check, path, section, pkg, codeKind) {
  return `${check}|${path}|${section}|${pkg}|${codeKind}`;
}
function formatObservedFingerprint(entries) {
  return [...entries].sort(compareCodePoints).join("; ");
}
function findWaiverLines(root, packName) {
  const filePath = join11(root, DECLARATION_FILE);
  if (!existsSync2(filePath))
    return [];
  const text = readFileSync2(filePath, "utf8");
  const lines = text.split(`
`);
  const indentOf = (line) => {
    let count = 0;
    while (count < line.length && line[count] === " ")
      count += 1;
    return count;
  };
  const isKey = (trimmed, key) => {
    const re = new RegExp(`^(?:"${escape(key)}"|'${escape(key)}'|${escape(key)})\\s*:`);
    return re.test(trimmed);
  };
  let stage = "root";
  let packsIndent = -1;
  let packIndent = -1;
  let configIndent = -1;
  let spIndent = -1;
  let waiversIndent = -1;
  let itemIndent;
  const result = [];
  for (let i = 0;i < lines.length; i += 1) {
    const raw = lines[i] ?? "";
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed.startsWith("#"))
      continue;
    const indent = indentOf(raw);
    if (stage === "waivers") {
      if (indent < waiversIndent || indent === waiversIndent && !/^-(?:\s|$)/.test(trimmed)) {
        break;
      }
      if (/^-(?:\s|$)/.test(trimmed)) {
        if (itemIndent === undefined)
          itemIndent = indent;
        if (indent === itemIndent)
          result.push(i + 1);
      }
      continue;
    }
    if (stage === "stackPolicy" && indent <= spIndent)
      break;
    if (stage === "config" && indent <= configIndent)
      break;
    if (stage === "pack" && indent <= packIndent)
      break;
    if (stage === "packs" && indent <= packsIndent)
      break;
    if (stage === "root") {
      if (isKey(trimmed, "packs")) {
        stage = "packs";
        packsIndent = indent;
      }
    } else if (stage === "packs") {
      if (isKey(trimmed, packName)) {
        stage = "pack";
        packIndent = indent;
      }
    } else if (stage === "pack") {
      if (isKey(trimmed, "config")) {
        stage = "config";
        configIndent = indent;
      }
    } else if (stage === "config") {
      if (isKey(trimmed, "stackPolicy")) {
        stage = "stackPolicy";
        spIndent = indent;
      }
    } else if (stage === "stackPolicy") {
      if (isKey(trimmed, "waivers")) {
        stage = "waivers";
        waiversIndent = indent;
      }
    }
  }
  return result;
}
function createWaiverAuditSession(root, packName, config, today) {
  const now = isoToday(today);
  const waivers = config?.waivers ?? [];
  const waiverLines = waivers.length > 0 ? findWaiverLines(root, packName) : [];
  const tracked = waivers.map((waiver, index) => {
    const line = waiverLines[index] ?? 0;
    const eagerError = validateWaiverRecord(waiver, now);
    const normalizedScope = typeof waiver.scope === "string" ? waiver.scope.trim().replace(/\/+$/, "") : undefined;
    return {
      index,
      line,
      waiver,
      valid: eagerError === undefined,
      eagerError,
      normalizedScope,
      matchedItems: []
    };
  });
  const unmatchedViolations = [];
  return {
    record(check, file, section, pkg, codeKind, violation) {
      const fingerprint = formatObservedEntry(check, file, section, pkg, codeKind);
      const hit = tracked.find((entry) => {
        if (!entry.valid)
          return false;
        if (!matchWaiverPackage(entry.waiver.package, pkg))
          return false;
        if (entry.normalizedScope === undefined)
          return true;
        return file === entry.normalizedScope || file.startsWith(`${entry.normalizedScope}/`);
      });
      if (hit !== undefined) {
        hit.matchedItems.push({ fingerprint, violation });
      } else {
        unmatchedViolations.push(violation);
      }
    },
    recordUnwaivable(violation) {
      unmatchedViolations.push(violation);
    },
    finalize() {
      const outViolations = [...unmatchedViolations];
      let waived = 0;
      const waiverAudits = [];
      for (const entry of tracked) {
        const w = { ...entry.waiver };
        const pkg = typeof w["package"] === "string" ? w["package"].trim() : "";
        const issue = typeof w["issue"] === "string" ? w["issue"].trim() : "";
        const expires = typeof w["expires"] === "string" ? w["expires"].trim() : "";
        const declaredObserved = typeof w["observed"] === "string" ? w["observed"].trim() : "";
        const declaredRawFailures = typeof w["rawFailures"] === "number" ? w["rawFailures"] : 0;
        const scopeProp = typeof w["scope"] === "string" ? { scope: w["scope"] } : {};
        if (!entry.valid) {
          const reason = entry.eagerError ?? "invalid waiver";
          waiverAudits.push({
            index: entry.index,
            line: entry.line,
            package: pkg,
            ...scopeProp,
            issue,
            expires,
            declaredRawFailures,
            actualRawFailures: 0,
            declaredObserved,
            actualObserved: "",
            matched: false,
            reason
          });
          outViolations.push({
            check: "waiver-observed-match",
            path: DECLARATION_FILE,
            line: entry.line,
            message: `waivers[${entry.index}] (package="${pkg}", issue=${issue}) ${reason}: remove or fix this waiver in .agent-packs.yaml`
          });
          continue;
        }
        const actualCount = entry.matchedItems.length;
        const actualObserved = formatObservedFingerprint(entry.matchedItems.map((m) => m.fingerprint));
        const matched = actualCount === declaredRawFailures && actualObserved === declaredObserved;
        if (matched) {
          waived += actualCount;
          waiverAudits.push({
            index: entry.index,
            line: entry.line,
            package: pkg,
            ...scopeProp,
            issue,
            expires,
            declaredRawFailures,
            actualRawFailures: actualCount,
            declaredObserved,
            actualObserved,
            matched: true
          });
          continue;
        }
        for (const item of entry.matchedItems) {
          outViolations.push(item.violation);
        }
        let reason;
        let message;
        if (actualCount === 0) {
          reason = `matched 0 violation(s) (declared rawFailures=${declaredRawFailures})`;
          message = `waivers[${entry.index}] (package="${pkg}", issue=${issue}) matched 0 violation(s) (declared rawFailures=${declaredRawFailures}): remove this unused waiver from .agent-packs.yaml`;
        } else if (actualCount > declaredRawFailures) {
          reason = `rawFailures grew from ${declaredRawFailures} to ${actualCount}`;
          message = `waivers[${entry.index}] (package="${pkg}", issue=${issue}) rawFailures grew from ${declaredRawFailures} to ${actualCount} (actual observed="${actualObserved}"): fix new violation(s) instead of expanding waiver`;
        } else if (actualCount < declaredRawFailures) {
          reason = `rawFailures shrank from ${declaredRawFailures} to ${actualCount}`;
          message = `waivers[${entry.index}] (package="${pkg}", issue=${issue}) rawFailures shrank from ${declaredRawFailures} to ${actualCount}: update rawFailures to ${actualCount} and observed to "${actualObserved}"`;
        } else {
          reason = `observed mismatch: declared="${declaredObserved}", actual="${actualObserved}"`;
          message = `waivers[${entry.index}] (package="${pkg}", issue=${issue}) observed mismatch: declared="${declaredObserved}", actual="${actualObserved}": verify the change and update observed`;
        }
        waiverAudits.push({
          index: entry.index,
          line: entry.line,
          package: pkg,
          ...scopeProp,
          issue,
          expires,
          declaredRawFailures,
          actualRawFailures: actualCount,
          declaredObserved,
          actualObserved,
          matched: false,
          reason
        });
        outViolations.push({
          check: "waiver-observed-match",
          path: DECLARATION_FILE,
          line: entry.line,
          message
        });
      }
      return { violations: outViolations, waived, waiverAudits };
    }
  };
}

// tools/kit/src/stack-toolchain.ts
import { join as join12 } from "path";
var EXACT_SEMVER = /^(\d+\.\d+\.\d+)$/;
var EXACT_SEMVER_OPTIONAL_V = /^v?(\d+\.\d+\.\d+)$/;
var PINNED_ENGINE_SEMVER = /^[=^~]?v?(\d+\.\d+\.\d+)(?:[-+].+)?$/;
var BUN_PACKAGE_MANAGER = /^bun@v?(\d+\.\d+\.\d+)(?:[-+].+)?$/;
var EXCLUDED_DOCKERFILE_EXTS = [
  ".md",
  ".txt",
  ".tpl",
  ".dockerignore",
  ".json",
  ".yml",
  ".yaml"
];
var COMPOSE_FILE = /^(?:docker-)?compose[^/]*\.ya?ml$/i;
var WORKFLOW_PATH = /^\.github\/workflows\/[^/]+\.ya?ml$/i;
var DOCKER_ARG_BUN = /^\s*ARG\s+BUN_VERSION\s*=\s*["']?v?(\d+\.\d+\.\d+)(?:[-+][^\s"']*)?["']?(?:\s*(?:#.*)?$)/;
var DOCKER_ARG_BUN_IMAGE = /^\s*ARG\s+([A-Z0-9_]+)\s*=\s*["']?(?:[a-z0-9._-]+(?::\d+)?\/)*oven\/bun:v?(\d+\.\d+\.\d+)(?:[-@][^\s"']*)?["']?(?:\s*(?:#.*)?$)/i;
var DOCKER_FROM_BUN = /^\s*FROM\s+(?:--\S+\s+)*(?:[a-z0-9._-]+(?::\d+)?\/)*oven\/bun:v?(\d+\.\d+\.\d+)(?:[-@][^\s]*)?(?:\s|$)/i;
var DOCKER_COPY_FROM_BUN = /^\s*COPY\s+(?:--(?!from=)[a-z-]+(?:=\S+)?\s+)*--from=(?:[a-z0-9._-]+(?::\d+)?\/)*oven\/bun:v?(\d+\.\d+\.\d+)(?:[-@][^\s]*)?(?:\s|$)/i;
var DOCKER_ARG_RUST = /^\s*ARG\s+(RUST_VERSION|RUST_TOOLCHAIN)\s*=\s*["']?v?(\d+\.\d+\.\d+)(?:[-+][^\s"']*)?["']?(?:\s*(?:#.*)?$)/;
var DOCKER_ARG_RUST_IMAGE = /^\s*ARG\s+([A-Z0-9_]+)\s*=\s*["']?(?:[a-z0-9._-]+(?::\d+)?\/)*rust:v?(\d+\.\d+\.\d+)(?:[-@][^\s"']*)?["']?(?:\s*(?:#.*)?$)/i;
var DOCKER_FROM_RUST = /^\s*FROM\s+(?:--\S+\s+)*(?:[a-z0-9._-]+(?::\d+)?\/)*rust:v?(\d+\.\d+\.\d+)(?:[-@][^\s]*)?(?:\s|$)/i;
var DOCKER_COPY_FROM_RUST = /^\s*COPY\s+(?:--(?!from=)[a-z-]+(?:=\S+)?\s+)*--from=(?:[a-z0-9._-]+(?::\d+)?\/)*rust:v?(\d+\.\d+\.\d+)(?:[-@][^\s]*)?(?:\s|$)/i;
var PKRVARS_BUN = /^\s*bun_version\s*=\s*["']v?(\d+\.\d+\.\d+)["']/;
var TOOL_VERSIONS_LINE = /^\s*(bun|rust)\s+v?(\d+\.\d+\.\d+)(?:\s|#|$)/;
var WORKFLOW_BUN_VERSION = /^\s*bun-version\s*:\s*["']?v?(\d+\.\d+\.\d+)["']?(?:\s*(?:#.*)?$)/;
var COMPOSE_OVEN_BUN = /(?:[a-z0-9._-]+(?::\d+)?\/)*oven\/bun:v?(\d+\.\d+\.\d+)(?:[-@][^\s"']*)?(?=[\s"']|$)/i;
var CANONICAL_TOOLCHAIN_VERSIONS = {
  bun: "1.5.0",
  rust: "1.101.0"
};
function standardToolchainVersions() {
  return CANONICAL_TOOLCHAIN_VERSIONS;
}
function isDockerfileName(baseName) {
  const lower = baseName.toLowerCase();
  if (EXCLUDED_DOCKERFILE_EXTS.some((ext) => lower.endsWith(ext)))
    return false;
  return baseName === "Dockerfile" || baseName.endsWith(".Dockerfile") && baseName.length > ".Dockerfile".length || baseName.startsWith("Dockerfile.");
}
function isMiseFileName(baseName) {
  return baseName === "mise.toml" || baseName === ".mise.toml" || baseName.endsWith("-mise.toml") || baseName.startsWith("mise-") && baseName.endsWith(".toml");
}
function isComposeFileName(baseName) {
  return COMPOSE_FILE.test(baseName);
}
function isWorkflowPath(relPath) {
  return WORKFLOW_PATH.test(relPath);
}
function isToolchainCandidateFile(relPath) {
  const base = relPath.split("/").pop() ?? relPath;
  return base === "package.json" || base === "rust-toolchain.toml" || base === "Cargo.toml" || base === ".bun-version" || base === ".tool-versions" || base.endsWith(".pkrvars.hcl") || isDockerfileName(base) || isMiseFileName(base) || isComposeFileName(base) || isWorkflowPath(relPath);
}
function extractFromPackageJson(file, text, out) {
  const parsed = Bun.YAML.parse(text);
  if (!isRecord(parsed))
    return;
  const pm = parsed["packageManager"];
  if (typeof pm === "string") {
    const match = BUN_PACKAGE_MANAGER.exec(pm.trim());
    if (match?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: lineMatching(text, /"packageManager"\s*:\s*"/),
        source: "packageManager",
        version: match[1]
      });
    }
  }
  const devEngines = parsed["devEngines"];
  if (!isRecord(devEngines))
    return;
  const devPm = devEngines["packageManager"];
  const items = Array.isArray(devPm) ? devPm : devPm !== undefined ? [devPm] : [];
  for (const item of items) {
    if (!isRecord(item) || item["name"] !== "bun" || typeof item["version"] !== "string") {
      continue;
    }
    const match = PINNED_ENGINE_SEMVER.exec(item["version"].trim());
    if (match?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: lineMatching(text, /"devEngines"\s*:/),
        source: "devEngines.packageManager",
        version: match[1]
      });
    }
  }
}
function extractFromDockerfile(file, text, out) {
  const lines = text.split(`
`);
  for (let i = 0;i < lines.length; i += 1) {
    const raw = lines[i] ?? "";
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed.startsWith("#"))
      continue;
    const bunArg = DOCKER_ARG_BUN.exec(raw);
    if (bunArg?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: "ARG BUN_VERSION",
        version: bunArg[1]
      });
      continue;
    }
    const bunImageArg = DOCKER_ARG_BUN_IMAGE.exec(raw);
    if (bunImageArg?.[1] !== undefined && bunImageArg[2] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: `ARG ${bunImageArg[1]}`,
        version: bunImageArg[2]
      });
      continue;
    }
    const bunFrom = DOCKER_FROM_BUN.exec(raw);
    if (bunFrom?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: "FROM oven/bun",
        version: bunFrom[1]
      });
      continue;
    }
    const bunCopyFrom = DOCKER_COPY_FROM_BUN.exec(raw);
    if (bunCopyFrom?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: "COPY --from=oven/bun",
        version: bunCopyFrom[1]
      });
      continue;
    }
    const rustArg = DOCKER_ARG_RUST.exec(raw);
    if (rustArg?.[1] !== undefined && rustArg[2] !== undefined) {
      out.push({
        tool: "rust",
        file,
        line: i + 1,
        source: `ARG ${rustArg[1]}`,
        version: rustArg[2]
      });
      continue;
    }
    const rustImageArg = DOCKER_ARG_RUST_IMAGE.exec(raw);
    if (rustImageArg?.[1] !== undefined && rustImageArg[2] !== undefined) {
      out.push({
        tool: "rust",
        file,
        line: i + 1,
        source: `ARG ${rustImageArg[1]}`,
        version: rustImageArg[2]
      });
      continue;
    }
    const rustFrom = DOCKER_FROM_RUST.exec(raw);
    if (rustFrom?.[1] !== undefined) {
      out.push({
        tool: "rust",
        file,
        line: i + 1,
        source: "FROM rust",
        version: rustFrom[1]
      });
      continue;
    }
    const rustCopyFrom = DOCKER_COPY_FROM_RUST.exec(raw);
    if (rustCopyFrom?.[1] !== undefined) {
      out.push({
        tool: "rust",
        file,
        line: i + 1,
        source: "COPY --from=rust",
        version: rustCopyFrom[1]
      });
    }
  }
}
function miseEntryVersion(entry) {
  if (typeof entry === "string") {
    return EXACT_SEMVER_OPTIONAL_V.exec(entry.trim())?.[1];
  }
  if (isRecord(entry) && typeof entry["version"] === "string") {
    return EXACT_SEMVER_OPTIONAL_V.exec(entry["version"].trim())?.[1];
  }
  return;
}
function extractFromMise(file, text, out) {
  let parsed;
  try {
    parsed = Bun.TOML.parse(text);
  } catch {
    const lines = text.split(`
`);
    for (let i = 0;i < lines.length; i += 1) {
      const raw = lines[i] ?? "";
      const trimmed = raw.trim();
      if (trimmed === "" || trimmed.startsWith("#"))
        continue;
      const m = /^\s*(?:"(bun|rust)"|'(bun|rust)'|(bun|rust))\s*=\s*["']v?(\d+\.\d+\.\d+)["']/.exec(raw);
      const matchedTool = m?.[1] ?? m?.[2] ?? m?.[3];
      if ((matchedTool === "bun" || matchedTool === "rust") && m?.[4] !== undefined) {
        out.push({
          tool: matchedTool,
          file,
          line: i + 1,
          source: `mise.${matchedTool}`,
          version: m[4]
        });
      }
    }
    return;
  }
  if (!isRecord(parsed))
    return;
  const toolsTable = isRecord(parsed["tools"]) ? parsed["tools"] : undefined;
  for (const tool of ["bun", "rust"]) {
    const entry = toolsTable !== undefined ? toolsTable[tool] : parsed[tool];
    const version = miseEntryVersion(entry);
    if (version !== undefined) {
      out.push({
        tool,
        file,
        line: lineMatching(text, new RegExp(`^\\s*(?:"${tool}"|'${tool}'|${tool})\\s*=`)),
        source: `mise.${tool}`,
        version
      });
    }
  }
}
function extractFromPkrvars(file, text, out) {
  const lines = text.split(`
`);
  for (let i = 0;i < lines.length; i += 1) {
    const raw = lines[i] ?? "";
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed.startsWith("#") || trimmed.startsWith("//"))
      continue;
    const match = PKRVARS_BUN.exec(raw);
    if (match?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: "bun_version",
        version: match[1]
      });
    }
  }
}
function extractFromBunVersion(file, text, out) {
  const lines = text.split(`
`);
  for (let i = 0;i < lines.length; i += 1) {
    const trimmed = (lines[i] ?? "").trim();
    if (trimmed === "" || trimmed.startsWith("#"))
      continue;
    const match = EXACT_SEMVER_OPTIONAL_V.exec(trimmed);
    if (match?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: ".bun-version",
        version: match[1]
      });
    }
    break;
  }
}
function extractFromToolVersions(file, text, out) {
  const lines = text.split(`
`);
  for (let i = 0;i < lines.length; i += 1) {
    const raw = lines[i] ?? "";
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed.startsWith("#"))
      continue;
    const match = TOOL_VERSIONS_LINE.exec(raw);
    if (match?.[1] !== undefined && match[2] !== undefined) {
      const tool = match[1] === "rust" ? "rust" : "bun";
      out.push({
        tool,
        file,
        line: i + 1,
        source: ".tool-versions",
        version: match[2]
      });
    }
  }
}
function extractFromWorkflow(file, text, out) {
  const lines = text.split(`
`);
  for (let i = 0;i < lines.length; i += 1) {
    const raw = lines[i] ?? "";
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed.startsWith("#") || raw.includes("${{"))
      continue;
    const match = WORKFLOW_BUN_VERSION.exec(raw);
    if (match?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: "bun-version",
        version: match[1]
      });
    }
  }
}
function extractFromCompose(file, text, out) {
  const lines = text.split(`
`);
  for (let i = 0;i < lines.length; i += 1) {
    const raw = lines[i] ?? "";
    const withoutComment = raw.replace(/(?:^|\s)#.*$/, "");
    const trimmed = withoutComment.trim();
    if (trimmed === "" || withoutComment.includes("${"))
      continue;
    const match = COMPOSE_OVEN_BUN.exec(withoutComment);
    if (match?.[1] !== undefined) {
      out.push({
        tool: "bun",
        file,
        line: i + 1,
        source: "oven/bun",
        version: match[1]
      });
    }
  }
}
function extractFromRustToolchain(file, text, out) {
  let parsed;
  try {
    parsed = Bun.TOML.parse(text);
  } catch {
    return;
  }
  if (!isRecord(parsed))
    return;
  const toolchain = isRecord(parsed["toolchain"]) ? parsed["toolchain"] : parsed;
  const channel = toolchain["channel"];
  if (typeof channel === "string") {
    const match = EXACT_SEMVER.exec(channel.trim());
    if (match?.[1] !== undefined) {
      out.push({
        tool: "rust",
        file,
        line: lineMatching(text, /^\s*channel\s*=/),
        source: "toolchain.channel",
        version: match[1]
      });
    }
  }
}
function extractFromCargoToml(file, text, out) {
  let parsed;
  try {
    parsed = Bun.TOML.parse(text);
  } catch {
    return;
  }
  if (!isRecord(parsed))
    return;
  const sections = [
    [
      "workspace.package.rust-version",
      isRecord(parsed["workspace"]) && isRecord(parsed["workspace"]["package"]) ? parsed["workspace"]["package"]["rust-version"] : undefined
    ],
    [
      "package.rust-version",
      isRecord(parsed["package"]) ? parsed["package"]["rust-version"] : undefined
    ]
  ];
  for (const [source, value] of sections) {
    if (typeof value !== "string")
      continue;
    const match = EXACT_SEMVER.exec(value.trim());
    if (match?.[1] !== undefined) {
      out.push({
        tool: "rust",
        file,
        line: lineMatching(text, /^\s*rust-version\s*=/),
        source,
        version: match[1]
      });
    }
  }
}
function extractToolchainDeclarationsFromFile(relPath, text) {
  const base = relPath.split("/").pop() ?? relPath;
  const out = [];
  if (base === "package.json") {
    extractFromPackageJson(relPath, text, out);
  } else if (base === "rust-toolchain.toml") {
    extractFromRustToolchain(relPath, text, out);
  } else if (base === "Cargo.toml") {
    extractFromCargoToml(relPath, text, out);
  } else if (base === ".bun-version") {
    extractFromBunVersion(relPath, text, out);
  } else if (base === ".tool-versions") {
    extractFromToolVersions(relPath, text, out);
  } else if (base.endsWith(".pkrvars.hcl")) {
    extractFromPkrvars(relPath, text, out);
  } else if (isDockerfileName(base)) {
    extractFromDockerfile(relPath, text, out);
  } else if (isMiseFileName(base)) {
    extractFromMise(relPath, text, out);
  } else if (isComposeFileName(base)) {
    extractFromCompose(relPath, text, out);
  } else if (isWorkflowPath(relPath)) {
    extractFromWorkflow(relPath, text, out);
  }
  return out;
}
var TOOLCHAIN_DEFAULT_EXCLUDES = ["legacy/**", "**/legacy/**"];
function collectToolchainDeclarations(root, exclude = []) {
  const effectiveExclude = [...TOOLCHAIN_DEFAULT_EXCLUDES, ...exclude];
  const files = walkFirstPartyFiles(root, (name) => name === "package.json" || name === "rust-toolchain.toml" || name === "Cargo.toml" || name === ".bun-version" || name === ".tool-versions" || name.endsWith(".pkrvars.hcl") || isDockerfileName(name) || isMiseFileName(name) || isComposeFileName(name) || name.endsWith(".yml") || name.endsWith(".yaml"), effectiveExclude).filter(isToolchainCandidateFile);
  const declarations = [];
  for (const file of files) {
    const base = file.split("/").pop() ?? file;
    const text = base === "package.json" || base === "Cargo.toml" ? readManifest(root, file) : readFileSync2(join12(root, file), "utf8");
    declarations.push(...extractToolchainDeclarationsFromFile(file, text));
  }
  return { examinedFiles: files.length, declarations };
}

// tools/kit/src/stack-scans.ts
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function collectManifestDeps(root, exclude = []) {
  const files = walkFirstPartyFiles(root, (name) => name === "package.json", exclude);
  const out = [];
  const publicExports = new Map;
  const sections = [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "optionalDependencies"
  ];
  for (const file of files) {
    const text = readManifest(root, file);
    const parsed = Bun.YAML.parse(text);
    if (!isRecord3(parsed))
      continue;
    if (parsed["private"] !== true && isRecord3(parsed["exports"])) {
      publicExports.set(file, parsed["exports"]);
    }
    for (const section of sections) {
      const table = parsed[section];
      if (!isRecord3(table))
        continue;
      for (const [name, spec] of Object.entries(table)) {
        if (typeof spec === "string")
          out.push({ file, text, section, name, spec });
      }
    }
    const pushCatalog = (table, label) => {
      if (!isRecord3(table))
        return;
      for (const [name, spec] of Object.entries(table)) {
        if (typeof spec === "string")
          out.push({ file, text, section: label, name, spec });
      }
    };
    pushCatalog(parsed["catalog"], "catalog");
    if (isRecord3(parsed["catalogs"])) {
      for (const [group, table] of Object.entries(parsed["catalogs"]))
        pushCatalog(table, `catalogs.${group}`);
    }
    if (isRecord3(parsed["workspaces"])) {
      pushCatalog(parsed["workspaces"]["catalog"], "workspaces.catalog");
      if (isRecord3(parsed["workspaces"]["catalogs"])) {
        for (const [group, table] of Object.entries(parsed["workspaces"]["catalogs"]))
          pushCatalog(table, `workspaces.catalogs.${group}`);
      }
    }
  }
  return { files, deps: out, publicExports };
}
function depLine(text, pkg) {
  return lineMatching(text, new RegExp(`"${escape(pkg)}"\\s*:`));
}
function parseMajor(spec) {
  const trimmed = spec.trim();
  if (trimmed === "" || trimmed.startsWith("catalog:") || trimmed.startsWith("workspace:") || trimmed === "*" || trimmed === "latest") {
    return;
  }
  const m = /^[~^>=<\s]*v?(\d+)(?:\.\d+)?(?:\.\d+)?/.exec(trimmed);
  return m?.[1] !== undefined ? Number.parseInt(m[1], 10) : undefined;
}
function scanBannedPackages(collected, policy, session) {
  const byName = new Map(policy.banned.map((r) => [r.package, r]));
  const seen = new Set;
  for (const dep of collected.deps) {
    const rule = byName.get(dep.name);
    if (!rule)
      continue;
    const key = formatObservedEntry("stack-banned-packages", dep.file, dep.section, dep.name, "banned-package");
    if (seen.has(key))
      continue;
    seen.add(key);
    const line = depLine(dep.text, dep.name);
    session.record("stack-banned-packages", dep.file, dep.section, dep.name, "banned-package", {
      check: "stack-banned-packages",
      path: dep.file,
      line,
      message: `banned package "${dep.name}" (${rule.category}) in ${dep.section}: ${rule.reason}. hint: ${rule.replacement}`
    });
  }
  return collected.files.length;
}
function scanSingleSchemaTool(collected, policy, session) {
  const usesEffect = collected.deps.some((d) => d.name === policy.schema.effectStandard.package);
  const bannedSchema = new Map(policy.schema.banned.map((r) => [r.package, r]));
  const seen = new Set;
  const secondTool = policy.schema.nonEffectStandard.package;
  const libraries = new Set;
  for (const [file, exports] of collected.publicExports) {
    if ((exports[`./${secondTool}`] ?? null) !== null)
      libraries.add(file);
  }
  const rootSections = /^(devDependencies$|(workspaces\.)?catalog)/;
  const servesEntry = ({ file, section }) => libraries.has(file) || libraries.size > 0 && file === "package.json" && rootSections.test(section);
  for (const dep of collected.deps) {
    const line = depLine(dep.text, dep.name);
    const banned = bannedSchema.get(dep.name);
    if (banned) {
      const key = formatObservedEntry("stack-single-schema", dep.file, dep.section, dep.name, "banned-schema-package");
      if (seen.has(key))
        continue;
      seen.add(key);
      const preferred = usesEffect ? policy.schema.effectStandard.replacement : policy.schema.nonEffectStandard.replacement;
      session.record("stack-single-schema", dep.file, dep.section, dep.name, "banned-schema-package", {
        check: "stack-single-schema",
        path: dep.file,
        line,
        message: `banned schema package "${dep.name}" in ${dep.section}: ${banned.reason}. hint: ${preferred} (${banned.replacement})`
      });
      continue;
    }
    if (usesEffect && dep.name === secondTool && !servesEntry(dep)) {
      const key = formatObservedEntry("stack-single-schema", dep.file, dep.section, dep.name, "second-schema-tool");
      if (seen.has(key))
        continue;
      seen.add(key);
      session.record("stack-single-schema", dep.file, dep.section, dep.name, "second-schema-tool", {
        check: "stack-single-schema",
        path: dep.file,
        line,
        message: `second schema tool "${dep.name}" in Effect repository (${dep.section}): one schema tool per repo. hint: use ${policy.schema.effectStandard.replacement} instead of mixing zod`
      });
      continue;
    }
    if (dep.name === policy.schema.effectStandard.package) {
      const major = parseMajor(dep.spec);
      if (major !== undefined && major < policy.schema.effectStandard.minMajor) {
        const key = `stack-single-schema|${dep.file}|${dep.section}|${dep.name}|outdated-effect-major`;
        if (seen.has(key))
          continue;
        seen.add(key);
        session.recordUnwaivable({
          check: "stack-single-schema",
          path: dep.file,
          line,
          message: `outdated major "${dep.name}@${dep.spec}" in ${dep.section}: minimum required major is ${policy.schema.effectStandard.minMajor}. hint: upgrade to ${policy.schema.effectStandard.replacement}`
        });
      }
    }
    if (!usesEffect && dep.name === policy.schema.nonEffectStandard.package) {
      const major = parseMajor(dep.spec);
      if (major !== undefined && major < policy.schema.nonEffectStandard.minMajor) {
        const key = `stack-single-schema|${dep.file}|${dep.section}|${dep.name}|outdated-zod-major`;
        if (seen.has(key))
          continue;
        seen.add(key);
        session.recordUnwaivable({
          check: "stack-single-schema",
          path: dep.file,
          line,
          message: `outdated major "${dep.name}@${dep.spec}" in ${dep.section}: minimum required major is ${policy.schema.nonEffectStandard.minMajor}. hint: upgrade to ${policy.schema.nonEffectStandard.replacement}`
        });
      }
    }
  }
  return collected.files.length;
}
function scanNoSecondLintTool(root, collected, exclude, policy, session) {
  const byName = new Map(policy.lintFormat.banned.map((r) => [r.package, r]));
  const bannedConfigs = new Set(policy.lintFormat.bannedConfigFiles);
  const seen = new Set;
  for (const dep of collected.deps) {
    const rule = byName.get(dep.name);
    if (!rule)
      continue;
    const key = formatObservedEntry("stack-no-second-lint", dep.file, dep.section, dep.name, "second-lint-package");
    if (seen.has(key))
      continue;
    seen.add(key);
    const line = depLine(dep.text, dep.name);
    session.record("stack-no-second-lint", dep.file, dep.section, dep.name, "second-lint-package", {
      check: "stack-no-second-lint",
      path: dep.file,
      line,
      message: `second lint/format tool "${dep.name}" in ${dep.section}: ${rule.reason}. hint: ${rule.replacement}`
    });
  }
  const configHits = walkFirstPartyFiles(root, (name) => bannedConfigs.has(name), exclude);
  for (const file of configHits) {
    const base = file.split("/").pop() ?? file;
    const tool = base.includes("eslint") ? "eslint" : base.includes("prettier") ? "prettier" : "@biomejs/biome";
    const key = formatObservedEntry("stack-no-second-lint", file, "config-file", tool, "forbidden-lint-config");
    if (seen.has(key))
      continue;
    seen.add(key);
    session.record("stack-no-second-lint", file, "config-file", tool, "forbidden-lint-config", {
      check: "stack-no-second-lint",
      path: file,
      line: 0,
      message: `forbidden lint/format config "${file}": TypeScript lint/format standard is vite-plus (vp lint / vp fmt). hint: remove ${file} and use vite-plus`
    });
  }
  return collected.files.length + configHits.length;
}
function scanNoDeprecatedScope(root, collected, exclude, policy, session) {
  const seen = new Set;
  for (const dep of collected.deps) {
    const scope = policy.deprecatedScopes.find((s) => dep.name.startsWith(s.prefix));
    if (!scope)
      continue;
    const key = formatObservedEntry("stack-no-deprecated-scope", dep.file, dep.section, dep.name, "deprecated-scope-package");
    if (seen.has(key))
      continue;
    seen.add(key);
    const line = depLine(dep.text, dep.name);
    const hint = scope.replacements[dep.name] ?? scope.defaultReplacement;
    session.record("stack-no-deprecated-scope", dep.file, dep.section, dep.name, "deprecated-scope-package", {
      check: "stack-no-deprecated-scope",
      path: dep.file,
      line,
      message: `deprecated scope package "${dep.name}" in ${dep.section}: ${scope.reason}. hint: replace with ${hint}`
    });
  }
  let miseCount = 0;
  const misePath = join13(root, "mise.toml");
  if (existsSync2(misePath) && !matchesExclude("mise.toml", exclude)) {
    miseCount = 1;
    const text = readFileSync2(misePath, "utf8");
    const lines = text.split(`
`);
    for (let i = 0;i < lines.length; i += 1) {
      const lineText = lines[i] ?? "";
      for (const scope of policy.deprecatedScopes) {
        const re = new RegExp(`(${escape(scope.prefix)}[a-z0-9._-]+)`, "g");
        for (const match of lineText.matchAll(re)) {
          const pkg = match[1];
          if (!pkg)
            continue;
          const key = formatObservedEntry("stack-no-deprecated-scope", "mise.toml", "mise.toml", pkg, "deprecated-scope-tool");
          if (seen.has(key))
            continue;
          seen.add(key);
          const hint = scope.replacements[pkg] ?? scope.defaultReplacement;
          session.record("stack-no-deprecated-scope", "mise.toml", "mise.toml", pkg, "deprecated-scope-tool", {
            check: "stack-no-deprecated-scope",
            path: "mise.toml",
            line: i + 1,
            message: `deprecated scope tool "${pkg}" in mise.toml: ${scope.reason}. hint: replace with ${hint}`
          });
        }
      }
    }
  }
  return collected.files.length + miseCount;
}
function scanRustBannedCrates(root, exclude, policy, session) {
  const byName = new Map(policy.rustCrates.banned.map((r) => [r.crate, r]));
  const cargoFiles = walkFirstPartyFiles(root, (name) => name === "Cargo.toml", exclude);
  const seen = new Set;
  for (const file of cargoFiles) {
    const text = readManifest(root, file);
    const data = Bun.TOML.parse(text);
    if (!isRecord3(data))
      continue;
    const depTables = [
      ["dependencies", data["dependencies"]],
      ["dev-dependencies", data["dev-dependencies"]],
      ["build-dependencies", data["build-dependencies"]]
    ];
    if (isRecord3(data["workspace"])) {
      depTables.push(["workspace.dependencies", data["workspace"]["dependencies"]]);
    }
    for (const [section, table] of depTables) {
      if (!isRecord3(table))
        continue;
      for (const crateName of Object.keys(table)) {
        const rule = byName.get(crateName);
        if (!rule)
          continue;
        const key = formatObservedEntry("stack-banned-crates", file, section, crateName, "banned-crate");
        if (seen.has(key))
          continue;
        seen.add(key);
        const line = lineMatching(text, new RegExp(`^\\s*${escape(crateName)}\\s*=`));
        session.record("stack-banned-crates", file, section, crateName, "banned-crate", {
          check: "stack-banned-crates",
          path: file,
          line,
          message: `banned crate "${crateName}" in [${section}]: ${rule.reason}. hint: use ${rule.replacement}`
        });
      }
    }
  }
  return cargoFiles.length;
}
function preferredAnchor(tool, decls, standard) {
  const ssotFile = tool === "bun" ? "package.json" : "rust-toolchain.toml";
  return decls.find((d) => d.file === ssotFile && d.version === standard) ?? decls.find((d) => d.version === standard) ?? decls.find((d) => d.file === ssotFile) ?? decls[0];
}
function toolsForPack(packName) {
  if (packName === "effect-ts")
    return ["bun"];
  if (packName === "rust")
    return ["rust"];
  return ["bun", "rust"];
}
function scanToolchainConsistency(root, exclude, session, tools = ["bun", "rust"], standards = standardToolchainVersions()) {
  const collected = collectToolchainDeclarations(root, exclude);
  const seen = new Set;
  for (const tool of tools) {
    const decls = collected.declarations.filter((d) => d.tool === tool);
    const anchor = preferredAnchor(tool, decls, standards[tool]);
    if (anchor === undefined)
      continue;
    const standard = standards[tool];
    const uniqueVersions = new Set(decls.map((d) => d.version));
    const hasMismatch = uniqueVersions.size > 1;
    for (const decl of decls) {
      if (decl.version === standard)
        continue;
      const conflictsAnchor = hasMismatch && decl.version !== anchor.version;
      const codeKind = conflictsAnchor ? "toolchain-mismatch" : "toolchain-version-drift";
      const key = `${formatObservedEntry("stack-toolchain-consistency", decl.file, decl.source, tool, codeKind)}|${decl.version}|${decl.line}`;
      if (seen.has(key))
        continue;
      seen.add(key);
      const message = conflictsAnchor ? `${tool} toolchain mismatch: ${decl.file} (${decl.source}) declares ${decl.version}, conflicting with ${anchor.file} (${anchor.version}) and stack-matrix standard ${standard}. hint: align ${tool} to ${standard} across all toolchain files` : `${tool} toolchain version ${decl.version} in ${decl.file} (${decl.source}) differs from stack-matrix standard ${standard}. hint: update ${tool} to ${standard}`;
      session.record("stack-toolchain-consistency", decl.file, decl.source, tool, codeKind, {
        check: "stack-toolchain-consistency",
        path: decl.file,
        line: decl.line,
        message
      });
    }
  }
  return collected.examinedFiles;
}
var STACK_POLICY_SCANS = {
  "stack-banned-packages": ({ manifests, policy, session }) => scanBannedPackages(manifests(), policy, session),
  "stack-single-schema": ({ manifests, policy, session }) => scanSingleSchemaTool(manifests(), policy, session),
  "stack-no-second-lint": ({ root, manifests, exclude, policy, session }) => scanNoSecondLintTool(root, manifests(), exclude, policy, session),
  "stack-no-deprecated-scope": ({ root, manifests, exclude, policy, session }) => scanNoDeprecatedScope(root, manifests(), exclude, policy, session),
  "stack-banned-crates": ({ root, exclude, policy, session }) => scanRustBannedCrates(root, exclude, policy, session),
  "stack-toolchain-consistency": ({ root, packName, exclude, session }) => scanToolchainConsistency(root, exclude, session, toolsForPack(packName))
};
var isStackPolicyCheck = (check) => Object.hasOwn(STACK_POLICY_SCANS, check);

// tools/kit/src/stack-policy.ts
function runStackPolicyChecks(root, packName, config, options) {
  const exclude = config?.exclude ?? [];
  const session = createWaiverAuditSession(root, packName, config, options.today);
  let collected;
  const input = {
    root,
    packName,
    exclude,
    policy: options.policy ?? DEFAULT_STACK_POLICY,
    session,
    manifests: () => collected ??= collectManifestDeps(root, exclude)
  };
  let analysed = 0;
  const analysedBy = {};
  for (const check of options.checks) {
    const scan = STACK_POLICY_SCANS[check];
    if (scan === undefined)
      throw new Unavailable("INTERNAL", `${check} is not a stack-policy check`);
    const examined = scan(input);
    analysedBy[check] = examined;
    analysed = Math.max(analysed, examined);
  }
  const finalized = session.finalize();
  return {
    violations: finalized.violations,
    analysed,
    analysedBy,
    waived: finalized.waived,
    waiverAudits: finalized.waiverAudits
  };
}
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
// tools/kit/src/stack-negative-controls.ts
function tsStackPolicyNegativeControls() {
  return [
    {
      id: "banned-packages-axios-must-fail",
      check: "stack-banned-packages",
      expectedRule: "dependencies/banned-packages",
      kind: "must-fail",
      expectedMessage: /banned package "axios"/,
      files: {
        "package.json": JSON.stringify({
          name: "probe-banned-packages",
          private: true,
          dependencies: { axios: "^1.7.0" }
        })
      }
    },
    {
      id: "banned-packages-clean-must-pass",
      check: "stack-banned-packages",
      expectedRule: "dependencies/banned-packages",
      kind: "must-pass",
      files: {
        "package.json": JSON.stringify({
          name: "probe-banned-packages-clean",
          private: true,
          dependencies: { zod: "^4.6.7" }
        })
      }
    },
    {
      id: "single-schema-ajv-must-fail",
      check: "stack-single-schema",
      expectedRule: "dependencies/single-schema-tool",
      kind: "must-fail",
      expectedMessage: /banned schema package "ajv"/,
      files: {
        "package.json": JSON.stringify({
          name: "probe-single-schema",
          private: true,
          dependencies: { ajv: "^8.20.0" }
        })
      }
    },
    {
      id: "single-schema-zod4-must-pass",
      check: "stack-single-schema",
      expectedRule: "dependencies/single-schema-tool",
      kind: "must-pass",
      files: {
        "package.json": JSON.stringify({
          name: "probe-single-schema-clean",
          private: true,
          dependencies: { zod: "^4.6.7" }
        })
      }
    },
    {
      id: "no-second-lint-eslint-must-fail",
      check: "stack-no-second-lint",
      expectedRule: "lint-format/no-second-tool",
      kind: "must-fail",
      expectedMessage: /second lint\/format tool "eslint"/,
      files: {
        "package.json": JSON.stringify({
          name: "probe-no-second-lint",
          private: true,
          devDependencies: { eslint: "^9.0.0" }
        })
      }
    },
    {
      id: "no-second-lint-vite-plus-must-pass",
      check: "stack-no-second-lint",
      expectedRule: "lint-format/no-second-tool",
      kind: "must-pass",
      files: {
        "package.json": JSON.stringify({
          name: "probe-no-second-lint-clean",
          private: true,
          devDependencies: { "vite-plus": "1.10.0" }
        })
      }
    },
    {
      id: "no-deprecated-scope-journeykit-must-fail",
      check: "stack-no-deprecated-scope",
      expectedRule: "dependencies/no-deprecated-scope",
      kind: "must-fail",
      expectedMessage: /deprecated scope package "@journeykit\/atip"/,
      files: {
        "package.json": JSON.stringify({
          name: "probe-no-deprecated-scope",
          private: true,
          dependencies: { "@journeykit/atip": "^0.4.0" }
        })
      }
    },
    {
      id: "no-deprecated-scope-monotide-must-pass",
      check: "stack-no-deprecated-scope",
      expectedRule: "dependencies/no-deprecated-scope",
      kind: "must-pass",
      files: {
        "package.json": JSON.stringify({
          name: "probe-no-deprecated-scope-clean",
          private: true,
          dependencies: { "@monotide/atip": "^0.5.2" }
        })
      }
    }
  ];
}
function toolchainConsistencyNegativeControls(expectedRule, stacks = ["bun", "rust"]) {
  const { bun, rust } = standardToolchainVersions();
  const probes = [];
  if (stacks.includes("bun")) {
    probes.push({
      id: "toolchain-consistency-bun-mismatch-must-fail",
      check: "stack-toolchain-consistency",
      expectedRule,
      kind: "must-fail",
      expectedMessage: /bun toolchain mismatch: mise\.toml/,
      files: {
        "package.json": JSON.stringify({
          name: "probe-bun-mismatch",
          private: true,
          packageManager: `bun@${bun}`
        }),
        "mise.toml": `[tools]
bun = "1.4.5"
`
      }
    }, {
      id: "toolchain-consistency-bun-aligned-must-pass",
      check: "stack-toolchain-consistency",
      expectedRule,
      kind: "must-pass",
      files: {
        "package.json": JSON.stringify({
          name: "probe-bun-clean",
          private: true,
          packageManager: `bun@${bun}`
        }),
        "mise.toml": `[tools]
bun = "${bun}"
`,
        "Dockerfile.md": `# docs only
FROM oven/bun:1.2.0
`,
        ".github/workflows/ci.yml": `jobs:
  test:
    steps:
      - uses: oven-sh/setup-bun@v2
        with:
          bun-version: \${{ steps.bun.outputs.version }}
`
      }
    });
  }
  if (stacks.includes("rust")) {
    probes.push({
      id: "toolchain-consistency-rust-mismatch-must-fail",
      check: "stack-toolchain-consistency",
      expectedRule,
      kind: "must-fail",
      expectedMessage: /rust toolchain mismatch: Dockerfile/,
      files: {
        "Cargo.toml": `[package]
name = "probe-rust-mismatch"
version = "0.1.0"
`,
        "rust-toolchain.toml": `[toolchain]
channel = "${rust}"
`,
        Dockerfile: `FROM rust:1.100.0-slim
`
      }
    }, {
      id: "toolchain-consistency-rust-aligned-must-pass",
      check: "stack-toolchain-consistency",
      expectedRule,
      kind: "must-pass",
      files: {
        "rust-toolchain.toml": `[toolchain]
channel = "${rust}"
`,
        "Cargo.toml": `[package]
name = "probe-rust"
version = "0.1.0"
rust-version = "1.99"
`,
        Dockerfile: `FROM rust:${rust}-slim
`,
        "Dockerfile.md": `# docs only
FROM rust:1.95.0
`
      }
    });
  }
  return probes;
}
// tools/kit/src/test-path.ts
var TEST_PATH = /(?:^|\/)(?:tests?|__tests__|fixtures|__fixtures__)\/|\.test\.[^/]+$/;
var isTestPath = (path) => TEST_PATH.test(path);
// tools/kit/src/sensitive-key.ts
function isSensitiveKey(rules, key) {
  const lower = key.trim().toLowerCase();
  if (lower === "")
    return false;
  const bare = lower.replace(/[-_.\s]+/gu, "");
  if (rules.allowed.has(bare))
    return false;
  return rules.exact.has(lower) || rules.normalized.has(bare) || rules.suffixes.some((suffix) => bare.endsWith(suffix)) || rules.substrings.some((part) => bare.includes(part));
}
// tools/kit/src/key-rules.ts
function keyRules(keys) {
  return {
    exact: new Set(keys.exact),
    normalized: new Set(keys.normalized),
    suffixes: keys.suffixes,
    substrings: keys.substrings,
    allowed: new Set(keys.allowed.map((entry) => entry.name))
  };
}
// tools/kit/src/index.ts
var KIT_CONFIG_PROPERTIES = {
  baseline: string2().optional(),
  seed: SEED_CONFIG_SCHEMA.optional()
};
// packs/effect-ts/checks/package.json
var package_default = {
  name: "pack-effect-ts",
  version: "41.0.0",
  private: true,
  type: "module",
  bin: { "pack-effect-ts": "src/cli.ts" },
  dependencies: {
    "pack-kit": "workspace:*",
    "oxc-parser": "0.165.1"
  },
  pack: { external: ["oxc-parser"], ship: ["tsconfig.compiler.json", "tsconfig.base.json", "vite-preset.js", "vite-preset.d.ts", "oxlint-restricted-imports.gen.json"] }
};

// packs/effect-ts/checks/src/fix-numeric-duration.ts
import { writeFileSync as writeFileSync4 } from "fs";
import { dirname as dirname5, join as join19, relative as relative6, resolve as resolve3 } from "path";

// packs/effect-ts/checks/src/internal-lint-config.ts
var INTERNAL_LINT_CONFIG = {};

// packs/effect-ts/checks/src/config.ts
var BROWSER_EFFECT_DEFERRABLE_RULES = [
  "effect-run-only-at-entry",
  "env-only-at-entry",
  "silent-drop",
  "no-ambient-time",
  "numeric-duration",
  "hand-retry"
];
var MAX_FILE_LINES_DEFAULT = 900;
var MAX_FILE_LINES_WARN = 600;
var DEFAULT_GENERATED_EXEMPT = [
  "**/generated/**",
  "**/*.gen.ts",
  "**/*.gen.tsx",
  "**/*.generated.ts",
  "**/*.generated.tsx"
];
var DEFAULT_ROOTS = ["src", "modules", "packages", "apps"];
var DEFAULT_EXCLUDE = [
  "**/node_modules/**",
  "**/repos/**",
  "**/test/**",
  "**/e2e/**",
  "fixtures/**",
  "**/checks/fixtures/**",
  "**/test/**/fixtures/**",
  "**/tests/**/fixtures/**",
  "**/__tests__/**/fixtures/**",
  "**/__fixtures__/**",
  "**/*.test.ts",
  "**/*.test.tsx",
  "**/*.spec.ts",
  "**/*.spec.tsx",
  "**/*.d.ts",
  "**/*.gen.ts",
  "**/*.gen.tsx"
];
var DEFAULT_ENTRY = ["apps/*/src/main.ts", "apps/*/src/app-layer*.ts"];
var DEFAULT_BACKEND = [
  "modules/*/src/**",
  "packages/*/src/**",
  "apps/*/src/**"
];
var DEFAULT_PORT_IMPLEMENTATIONS = ["packages/adapters/src/**"];
var globs2 = (defaults) => array(string2().min(1)).default([...defaults]);
var EFFECT_LAYERS_CONFIG_SCHEMA = array(strictObject({
  ...LAYERS_CONFIG_SCHEMA.unwrap().element.shape,
  barrelOnly: boolean2().default(false)
})).default([]);
var REACH_CONFIG_SCHEMA = array(strictObject({
  name: string2().min(1),
  from: array(string2().min(1)).min(1),
  exclude: globs2([]),
  forbid: array(string2().min(1)).min(1),
  allowTypeImports: boolean2().default(false)
})).default([]);
var REQUIRED_IMPORTS_CONFIG_SCHEMA = array(strictObject({
  name: string2().min(1),
  from: array(string2().min(1)).min(1),
  exclude: globs2([]),
  perUnit: boolean2().default(false),
  anyOf: array(string2().min(1)).min(1),
  importNames: array(string2().min(1)).min(1).optional(),
  source: string2().trim().min(1)
})).default([]);
var LINT_SCOPE_CONFIG_SCHEMA = strictObject({
  excludes: array(strictObject({
    path: string2().trim().min(1),
    kind: _enum(["generated", "approved"]).optional(),
    reason: string2().trim().min(1),
    generator: string2().trim().min(1).optional(),
    approval: string2().trim().min(1).optional(),
    expires: string2().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    issue: string2().trim().min(1).optional()
  })).optional(),
  command: array(string2().min(1)).min(1).optional(),
  requireReactPlugin: boolean2().optional()
});
var BROWSER_EFFECT_DEFER_SCHEMA = array(strictObject({
  rule: _enum(BROWSER_EFFECT_DEFERRABLE_RULES),
  paths: array(string2().min(1)).min(1),
  until: string2().regex(/^\d{4}-\d{2}-\d{2}$/, "until must be YYYY-MM-DD").refine(isValidIsoDate, "until must be a valid ISO calendar date"),
  ticket: string2().regex(/^GT-[1-9][0-9]*$/, "ticket must be an approved decision reference (GT-<number>)"),
  reason: string2().trim().min(1)
})).default([]);
var CONFIG_SCHEMA = strictObject({
  ...KIT_CONFIG_PROPERTIES,
  ...STD_CONFIG_PROPERTIES,
  roots: array(string2().min(1)).default(() => DEFAULT_ROOTS),
  exclude: array(string2().min(1)).default(() => DEFAULT_EXCLUDE),
  scopes: strictObject({
    entry: array(string2().min(1)).default(() => DEFAULT_ENTRY),
    backend: array(string2().min(1)).default(() => DEFAULT_BACKEND),
    portImplementations: array(string2().min(1)).default(() => DEFAULT_PORT_IMPLEMENTATIONS),
    browser: globs2([]),
    browserEffect: globs2([])
  }).prefault({}),
  browserEffectDefer: BROWSER_EFFECT_DEFER_SCHEMA,
  testGlobals: globs2(["globalThis", "global", "window", "lynx", "NativeModules"]),
  maxFileLines: createMaxFileLinesSchema(MAX_FILE_LINES_DEFAULT, DEFAULT_GENERATED_EXEMPT, true),
  layers: EFFECT_LAYERS_CONFIG_SCHEMA,
  layerInclude: globs2([]),
  layerExclude: globs2([]),
  moduleBoundary: globs2([]),
  forbidSelfPackageImport: boolean2().default(false),
  reach: REACH_CONFIG_SCHEMA,
  requiredImports: REQUIRED_IMPORTS_CONFIG_SCHEMA,
  silentDrop: strictObject({ strict: globs2([]) }).optional(),
  sensitiveLog: strictObject({ client: globs2([]), clientKeys: array(string2().min(1)).default([]) }).optional(),
  brandedIds: strictObject({}).optional(),
  sqlRowType: strictObject({}).optional(),
  numericDuration: strictObject({}).optional(),
  handRetry: strictObject({}).optional(),
  sleepLoop: strictObject({}).optional(),
  listenerSet: strictObject({}).optional(),
  joseCall: strictObject({}).optional(),
  nodeFsCall: strictObject({}).optional(),
  nodeCryptoCall: strictObject({}).optional(),
  ...INTERNAL_LINT_CONFIG,
  minFiles: number2().int().min(1).optional(),
  tsconfigs: globs2(["tsconfig.json"]),
  stackPolicy: STACK_POLICY_CONFIG_SCHEMA,
  lintScope: LINT_SCOPE_CONFIG_SCHEMA.optional()
});

// node_modules/.bun/oxc-parser@0.165.1/node_modules/oxc-parser/src-js/index.js
import { createRequire as createRequire2 } from "module";

// node_modules/.bun/oxc-parser@0.165.1/node_modules/oxc-parser/src-js/bindings.js
import { createRequire } from "module";
var require2 = createRequire(import.meta.url);
var { readFileSync: readFileSync8 } = require2("fs");
var nativeBinding = null;
var __napiLoadedBindingTarget = "native";
var loadErrors = [];
var isMusl = () => {
  let musl = false;
  if (process.platform === "linux") {
    musl = isMuslFromFilesystem();
    if (musl === null) {
      musl = isMuslFromReport();
    }
    if (musl === null) {
      musl = isMuslFromChildProcess();
    }
  }
  return musl;
};
var isFileMusl = (f) => f.includes("libc.musl-") || f.includes("ld-musl-");
var isMuslFromFilesystem = () => {
  try {
    return readFileSync8("/usr/bin/ldd", "utf-8").includes("musl");
  } catch {
    return null;
  }
};
var isMuslFromReport = () => {
  let report = null;
  if (process.report && typeof process.report.getReport === "function") {
    process.report.excludeNetwork = true;
    report = process.report.getReport();
  }
  if (!report) {
    return null;
  }
  if (report.header && report.header.glibcVersionRuntime) {
    return false;
  }
  if (Array.isArray(report.sharedObjects)) {
    if (report.sharedObjects.some(isFileMusl)) {
      return true;
    }
  }
  return false;
};
var isMuslFromChildProcess = () => {
  try {
    return require2("child_process").execSync("ldd --version", { encoding: "utf8" }).includes("musl");
  } catch (e) {
    return false;
  }
};
function requireNative() {
  if (process.env.NAPI_RS_NATIVE_LIBRARY_PATH) {
    try {
      const overrideBinding = require2(process.env.NAPI_RS_NATIVE_LIBRARY_PATH);
      __napiLoadedBindingTarget = overrideBinding && typeof overrideBinding.__napiBindingTarget === "string" ? overrideBinding.__napiBindingTarget : "native";
      return overrideBinding;
    } catch (err) {
      loadErrors.push(err);
    }
  } else if (process.platform === "android") {
    if (process.arch === "arm64") {
      try {
        return require2("./parser.android-arm64.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-android-arm64");
        const bindingPackageVersion = require2("@oxc-parser/binding-android-arm64/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else if (process.arch === "arm") {
      try {
        return require2("./parser.android-arm-eabi.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-android-arm-eabi");
        const bindingPackageVersion = require2("@oxc-parser/binding-android-arm-eabi/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else {
      loadErrors.push(new Error(`Unsupported architecture on Android ${process.arch}`));
    }
  } else if (process.platform === "win32") {
    if (process.arch === "x64") {
      if (process.config && process.config.variables && process.config.variables.shlib_suffix === "dll.a" || process.config && process.config.variables && process.config.variables.node_target_type === "shared_library") {
        try {
          return require2("./parser.win32-x64-gnu.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-win32-x64-gnu");
          const bindingPackageVersion = require2("@oxc-parser/binding-win32-x64-gnu/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      } else {
        try {
          return require2("./parser.win32-x64-msvc.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-win32-x64-msvc");
          const bindingPackageVersion = require2("@oxc-parser/binding-win32-x64-msvc/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      }
    } else if (process.arch === "ia32") {
      try {
        return require2("./parser.win32-ia32-msvc.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-win32-ia32-msvc");
        const bindingPackageVersion = require2("@oxc-parser/binding-win32-ia32-msvc/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else if (process.arch === "arm64") {
      try {
        return require2("./parser.win32-arm64-msvc.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-win32-arm64-msvc");
        const bindingPackageVersion = require2("@oxc-parser/binding-win32-arm64-msvc/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else {
      loadErrors.push(new Error(`Unsupported architecture on Windows: ${process.arch}`));
    }
  } else if (process.platform === "darwin") {
    try {
      return require2("./parser.darwin-universal.node");
    } catch (e) {
      loadErrors.push(e);
    }
    try {
      const binding = require2("@oxc-parser/binding-darwin-universal");
      const bindingPackageVersion = require2("@oxc-parser/binding-darwin-universal/package.json").version;
      if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
        throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
      }
      return binding;
    } catch (e) {
      loadErrors.push(e);
    }
    if (process.arch === "x64") {
      try {
        return require2("./parser.darwin-x64.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-darwin-x64");
        const bindingPackageVersion = require2("@oxc-parser/binding-darwin-x64/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else if (process.arch === "arm64") {
      try {
        return require2("./parser.darwin-arm64.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-darwin-arm64");
        const bindingPackageVersion = require2("@oxc-parser/binding-darwin-arm64/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else {
      loadErrors.push(new Error(`Unsupported architecture on macOS: ${process.arch}`));
    }
  } else if (process.platform === "freebsd") {
    if (process.arch === "x64") {
      try {
        return require2("./parser.freebsd-x64.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-freebsd-x64");
        const bindingPackageVersion = require2("@oxc-parser/binding-freebsd-x64/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else if (process.arch === "arm64") {
      try {
        return require2("./parser.freebsd-arm64.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-freebsd-arm64");
        const bindingPackageVersion = require2("@oxc-parser/binding-freebsd-arm64/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else {
      loadErrors.push(new Error(`Unsupported architecture on FreeBSD: ${process.arch}`));
    }
  } else if (process.platform === "linux") {
    if (process.arch === "x64") {
      if (isMusl()) {
        try {
          return require2("./parser.linux-x64-musl.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-x64-musl");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-x64-musl/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      } else {
        try {
          return require2("./parser.linux-x64-gnu.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-x64-gnu");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-x64-gnu/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      }
    } else if (process.arch === "arm64") {
      if (isMusl()) {
        try {
          return require2("./parser.linux-arm64-musl.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-arm64-musl");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-arm64-musl/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      } else {
        try {
          return require2("./parser.linux-arm64-gnu.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-arm64-gnu");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-arm64-gnu/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      }
    } else if (process.arch === "arm") {
      if (isMusl()) {
        try {
          return require2("./parser.linux-arm-musleabihf.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-arm-musleabihf");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-arm-musleabihf/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      } else {
        try {
          return require2("./parser.linux-arm-gnueabihf.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-arm-gnueabihf");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-arm-gnueabihf/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      }
    } else if (process.arch === "loong64") {
      if (isMusl()) {
        try {
          return require2("./parser.linux-loong64-musl.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-loong64-musl");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-loong64-musl/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      } else {
        try {
          return require2("./parser.linux-loong64-gnu.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-loong64-gnu");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-loong64-gnu/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      }
    } else if (process.arch === "riscv64") {
      if (isMusl()) {
        try {
          return require2("./parser.linux-riscv64-musl.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-riscv64-musl");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-riscv64-musl/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      } else {
        try {
          return require2("./parser.linux-riscv64-gnu.node");
        } catch (e) {
          loadErrors.push(e);
        }
        try {
          const binding = require2("@oxc-parser/binding-linux-riscv64-gnu");
          const bindingPackageVersion = require2("@oxc-parser/binding-linux-riscv64-gnu/package.json").version;
          if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
            throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
          return binding;
        } catch (e) {
          loadErrors.push(e);
        }
      }
    } else if (process.arch === "ppc64") {
      try {
        return require2("./parser.linux-ppc64-gnu.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-linux-ppc64-gnu");
        const bindingPackageVersion = require2("@oxc-parser/binding-linux-ppc64-gnu/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else if (process.arch === "s390x") {
      try {
        return require2("./parser.linux-s390x-gnu.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-linux-s390x-gnu");
        const bindingPackageVersion = require2("@oxc-parser/binding-linux-s390x-gnu/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else {
      loadErrors.push(new Error(`Unsupported architecture on Linux: ${process.arch}`));
    }
  } else if (process.platform === "openharmony") {
    if (process.arch === "arm64") {
      try {
        return require2("./parser.openharmony-arm64.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-openharmony-arm64");
        const bindingPackageVersion = require2("@oxc-parser/binding-openharmony-arm64/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else if (process.arch === "x64") {
      try {
        return require2("./parser.openharmony-x64.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-openharmony-x64");
        const bindingPackageVersion = require2("@oxc-parser/binding-openharmony-x64/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else if (process.arch === "arm") {
      try {
        return require2("./parser.openharmony-arm.node");
      } catch (e) {
        loadErrors.push(e);
      }
      try {
        const binding = require2("@oxc-parser/binding-openharmony-arm");
        const bindingPackageVersion = require2("@oxc-parser/binding-openharmony-arm/package.json").version;
        if (bindingPackageVersion !== "0.165.1" && process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          throw new Error(`Native binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
        }
        return binding;
      } catch (e) {
        loadErrors.push(e);
      }
    } else {
      loadErrors.push(new Error(`Unsupported architecture on OpenHarmony: ${process.arch}`));
    }
  } else {
    loadErrors.push(new Error(`Unsupported OS: ${process.platform}, architecture: ${process.arch}`));
  }
}
function createLoadErrorChain(errors) {
  return errors.reduce((previous, current) => {
    let message;
    try {
      message = current && typeof current.message === "string" ? current.message : String(current);
    } catch {
      message = "Unknown error";
    }
    const error = new Error(message);
    error.cause = previous;
    return error;
  }, null);
}
var __napiWasiFlavors = ["wasm32-wasi", "wasm32-wasip1"];
var __napiWasiFlavor = process.env.NAPI_RS_WASI_FLAVOR;
var __napiWasiFlavorRequested = typeof __napiWasiFlavor === "string" && __napiWasiFlavor.length > 0;
if (__napiWasiFlavorRequested && __napiWasiFlavors.indexOf(__napiWasiFlavor) === -1) {
  throw new Error('Unsupported WASI flavor "' + __napiWasiFlavor + '". Available flavors: ' + __napiWasiFlavors.join(", "));
}
var forceWasiError = process.env.NAPI_RS_FORCE_WASI === "error";
var forceWasi = process.env.NAPI_RS_FORCE_WASI === "true" || forceWasiError || __napiWasiFlavorRequested;
if (!forceWasi) {
  nativeBinding = requireNative();
}
if (!nativeBinding || forceWasi) {
  let wasiBinding = null;
  let wasiBindingLoaded = false;
  const wasiBindingErrors = [];
  const __napiWasiResolveCandidate = (specifier, isPackage, localArtifacts) => {
    try {
      require2.resolve(specifier);
    } catch (resolveError) {
      if (!resolveError || resolveError.code !== "MODULE_NOT_FOUND") {
        throw resolveError;
      }
      if (isPackage) {
        try {
          require2.resolve(specifier + "/package.json");
        } catch (packageError) {
          if (packageError && packageError.code === "MODULE_NOT_FOUND") {
            return resolveError;
          }
          throw resolveError;
        }
        throw resolveError;
      }
      return resolveError;
    }
    if (localArtifacts) {
      let artifactError = null;
      for (let i = 0;i < localArtifacts.length; i++) {
        try {
          require2.resolve(localArtifacts[i]);
          return null;
        } catch (resolveError) {
          if (!resolveError || resolveError.code !== "MODULE_NOT_FOUND") {
            throw resolveError;
          }
          artifactError = resolveError;
        }
      }
      return artifactError;
    }
    return null;
  };
  if (!wasiBindingLoaded && (!__napiWasiFlavorRequested || __napiWasiFlavor === "wasm32-wasi")) {
    let candidateError = null;
    let candidateFailed = false;
    try {
      candidateError = __napiWasiResolveCandidate("./parser.wasi.cjs", false, ["./parser.wasm32-wasi.debug.wasm", "./parser.wasm32-wasi.wasm"]);
      candidateFailed = candidateError !== null;
      if (!candidateFailed) {
        wasiBinding = require2("./parser.wasi.cjs");
        nativeBinding = wasiBinding;
        __napiLoadedBindingTarget = "wasm32-wasi";
        wasiBindingLoaded = true;
      }
    } catch (err) {
      candidateError = err;
      candidateFailed = true;
    }
    if (candidateFailed) {
      wasiBindingErrors.push(candidateError);
      loadErrors.push(candidateError);
    }
  }
  if (!wasiBindingLoaded && (!__napiWasiFlavorRequested || __napiWasiFlavor === "wasm32-wasip1")) {
    let candidateError = null;
    let candidateFailed = false;
    try {
      candidateError = __napiWasiResolveCandidate("./parser.wasip1.cjs", false, ["./parser.wasm32-wasip1.debug.wasm", "./parser.wasm32-wasip1.wasm"]);
      candidateFailed = candidateError !== null;
      if (!candidateFailed) {
        wasiBinding = require2("./parser.wasip1.cjs");
        nativeBinding = wasiBinding;
        __napiLoadedBindingTarget = "wasm32-wasip1";
        wasiBindingLoaded = true;
      }
    } catch (err) {
      candidateError = err;
      candidateFailed = true;
    }
    if (candidateFailed) {
      wasiBindingErrors.push(candidateError);
      loadErrors.push(candidateError);
    }
  }
  if (!wasiBindingLoaded && (!__napiWasiFlavorRequested || __napiWasiFlavor === "wasm32-wasi")) {
    let candidateError = null;
    let candidateFailed = false;
    try {
      candidateError = __napiWasiResolveCandidate("@oxc-parser/binding-wasm32-wasi", true, undefined);
      candidateFailed = candidateError !== null;
      if (!candidateFailed) {
        if (process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          const bindingPackageVersion = require2("@oxc-parser/binding-wasm32-wasi/package.json").version;
          if (bindingPackageVersion !== "0.165.1") {
            throw new Error(`WASI binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
        }
        wasiBinding = require2("@oxc-parser/binding-wasm32-wasi");
        nativeBinding = wasiBinding;
        __napiLoadedBindingTarget = "wasm32-wasi";
        wasiBindingLoaded = true;
      }
    } catch (err) {
      candidateError = err;
      candidateFailed = true;
    }
    if (candidateFailed) {
      wasiBindingErrors.push(candidateError);
      loadErrors.push(candidateError);
    }
  }
  if (!wasiBindingLoaded && (!__napiWasiFlavorRequested || __napiWasiFlavor === "wasm32-wasip1")) {
    let candidateError = null;
    let candidateFailed = false;
    try {
      candidateError = __napiWasiResolveCandidate("@oxc-parser/binding-wasm32-wasip1", true, undefined);
      candidateFailed = candidateError !== null;
      if (!candidateFailed) {
        if (process.env.NAPI_RS_ENFORCE_VERSION_CHECK && process.env.NAPI_RS_ENFORCE_VERSION_CHECK !== "0") {
          const bindingPackageVersion = require2("@oxc-parser/binding-wasm32-wasip1/package.json").version;
          if (bindingPackageVersion !== "0.165.1") {
            throw new Error(`WASI binding package version mismatch, expected 0.165.1 but got ${bindingPackageVersion}. You can reinstall dependencies to fix this issue.`);
          }
        }
        wasiBinding = require2("@oxc-parser/binding-wasm32-wasip1");
        nativeBinding = wasiBinding;
        __napiLoadedBindingTarget = "wasm32-wasip1";
        wasiBindingLoaded = true;
      }
    } catch (err) {
      candidateError = err;
      candidateFailed = true;
    }
    if (candidateFailed) {
      wasiBindingErrors.push(candidateError);
      loadErrors.push(candidateError);
    }
  }
  if (!wasiBindingLoaded && forceWasi && !forceWasiError && !__napiWasiFlavorRequested) {
    nativeBinding = requireNative();
  }
  if ((forceWasiError || __napiWasiFlavorRequested) && !wasiBindingLoaded) {
    const error = new Error(__napiWasiFlavorRequested ? 'WASI binding for flavor "' + __napiWasiFlavor + '" not found' : "WASI binding not found and NAPI_RS_FORCE_WASI is set to error");
    error.cause = createLoadErrorChain(wasiBindingErrors);
    throw error;
  }
}
if (!nativeBinding && globalThis.process?.versions?.["webcontainer"]) {
  try {
    nativeBinding = require2("./webcontainer-fallback.cjs");
  } catch (err) {
    loadErrors.push(err);
  }
}
if (!nativeBinding) {
  if (loadErrors.length > 0) {
    const error = new Error(`Cannot find native binding. ` + `npm has a bug related to optional dependencies (https://github.com/npm/cli/issues/4828). ` + "Please try `npm i` again after removing both package-lock.json and node_modules directory.");
    error.cause = createLoadErrorChain(loadErrors);
    throw error;
  }
  throw new Error(`Failed to load native binding`);
}
var { Severity, ParseResult, ExportExportNameKind, ExportImportNameKind, ExportLocalNameKind, ImportNameKind, parse: parse4, parseSync, rawTransferSupported } = nativeBinding;
var { commitBuffer, createBuffer, parseRaw, parseRawSync } = nativeBinding;

// node_modules/.bun/oxc-parser@0.165.1/node_modules/oxc-parser/src-js/wrap.js
function wrap(result) {
  const { module, comments, errors } = result;
  let programJson = result.program, program;
  return {
    get program() {
      if (!program) {
        program = jsonParseAst(programJson);
        programJson = null;
      }
      return program;
    },
    module,
    comments,
    errors
  };
}
function jsonParseAst(programJson) {
  const { node: program, fixes } = JSON.parse(programJson);
  for (const fixPath of fixes) {
    applyFix(program, fixPath);
  }
  return program;
}
function applyFix(program, fixPath) {
  let node = program;
  for (const key of fixPath) {
    node = node[key];
  }
  if (node.bigint) {
    node.value = BigInt(node.bigint);
  } else {
    try {
      node.value = RegExp(node.regex.pattern, node.regex.flags);
    } catch {}
  }
}

// node_modules/.bun/oxc-parser@0.165.1/node_modules/oxc-parser/src-js/generated/visit/keys.js
var { freeze } = Object;
var $EMPTY = freeze([]);
var DECORATORS__KEY__TYPE_ANNOTATION__VALUE = freeze([
  "decorators",
  "key",
  "typeAnnotation",
  "value"
]);
var LEFT__RIGHT = freeze(["left", "right"]);
var ARGUMENT = freeze(["argument"]);
var BODY = freeze(["body"]);
var LABEL = freeze(["label"]);
var CALLEE__TYPE_ARGUMENTS__ARGUMENTS = freeze(["callee", "typeArguments", "arguments"]);
var EXPRESSION = freeze(["expression"]);
var DECORATORS__ID__TYPE_PARAMETERS__SUPER_CLASS__SUPER_TYPE_ARGUMENTS__IMPLEMENTS__BODY = freeze([
  "decorators",
  "id",
  "typeParameters",
  "superClass",
  "superTypeArguments",
  "implements",
  "body"
]);
var TEST__CONSEQUENT__ALTERNATE = freeze(["test", "consequent", "alternate"]);
var LEFT__RIGHT__BODY = freeze(["left", "right", "body"]);
var ID__TYPE_PARAMETERS__PARAMS__RETURN_TYPE__BODY = freeze([
  "id",
  "typeParameters",
  "params",
  "returnType",
  "body"
]);
var KEY__VALUE = freeze(["key", "value"]);
var LOCAL = freeze(["local"]);
var OBJECT__PROPERTY = freeze(["object", "property"]);
var DECORATORS__KEY__TYPE_ANNOTATION = freeze(["decorators", "key", "typeAnnotation"]);
var EXPRESSION__TYPE_ANNOTATION = freeze(["expression", "typeAnnotation"]);
var TYPE_PARAMETERS__PARAMS__RETURN_TYPE = freeze(["typeParameters", "params", "returnType"]);
var EXPRESSION__TYPE_ARGUMENTS = freeze(["expression", "typeArguments"]);
var MEMBERS = freeze(["members"]);
var TYPES = freeze(["types"]);
var TYPE_ANNOTATION = freeze(["typeAnnotation"]);
var PARAMS = freeze(["params"]);
var keys_default = freeze({
  DebuggerStatement: $EMPTY,
  EmptyStatement: $EMPTY,
  Literal: $EMPTY,
  PrivateIdentifier: $EMPTY,
  Super: $EMPTY,
  TemplateElement: $EMPTY,
  ThisExpression: $EMPTY,
  JSXClosingFragment: $EMPTY,
  JSXEmptyExpression: $EMPTY,
  JSXIdentifier: $EMPTY,
  JSXOpeningFragment: $EMPTY,
  JSXText: $EMPTY,
  TSAnyKeyword: $EMPTY,
  TSBigIntKeyword: $EMPTY,
  TSBooleanKeyword: $EMPTY,
  TSIntrinsicKeyword: $EMPTY,
  TSJSDocUnknownType: $EMPTY,
  TSNeverKeyword: $EMPTY,
  TSNullKeyword: $EMPTY,
  TSNumberKeyword: $EMPTY,
  TSObjectKeyword: $EMPTY,
  TSStringKeyword: $EMPTY,
  TSSymbolKeyword: $EMPTY,
  TSThisType: $EMPTY,
  TSUndefinedKeyword: $EMPTY,
  TSUnknownKeyword: $EMPTY,
  TSVoidKeyword: $EMPTY,
  AccessorProperty: DECORATORS__KEY__TYPE_ANNOTATION__VALUE,
  ArrayExpression: freeze(["elements"]),
  ArrayPattern: freeze(["decorators", "elements", "typeAnnotation"]),
  ArrowFunctionExpression: freeze(["typeParameters", "params", "returnType", "body"]),
  AssignmentExpression: LEFT__RIGHT,
  AssignmentPattern: freeze(["decorators", "left", "right", "typeAnnotation"]),
  AwaitExpression: ARGUMENT,
  BinaryExpression: LEFT__RIGHT,
  BlockStatement: BODY,
  BreakStatement: LABEL,
  CallExpression: CALLEE__TYPE_ARGUMENTS__ARGUMENTS,
  CatchClause: freeze(["param", "body"]),
  ChainExpression: EXPRESSION,
  ClassBody: BODY,
  ClassDeclaration: DECORATORS__ID__TYPE_PARAMETERS__SUPER_CLASS__SUPER_TYPE_ARGUMENTS__IMPLEMENTS__BODY,
  ClassExpression: DECORATORS__ID__TYPE_PARAMETERS__SUPER_CLASS__SUPER_TYPE_ARGUMENTS__IMPLEMENTS__BODY,
  ConditionalExpression: TEST__CONSEQUENT__ALTERNATE,
  ContinueStatement: LABEL,
  Decorator: EXPRESSION,
  DoWhileStatement: freeze(["body", "test"]),
  ExportAllDeclaration: freeze(["exported", "source", "attributes"]),
  ExportDefaultDeclaration: freeze(["declaration"]),
  ExportNamedDeclaration: freeze(["declaration", "specifiers", "source", "attributes"]),
  ExportSpecifier: freeze(["local", "exported"]),
  ExpressionStatement: EXPRESSION,
  ForInStatement: LEFT__RIGHT__BODY,
  ForOfStatement: LEFT__RIGHT__BODY,
  ForStatement: freeze(["init", "test", "update", "body"]),
  FunctionDeclaration: ID__TYPE_PARAMETERS__PARAMS__RETURN_TYPE__BODY,
  FunctionExpression: ID__TYPE_PARAMETERS__PARAMS__RETURN_TYPE__BODY,
  Identifier: freeze(["decorators", "typeAnnotation"]),
  IfStatement: TEST__CONSEQUENT__ALTERNATE,
  ImportAttribute: KEY__VALUE,
  ImportDeclaration: freeze(["specifiers", "source", "attributes"]),
  ImportDefaultSpecifier: LOCAL,
  ImportExpression: freeze(["source", "options"]),
  ImportNamespaceSpecifier: LOCAL,
  ImportSpecifier: freeze(["imported", "local"]),
  LabeledStatement: freeze(["label", "body"]),
  LogicalExpression: LEFT__RIGHT,
  MemberExpression: OBJECT__PROPERTY,
  MetaProperty: freeze(["meta", "property"]),
  MethodDefinition: freeze(["decorators", "key", "value"]),
  NewExpression: CALLEE__TYPE_ARGUMENTS__ARGUMENTS,
  ObjectExpression: freeze(["properties"]),
  ObjectPattern: freeze(["decorators", "properties", "typeAnnotation"]),
  ParenthesizedExpression: EXPRESSION,
  Program: BODY,
  Property: KEY__VALUE,
  PropertyDefinition: DECORATORS__KEY__TYPE_ANNOTATION__VALUE,
  RestElement: freeze(["decorators", "argument", "typeAnnotation"]),
  ReturnStatement: ARGUMENT,
  SequenceExpression: freeze(["expressions"]),
  SpreadElement: ARGUMENT,
  StaticBlock: BODY,
  SwitchCase: freeze(["test", "consequent"]),
  SwitchStatement: freeze(["discriminant", "cases"]),
  TaggedTemplateExpression: freeze(["tag", "typeArguments", "quasi"]),
  TemplateLiteral: freeze(["quasis", "expressions"]),
  ThrowStatement: ARGUMENT,
  TryStatement: freeze(["block", "handler", "finalizer"]),
  UnaryExpression: ARGUMENT,
  UpdateExpression: ARGUMENT,
  V8IntrinsicExpression: freeze(["name", "arguments"]),
  VariableDeclaration: freeze(["declarations"]),
  VariableDeclarator: freeze(["id", "init"]),
  WhileStatement: freeze(["test", "body"]),
  WithStatement: freeze(["object", "body"]),
  YieldExpression: ARGUMENT,
  JSXAttribute: freeze(["name", "value"]),
  JSXClosingElement: freeze(["name"]),
  JSXElement: freeze(["openingElement", "children", "closingElement"]),
  JSXExpressionContainer: EXPRESSION,
  JSXFragment: freeze(["openingFragment", "children", "closingFragment"]),
  JSXMemberExpression: OBJECT__PROPERTY,
  JSXNamespacedName: freeze(["namespace", "name"]),
  JSXOpeningElement: freeze(["name", "typeArguments", "attributes"]),
  JSXSpreadAttribute: ARGUMENT,
  JSXSpreadChild: EXPRESSION,
  TSAbstractAccessorProperty: DECORATORS__KEY__TYPE_ANNOTATION,
  TSAbstractMethodDefinition: KEY__VALUE,
  TSAbstractPropertyDefinition: DECORATORS__KEY__TYPE_ANNOTATION,
  TSArrayType: freeze(["elementType"]),
  TSAsExpression: EXPRESSION__TYPE_ANNOTATION,
  TSCallSignatureDeclaration: TYPE_PARAMETERS__PARAMS__RETURN_TYPE,
  TSClassImplements: EXPRESSION__TYPE_ARGUMENTS,
  TSConditionalType: freeze(["checkType", "extendsType", "trueType", "falseType"]),
  TSConstructSignatureDeclaration: TYPE_PARAMETERS__PARAMS__RETURN_TYPE,
  TSConstructorType: TYPE_PARAMETERS__PARAMS__RETURN_TYPE,
  TSDeclareFunction: ID__TYPE_PARAMETERS__PARAMS__RETURN_TYPE__BODY,
  TSEmptyBodyFunctionExpression: freeze(["id", "typeParameters", "params", "returnType"]),
  TSEnumBody: MEMBERS,
  TSEnumDeclaration: freeze(["id", "body"]),
  TSEnumMember: freeze(["id", "initializer"]),
  TSExportAssignment: EXPRESSION,
  TSExternalModuleReference: EXPRESSION,
  TSFunctionType: TYPE_PARAMETERS__PARAMS__RETURN_TYPE,
  TSImportEqualsDeclaration: freeze(["id", "moduleReference"]),
  TSImportType: freeze(["source", "options", "qualifier", "typeArguments"]),
  TSIndexSignature: freeze(["parameters", "typeAnnotation"]),
  TSIndexedAccessType: freeze(["objectType", "indexType"]),
  TSInferType: freeze(["typeParameter"]),
  TSInstantiationExpression: EXPRESSION__TYPE_ARGUMENTS,
  TSInterfaceBody: BODY,
  TSInterfaceDeclaration: freeze(["id", "typeParameters", "extends", "body"]),
  TSInterfaceHeritage: EXPRESSION__TYPE_ARGUMENTS,
  TSIntersectionType: TYPES,
  TSJSDocNonNullableType: TYPE_ANNOTATION,
  TSJSDocNullableType: TYPE_ANNOTATION,
  TSLiteralType: freeze(["literal"]),
  TSMappedType: freeze(["key", "constraint", "nameType", "typeAnnotation"]),
  TSMethodSignature: freeze(["key", "typeParameters", "params", "returnType"]),
  TSModuleBlock: BODY,
  TSModuleDeclaration: freeze(["id", "attributes", "body"]),
  TSNamedTupleMember: freeze(["label", "elementType"]),
  TSNamespaceExportDeclaration: freeze(["id"]),
  TSNonNullExpression: EXPRESSION,
  TSOptionalType: TYPE_ANNOTATION,
  TSParameterProperty: freeze(["decorators", "parameter"]),
  TSParenthesizedType: TYPE_ANNOTATION,
  TSPropertySignature: freeze(["key", "typeAnnotation"]),
  TSQualifiedName: LEFT__RIGHT,
  TSRestType: TYPE_ANNOTATION,
  TSSatisfiesExpression: EXPRESSION__TYPE_ANNOTATION,
  TSTemplateLiteralType: freeze(["quasis", "types"]),
  TSTupleType: freeze(["elementTypes"]),
  TSTypeAliasDeclaration: freeze(["id", "typeParameters", "typeAnnotation"]),
  TSTypeAnnotation: TYPE_ANNOTATION,
  TSTypeAssertion: freeze(["typeAnnotation", "expression"]),
  TSTypeLiteral: MEMBERS,
  TSTypeOperator: TYPE_ANNOTATION,
  TSTypeParameter: freeze(["name", "constraint", "default"]),
  TSTypeParameterDeclaration: PARAMS,
  TSTypeParameterInstantiation: PARAMS,
  TSTypePredicate: freeze(["parameterName", "typeAnnotation"]),
  TSTypeQuery: freeze(["exprName", "typeArguments"]),
  TSTypeReference: freeze(["typeName", "typeArguments"]),
  TSUnionType: TYPES
});

// node_modules/.bun/oxc-parser@0.165.1/node_modules/oxc-parser/src-js/index.js
var require3 = createRequire2(import.meta.url);
var experimentalRawTransferOptionWarningEmitted = false;
var parseSyncRaw = null;
var parseRaw2;
var parseSyncLazy = null;
var parseLazy;
var LazyVisitor;
function loadRawTransfer() {
  if (parseSyncRaw === null) {
    ({ parseSyncRaw, parse: parseRaw2 } = require3("./raw-transfer/eager.js"));
  }
}
function loadRawTransferLazy() {
  if (parseSyncLazy === null) {
    ({ parseSyncLazy, parse: parseLazy, Visitor: LazyVisitor } = require3("./raw-transfer/lazy.js"));
  }
}
function parseSync2(filename, sourceText, options) {
  if (isRawTransferEnabled(options)) {
    loadRawTransfer();
    return parseSyncRaw(filename, sourceText, options);
  }
  if (options?.experimentalLazy) {
    loadRawTransferLazy();
    return parseSyncLazy(filename, sourceText, options);
  }
  return wrap(parseSync(filename, sourceText, options));
}
function isRawTransferEnabled(options) {
  if (options == null)
    return false;
  const { rawTransfer, experimentalRawTransfer } = options;
  if (experimentalRawTransfer != null && experimentalRawTransferOptionWarningEmitted === false) {
    experimentalRawTransferOptionWarningEmitted = true;
    process.emitWarning("`experimentalRawTransfer` option is deprecated. Use `rawTransfer` option instead.", { type: "DeprecationWarning", code: "OXC_PARSER_EXPERIMENTAL_RAW_TRANSFER" });
  }
  if (rawTransfer != null)
    return rawTransfer === true;
  return experimentalRawTransfer === true;
}

// packs/effect-ts/checks/src/source.ts
import { join as join14, relative as relative5, sep as sep5 } from "path";
var isNode = (value) => typeof value === "object" && value !== null && "type" in value && typeof value.type === "string" && "start" in value && typeof value.start === "number";
var childNodes = (node) => {
  const out = [];
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) {
      for (const item of value)
        if (isNode(item))
          out.push(item);
    } else if (isNode(value))
      out.push(value);
  }
  return out;
};
function gather(node, out) {
  out.push(node);
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) {
      for (const item of value)
        if (isNode(item))
          gather(item, out);
    } else if (isNode(value))
      gather(value, out);
  }
}
var listed = new WeakMap;
function walk(root) {
  const known = listed.get(root);
  if (known !== undefined)
    return known;
  const out = [];
  gather(root, out);
  if (root.type === "Program")
    listed.set(root, out);
  return out;
}
function* walkWithAncestors(root) {
  const stack = [{ node: root, ancestors: [] }];
  for (let next = stack.pop();next !== undefined; next = stack.pop()) {
    yield next;
    const below = childNodes(next.node);
    if (below.length === 0)
      continue;
    const ancestors = [...next.ancestors, next.node];
    for (const node of below.toReversed())
      stack.push({ node, ancestors });
  }
}
var child = (node, key) => {
  const value = Reflect.get(node, key);
  return isNode(value) ? value : undefined;
};
var children = (node, key) => {
  const value = Reflect.get(node, key);
  return Array.isArray(value) ? value.filter(isNode) : [];
};
var name = (node) => {
  if (node === undefined)
    return;
  const value = Reflect.get(node, "name");
  return typeof value === "string" ? value : undefined;
};
var lineStarts = new Map;
function startsOf(text) {
  const known = lineStarts.get(text);
  if (known !== undefined)
    return known;
  const starts = [0];
  for (let at = text.indexOf(`
`);at !== -1; at = text.indexOf(`
`, at + 1))
    starts.push(at + 1);
  lineStarts.set(text, starts);
  return starts;
}
var lineOf = (text, offset) => {
  const starts = startsOf(text);
  let low = 1;
  let high = starts.length;
  while (low < high) {
    const middle = low + high >> 1;
    if ((starts[middle] ?? 0) <= offset)
      low = middle + 1;
    else
      high = middle;
  }
  return low;
};
function staticString(node) {
  if (node?.type === "Literal") {
    const value = Reflect.get(node, "value");
    return typeof value === "string" ? value : undefined;
  }
  if (node?.type !== "TemplateLiteral" || children(node, "expressions").length > 0)
    return;
  const quasi = children(node, "quasis")[0];
  const value = quasi === undefined ? undefined : Reflect.get(quasi, "value");
  const cooked = typeof value === "object" && value !== null ? Reflect.get(value, "cooked") : undefined;
  return typeof cooked === "string" ? cooked : undefined;
}
function memberKey(node) {
  if (node?.type !== "MemberExpression")
    return;
  const property = child(node, "property");
  return Reflect.get(node, "computed") === true ? staticString(property) : name(property);
}
var effectAliasCache = new WeakMap;
function effectAliases(file) {
  const cached = effectAliasCache.get(file);
  if (cached !== undefined)
    return cached;
  const aliases = new Set(["Effect"]);
  for (const stmt of children(file.program, "body")) {
    if (stmt.type !== "ImportDeclaration")
      continue;
    const source = staticString(child(stmt, "source"));
    if (source !== "effect" && source !== "effect/Effect")
      continue;
    for (const spec of children(stmt, "specifiers")) {
      const local = name(child(spec, "local"));
      if (local === undefined)
        continue;
      if (source === "effect/Effect") {
        if (spec.type === "ImportNamespaceSpecifier" || spec.type === "ImportDefaultSpecifier") {
          aliases.add(local);
        }
      } else if (spec.type === "ImportSpecifier") {
        const importedNode = child(spec, "imported");
        const imported = name(importedNode) ?? staticString(importedNode);
        if (imported === "Effect")
          aliases.add(local);
      }
    }
  }
  effectAliasCache.set(file, aliases);
  return aliases;
}
var calleeName = (node) => {
  if (node?.type !== "CallExpression")
    return;
  const callee = child(node, "callee");
  if (callee?.type !== "MemberExpression")
    return;
  const object = name(child(callee, "object"));
  const property = name(child(callee, "property"));
  return object === undefined || property === undefined ? undefined : `${object}.${property}`;
};
var marked = (file, node, marker) => {
  const line = lineOf(file.text, node.start);
  const starts = startsOf(file.text);
  return file.text.slice(starts[Math.max(0, line - 4)], starts[line]).includes(marker);
};
var inScope = (path, globs) => globs.some((glob) => globOf(glob).match(path));
var TEST_GLOBS = [
  "**/test/**",
  "**/tests/**",
  "**/__tests__/**",
  "**/e2e/**",
  "**/fixtures/**",
  "**/__fixtures__/**",
  "**/*.test.*",
  "**/*.spec.*",
  "**/*.stack.ts",
  "**/*.stack.tsx"
];
var NEVER_ENTERED = { ".git": true, node_modules: true };
var isCargoOutput = (parent, name) => name === "target" && (existsSync2(join14(parent, "Cargo.toml")) || existsSync2(join14(parent, name, "CACHEDIR.TAG")));
var isPackageBuildOutput = (root, parent, dirName) => dirName === "dist" && (parent === root || existsSync2(join14(parent, "package.json")));
function unlessGone(read, fallback, also = []) {
  try {
    return read();
  } catch (error) {
    if (error instanceof Error && "code" in error && (error.code === "ENOENT" || also.includes(String(error.code))))
      return fallback;
    throw error;
  }
}
function listEntries(dir) {
  return unlessGone(() => readdirSync(dir, { withFileTypes: true }), []).flatMap((entry) => {
    if (!entry.isSymbolicLink())
      return [{ name: entry.name, isDirectory: entry.isDirectory() }];
    const target = statSync(join14(dir, entry.name), { throwIfNoEntry: false });
    return target === undefined ? [] : [{ name: entry.name, isDirectory: target.isDirectory() }];
  }).sort((a, b) => a.name < b.name ? -1 : 1);
}
var relativePath = (root, full) => relative5(root, full).split(sep5).join("/");
var isTypeScript = (path) => /\.tsx?$/.test(path);
function collect(root, dir, exclude, out) {
  for (const { name, isDirectory } of listEntries(dir)) {
    const full = join14(dir, name);
    const path = relativePath(root, full);
    if (isDirectory) {
      if (NEVER_ENTERED[name] !== true && !isCargoOutput(dir, name) && !isPackageBuildOutput(root, dir, name) && !inScope(`${path}/`, exclude))
        collect(root, full, exclude, out);
    } else if (isTypeScript(name) && !inScope(path, exclude))
      out.add(path);
  }
}
function sourcePaths(root, dir, exclude) {
  const out = new Set;
  collect(root, join14(root, dir), exclude, out);
  return [...out].filter((path) => !path.endsWith(".d.ts"));
}
function parseSource(path, text) {
  if (!treeHeld())
    return parse5(path, text);
  let file = parsedHeld.get(path);
  if (file?.text !== text)
    parsedHeld.set(path, file = parse5(path, text));
  return file;
}
var parsedHeld = new Map;
function parse5(path, text) {
  const parsed = parseSync2(path, text, { preserveParens: false, ...path.endsWith(".js") && { lang: "jsx" } });
  const error = parsed.errors[0];
  if (error !== undefined)
    throw new Unavailable("PARSE_FAILED", `${path} does not parse: ${error.message}`);
  const program = parsed.program;
  if (!isNode(program))
    throw new Unavailable("PARSE_FAILED", `${path}: the parser returned no program`);
  return { path, text, program, comments: parsed.comments.map(({ value, start }) => ({ text: value, start: start + 2 })) };
}
function readSource(root, path) {
  const text = unlessGone(() => readFileSync2(join14(root, path), "utf8"), undefined);
  return text === undefined ? undefined : parseSource(path, text);
}
function loadSources(root, roots, exclude) {
  const paths = new Set;
  for (const one of roots) {
    const full = join14(root, one);
    const found = statSync(full, { throwIfNoEntry: false });
    if (found === undefined)
      continue;
    if (found.isDirectory())
      collect(root, full, exclude, paths);
    else {
      const path = relativePath(root, full);
      if (isTypeScript(path) && !inScope(path, exclude))
        paths.add(path);
    }
  }
  return [...paths].flatMap((path) => readSource(root, path) ?? []);
}
var MATCH_SKIP_DIRS = {
  ...NEVER_ENTERED,
  build: true,
  ".canon": true,
  ".turbo": true,
  ".next": true
};
function scanRootsForGlobs(root, roots, globs) {
  const dirs = new Set;
  for (const dir of roots) {
    if (existsSync2(join14(root, dir)))
      dirs.add(dir);
  }
  for (const pattern of globs) {
    const segments = pattern.split("/");
    const prefix = [];
    for (const seg of segments) {
      if (/[*?[{]/.test(seg))
        break;
      prefix.push(seg);
    }
    if (prefix.length > 0) {
      const candidate = prefix.join("/");
      if (existsSync2(join14(root, candidate)))
        dirs.add(candidate);
    }
  }
  return [...dirs].sort();
}
function collectMatching(root, dir, includeGlobs, excludeGlobs, out) {
  for (const { name, isDirectory } of listEntries(dir)) {
    if (MATCH_SKIP_DIRS[name] === true)
      continue;
    const full = join14(dir, name);
    const path = relativePath(root, full);
    if (isDirectory) {
      if (!isCargoOutput(dir, name) && !isPackageBuildOutput(root, dir, name) && !inScope(`${path}/`, excludeGlobs))
        collectMatching(root, full, includeGlobs, excludeGlobs, out);
    } else if (isTypeScript(name) && !name.endsWith(".d.ts") && !inScope(path, excludeGlobs) && inScope(path, includeGlobs)) {
      out.add(path);
    }
  }
}
var beside = new WeakMap;
function parsedBeside(sources) {
  const known = beside.get(sources);
  if (known !== undefined)
    return known;
  const cache = new Map(sources.map((file) => [file.path, file]));
  beside.set(sources, cache);
  return cache;
}
function loadMatchingSources(root, roots, includeGlobs, excludeGlobs, cache) {
  if (includeGlobs.length === 0)
    return [];
  const paths = new Set;
  for (const dir of scanRootsForGlobs(root, roots, includeGlobs)) {
    const full = join14(root, dir);
    if (statSync(full).isFile()) {
      const rel = relativePath(root, full);
      if (isTypeScript(rel) && !rel.endsWith(".d.ts") && !inScope(rel, excludeGlobs) && inScope(rel, includeGlobs)) {
        paths.add(rel);
      }
    } else if (!inScope(`${dir}/`, excludeGlobs)) {
      collectMatching(root, full, includeGlobs, excludeGlobs, paths);
    }
  }
  return [...paths].sort().flatMap((path) => {
    const file = cache.get(path) ?? readSource(root, path);
    if (file === undefined)
      return [];
    cache.set(path, file);
    return [file];
  });
}

// packs/effect-ts/checks/src/fix-numeric-duration-imports.ts
var BINDING_CONTAINER_TYPES = new Set([
  "FunctionDeclaration",
  "FunctionExpression",
  "ArrowFunctionExpression",
  "CatchClause",
  "ClassDeclaration",
  "ClassExpression"
]);
function collectPatternNames(node, out) {
  if (node === undefined)
    return;
  if (node.type === "Identifier") {
    const bound = name(node);
    if (bound !== undefined)
      out.push(bound);
    return;
  }
  if (node.type === "AssignmentPattern") {
    collectPatternNames(child(node, "left"), out);
    return;
  }
  if (node.type === "RestElement") {
    collectPatternNames(child(node, "argument"), out);
    return;
  }
  if (node.type === "ArrayPattern") {
    for (const element of children(node, "elements"))
      collectPatternNames(element, out);
    return;
  }
  if (node.type === "ObjectPattern") {
    for (const prop of children(node, "properties")) {
      if (prop.type === "RestElement")
        collectPatternNames(child(prop, "argument"), out);
      else if (prop.type === "Property")
        collectPatternNames(child(prop, "value"), out);
    }
  }
}
function countAllBindings(file) {
  const counts = new Map;
  const bump = (ident) => {
    if (ident === undefined)
      return;
    counts.set(ident, (counts.get(ident) ?? 0) + 1);
  };
  const bumpPattern = (pattern) => {
    const names = [];
    collectPatternNames(pattern, names);
    for (const ident of names)
      bump(ident);
  };
  for (const { node } of walkWithAncestors(file.program)) {
    if (node.type === "VariableDeclarator") {
      bumpPattern(child(node, "id"));
    } else if (node.type === "ImportSpecifier" || node.type === "ImportDefaultSpecifier" || node.type === "ImportNamespaceSpecifier") {
      bump(name(child(node, "local")));
    } else if (node.type === "TSImportEqualsDeclaration") {
      bump(name(child(node, "id")));
    } else if (BINDING_CONTAINER_TYPES.has(node.type)) {
      if (node.type === "FunctionDeclaration" || node.type === "FunctionExpression" || node.type === "ClassDeclaration" || node.type === "ClassExpression") {
        bump(name(child(node, "id")));
      }
      if (node.type === "CatchClause") {
        bumpPattern(child(node, "param"));
      } else {
        for (const param of children(node, "params")) {
          bumpPattern(param.type === "TSParameterProperty" ? child(param, "parameter") : param);
        }
      }
    } else if (node.type === "TSTypeAliasDeclaration" || node.type === "TSInterfaceDeclaration" || node.type === "TSEnumDeclaration" || node.type === "TSModuleDeclaration") {
      bump(name(child(node, "id")));
    }
  }
  return counts;
}
function pickDurationIdent(bindingCounts) {
  if (!bindingCounts.has("Duration"))
    return "Duration";
  if (!bindingCounts.has("EffectDuration"))
    return "EffectDuration";
  for (let index = 2;; index++) {
    const candidate = `EffectDuration${index}`;
    if (!bindingCounts.has(candidate))
      return candidate;
  }
}
function applyEditsToSlice(fullText, sliceStart, sliceEnd, edits) {
  const ordered = [...edits].sort((a, b) => b.start - a.start || b.end - a.end);
  let out = fullText.slice(sliceStart, sliceEnd);
  for (const edit of ordered) {
    const start = edit.start - sliceStart;
    const end = edit.end - sliceStart;
    out = out.slice(0, start) + edit.replacement + out.slice(end);
  }
  return out;
}
function newImportOffset(file) {
  const body = children(file.program, "body");
  let lastImport;
  for (const stmt of body) {
    if (stmt.type === "ImportDeclaration")
      lastImport = stmt;
  }
  if (lastImport !== undefined) {
    const nl = file.text.indexOf(`
`, lastImport.end);
    return nl === -1 ? { offset: file.text.length, prefix: `
` } : { offset: nl + 1, prefix: "" };
  }
  let offset = 0;
  if (file.text.startsWith("#!")) {
    const nl = file.text.indexOf(`
`);
    offset = nl === -1 ? file.text.length : nl + 1;
  }
  for (const stmt of body) {
    if (stmt.type !== "ExpressionStatement")
      break;
    const directive = Reflect.get(stmt, "directive");
    const isDirective = typeof directive === "string" || staticString(child(stmt, "expression")) !== undefined;
    if (!isDirective)
      break;
    const nl = file.text.indexOf(`
`, stmt.end);
    offset = nl === -1 ? file.text.length : nl + 1;
  }
  return { offset, prefix: offset > 0 && file.text[offset - 1] !== `
` ? `
` : "" };
}
function stripImportTypeKeyword(raw, stmtStart) {
  const match = /^import((?:\s|\/\*[\s\S]*?\*\/)+type\b)/.exec(raw);
  if (match === null)
    return;
  const start = stmtStart + "import".length;
  const end = start + (match[1]?.length ?? 0);
  return { start, end, replacement: "" };
}
function planDurationImport(file, bindingCounts) {
  const body = children(file.program, "body");
  let effectNamedImport;
  let typePromotion;
  for (const stmt of body) {
    if (stmt.type !== "ImportDeclaration")
      continue;
    const source = staticString(child(stmt, "source"));
    const isTypeDecl = Reflect.get(stmt, "importKind") === "type";
    const specs = children(stmt, "specifiers");
    if (source === "effect/Duration") {
      const ns = specs.find((spec) => spec.type === "ImportNamespaceSpecifier");
      const local = ns === undefined ? undefined : name(child(ns, "local"));
      if (ns !== undefined && local !== undefined && (bindingCounts.get(local) ?? 0) === 1) {
        if (!isTypeDecl)
          return { ident: local, edit: undefined };
        if (typePromotion === undefined) {
          const stripEdit = stripImportTypeKeyword(file.text.slice(stmt.start, stmt.end), stmt.start);
          if (stripEdit !== undefined) {
            typePromotion = {
              ident: local,
              edit: {
                start: stmt.start,
                end: stmt.end,
                replacement: applyEditsToSlice(file.text, stmt.start, stmt.end, [stripEdit])
              }
            };
          }
        }
      }
      continue;
    }
    if (source !== "effect")
      continue;
    for (const spec of specs) {
      if (spec.type !== "ImportSpecifier")
        continue;
      const importedNode = child(spec, "imported");
      const imported = name(importedNode) ?? staticString(importedNode);
      const local = name(child(spec, "local"));
      if (imported !== "Duration" || local === undefined)
        continue;
      if ((bindingCounts.get(local) ?? 0) !== 1)
        continue;
      if (!isTypeDecl && Reflect.get(spec, "importKind") !== "type") {
        return { ident: local, edit: undefined };
      }
      if (typePromotion !== undefined)
        continue;
      if (!isTypeDecl) {
        const replacement = local === "Duration" ? "Duration" : `Duration as ${local}`;
        typePromotion = { ident: local, edit: { start: spec.start, end: spec.end, replacement } };
        continue;
      }
      const specEdits = [];
      for (const other of specs) {
        if (other === spec || other.type !== "ImportSpecifier")
          continue;
        if (Reflect.get(other, "importKind") !== "type") {
          specEdits.push({ start: other.start, end: other.start, replacement: "type " });
        }
      }
      const stripEdit = stripImportTypeKeyword(file.text.slice(stmt.start, stmt.end), stmt.start);
      if (stripEdit !== undefined)
        specEdits.push(stripEdit);
      typePromotion = {
        ident: local,
        edit: {
          start: stmt.start,
          end: stmt.end,
          replacement: applyEditsToSlice(file.text, stmt.start, stmt.end, specEdits)
        }
      };
    }
    if (!isTypeDecl && effectNamedImport === undefined && specs.some((spec) => spec.type === "ImportSpecifier") && !specs.some((spec) => spec.type === "ImportNamespaceSpecifier")) {
      effectNamedImport = stmt;
    }
  }
  if (typePromotion !== undefined)
    return typePromotion;
  const ident = pickDurationIdent(bindingCounts);
  const specText = ident === "Duration" ? "Duration" : `Duration as ${ident}`;
  if (effectNamedImport !== undefined) {
    const namedSpecs = children(effectNamedImport, "specifiers").filter((spec) => spec.type === "ImportSpecifier");
    const lastSpec = namedSpecs[namedSpecs.length - 1];
    if (lastSpec !== undefined) {
      const tail = file.text.slice(lastSpec.end, effectNamedImport.end);
      const hasComment = tail.includes("//") || tail.includes("/*");
      const closingBraceOffset = tail.indexOf("}");
      if (!hasComment && closingBraceOffset !== -1) {
        const between = tail.slice(0, closingBraceOffset);
        const commaOffset = between.indexOf(",");
        if (commaOffset !== -1) {
          const insertAt = lastSpec.end + commaOffset + 1;
          if (between.includes(`
`)) {
            const lineStart = file.text.lastIndexOf(`
`, lastSpec.start) + 1;
            const indent = /^\s*/.exec(file.text.slice(lineStart, lastSpec.start))?.[0] ?? "  ";
            return {
              ident,
              edit: { start: insertAt, end: insertAt, replacement: `
${indent}${specText},` }
            };
          }
          return {
            ident,
            edit: { start: insertAt, end: insertAt, replacement: ` ${specText},` }
          };
        }
        return {
          ident,
          edit: { start: lastSpec.end, end: lastSpec.end, replacement: `, ${specText}` }
        };
      }
    }
  }
  const { offset, prefix } = newImportOffset(file);
  return {
    ident,
    edit: {
      start: offset,
      end: offset,
      replacement: `${prefix}import { ${specText} } from "effect";
`
    }
  };
}

// packs/effect-ts/checks/src/rules/imports.ts
import { builtinModules } from "module";
import { join as join15, posix as posix4 } from "path";
var BUILTINS = new Set(builtinModules);
var EXTENSIONS = [
  "",
  ".ts",
  ".tsx",
  ".mts",
  ".cts",
  "/index.ts",
  "/index.tsx",
  "/index.mts",
  "/index.cts"
];
var CODE_EXTENSION = /\.(?:[mc]?[jt]sx?)$/;
var TS_EXTENSION = /\.(?:[mc]?ts|tsx)$/;
var MANIFEST_SCHEMA = looseObject({
  name: string2().optional(),
  workspaces: union([array(string2()), looseObject({ packages: array(string2()).optional() })]).optional(),
  exports: unknown().optional(),
  imports: unknown().optional(),
  main: string2().optional(),
  module: string2().optional()
});
function namespaceOf(declaration) {
  const all = children(declaration, "specifiers").find((specifier) => specifier.type === "ImportNamespaceSpecifier");
  return all === undefined ? undefined : name(child(all, "local"));
}
function importedNames(declaration) {
  const names = children(declaration, "specifiers").flatMap((specifier) => {
    if (specifier.type === "ImportNamespaceSpecifier")
      return [];
    if (specifier.type === "ImportDefaultSpecifier")
      return [{ name: "default", typeOnly: false }];
    const named = child(specifier, specifier.type === "ExportSpecifier" ? "local" : "imported");
    if (named === undefined)
      return [];
    const text = Reflect.get(named, "name") ?? Reflect.get(named, "value");
    if (typeof text !== "string")
      return [];
    const kind = Reflect.get(specifier, "importKind") ?? Reflect.get(specifier, "exportKind");
    return [{ name: text, typeOnly: kind === "type" }];
  });
  return names.length === 0 ? undefined : names;
}
var specified = new WeakMap;
function specifiers(file) {
  const known = specified.get(file);
  if (known !== undefined)
    return known;
  const out = [];
  specified.set(file, out);
  for (const node of walk(file.program)) {
    if (node.type === "ImportDeclaration" || node.type === "ExportNamedDeclaration" || node.type === "ExportAllDeclaration") {
      const source = child(node, "source");
      const value = source === undefined ? undefined : Reflect.get(source, "value");
      if (source !== undefined && typeof value === "string") {
        const kind = Reflect.get(node, "importKind") ?? Reflect.get(node, "exportKind");
        out.push({
          node: source,
          value,
          typeOnly: kind === "type",
          names: importedNames(node),
          namespace: namespaceOf(node)
        });
      }
      continue;
    }
    if (node.type === "ImportExpression") {
      const source = child(node, "source");
      const value = source === undefined ? undefined : Reflect.get(source, "value");
      if (source !== undefined && typeof value === "string") {
        out.push({ node: source, value, typeOnly: false });
      }
      continue;
    }
    if (node.type === "TSImportEqualsDeclaration") {
      const modRef = child(node, "moduleReference");
      if (modRef?.type === "TSExternalModuleReference") {
        const expr = child(modRef, "expression");
        const value = expr === undefined ? undefined : Reflect.get(expr, "value");
        if (expr !== undefined && typeof value === "string") {
          const kind = Reflect.get(node, "importKind");
          out.push({ node: expr, value, typeOnly: kind === "type" });
        }
      }
      continue;
    }
    if (node.type === "TSImportType") {
      const source = child(node, "source");
      const value = source === undefined ? undefined : Reflect.get(source, "value");
      if (source !== undefined && typeof value === "string") {
        out.push({ node: source, value, typeOnly: true });
      }
    }
  }
  return out;
}
function resolveTsPath(root, candidateBase) {
  const base = posix4.normalize(candidateBase).replace(/^\/+/, "");
  if (base === "" || base === "." || base.startsWith(".."))
    return;
  const stem = base.replace(/\.(m|c)?jsx?$/, "");
  for (const candidate of [base, ...EXTENSIONS.map((ext) => `${stem}${ext}`)]) {
    if (candidate !== "" && TS_EXTENSION.test(candidate) && existsSync2(join15(root, candidate))) {
      return posix4.normalize(candidate);
    }
  }
  return;
}
function importConditions(node, typeOnly) {
  if (typeof node === "string")
    return [node];
  if (Array.isArray(node))
    return node.flatMap((item) => importConditions(item, typeOnly));
  if (typeof node !== "object" || node === null)
    return [];
  for (const [condition, value] of Object.entries(node)) {
    if (condition !== "bun" && condition !== "node" && condition !== "import" && condition !== "default" && !(typeOnly && condition === "types"))
      continue;
    const found = importConditions(value, typeOnly);
    if (found.length > 0)
      return found;
  }
  return [];
}
function importResolver(root) {
  const scopes = new Map;
  const scopeOf = (dir) => {
    if (scopes.has(dir))
      return scopes.get(dir);
    let scope;
    const at = dir === "." ? "" : dir;
    if (existsSync2(join15(root, at, "package.json"))) {
      const imports = workspaceManifest(root, at, [])?.imports;
      scope = {
        dir: at,
        imports: typeof imports === "object" && imports !== null ? Object.entries(imports) : []
      };
    } else if (at !== "")
      scope = scopeOf(posix4.dirname(dir));
    scopes.set(dir, scope);
    return scope;
  };
  const place = (path) => {
    const file = resolveTsPath(root, path);
    return { kind: "place", path: file ?? path.replace(/\/+$/, ""), file };
  };
  const within = (dir, target) => {
    const inside = posix4.normalize(target);
    return target.startsWith("./") && !inside.startsWith("..") ? posix4.join(dir, inside) : undefined;
  };
  const source = (file) => file !== undefined && !/\.d\.[cm]?ts$/.test(file);
  return (from, specifier, typeOnly) => {
    if (specifier.startsWith("."))
      return place(posix4.join(posix4.dirname(from), specifier));
    if (!specifier.startsWith("#"))
      return { kind: "package", specifier };
    const scope = scopeOf(posix4.dirname(from));
    const targets = matchSubpath(scope?.imports ?? [], specifier, (node) => importConditions(node, typeOnly));
    for (const target of targets) {
      const path = within(scope?.dir ?? "", target);
      if (path !== undefined) {
        const chosen = place(path);
        if (chosen.kind !== "place" || source(chosen.file) || !/^(?:dist|build|lib)\//.test(posix4.normalize(target)))
          return chosen;
        const every = matchSubpath(scope?.imports ?? [], specifier, (node) => {
          const out = [];
          collectExportTargets(node, typeOnly, out);
          return out;
        });
        for (const other of every) {
          const at = within(scope?.dir ?? "", other);
          const file = at === undefined ? undefined : resolveTsPath(root, at);
          if (source(file))
            return { kind: "place", path: file, file };
        }
        return chosen;
      }
      if (!/^[./#]/.test(target))
        return { kind: "package", specifier: target };
    }
    const manifest = scope === undefined ? "no package.json above it" : posix4.join(scope.dir, "package.json");
    return {
      kind: "nowhere",
      why: `no "imports" entry leads there inside its package (${manifest})`
    };
  };
}
var isCodeTarget = (resolvedOnDisk, path) => {
  if (resolvedOnDisk !== undefined)
    return true;
  const base = posix4.basename(path);
  return CODE_EXTENSION.test(base) || !/\.[a-z0-9]+$/i.test(base);
};
var packageOf = (specifier) => {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0] ?? specifier;
};
var externalName = (specifier) => !specifier.startsWith("node:") && BUILTINS.has(packageOf(specifier)) ? `node:${specifier}` : specifier;
function packageNameOf(root, path, cache) {
  const dir = posix4.dirname(path);
  if (cache.has(dir))
    return cache.get(dir);
  const manifest = join15(root, dir, "package.json");
  let found;
  if (existsSync2(manifest)) {
    const parsed = MANIFEST_SCHEMA.safeParse(Bun.JSONC.parse(readFileSync2(manifest, "utf8")));
    found = parsed.success ? parsed.data.name : undefined;
  } else if (dir !== "." && dir !== "/") {
    found = packageNameOf(root, dir, cache);
  }
  cache.set(dir, found);
  return found;
}
function collectExportTargets(node, includeTypes, out) {
  if (typeof node === "string") {
    out.push(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node)
      collectExportTargets(item, includeTypes, out);
    return;
  }
  if (typeof node === "object" && node !== null) {
    for (const [key, value] of Object.entries(node)) {
      if (key === "types" && !includeTypes)
        continue;
      collectExportTargets(value, includeTypes, out);
    }
  }
}
function matchSubpath(entries, subpath, targets) {
  for (const [key, node] of entries)
    if (key === subpath)
      return targets(node);
  let best;
  for (const [pattern, node] of entries) {
    const star = pattern.indexOf("*");
    if (star === -1 || pattern.indexOf("*", star + 1) !== -1)
      continue;
    const prefix = pattern.slice(0, star);
    const suffix = pattern.slice(star + 1);
    if (subpath.startsWith(prefix) && subpath.endsWith(suffix) && subpath.length >= prefix.length + suffix.length && (best === undefined || prefix.length > best.prefix || prefix.length === best.prefix && pattern.length > best.key)) {
      const captured = subpath.slice(prefix.length, subpath.length - suffix.length);
      best = {
        targets: targets(node).map((target) => target.replaceAll("*", captured)),
        prefix: prefix.length,
        key: pattern.length
      };
    }
  }
  return best?.targets ?? [];
}
function matchExportSubpath(exportsField, subpath, includeTypes) {
  if (typeof exportsField === "string") {
    return subpath === "." ? [exportsField] : [];
  }
  if (Array.isArray(exportsField)) {
    if (subpath !== ".")
      return [];
    const out = [];
    collectExportTargets(exportsField, includeTypes, out);
    return out;
  }
  if (typeof exportsField !== "object" || exportsField === null)
    return [];
  const entries = Object.entries(exportsField);
  const isSubpathMap = entries.some(([k]) => k.startsWith("."));
  if (!isSubpathMap) {
    if (subpath !== ".")
      return [];
    const out = [];
    collectExportTargets(exportsField, includeTypes, out);
    return out;
  }
  return matchSubpath(entries, subpath, (node) => {
    const out = [];
    collectExportTargets(node, includeTypes, out);
    return out;
  });
}
function leftOut(dir, exclude) {
  const parts = dir.split("/");
  if (parts.some((part) => Object.hasOwn(DEFAULT_IGNORED_DIRS, part)))
    return true;
  if (/(?:^|\/)evals\/files(?:\/|$)/.test(dir))
    return true;
  return inScope(posix4.join(dir, "package.json"), exclude) || parts.some((_, at) => {
    const folder = parts.slice(0, at + 1).join("/");
    return inScope(folder, exclude) || inScope(`${folder}/`, exclude);
  });
}
function workspaceManifest(root, dir, exclude) {
  const file = posix4.join(dir, "package.json");
  try {
    const text = unlessGone(() => readFileSync2(join15(root, file), "utf8"), undefined, ["ENOTDIR"]);
    if (text === undefined)
      return;
    const parsed = MANIFEST_SCHEMA.safeParse(Bun.JSONC.parse(text));
    return parsed.success ? parsed.data : undefined;
  } catch (error) {
    const why = `${file} cannot be read or parsed: ${error instanceof Error ? error.message : String(error)}`;
    if (!leftOut(dir, exclude))
      throw new Unavailable("MANIFEST_UNREADABLE", why);
    console.error(`pack-effect-ts: leaves out a manifest: ${why}`);
    return;
  }
}
function discoverWorkspaceDirs(root, exclude) {
  const patterns = new Set(["packages/*", "modules/*", "plugins/*", "apps/*"]);
  const ws = workspaceManifest(root, "", exclude)?.workspaces;
  if (ws !== undefined) {
    const list = Array.isArray(ws) ? ws : ws.packages ?? [];
    for (const item of list) {
      if (!item.startsWith("!"))
        patterns.add(item);
    }
  }
  const dirs = new Set;
  for (const pattern of patterns) {
    const clean = pattern.replace(/\/+$/, "");
    const parts = clean.split("/");
    const walkDirs = (currentRel, index) => {
      if (index === parts.length) {
        if (existsSync2(join15(root, currentRel, "package.json")))
          dirs.add(currentRel);
        return;
      }
      const seg = parts[index];
      if (seg === undefined)
        return;
      const fullCurrent = currentRel === "" ? root : join15(root, currentRel);
      if (!existsSync2(fullCurrent))
        return;
      if (!seg.includes("*")) {
        const nextRel = currentRel === "" ? seg : `${currentRel}/${seg}`;
        if (existsSync2(join15(root, nextRel)) && statSync(join15(root, nextRel)).isDirectory()) {
          walkDirs(nextRel, index + 1);
        }
        return;
      }
      const glob = new Bun.Glob(seg);
      for (const entry of readdirSync(fullCurrent).sort()) {
        if (entry === "node_modules" || entry === ".git" || entry === "dist")
          continue;
        const entryFull = join15(fullCurrent, entry);
        if (!statSync(entryFull).isDirectory())
          continue;
        if (glob.match(entry)) {
          const nextRel = currentRel === "" ? entry : `${currentRel}/${entry}`;
          walkDirs(nextRel, index + 1);
        }
      }
    };
    walkDirs("", 0);
  }
  return [...dirs].sort();
}
function loadWorkspacePackages(root, exclude) {
  const packages = new Map;
  for (const dir of discoverWorkspaceDirs(root, exclude)) {
    const manifest = workspaceManifest(root, dir, exclude);
    if (manifest?.name === undefined)
      continue;
    packages.set(manifest.name, {
      name: manifest.name,
      dir,
      exports: manifest.exports,
      main: manifest.main,
      module: manifest.module
    });
  }
  return {
    resolve: (specifier, { includeTypes }) => {
      const pkgName = packageOf(specifier);
      const pkg = packages.get(pkgName);
      if (pkg === undefined)
        return [];
      const rest = specifier === pkgName ? "" : specifier.slice(pkgName.length + 1);
      const subpath = rest === "" ? "." : `./${rest}`;
      let rawTargets = [];
      if (pkg.exports !== undefined) {
        rawTargets = matchExportSubpath(pkg.exports, subpath, includeTypes);
      } else if (subpath === ".") {
        rawTargets = [pkg.module, pkg.main, "./src/index.ts", "./index.ts"].filter((v) => typeof v === "string");
      } else {
        rawTargets = [subpath];
      }
      const resolved = new Set;
      for (const target of rawTargets) {
        const joined = posix4.normalize(posix4.join(pkg.dir, target));
        const hit = resolveTsPath(root, joined);
        if (hit !== undefined)
          resolved.add(hit);
      }
      return [...resolved].sort();
    }
  };
}

// packs/effect-ts/checks/src/rules/workspace.ts
import { dirname as dirname4, join as join18 } from "path";

// packs/effect-ts/checks/src/install.ts
import { existsSync as existsSync8, globSync, readFileSync as readFileSync10, realpathSync as realpathSync2 } from "fs";
import { dirname as dirname3, join as join17, matchesGlob } from "path";

// packs/effect-ts/checks/src/tsconfig.ts
import { existsSync as existsSync7, readFileSync as readFileSync9, statSync as statSync3 } from "fs";
import { createRequire as createRequire3 } from "module";
import { dirname as dirname2, isAbsolute as isAbsolute2, join as join16, posix as posix5, resolve as resolve2 } from "path";
var field = (value, key) => typeof value === "object" && value !== null && key in value ? Reflect.get(value, key) : undefined;
var isFile = (path) => existsSync7(path) && statSync3(path).isFile();
function parseJsonc(text) {
  let pos = 0;
  const len = text.length;
  const skipWsAndComments = () => {
    while (pos < len) {
      const ch = text[pos];
      if (ch === " " || ch === "\t" || ch === `
` || ch === "\r") {
        pos += 1;
        continue;
      }
      if (ch === "/" && text[pos + 1] === "/") {
        pos += 2;
        while (pos < len && text[pos] !== `
`)
          pos += 1;
        continue;
      }
      if (ch === "/" && text[pos + 1] === "*") {
        pos += 2;
        while (pos < len && !(text[pos] === "*" && text[pos + 1] === "/"))
          pos += 1;
        if (pos >= len)
          throw new Error("Unterminated block comment in JSONC");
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
        if (esc === undefined)
          throw new Error("Unterminated escape in JSONC string");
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
    if (text[pos] === "-")
      pos += 1;
    while (pos < len && /[0-9]/.test(text[pos] ?? ""))
      pos += 1;
    if (text[pos] === ".") {
      pos += 1;
      while (pos < len && /[0-9]/.test(text[pos] ?? ""))
        pos += 1;
    }
    if (text[pos] === "e" || text[pos] === "E") {
      pos += 1;
      if (text[pos] === "+" || text[pos] === "-")
        pos += 1;
      while (pos < len && /[0-9]/.test(text[pos] ?? ""))
        pos += 1;
    }
    const raw = text.slice(start, pos);
    const num = Number(raw);
    if (!Number.isFinite(num))
      throw new Error(`Invalid number ${raw} in JSONC`);
    return num;
  };
  const parseValue = () => {
    skipWsAndComments();
    const ch = text[pos];
    if (ch === undefined)
      throw new Error("Unexpected end of JSONC input");
    if (ch === '"')
      return parseString();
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
        if (text[pos] !== ":")
          throw new Error(`Expected ':' at position ${pos} in JSONC`);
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
    if (ch === "-" || ch >= "0" && ch <= "9")
      return parseNumber();
    throw new Error(`Unexpected token ${JSON.stringify(ch)} at position ${pos} in JSONC`);
  };
  const result = parseValue();
  skipWsAndComments();
  if (pos !== len)
    throw new Error(`Unexpected trailing content at position ${pos} in JSONC`);
  return result;
}
function holdsPackage(dir, spec) {
  const name = spec.split("/").slice(0, spec.startsWith("@") ? 2 : 1).join("/");
  for (let current = resolve2(dir);; current = dirname2(current)) {
    if (isFile(join16(current, "node_modules", name, "package.json")))
      return true;
    if (dirname2(current) === current)
      return false;
  }
}
var isPath = (spec) => spec.startsWith(".") || isAbsolute2(spec);
function resolveExtends(dir, spec, fromFile) {
  const within = (base) => [base, `${base}.json`, join16(base, "tsconfig.json")].find(isFile);
  if (isPath(spec))
    return within(resolve2(dir, spec));
  for (let current = resolve2(dir);; current = dirname2(current)) {
    const found = within(join16(current, "node_modules", spec));
    if (found !== undefined)
      return found;
    if (dirname2(current) === current)
      break;
  }
  if (fromFile !== undefined && holdsPackage(dir, spec)) {
    const req = createRequire3(fromFile);
    const candidates = spec.endsWith(".json") ? [spec] : [spec, `${spec}.json`, `${spec}/tsconfig.json`];
    for (const candidate of candidates) {
      try {
        return req.resolve(candidate);
      } catch {}
    }
  }
  return;
}
var EFFECT_LANGUAGE_SERVICE_PLUGIN = "@effect/language-service";
var REQUIRED_BLOCKING_DIAGNOSTICS = ["outdatedApi"];
var isRecord4 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function languageServiceGateProblems(plugins) {
  const plugin = Array.isArray(plugins) ? plugins.find((entry) => field(entry, "name") === EFFECT_LANGUAGE_SERVICE_PLUGIN) : undefined;
  if (plugin === undefined) {
    return [
      `compilerOptions.plugins has no ${EFFECT_LANGUAGE_SERVICE_PLUGIN}: the Effect diagnostics never reach tsc`
    ];
  }
  const problems = [];
  if (field(plugin, "diagnostics") === false) {
    problems.push("diagnostics is false: the plugin reports no Effect diagnostic to tsc");
  }
  const errorsIgnored = field(plugin, "ignoreEffectErrorsInTscExitCode") === true;
  const warningsIgnored = field(plugin, "ignoreEffectWarningsInTscExitCode") === true;
  if (errorsIgnored) {
    problems.push("ignoreEffectErrorsInTscExitCode is true: tsc exits 0 on Effect errors");
  }
  const severity = field(plugin, "diagnosticSeverity");
  const blocks = (name) => {
    const level = field(severity, name);
    return level === "error" && !errorsIgnored || level === "warning" && !warningsIgnored;
  };
  const weak = REQUIRED_BLOCKING_DIAGNOSTICS.filter((name) => !blocks(name));
  if (weak.length > 0) {
    problems.push(`diagnosticSeverity must make ${weak.join(", ")} block tsc ("error", or "warning" with warnings not ignored)`);
  }
  return problems;
}
function mergePlugins(base, own) {
  if (own === undefined)
    return base;
  if (!Array.isArray(own) || !Array.isArray(base))
    return own;
  const baseEffect = base.find((entry) => isRecord4(entry) && entry["name"] === EFFECT_LANGUAGE_SERVICE_PLUGIN);
  const ownIndex = own.findIndex((entry) => isRecord4(entry) && entry["name"] === EFFECT_LANGUAGE_SERVICE_PLUGIN);
  if (!isRecord4(baseEffect) || ownIndex === -1)
    return own;
  const ownEffect = own[ownIndex];
  if (!isRecord4(ownEffect))
    return own;
  const merged = { ...baseEffect, ...ownEffect };
  const baseSeverity = baseEffect["diagnosticSeverity"];
  const ownSeverity = ownEffect["diagnosticSeverity"];
  if (isRecord4(baseSeverity) || isRecord4(ownSeverity)) {
    merged["diagnosticSeverity"] = {
      ...isRecord4(baseSeverity) ? baseSeverity : {},
      ...isRecord4(ownSeverity) ? ownSeverity : {}
    };
  }
  const baseOverrides = baseEffect["overrides"];
  const ownOverrides = ownEffect["overrides"];
  if (Array.isArray(baseOverrides) || Array.isArray(ownOverrides)) {
    merged["overrides"] = [
      ...Array.isArray(baseOverrides) ? baseOverrides : [],
      ...Array.isArray(ownOverrides) ? ownOverrides : []
    ];
  }
  return own.map((entry, idx) => idx === ownIndex ? merged : entry);
}
var toPosix = (value) => value.replaceAll("\\", "/");
var CONFIG_DIR = "${configDir}";
function rebaseGlob(pattern, fromDir, toDir) {
  if (isAbsolute2(pattern) || pattern.startsWith(CONFIG_DIR))
    return pattern;
  const rel = posix5.relative(toPosix(toDir), toPosix(fromDir));
  if (rel === "" || rel === ".")
    return pattern;
  const joined = posix5.normalize(posix5.join(rel, toPosix(pattern)));
  return joined === "." ? "" : joined;
}
function mapOverrideGlobs(plugins, rewrite) {
  if (!Array.isArray(plugins))
    return plugins;
  return plugins.map((entry) => {
    if (!isRecord4(entry) || entry["name"] !== EFFECT_LANGUAGE_SERVICE_PLUGIN)
      return entry;
    const overrides = entry["overrides"];
    if (!Array.isArray(overrides))
      return entry;
    const rewritten = overrides.flatMap((override) => {
      if (!isRecord4(override))
        return [override];
      const next = { ...override };
      const { include, exclude } = override;
      if (Array.isArray(include)) {
        const globs = rewrite(include);
        if (include.length > 0 && globs.length === 0)
          return [];
        next["include"] = globs;
      }
      if (Array.isArray(exclude)) {
        const globs = rewrite(exclude);
        if (exclude.length > 0 && globs.length === 0)
          delete next["exclude"];
        else
          next["exclude"] = globs;
      }
      return [next];
    });
    return { ...entry, overrides: rewritten };
  });
}
function rebasePluginOverrides(plugins, fromDir, toDir) {
  if (resolve2(fromDir) === resolve2(toDir))
    return plugins;
  return mapOverrideGlobs(plugins, (globs) => globs.map((glob) => typeof glob === "string" ? rebaseGlob(glob, fromDir, toDir) : glob));
}
var segmentMatches = (glob, name) => new RegExp(`^${glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replaceAll("*", "[^/]*").replaceAll("?", "[^/]")}$`).test(name);
function below(glob, dirs) {
  const [dir, ...deeper] = dirs;
  if (dir === undefined)
    return glob.length === 0 ? [] : [glob.join("/")];
  const [segment, ...rest] = glob;
  if (segment === undefined)
    return [];
  if (segment === "**")
    return [...below(rest, dirs), ...below(glob, deeper)];
  return segmentMatches(segment, dir) ? below(rest, deeper) : [];
}
function resolveLeafOverrides(plugins, leafDir) {
  const parents = leafDir === undefined ? [] : toPosix(resolve2(leafDir)).split("/").slice(1);
  return mapOverrideGlobs(plugins, (globs) => [
    ...new Set(globs.flatMap((glob) => {
      if (typeof glob !== "string" || isAbsolute2(glob))
        return [glob];
      const own = glob.startsWith(CONFIG_DIR) ? glob.slice(CONFIG_DIR.length).replace(/^\/+/, "") : glob;
      const segments = posix5.normalize(toPosix(own)).split("/");
      const climbs = segments.findIndex((segment) => segment !== "..");
      if (climbs === 0)
        return [own];
      if (climbs === -1 || climbs > parents.length)
        return [];
      return below(segments.slice(climbs), parents.slice(-climbs));
    }))
  ]);
}
var writtenAt = (root, { spec, from }) => `"extends": "${spec}" of ${posix5.relative(resolve2(root), from)}`;
var brokenExtends = (root, unresolved) => unresolved.filter((one) => !one.uninstalled).map((one) => `${writtenAt(root, one)} resolves to nothing, so what it sets is not read: fix the path`);
function warnUninstalled(check, root, unresolved) {
  const said = unresolved.filter((one) => one.uninstalled).map((one) => `warning: pack-effect-ts ${check}: ${writtenAt(root, one)} was not judged, no node_modules above it holds that package: install the dependencies first`);
  for (const line of new Set(said))
    console.error(line);
}
function readChain(path, options) {
  const chain = readLinks(path, options);
  return { ...chain, plugins: resolveLeafOverrides(chain.plugins, dirname2(resolve2(path))) };
}
function readLinks(path, options, seen = new Set) {
  const full = resolve2(path);
  if (seen.has(full)) {
    if (options?.strictExtends === true) {
      throw new Error(`Circular tsconfig extends detected at ${full}`);
    }
    return { specs: [], plugins: undefined, compilerOptions: {}, unresolved: [] };
  }
  const parsed = parseJsonc(readFileSync9(full, "utf8"));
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
  const bundled = options?.packBase === undefined ? [] : Array.isArray(options.packBase) ? options.packBase : [options.packBase];
  for (const spec of specs) {
    const matchedBundled = bundled.find((entry) => entry.specs.includes(spec));
    if (matchedBundled !== undefined) {
      plugins = mergePlugins(plugins, matchedBundled.plugins);
      continue;
    }
    const target = resolveExtends(dirname2(full), spec, full);
    if (target === undefined) {
      if (options?.strictExtends === true) {
        throw new Error(`Unable to resolve tsconfig extends "${spec}" from ${full}`);
      }
      if (owned) {
        const uninstalled = !isPath(spec) && !holdsPackage(dirname2(full), spec);
        unresolved.push({ spec, from: full, uninstalled });
      }
      continue;
    }
    const base = readLinks(target, options, nextSeen);
    all.push(...base.specs);
    unresolved.push(...base.unresolved);
    Object.assign(compilerOptions, base.compilerOptions);
    plugins = mergePlugins(plugins, rebasePluginOverrides(base.plugins, dirname2(target), dirname2(full)));
  }
  Object.assign(compilerOptions, isRecord4(ownOptions) ? ownOptions : {});
  return { specs: all, plugins: mergePlugins(plugins, own), compilerOptions, unresolved };
}

// packs/effect-ts/checks/src/install.ts
var record2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? Object.fromEntries(Object.entries(value)) : {};
function read(root, path) {
  const text = readFileSync10(join17(root, path), "utf8");
  return { path, text, json: record2(parseJsonc(text)) };
}
function manifests(root) {
  if (!existsSync8(join17(root, "package.json")))
    return [];
  const top = read(root, "package.json");
  const declared = top.json["workspaces"];
  const nested = record2(declared)["packages"];
  const globs = Array.isArray(declared) ? declared : Array.isArray(nested) ? nested : [];
  return [top, ...membersOf(root, globs)];
}
function membersOf(root, globs) {
  const patterns = globs.filter((glob) => typeof glob === "string");
  const excluded = patterns.filter((glob) => glob.startsWith("!")).map((glob) => glob.slice(1));
  const members = new Set;
  for (const glob of patterns.filter((glob) => !glob.startsWith("!")))
    for (const match of globSync(`${glob.replace(/\/$/, "")}/package.json`, { cwd: root })) {
      const found = match.replaceAll("\\", "/");
      const dir = found.slice(0, -"/package.json".length);
      if (!found.split("/").includes("node_modules") && !excluded.some((pattern) => matchesGlob(dir, pattern)))
        members.add(found);
    }
  return [...members].sort((a, b) => a < b ? -1 : 1).map((path) => read(root, path));
}
function pnpmMembers(root) {
  const path = join17(root, "pnpm-workspace.yaml");
  if (!existsSync8(path))
    return [];
  const globs = record2(Bun.YAML.parse(readFileSync10(path, "utf8")))["packages"];
  return Array.isArray(globs) ? membersOf(root, globs) : [];
}
var PATCH = /effect-tsgo\s+patch\b([^&;|]*)/;
var RUN_SCRIPT = /(?<![\w-])(?:bun|npm|pnpm|yarn)\s+run\s+(?:-\S+\s+)*([^\s&;|"']+)/g;
function patchScripts(manifest) {
  const scripts = record2(manifest.json["scripts"]);
  const onInstall = new Set(["preinstall", "install", "postinstall", "prepare"]);
  for (const script of onInstall) {
    const command = scripts[script];
    if (typeof command === "string") {
      for (const [, next] of command.matchAll(RUN_SCRIPT))
        if (next !== undefined)
          onInstall.add(next);
    }
  }
  return Object.entries(scripts).flatMap(([script, command]) => {
    if (typeof command !== "string")
      return [];
    const runs = [...command.matchAll(new RegExp(PATCH, "g"))].map((match) => match[1] ?? "");
    return runs.length === 0 ? [] : [{ script, command, runs, onInstall: onInstall.has(script) }];
  });
}
var turnsOn = (args, flag) => new RegExp(`(?<!\\S)--${flag}(?![\\w-])(?![= ]false\\b)`).test(args);
var turnsOff = (args, flag) => new RegExp(`(?<!\\S)(?:--no-${flag}(?![\\w-])|--${flag}[= ]false\\b)`).test(args);
function installed(from, name) {
  for (let dir = from;; dir = dirname3(dir)) {
    const folder = join17(dir, "node_modules", name);
    if (existsSync8(join17(folder, "package.json"))) {
      const { version } = read(folder, "package.json").json;
      return { dir: realpathSync2(folder), version: typeof version === "string" ? version : "" };
    }
    if (dir === dirname3(dir))
      return;
  }
}
function lintScopes(cwd) {
  const vitePlus = installed(cwd, "vite-plus");
  return vitePlus === undefined ? [cwd] : [cwd, vitePlus.dir];
}

// packs/effect-ts/checks/src/vite-lint.ts
import { posix as posix7 } from "path";

// packs/effect-ts/checks/src/repo-scripts.ts
import { posix as posix6 } from "path";
var WORKFLOWS = [".github/workflows/*.{yml,yaml}", ".github/actions/**/action.{yml,yaml}"];
var SKIPPED = [
  "node_modules",
  "dist",
  "vendor",
  "vendors",
  "repos",
  "test",
  "tests",
  "fixtures",
  "*.test"
].map((folder) => `**/${folder}/**`).concat("**/*.{test,spec}.*", "**/*.d.ts");
function toolScripts(root, packages) {
  const folders = packages.flatMap(({ path }) => ["scripts", "tools"].map((folder) => posix6.join(posix6.dirname(path), folder)));
  const globs = folders.map((folder) => `${folder}/**/*.{ts,mts,cts,tsx,js,mjs,cjs,jsx,sh,bash}`);
  return scanFiles(root, globs, SKIPPED);
}

// packs/effect-ts/checks/src/shell.ts
function closing(text, from, open, close) {
  let depth = 1;
  let at = from;
  while (at < text.length) {
    const char = text[at];
    if (char === "\\")
      at += 1;
    else if (char === "'" || char === '"') {
      const end = text.indexOf(char, at + 1);
      if (end !== -1)
        at = end;
    } else if (char === open)
      depth += 1;
    else if (char === close && --depth === 0)
      return at + 1;
    at += 1;
  }
  return text.length;
}
var newlines = (text) => text.split(`
`).length - 1;
function tokenize({ text, line: firstLine }) {
  const tokens = [];
  const heredocs = [];
  let at = 0;
  let line = firstLine;
  let word;
  let wordLine = firstLine;
  let substitutions = [];
  let redirect = "none";
  const append = (part) => {
    if (word === undefined)
      wordLine = line;
    word = (word ?? "") + part;
  };
  const flush = () => {
    if (word === undefined)
      return;
    if (redirect === "none")
      tokens.push({ kind: "word", text: word, line: wordLine, substitutions });
    else if (redirect === "heredoc")
      heredocs.push(word);
    word = undefined;
    substitutions = [];
    redirect = "none";
  };
  const operator = (op) => {
    flush();
    redirect = "none";
    tokens.push({ kind: "operator", text: op, line, substitutions: [] });
    at += op.length;
  };
  const expansion = () => {
    const rest = text.slice(at, at + 2);
    const open = rest === "$(" ? "(" : rest === "${" ? "{" : text[at] === "`" ? "`" : undefined;
    if (open === undefined)
      return false;
    const start = open === "`" ? at + 1 : at + 2;
    const found = open === "`" ? text.indexOf("`", start) : -1;
    const end = open === "`" ? found === -1 ? text.length : found + 1 : closing(text, start, open, open === "(" ? ")" : "}");
    if (open !== "{")
      substitutions.push({ text: text.slice(start, end - 1), line });
    append(text.slice(at, end));
    line += newlines(text.slice(at, end));
    at = end;
    return true;
  };
  while (at < text.length) {
    const char = text[at] ?? "";
    if (char === "\\") {
      if (text[at + 1] === `
`)
        line += 1;
      else
        append(text[at + 1] ?? "");
      at += 2;
    } else if (char === "'") {
      const found = text.indexOf("'", at + 1);
      const end = found === -1 ? text.length : found;
      append(text.slice(at + 1, end));
      line += newlines(text.slice(at, end));
      at = end + 1;
    } else if (char === '"') {
      append("");
      at += 1;
      while (at < text.length && text[at] !== '"') {
        if (text[at] === "\\") {
          append(text[at + 1] ?? "");
          at += 2;
        } else if (!expansion()) {
          append(text[at] ?? "");
          if (text[at] === `
`)
            line += 1;
          at += 1;
        }
      }
      at += 1;
    } else if (expansion()) {} else if (char === "#" && word === undefined) {
      const end = text.indexOf(`
`, at);
      at = end === -1 ? text.length : end;
    } else if (char === `
`) {
      operator(`
`);
      line += 1;
      for (const delimiter of heredocs.splice(0)) {
        while (at < text.length) {
          const found = text.indexOf(`
`, at);
          const end = found === -1 ? text.length : found;
          const body = text.slice(at, end);
          at = Math.min(end + 1, text.length);
          line += 1;
          if (body.trim() === delimiter)
            break;
        }
      }
    } else if (char === " " || char === "\t" || char === "\r") {
      flush();
      at += 1;
    } else if (char === ">" || char === "<" && text[at + 1] !== "(" || char === "&" && text[at + 1] === ">") {
      if (word !== undefined && /^\d+$/.test(word))
        word = undefined;
      flush();
      const op = /^(?:<<<|<<-?|&>>?|<>|>>|>\||[<>]&?)/.exec(text.slice(at, at + 3))?.[0] ?? char;
      redirect = op === "<<" || op === "<<-" ? "heredoc" : "file";
      at += op.length;
    } else if (char === ";") {
      operator(/^;(?:;&?|&)?/.exec(text.slice(at, at + 3))?.[0] ?? char);
    } else if (char === "&" || char === "|") {
      operator(text[at + 1] === char ? char + char : char);
    } else if (char === "(" || char === ")")
      operator(char);
    else {
      append(char);
      at += 1;
    }
  }
  flush();
  return tokens;
}
var INTRODUCERS = new Set([
  "if",
  "then",
  "elif",
  "else",
  "while",
  "until",
  "!",
  "time",
  "fi",
  "esac"
]);
var CASE_ITEM_ENDS = { ";;": true, ";&": true, ";;&": true };
var ARRAY_ASSIGNMENT = /^[A-Za-z_]\w*(?:\[[^\]]*\])?\+?=$/;
function parseShell(source) {
  const tokens = tokenize(source);
  let at = 0;
  let cases = 0;
  function pattern() {
    while (tokens[at]?.text === `
`)
      at += 1;
    if (tokens[at]?.text === "esac")
      return;
    while (at < tokens.length) {
      const token = tokens[at];
      at += 1;
      if (token?.kind === "operator" && token.text === ")")
        return;
    }
  }
  function list(end) {
    const jobs = [];
    let steps = [];
    let operators = [];
    let words = [];
    let substitutions = [];
    let line = 0;
    let defines;
    let closed = false;
    const command = () => {
      if (words.length > 0 && !closed)
        steps.push({ kind: "simple", words, line, substitutions });
      words = [];
      substitutions = [];
      closed = false;
    };
    const job = (background) => {
      command();
      if (steps.length > 0)
        jobs.push({ steps, operators, background });
      steps = [];
      operators = [];
    };
    const group = (until, loop) => {
      command();
      steps.push({ kind: "group", loop, defines, body: list(until) });
      defines = undefined;
      closed = true;
    };
    while (at < tokens.length) {
      const token = tokens[at];
      if (token === undefined)
        break;
      at += 1;
      if (token.kind === "operator") {
        if (token.text === end)
          break;
        if (token.text === "(") {
          if (!closed && ARRAY_ASSIGNMENT.test(words.at(-1) ?? "")) {
            while (at < tokens.length) {
              const element = tokens[at];
              at += 1;
              if (element?.kind === "operator" && element.text === ")")
                break;
              substitutions.push(...element?.substitutions ?? []);
            }
            continue;
          }
          const name = words[0];
          if (words.length === 1 && name !== undefined && tokens[at]?.text === ")" && tokens[at]?.kind === "operator") {
            at += 1;
            words = [];
            defines = name;
          } else
            group(")", false);
        } else if (token.text === "&&" || token.text === "||" || token.text === "|") {
          command();
          if (steps.length > operators.length)
            operators.push(token.text);
        } else if (CASE_ITEM_ENDS[token.text] === true) {
          job(false);
          if (cases > 0)
            pattern();
        } else if (defines === undefined || token.text !== `
`)
          job(token.text === "&");
        continue;
      }
      if (words.length === 0 && !closed) {
        if (token.text === end)
          break;
        if (token.text === "do") {
          group("done", true);
          continue;
        }
        if (token.text === "{") {
          group("}", false);
          continue;
        }
        if (token.text === "case") {
          line = token.line;
          words.push(token.text);
          while (at < tokens.length) {
            const subject = tokens[at];
            at += 1;
            if (subject === undefined || subject.text === "in")
              break;
            if (subject.kind === "operator")
              continue;
            words.push(subject.text);
            substitutions.push(...subject.substitutions);
          }
          command();
          cases += 1;
          pattern();
          continue;
        }
        if (token.text === "esac")
          cases -= 1;
        if (INTRODUCERS.has(token.text))
          continue;
        if (token.text === "function") {
          defines = tokens[at]?.text;
          at += 1;
          if (tokens[at]?.text === "(")
            at += 2;
          continue;
        }
        line = token.line;
      }
      words.push(token.text);
      substitutions.push(...token.substitutions);
    }
    job(false);
    return jobs;
  }
  return list(undefined);
}

// packs/effect-ts/checks/src/vite-lint.ts
var VITE_CONFIGS = ["js", "mjs", "ts", "cjs", "mts", "cts"].map((extension) => `vite.config.${extension}`);
var MODULE_ENDS = ["", ".ts", ".mts", ".cts", ".js", ".mjs", ".cjs", "/index.ts", "/index.js"];
var BEFORE_VP = /^(?:[A-Za-z_]\w*=.*|-.*|\d+[smhd]?|bun|bunx|npx|npm|pnpm|yarn|exec|x|dlx|effect-tsgo|timeout|env|nice|time|nohup|command)$/s;
var SHELL = /^(?:ba|z|da)?sh$/;
function commandsOf(jobs, dir) {
  const found = [];
  let at = dir;
  for (const step of jobs.flatMap((job) => job.steps)) {
    if (step.kind === "group") {
      found.push(...commandsOf(step.body, at));
      continue;
    }
    for (const { text } of step.substitutions)
      found.push(...commandsOf(parseShell({ text, line: 1 }), at));
    const { words } = step;
    if (words[0] === "cd") {
      const to = words[1];
      if (to !== undefined && !/[$~`]|^[-/]/.test(to))
        at = posix7.join(at, to);
      continue;
    }
    const vp = words.findIndex((word) => posix7.basename(word) === "vp");
    if (vp === -1) {
      const script = words.findIndex((word) => /^-[a-z]*c$/.test(word));
      if (script > 0 && SHELL.test(posix7.basename(words[0] ?? "")))
        found.push(...commandsOf(parseShell({ text: words[script + 1] ?? "", line: 1 }), at));
      continue;
    }
    if (!words.slice(0, vp).every((word) => BEFORE_VP.test(word) || BEFORE_VP.test(posix7.basename(word))))
      continue;
    const args = words.slice(vp + 1);
    const tool = args.find((arg) => !arg.startsWith("-"));
    if (tool !== "lint" && tool !== "check" || args.some((arg) => arg === "--help" || arg === "-h"))
      continue;
    if (tool === "check" && args.includes("--no-lint"))
      continue;
    const named = args.findIndex((arg) => arg === "-c" || arg === "--config");
    const config = named === -1 ? args.find((arg) => arg.startsWith("--config="))?.slice("--config=".length) : args[named + 1];
    found.push({
      dir: at,
      tool,
      typeAware: args.includes("--type-aware"),
      typeCheck: args.includes("--type-check"),
      config: config === undefined ? undefined : posix7.join(at, config)
    });
  }
  return found;
}
function workflowRuns(value, dir) {
  if (typeof value !== "object" || value === null)
    return [];
  const step = record2(value);
  const { run } = step;
  const own = step["working-directory"] ?? record2(record2(step["defaults"])["run"])["working-directory"];
  const at = typeof own === "string" && !own.includes("$") ? posix7.join(".", own) : dir;
  if (typeof run === "string")
    return [{ run, dir: at }];
  return Object.values(value).flatMap((item) => workflowRuns(item, at));
}
function toolCommands(path, text, dir, unparsed) {
  if (/\.(?:sh|bash)$/.test(path))
    return commandsOf(parseShell({ text, line: 1 }), dir).map((one) => ({
      ...one,
      line: lineOf(text, Math.max(0, text.indexOf(`vp ${one.tool}`)))
    }));
  let file;
  try {
    file = parseSource(path, text);
  } catch (error) {
    if (!(error instanceof Unavailable))
      throw error;
    if (/(?:^|\/)evals\/files\//.test(path))
      console.error(`pack-effect-ts prepare-patch: leaves out an eval input: ${error.message}`);
    else
      unparsed(path, dir, error.message);
    return [];
  }
  return [...walk(file.program)].flatMap((node) => {
    let jobs;
    const tag = node.type === "TaggedTemplateExpression" ? child(node, "tag") : undefined;
    if (node.type === "ArrayExpression") {
      const words = children(node, "elements").map((element) => {
        const value = element.type === "Literal" ? Reflect.get(element, "value") : undefined;
        return typeof value === "string" ? value : "EXPRESSION";
      });
      jobs = [
        { background: false, steps: [{ kind: "simple", words, line: 1, substitutions: [] }] }
      ];
    } else if (tag !== undefined && (name(tag) ?? name(child(tag, "property"))) === "$") {
      const quasis = children(child(node, "quasi") ?? node, "quasis").map((quasi) => String(record2(Reflect.get(quasi, "value"))["cooked"]));
      jobs = parseShell({ text: quasis.join("EXPRESSION"), line: 1 });
    } else
      return [];
    return commandsOf(jobs, dir).map((one) => ({ ...one, line: lineOf(text, node.start) }));
  });
}
function lintsOf(root, all, unparsed) {
  const scripts = all.flatMap((manifest) => Object.entries(record2(manifest.json["scripts"])).flatMap(([script, command]) => {
    if (typeof command !== "string" || !command.includes("vp"))
      return [];
    const line = lineOf(manifest.text, Math.max(0, manifest.text.indexOf(`"${script}"`)));
    return commandsOf(parseShell({ text: command, line: 1 }), posix7.dirname(manifest.path)).map((one) => ({
      ...one,
      path: manifest.path,
      line,
      by: `script ${script} of ${manifest.path}`
    }));
  }));
  const workflows = scanFiles(root, WORKFLOWS, []).flatMap((path) => {
    const text = readFileSync2(posix7.join(root, path), "utf8");
    if (!/\bvp\b/.test(text))
      return [];
    let parsed;
    try {
      parsed = Bun.YAML.parse(text);
    } catch (error) {
      throw new Unavailable("YAML_INVALID", `${path} is not YAML: ${String(error)}`);
    }
    return workflowRuns(parsed, ".").flatMap(({ run, dir }) => commandsOf(parseShell({ text: run.replace(/\$\{\{[\s\S]*?\}\}/g, "EXPRESSION"), line: 1 }), dir).map((one) => ({
      ...one,
      path,
      line: lineOf(text, Math.max(0, text.indexOf(`vp ${one.tool}`))),
      by: path
    })));
  });
  const tools = toolScripts(root, all).flatMap((path) => {
    const text = readFileSync2(posix7.join(root, path), "utf8");
    if (!/\bvp\b/.test(text))
      return [];
    const dir = posix7.join(".", path.replace(/(?:^|\/)(?:scripts|tools)\/.*$/, ""));
    return toolCommands(path, text, dir, unparsed).map((one) => ({ ...one, path, by: path }));
  });
  return [...scripts, ...workflows, ...tools];
}
var WRAPPING = {
  TSAsExpression: true,
  TSSatisfiesExpression: true,
  TSNonNullExpression: true,
  TSInstantiationExpression: true,
  ParenthesizedExpression: true,
  ChainExpression: true,
  AwaitExpression: true
};
var keyOf2 = (property) => {
  if (Reflect.get(property, "computed") === true)
    return;
  const key = child(property, "key");
  const value = key === undefined ? undefined : Reflect.get(key, "value");
  return typeof value === "string" ? value : name(key);
};
function changed(file, held) {
  const startOf = (node) => node?.type === "MemberExpression" ? startOf(child(node, "object")) : name(node);
  for (const node of walk(file.program)) {
    if (node.type === "AssignmentExpression" && startOf(child(node, "left")) === held)
      return true;
    if (node.type !== "CallExpression")
      continue;
    const callee = child(node, "callee");
    if (callee?.type !== "MemberExpression")
      continue;
    const method = name(child(callee, "property")) ?? "";
    if (/^(?:push|unshift|splice)$/.test(method) && startOf(callee) === held)
      return true;
    if (method === "assign" && name(child(callee, "object")) === "Object" && startOf(children(node, "arguments")[0]) === held)
      return true;
  }
  return false;
}

class Configs {
  root;
  files = new Map;
  resolve;
  constructor(root) {
    this.root = root;
    this.resolve = importResolver(root);
  }
  load(path) {
    if (!this.files.has(path)) {
      const full = posix7.join(this.root, path);
      this.files.set(path, existsSync2(full) && statSync(full).isFile() ? parseSource(path, readFileSync2(full, "utf8")) : undefined);
    }
    return this.files.get(path);
  }
  exported(path) {
    const file = this.load(path);
    const found = file === undefined ? undefined : this.binding(file, "default", new Set);
    return found === undefined || typeof found === "string" ? undefined : found;
  }
  binding(file, wanted, seen) {
    const key = `${file.path}#${wanted}`;
    if (seen.has(key))
      return "unknown";
    seen.add(key);
    for (const statement of children(file.program, "body")) {
      if (statement.type === "ExportDefaultDeclaration" && wanted === "default") {
        const node = child(statement, "declaration");
        return node === undefined ? "unknown" : { node, file };
      }
      const declaration = statement.type === "ExportNamedDeclaration" ? child(statement, "declaration") : statement;
      if (declaration?.type === "VariableDeclaration")
        for (const one of children(declaration, "declarations")) {
          const node = child(one, "init");
          if (name(child(one, "id")) === wanted && node !== undefined)
            return changed(file, wanted) ? "unknown" : { node, file };
        }
      else if (declaration?.type === "FunctionDeclaration" && name(child(declaration, "id")) === wanted)
        return { node: declaration, file };
      if (statement.type !== "ImportDeclaration" && statement.type !== "ExportNamedDeclaration")
        continue;
      const source = child(statement, "source");
      const from = source === undefined ? undefined : Reflect.get(source, "value");
      for (const specifier of children(statement, "specifiers")) {
        const exporting = statement.type === "ExportNamedDeclaration";
        const local = child(specifier, exporting ? "exported" : "local");
        if (name(local) !== wanted)
          continue;
        const imported = specifier.type === "ImportDefaultSpecifier" ? "default" : name(child(specifier, exporting ? "local" : "imported"));
        if (imported === undefined)
          return "unknown";
        if (typeof from !== "string")
          return this.binding(file, imported, seen);
        if (imported === "preset" && from.includes("vite-preset"))
          return "preset";
        const to = this.resolve(file.path, from, false);
        if (to.kind !== "place")
          return "unknown";
        const base = to.path;
        const target = MODULE_ENDS.map((end) => `${base}${end}`).find((one) => this.load(one) !== undefined);
        const module = target === undefined ? undefined : this.load(target);
        return module === undefined ? "unknown" : this.binding(module, imported, seen);
      }
    }
    return "unknown";
  }
  lookup(at, path, seen = new Set) {
    const { node, file } = at;
    if (seen.has(node))
      return "unknown";
    const through = new Set(seen).add(node);
    const into = (inner, rest = path) => inner === undefined ? "unknown" : this.lookup({ node: inner, file }, rest, through);
    if (WRAPPING[node.type] === true)
      return into(child(node, "expression") ?? child(node, "argument"));
    switch (node.type) {
      case "Identifier": {
        const wanted = name(node);
        if (wanted === "undefined")
          return "absent";
        const bound = wanted === undefined ? "unknown" : this.binding(file, wanted, new Set);
        if (bound === "preset")
          return this.preset(undefined, path, through);
        return typeof bound === "string" ? bound : this.lookup(bound, path, through);
      }
      case "ObjectExpression": {
        if (path.length === 0)
          return at;
        for (const property of children(node, "properties").toReversed()) {
          if (property.type === "SpreadElement") {
            const spread = into(child(property, "argument"));
            if (spread !== "absent")
              return spread;
          } else if (keyOf2(property) === path[0])
            return into(child(property, "value"), path.slice(1));
          else if (keyOf2(property) === undefined)
            return "unknown";
        }
        return "absent";
      }
      case "CallExpression": {
        const callee = child(node, "callee");
        const called = name(callee) ?? (callee === undefined ? undefined : name(child(callee, "property")));
        const args = children(node, "arguments");
        if (called === "defineConfig" || called === "defineProject")
          return into(args[0]);
        if (called === "definePreset")
          return this.preset(args[0] === undefined ? undefined : { node: args[0], file }, path, through);
        if (called !== "mergeConfig")
          return "unknown";
        const merged = args.slice(0, 2).toReversed().map((argument) => into(argument)).filter((one) => one !== "absent");
        if (path.at(-1) === "plugins")
          return merged.find((one) => plugins(one) === true) ?? merged.find((one) => plugins(one) === undefined) ?? merged[0] ?? "absent";
        if (path.at(-1) === "extends" && merged.length > 1)
          return "unknown";
        return merged[0] ?? "absent";
      }
      case "ArrowFunctionExpression":
      case "FunctionExpression":
      case "FunctionDeclaration": {
        const body = child(node, "body");
        if (body?.type !== "BlockStatement")
          return into(body);
        const returns = [...ownReturns(body)];
        return returns.length === 1 ? into(child(returns[0] ?? body, "argument")) : "unknown";
      }
      case "MemberExpression": {
        const property = Reflect.get(node, "computed") === true ? undefined : name(child(node, "property"));
        return property === undefined ? "unknown" : into(child(node, "object"), [property, ...path]);
      }
      case "Literal":
        return path.length === 0 ? at : "absent";
      default:
        return path.length === 0 ? at : "unknown";
    }
  }
  preset(options, path, seen) {
    const [head, block, option] = path;
    if (head !== "lint")
      return "absent";
    const given = (wanted) => options === undefined ? "absent" : this.lookup(options, wanted, seen);
    if (block === "plugins") {
      const tsgo = flag(given(["effectTsgo"]));
      if (tsgo !== false)
        return tsgo === true || tsgo === "set" ? "preset" : "unknown";
    }
    if (block === undefined)
      return "preset";
    const own = given(path);
    if (own !== "absent")
      return own;
    return block === "options" && (option === undefined || option === "typeAware" || option === "typeCheck") ? "preset" : "absent";
  }
}
function* ownReturns(node) {
  if (node.type === "ReturnStatement")
    yield node;
  for (const value of Object.values(node))
    for (const item of Array.isArray(value) ? value : [value])
      if (isNode(item) && !/Function/.test(item.type))
        yield* ownReturns(item);
}
function flag(found) {
  if (found === "preset")
    return true;
  if (found === "absent")
    return false;
  if (found === "unknown")
    return;
  const value = found.node.type === "Literal" ? Reflect.get(found.node, "value") : undefined;
  if (typeof value === "boolean")
    return value;
  if (value === null)
    return false;
  return found.node.type === "ObjectExpression" ? "set" : undefined;
}
var OFF = { aware: false, checked: false, plugin: false };
function plugins(found) {
  if (found === "preset")
    return true;
  if (found === "absent")
    return false;
  if (found === "unknown" || found.node.type !== "ArrayExpression")
    return;
  const values = children(found.node, "elements").map((element) => element.type === "Literal" ? Reflect.get(element, "value") : undefined);
  if (values.includes("effecttsgo"))
    return true;
  return values.every((value) => typeof value === "string") ? false : undefined;
}
function readConfig(configs, path) {
  const config = configs.exported(path);
  if (config === undefined)
    return { path, line: 1, settings: "unknown" };
  const block = configs.lookup(config, ["lint"]);
  if (block === "absent" || block === "unknown")
    return { path, line: 1, settings: block === "absent" ? "none" : "unknown" };
  const at = (wanted) => {
    const own = configs.lookup(config, ["lint", ...wanted]);
    if (own !== "absent")
      return own;
    const extended = configs.lookup(config, ["lint", "extends"]);
    if (extended === "absent")
      return "absent";
    if (typeof extended === "string" || extended.node.type !== "ArrayExpression")
      return "unknown";
    for (const element of children(extended.node, "elements").toReversed()) {
      const inherited = configs.lookup({ node: element, file: extended.file }, wanted);
      if (inherited !== "absent")
        return inherited;
    }
    return "absent";
  };
  const boolean = (option) => {
    const value = flag(at(["options", option]));
    return value === "set" ? undefined : value;
  };
  const key = block === "preset" ? undefined : [...walk(config.file.program)].find((node) => node.type === "Property" && keyOf2(node) === "lint");
  return {
    path,
    line: key === undefined ? 1 : lineOf(config.file.text, key.start),
    settings: {
      aware: boolean("typeAware"),
      checked: boolean("typeCheck"),
      plugin: plugins(at(["plugins"]))
    }
  };
}
function readJson(root, path) {
  const full = posix7.join(root, path);
  if (!existsSync2(full))
    return { path, line: 1, settings: "unknown" };
  const json = record2(parseJsonc(readFileSync2(full, "utf8")));
  if (json["extends"] !== undefined)
    return { path, line: 1, settings: "unknown" };
  const options = record2(json["options"]);
  const listed = json["plugins"];
  return {
    path,
    line: 1,
    settings: {
      aware: options["typeAware"] === true,
      checked: options["typeCheck"] === true,
      plugin: Array.isArray(listed) && listed.includes("effecttsgo")
    }
  };
}
function governing(root, configs, dir) {
  for (let at = dir;; at = posix7.dirname(at)) {
    const file = VITE_CONFIGS.map((one) => posix7.join(at, one)).find((one) => existsSync2(posix7.join(root, one)));
    const read = file === undefined ? undefined : readConfig(configs, file);
    if (read !== undefined && read.settings !== "none")
      return read;
    if (at === ".")
      return;
  }
}
function lacking(settings, command) {
  const aware = command.typeAware || settings.aware;
  if (aware === false)
    return "sets no `lint.options.typeAware: true` and calls no definePreset";
  const checked = command.typeCheck || settings.checked;
  return aware === true && checked === false && settings.plugin === false ? "sets typeAware but neither `typeCheck: true` nor the `effecttsgo` plugin" : undefined;
}
var FIX = "Set `lint.options` to `{ typeAware: true, typeCheck: true }` in vite.config.ts, or spread definePreset() of pack-effect-ts/vite-preset.js, also where tsc reports the same diagnostics. A repository that means to lint without them writes --no-tsrs in its install's `effect-tsgo patch`";
function blindLints(root, all, usesEffect) {
  const effect = all.filter(usesEffect).map((manifest) => posix7.dirname(manifest.path));
  if (effect.length === 0)
    return [];
  const declined = (manifest) => patchScripts(manifest).some(({ onInstall, runs }) => onInstall && runs.some((args) => turnsOff(args, "tsrs")));
  if (all[0] !== undefined && declined(all[0]))
    return [];
  const without = new Set(all.filter(declined).map((manifest) => posix7.dirname(manifest.path)));
  const lintsEffect = (dir) => !without.has(dir) && effect.some((one) => dir === "." || one === "." || one === dir || one.startsWith(`${dir}/`) || dir.startsWith(`${one}/`));
  const configs = new Configs(root);
  const found = new Map;
  const report = (path, line, message) => {
    if (!found.has(path))
      found.set(path, { check: "prepare-patch", path, line, message: `${message}. ${FIX}` });
  };
  const unjudged = (path, dir, why) => {
    if (lintsEffect(dir))
      found.set(path, {
        check: "prepare-patch",
        path,
        line: 0,
        message: `${why}: whether its \`vp lint\` runs the Effect diagnostics is not judged`
      });
  };
  for (const lint of lintsOf(root, all, unjudged)) {
    const read = lint.config === undefined ? governing(root, configs, lint.dir) : /\.jsonc?$/.test(lint.config) ? readJson(root, lint.config) : readConfig(configs, lint.config);
    if (!lintsEffect(lint.dir) || read?.settings === "unknown")
      continue;
    const settings = read === undefined || read.settings === "none" ? undefined : read.settings;
    const why = lacking(settings ?? OFF, lint);
    if (why === undefined)
      continue;
    if (read === undefined || settings === undefined)
      report(lint.path, lint.line, `\`vp ${lint.tool}\` (${lint.by}) has no vite.config with a \`lint\` block to read, so it reports no Effect diagnostic and a floating Effect passes`);
    else
      report(read.path, read.line, `\`vp ${lint.tool}\` (${lint.by}) reads ${read.path}, which ${why}: it reports no Effect diagnostic and a floating Effect passes`);
  }
  return [...found.values()];
}

// packs/effect-ts/checks/src/rules/workspace.ts
var DEP_FIELDS = ["dependencies", "devDependencies", "optionalDependencies"];
var lineOfKey = (text, key) => {
  const index = text.split(`
`).findIndex((line) => line.includes(`"${key}"`));
  return index === -1 ? 0 : index + 1;
};
var isWorkspace = (all) => all[0]?.json["workspaces"] !== undefined;
var deps = (manifest) => DEP_FIELDS.flatMap((field) => Object.entries(record2(manifest.json[field])).flatMap(([name, spec]) => typeof spec === "string" ? [{ name, spec }] : []));
var usesEffect = (manifest) => deps(manifest).some(({ name }) => effectFamily(name));
var singleVersion = {
  info: { id: "single-version", rules: ["ENF-9"], summary: "workspace \uC5EC\uB7EC package.json\uC774 \uC4F0\uB294 \uC758\uC874\uC774 `catalog:`\uAC00 \uC544\uB2C8\uAC70\uB098, \uB0B4\uBD80 \uC758\uC874\uC774 `workspace:*`\uAC00 \uC544\uB2D8" },
  run: (_sources, _config, root) => {
    const all = manifests(root);
    if (!isWorkspace(all))
      return [];
    const internal = new Set(all.slice(1).flatMap((manifest) => typeof manifest.json["name"] === "string" ? [manifest.json["name"]] : []));
    const users = new Map;
    for (const manifest of all)
      for (const { name } of deps(manifest))
        users.set(name, (users.get(name) ?? new Set).add(manifest.path));
    return all.flatMap((manifest) => deps(manifest).flatMap(({ name, spec }) => {
      const at = { check: "single-version", path: manifest.path, line: lineOfKey(manifest.text, name) };
      if (internal.has(name))
        return spec === "workspace:*" ? [] : [{ ...at, message: `${name} is a workspace package but is written as "${spec}": write "workspace:*"` }];
      const where = [...users.get(name) ?? []];
      if (where.length < 2 || spec.startsWith("catalog:"))
        return [];
      return [
        {
          ...at,
          message: `${name} is declared in ${where.length} package.json files (${where.join(", ")}) and here as "${spec}": write "catalog:" here and the version once in the root package.json catalog`
        }
      ];
    }));
  },
  examined: (_config, root) => manifests(root).length
};
var effectFamily = (name) => name === "effect" || name.startsWith("@effect/") && name !== "@effect/tsgo";
var TOOLCHAIN = ["typescript", "@effect/tsgo", "vite-plus"];
function catalogEntries(top) {
  const workspaces = record2(top.json["workspaces"]);
  const sources = [record2(top.json["catalog"]), record2(workspaces["catalog"])];
  const named = [record2(top.json["catalogs"]), record2(workspaces["catalogs"])].flatMap((all) => Object.values(all).map(record2));
  const entries = new Map;
  for (const source of [...sources, ...named])
    for (const [name, spec] of Object.entries(source))
      if (typeof spec === "string")
        entries.set(name, [...entries.get(name) ?? [], spec]);
  return entries;
}
var catalogGroups = {
  info: { id: "catalog-groups", rules: ["ENF-9"], summary: "`effect`\uC640 `@effect/*`\uAC00 \uD55C \uBC84\uC804\uC774 \uC544\uB2C8\uAC70\uB098, \uC4F0\uB294 typescript\xB7@effect/tsgo\xB7vite-plus\uAC00 \uB8E8\uD2B8 catalog\uC5D0 \uC5C6\uC74C" },
  run: (_sources, _config, root) => {
    const all = manifests(root);
    const top = all[0];
    if (top === undefined)
      return [];
    const catalog = catalogEntries(top);
    const out = [];
    const versions = [];
    for (const [name, specs] of catalog)
      if (effectFamily(name))
        for (const spec of specs)
          versions.push({ name, spec, path: top.path, line: lineOfKey(top.text, name) });
    for (const manifest of all)
      for (const { name, spec } of deps(manifest))
        if (effectFamily(name) && !spec.startsWith("catalog:") && !spec.startsWith("workspace:"))
          versions.push({ name, spec, path: manifest.path, line: lineOfKey(manifest.text, name) });
    const counts = new Map;
    for (const { spec } of versions)
      counts.set(spec, (counts.get(spec) ?? 0) + 1);
    const reference = versions.find((entry) => entry.name === "effect")?.spec ?? [...counts].sort((a, b) => b[1] - a[1])[0]?.[0];
    for (const entry of versions)
      if (entry.spec !== reference)
        out.push({
          check: "catalog-groups",
          path: entry.path,
          line: entry.line,
          message: entry.name === "@effect/language-service" ? `${entry.name} is deprecated, so remove the package instead of aligning its range: @effect/tsgo replaces it, and the tsconfig plugin of the same name stays` : `${entry.name} is "${entry.spec}" but the Effect packages move together at "${reference ?? ""}": write the same range for effect and every @effect/* package (one catalog entry each)`
        });
    if (isWorkspace(all)) {
      const used = new Map;
      for (const manifest of all)
        for (const { name } of deps(manifest))
          if (!used.has(name))
            used.set(name, manifest.path);
      for (const name of TOOLCHAIN) {
        const user = used.get(name);
        if (user !== undefined && !catalog.has(name))
          out.push({ check: "catalog-groups", path: top.path, line: lineOfKey(top.text, "catalog"), message: `${name} is used by ${user} but is not in the root catalog: add it, so typescript, @effect/tsgo and vite-plus are raised together` });
      }
      for (const manifest of all.slice(1))
        for (const { name, spec } of deps(manifest))
          if (spec.startsWith("catalog:") && !catalog.has(name))
            out.push({ check: "catalog-groups", path: manifest.path, line: lineOfKey(manifest.text, name), message: `${name} is "${spec}" but the root catalog has no ${name}: add it to the catalog in the root package.json` });
    }
    return out;
  },
  examined: (_config, root) => manifests(root).length
};
var HIDDEN_PATCH = new RegExp(`${PATCH.source}\\|\\|\\s*(?:true|exit\\s+0|:)(?![\\w-])`);
var LINT_INTEGRATIONS = [
  { flag: "oxlint", packages: ["oxlint", "oxlint-tsgolint"], off: "oxlint and tsgolint stay unpatched and run no Effect rule" },
  { flag: "tsrs", packages: ["tsrs"], off: "vp lint type-checks on tsrs, which stays unpatched and reports no Effect diagnostic: a floating Effect passes the lint" }
];
var linters = (cwd, packages) => lintScopes(cwd).flatMap((from) => packages.flatMap((name) => {
  const found = installed(from, name);
  return found === undefined ? [] : [`${name}@${found.version}`];
}));
function unpatchedLinters(root, all) {
  const folders = all.map((manifest) => ({ manifest, cwd: realpathSync(join18(root, dirname4(manifest.path))) }));
  const patches = folders.flatMap((folder) => patchScripts(folder.manifest).filter((patch) => patch.onInstall).map(({ script, runs }) => ({ ...folder, script, runs })));
  if (patches.length === 0)
    return [];
  const asked = new Map;
  for (const integration of LINT_INTEGRATIONS) {
    const { flag, packages } = integration;
    if (patches.some(({ manifest, runs }) => manifest === all[0] && runs.some((args) => turnsOff(args, flag))))
      continue;
    const reached = patches.map((patch) => ({ patch, linters: linters(patch.cwd, packages) }));
    const settled = new Set(reached.flatMap((one) => one.patch.runs.some((args) => turnsOn(args, flag) || turnsOff(args, flag)) ? one.linters : []));
    for (const folder of folders) {
      const open = linters(folder.cwd, packages).filter((linter) => !settled.has(linter));
      if (open.length === 0)
        continue;
      const patch = reached.find((one) => one.linters.some((linter) => open.includes(linter)))?.patch;
      const { manifest } = patch ?? folder;
      const entry = asked.get(manifest.path) ?? { manifest, script: patch?.script, left: [] };
      asked.set(manifest.path, entry);
      entry.left.push(integration);
      for (const linter of open)
        settled.add(linter);
    }
  }
  return [...asked.values()].map(({ manifest, script, left }) => {
    const flags = left.map(({ flag }) => `--${flag}`);
    const off = left.map((integration) => integration.off).join("; ");
    return {
      check: "prepare-patch",
      path: manifest.path,
      line: lineOfKey(manifest.text, script ?? "vite-plus"),
      message: script === undefined ? `no \`effect-tsgo patch\` an install runs reaches the linter of this package: it is left without ${flags.join(" and ")}, so ${off}. Add a postinstall here that runs \`effect-tsgo patch ${flags.join(" ")}\`` : `script ${script} runs \`effect-tsgo patch\` without ${flags.join(" and ")}, so ${off}. Add the flag`
    };
  });
}
var preparePatch = {
  info: { id: "prepare-patch", rules: ["ENF-16"], summary: "`effect-tsgo patch`\uC758 \uC2E4\uD328\uB97C `|| true`\uAC00 \uAC00\uB9AC\uAC70\uB098, \uC124\uCE58\uB41C linter\uC758 flag(`--oxlint`, `--tsrs`)\uAC00 \uBE60\uC9C0\uAC70\uB098, `vp lint`\uAC00 Effect \uC9C4\uB2E8 \uC5C6\uC774 \uB3C4\uB294 \uC124\uC815" },
  run: (_sources, _config, root) => {
    const all = manifests(root);
    const hidden = all.flatMap((manifest) => patchScripts(manifest).filter(({ command }) => HIDDEN_PATCH.test(command)).map(({ script }) => ({
      check: "prepare-patch",
      path: manifest.path,
      line: lineOfKey(manifest.text, script),
      message: `script ${script} hides a failed \`effect-tsgo patch\` with \`|| true\`: remove it, an unpatched tsc runs no Effect diagnostics and passes`
    })));
    return [...hidden, ...unpatchedLinters(root, all), ...blindLints(root, all, usesEffect)];
  },
  examined: (_config, root) => manifests(root).length
};
function patchedPackages(cwd, args) {
  const host = `${process.platform}-${process.arch}`;
  const names = [];
  const add = (from, name) => {
    if (installed(from, name) !== undefined)
      names.push(name);
  };
  if (!turnsOff(args, "typescript")) {
    const preferred = /(?<!\S)--typescript-package[= ]+["']?([^\s"']+)/.exec(args)?.[1];
    for (const name of [preferred, "typescript", "@typescript/native"]) {
      const typescript = name === undefined ? undefined : installed(cwd, name);
      if (typescript === undefined || Number.parseInt(typescript.version, 10) < 7)
        continue;
      add(typescript.dir, `@typescript/typescript-${host}`);
      break;
    }
  }
  const oxlint = turnsOn(args, "oxlint");
  const tsrs = turnsOn(args, "tsrs");
  if (!oxlint && !tsrs)
    return names;
  const linux = process.platform === "linux";
  if (linux && record2(record2(process.report.getReport())["header"])["glibcVersionRuntime"] === undefined)
    return names;
  const libc = linux ? "-gnu" : "";
  for (const from of lintScopes(cwd)) {
    const linter = oxlint ? installed(from, "oxlint") : undefined;
    if (linter !== undefined) {
      names.push("oxlint");
      add(linter.dir, `@oxlint/binding-${host}${process.platform === "win32" ? "-msvc" : libc}`);
    }
    const tsgolint = oxlint ? installed(from, "oxlint-tsgolint") : undefined;
    if (tsgolint !== undefined)
      add(tsgolint.dir, `@oxlint-tsgolint/${host}`);
    const compiler = tsrs ? installed(from, "tsrs") : undefined;
    if (compiler !== undefined)
      add(compiler.dir, `@tsrs/${host}${libc}`);
  }
  return names;
}
var patchTrustedDependencies = {
  info: {
    id: "patch-trusted-dependencies",
    rules: ["ENF-16"],
    summary: "`effect-tsgo patch`\uAC00 \uD30C\uC77C\uC744 \uBC14\uAFB8\uB294 \uC124\uCE58\uB41C \uD328\uD0A4\uC9C0\uAC00 \uB8E8\uD2B8 `trustedDependencies`\uC5D0 \uC5C6\uC74C"
  },
  run: (_sources, _config, root) => {
    const bunfig = join18(root, "bunfig.toml");
    if (existsSync2(bunfig) && record2(record2(Bun.TOML.parse(readFileSync2(bunfig, "utf8")))["install"])["globalStore"] === false)
      return [];
    const all = manifests(root);
    const declared = all[0]?.json["trustedDependencies"];
    const trusted = new Set(Array.isArray(declared) ? declared : []);
    return all.flatMap((manifest) => patchScripts(manifest).flatMap(({ script, runs, onInstall }) => {
      if (!onInstall)
        return [];
      const cwd = realpathSync(join18(root, dirname4(manifest.path)));
      const missing = [...new Set(runs.flatMap((args) => patchedPackages(cwd, args)))].filter((name) => !trusted.has(name));
      if (missing.length === 0)
        return [];
      const replaced = declared === undefined ? ". The list replaces bun's default trust list: also name the packages of that list whose install scripts you need (esbuild and the like)" : "";
      return [
        {
          check: "patch-trusted-dependencies",
          path: manifest.path,
          line: lineOfKey(manifest.text, script),
          message: `script ${script} runs \`effect-tsgo patch\`, which rewrites files of ${missing.join(", ")}: add to trustedDependencies in the root package.json, or bun's globalStore shares those files and one worktree's patch changes the tsc of another. Only platforms installed here are named: list the other machines' too${replaced}`
        }
      ];
    }));
  },
  examined: (_config, root) => manifests(root).length
};
var GATE_PLUGINS = `compilerOptions.plugins [{"name":"@effect/language-service","diagnosticSeverity":{${REQUIRED_BLOCKING_DIAGNOSTICS.map((name) => `"${name}":"error"`).join(",")}}}]`;

// packs/effect-ts/checks/src/rules/browser-effect.ts
var BROWSER_SKIPPED_RULES = [
  "effect-run-only-at-entry",
  "env-only-at-entry",
  "silent-drop",
  "no-ambient-time",
  "no-inline-ui",
  "no-sync-fs-outside-try",
  "sql-row-type",
  "numeric-duration",
  "hand-retry"
];
var isBrowserEffect = (path, config) => inScope(path, config.scopes.browserEffect);
var isPlainBrowser = (path, config) => inScope(path, config.scopes.browser) && !isBrowserEffect(path, config);
var isServerBackend = (path, config) => inScope(path, config.scopes.backend) && !inScope(path, config.scopes.browser) && !isBrowserEffect(path, config);
function isDeferredBrowserEffect(path, rule, config, today = isoToday()) {
  if (!isBrowserEffect(path, config))
    return false;
  return config.browserEffectDefer.some((entry) => entry.rule === rule && today <= entry.until && inScope(path, entry.paths));
}
function expiredBrowserEffectDefers(config, today = isoToday()) {
  return config.browserEffectDefer.filter((entry) => today > entry.until);
}
var FUNCTION_NODES = new Set([
  "FunctionDeclaration",
  "FunctionExpression",
  "ArrowFunctionExpression"
]);
var stringLiteralValue = (node) => {
  if (node?.type !== "Literal")
    return;
  const value = Reflect.get(node, "value");
  return typeof value === "string" ? value : undefined;
};
function hasMainThreadPrologue(statements) {
  for (const stmt of statements) {
    if (stmt.type !== "ExpressionStatement")
      break;
    const directive = Reflect.get(stmt, "directive");
    if (directive === "main thread")
      return true;
    const text = stringLiteralValue(child(stmt, "expression"));
    if (text === undefined)
      break;
    if (text === "main thread")
      return true;
  }
  return false;
}
function hasTopLevelMainThreadDirective(file) {
  if (!file.text.includes("main thread"))
    return false;
  return hasMainThreadPrologue(children(file.program, "body"));
}
function isInsideMainThreadFunction(ancestors) {
  for (const node of ancestors) {
    if (!FUNCTION_NODES.has(node.type))
      continue;
    const body = child(node, "body");
    if (body?.type === "BlockStatement" && hasMainThreadPrologue(children(body, "body"))) {
      return true;
    }
  }
  return false;
}
function hasMainThreadDirective(file) {
  if (hasTopLevelMainThreadDirective(file))
    return true;
  if (!file.text.includes("main thread"))
    return false;
  for (const node of walk(file.program)) {
    if (!FUNCTION_NODES.has(node.type))
      continue;
    const body = child(node, "body");
    if (body?.type === "BlockStatement" && hasMainThreadPrologue(children(body, "body"))) {
      return true;
    }
  }
  return false;
}
var importsEffect = (file) => specifiers(file).some(({ value }) => effectFamily(packageOf(value)));
function numericDurationBrowserEffectDeclSkip(file, config) {
  if (!isBrowserEffect(file.path, config))
    return;
  if (importsEffect(file))
    return;
  if (hasTopLevelMainThreadDirective(file))
    return "main-thread";
  if (file.path.endsWith(".tsx"))
    return "pure-tsx";
  if (hasMainThreadDirective(file))
    return "main-thread-fn";
  return;
}

// packs/effect-ts/checks/src/rules/numeric-duration-ast.ts
var DURATION_TO_FNS = new Set([
  "toMillis",
  "toSeconds",
  "toMinutes",
  "toHours",
  "toDays",
  "toWeeks",
  "toMicros",
  "toNanos",
  "toNanosUnsafe",
  "toHrTime"
]);
var DURATION_CTORS = new Set([
  "nanos",
  "micros",
  "millis",
  "seconds",
  "minutes",
  "hours",
  "days",
  "weeks",
  "fromIso",
  "fromInput",
  "fromInputUnsafe"
]);
var DURATION_TRANSFORMS = new Set([
  "times",
  "divide",
  "divideUnsafe",
  "sum",
  "subtract",
  "min",
  "max"
]);
var DURATION_CONSTANTS = new Set(["zero", "infinity", "negativeInfinity"]);
function importedName(node) {
  if (node === undefined)
    return;
  if (node.type === "Literal") {
    const value = Reflect.get(node, "value");
    return typeof value === "string" ? value : undefined;
  }
  return name(node);
}
function durationBindings(file) {
  const namespaces = new Set;
  const toFns = new Set;
  const ctors = new Set;
  const transforms = new Set;
  const constants = new Set;
  const pipeFns = new Set;
  for (const stmt of children(file.program, "body")) {
    if (stmt.type !== "ImportDeclaration")
      continue;
    if (Reflect.get(stmt, "importKind") === "type")
      continue;
    const sourceNode = child(stmt, "source");
    const source = sourceNode?.type === "Literal" ? Reflect.get(sourceNode, "value") : undefined;
    if (source !== "effect" && source !== "effect/Duration" && source !== "effect/Function")
      continue;
    for (const spec of children(stmt, "specifiers")) {
      if (Reflect.get(spec, "importKind") === "type")
        continue;
      const local = name(child(spec, "local"));
      if (local === undefined)
        continue;
      if (spec.type === "ImportNamespaceSpecifier") {
        if (source === "effect/Duration")
          namespaces.add(local);
        continue;
      }
      if (spec.type !== "ImportSpecifier")
        continue;
      const imported = importedName(child(spec, "imported"));
      if (imported === undefined)
        continue;
      if (source === "effect") {
        if (imported === "Duration")
          namespaces.add(local);
        else if (imported === "pipe")
          pipeFns.add(local);
      } else if (source === "effect/Function") {
        if (imported === "pipe")
          pipeFns.add(local);
      } else {
        if (DURATION_TO_FNS.has(imported))
          toFns.add(local);
        else if (DURATION_CTORS.has(imported))
          ctors.add(local);
        else if (DURATION_TRANSFORMS.has(imported))
          transforms.add(local);
        else if (DURATION_CONSTANTS.has(imported))
          constants.add(local);
      }
    }
  }
  return { namespaces, toFns, ctors, transforms, constants, pipeFns };
}
function numberOf(node) {
  const expr = unwrapExpr(node);
  if (expr === undefined)
    return;
  if (expr.type === "Literal") {
    const value = Reflect.get(expr, "value");
    return typeof value === "number" ? value : undefined;
  }
  if (expr.type === "UnaryExpression") {
    const value = numberOf(child(expr, "argument"));
    const operator = Reflect.get(expr, "operator");
    if (value === undefined)
      return;
    return operator === "-" ? -value : operator === "+" ? value : undefined;
  }
  if (expr.type !== "BinaryExpression")
    return;
  const left = numberOf(child(expr, "left"));
  const right = numberOf(child(expr, "right"));
  if (left === undefined || right === undefined)
    return;
  const operator = Reflect.get(expr, "operator");
  if (operator === "*")
    return left * right;
  if (operator === "+")
    return left + right;
  if (operator === "-")
    return left - right;
  if (operator === "/")
    return left / right;
  return operator === "**" ? left ** right : undefined;
}
function unwrapExpr(node) {
  let current = node;
  while (current !== undefined && (current.type === "ParenthesizedExpression" || current.type === "TSAsExpression" || current.type === "TSSatisfiesExpression" || current.type === "TSTypeAssertion" || current.type === "TSNonNullExpression")) {
    current = child(current, "expression");
  }
  return current;
}
function isStringLiteral(node) {
  if (node === undefined)
    return false;
  if (node.type === "Literal")
    return typeof Reflect.get(node, "value") === "string";
  return node.type === "TemplateLiteral" && children(node, "expressions").length === 0;
}
function isDurationMember(callee, bindings, allowedNames, namedLocals) {
  const expr = unwrapExpr(callee);
  if (expr === undefined)
    return false;
  if (expr.type === "Identifier") {
    const id = name(expr);
    return id !== undefined && namedLocals.has(id);
  }
  if (expr.type === "MemberExpression" && Reflect.get(expr, "computed") !== true) {
    const obj = name(child(expr, "object"));
    const prop = name(child(expr, "property"));
    return obj !== undefined && prop !== undefined && bindings.namespaces.has(obj) && allowedNames.has(prop);
  }
  return false;
}
function durationToRef(node, bindings) {
  const expr = unwrapExpr(node);
  if (expr === undefined)
    return;
  if (expr.type === "Identifier") {
    const id = name(expr);
    return id !== undefined && bindings.toFns.has(id) ? id : undefined;
  }
  if (expr.type === "MemberExpression" && Reflect.get(expr, "computed") !== true) {
    const obj = name(child(expr, "object"));
    const prop = name(child(expr, "property"));
    if (obj !== undefined && prop !== undefined && bindings.namespaces.has(obj) && DURATION_TO_FNS.has(prop)) {
      return `${obj}.${prop}`;
    }
  }
  return;
}
function durationCtorInfo(node, bindings) {
  const expr = unwrapExpr(node);
  if (expr === undefined || expr.type !== "CallExpression")
    return;
  if (!isDurationMember(child(expr, "callee"), bindings, DURATION_CTORS, bindings.ctors)) {
    return;
  }
  const args = children(expr, "arguments");
  const constant = args.length > 0 && args.every((arg) => {
    const inner = unwrapExpr(arg);
    return numberOf(inner) !== undefined || isStringLiteral(inner);
  });
  return { constant };
}
function isConstantDurationTransformStep(step, bindings) {
  const expr = unwrapExpr(step);
  if (expr === undefined || expr.type !== "CallExpression")
    return false;
  if (!isDurationMember(child(expr, "callee"), bindings, DURATION_TRANSFORMS, bindings.transforms)) {
    return false;
  }
  const args = children(expr, "arguments");
  return args.length > 0 && args.every((arg) => numberOf(arg) !== undefined || isConstantDurationExpr(arg, bindings));
}
function isConstantDurationExpr(node, bindings) {
  const expr = unwrapExpr(node);
  if (expr === undefined)
    return false;
  if (numberOf(expr) !== undefined || isStringLiteral(expr))
    return true;
  if (expr.type === "Identifier") {
    const id = name(expr);
    return id !== undefined && bindings.constants.has(id);
  }
  if (expr.type === "MemberExpression" && Reflect.get(expr, "computed") !== true) {
    const obj = name(child(expr, "object"));
    const prop = name(child(expr, "property"));
    if (obj !== undefined && prop !== undefined && bindings.namespaces.has(obj) && DURATION_CONSTANTS.has(prop)) {
      return true;
    }
  }
  const ctor = durationCtorInfo(expr, bindings);
  return ctor !== undefined && ctor.constant;
}
function isDynamicDurationCtorExpr(node, bindings) {
  const ctor = durationCtorInfo(node, bindings);
  return ctor !== undefined && !ctor.constant;
}
function matchPipedUnwrap(input, steps, bindings) {
  const lastStep = steps[steps.length - 1];
  const fn = durationToRef(lastStep, bindings);
  if (fn === undefined)
    return;
  const intermediate = steps.slice(0, -1);
  const constant = isConstantDurationExpr(input, bindings) && intermediate.every((step) => isConstantDurationTransformStep(step, bindings));
  const dynamicCtor = intermediate.length === 0 && isDynamicDurationCtorExpr(input, bindings);
  return { fn, input, constant, dynamicCtor };
}
function extractDurationUnwrap(node, bindings) {
  const expr = unwrapExpr(node);
  if (expr === undefined || expr.type !== "CallExpression")
    return;
  const callee = unwrapExpr(child(expr, "callee"));
  const args = children(expr, "arguments");
  const directFn = durationToRef(callee, bindings);
  if (directFn !== undefined && args.length === 1 && args[0] !== undefined) {
    return {
      fn: directFn,
      input: args[0],
      constant: isConstantDurationExpr(args[0], bindings),
      dynamicCtor: isDynamicDurationCtorExpr(args[0], bindings)
    };
  }
  if (callee?.type === "Identifier" && args.length >= 2 && args[0] !== undefined) {
    const pipeName = name(callee);
    if (pipeName !== undefined && bindings.pipeFns.has(pipeName)) {
      return matchPipedUnwrap(args[0], args.slice(1), bindings);
    }
  }
  if (callee?.type === "MemberExpression" && Reflect.get(callee, "computed") !== true && name(child(callee, "property")) === "pipe" && args.length >= 1) {
    const obj = child(callee, "object");
    if (obj !== undefined) {
      return matchPipedUnwrap(obj, args, bindings);
    }
  }
  return;
}

// packs/effect-ts/checks/src/rules/rule.ts
var ownFile = () => null;
var everySource = (_config, _root, sources) => sources.length;
var violation = (check, file, node, message) => ({
  check,
  path: file.path,
  line: lineOf(file.text, node.start),
  message
});
var judged = new WeakMap;
function runRule(rule, sources, config, root, today, hostRoot) {
  if (!("perFile" in rule) || rule.perFile === undefined || !treeHeld())
    return rule.run(sources, config, root, today, hostRoot);
  const settings = JSON.stringify([config, rule.perFile(config, root), today ?? null]);
  let known = judged.get(rule);
  if (known?.settings !== settings)
    judged.set(rule, known = { settings, byFile: new WeakMap });
  const { byFile } = known;
  const fresh = sources.filter((file) => !byFile.has(file));
  if (fresh.length > 0) {
    const found = new Map(fresh.map((file) => [file.path, []]));
    for (const one of rule.run(fresh, config, root, today, hostRoot)) {
      const list = found.get(one.path);
      if (list === undefined)
        throw new Unavailable("INTERNAL", `${rule.info.id} is declared per-file and reports ${one.path}, which it was not asked about`);
      list.push(one);
    }
    for (const file of fresh)
      byFile.set(file, found.get(file.path) ?? []);
  }
  return sources.flatMap((file) => byFile.get(file) ?? []);
}

// packs/effect-ts/checks/src/rules/habits.ts
var backend = (sources, config) => sources.filter((file) => isServerBackend(file.path, config));
var effectTimedTarget = (sources, config, rule, today) => sources.filter((file) => (isServerBackend(file.path, config) || isBrowserEffect(file.path, config)) && !isDeferredBrowserEffect(file.path, rule, config, today));
var EFFECT_MODULE = /^(?:effect(?:\/|$)|@effect\/)/;
var OTHER_SQL = /^(?:postgres|pg|bun:sqlite|slonik|mysql2|@neondatabase\/serverless|@vercel\/postgres)(?:\/|$)/;
var SQL_CLIENT = /(?:^|\.)(?:SqlClient|PgClient|SqliteClient|MysqlClient|MssqlClient|ClickhouseClient|LibsqlClient|D1Client)$/;
var dotted = (node) => {
  if (node === undefined)
    return "";
  if (node.type === "MemberExpression")
    return `${dotted(child(node, "object"))}.${name(child(node, "property")) ?? ""}`;
  if (node.type === "TSQualifiedName")
    return `${dotted(child(node, "left"))}.${name(child(node, "right")) ?? ""}`;
  return name(node) ?? "";
};
var typedClient = (node) => {
  const type = child(child(node, "typeAnnotation") ?? node, "typeAnnotation");
  return type?.type === "TSTypeReference" && SQL_CLIENT.test(dotted(child(type, "typeName")));
};
function clientNames(file) {
  const names = new Set;
  for (const node of walk(file.program)) {
    let id;
    if (node.type === "VariableDeclarator") {
      const init = child(node, "init");
      if (init?.type === "YieldExpression" && SQL_CLIENT.test(dotted(child(init, "argument"))))
        id = child(node, "id");
    } else if (node.type === "Identifier" && typedClient(node))
      id = node;
    else if (node.type === "TSPropertySignature" && typedClient(node))
      id = child(node, "key");
    const bound = name(id);
    if (bound !== undefined)
      names.add(bound);
  }
  return names;
}
function rowTypes(file) {
  if (!file.text.includes("`"))
    return [];
  const tagged = [...walk(file.program)].filter((node) => node.type === "TaggedTemplateExpression" && child(node, "typeArguments") !== undefined);
  if (tagged.length === 0)
    return [];
  const bound = clientNames(file);
  const modules = specifiers(file).map(({ value }) => value);
  const effectFile = modules.some((value) => EFFECT_MODULE.test(value)) && !modules.some((value) => OTHER_SQL.test(value));
  const imported = new Set([...walk(file.program)].flatMap((node) => node.type === "ImportSpecifier" ? [name(child(node, "local"))] : []));
  return tagged.filter((node) => {
    const tag = child(node, "tag");
    const called = tag?.type === "MemberExpression" ? name(child(tag, "property")) : name(tag);
    return called !== undefined && (bound.has(called) || called === "sql" && effectFile && !imported.has(called));
  });
}
var sqlRowType = {
  perFile: ownFile,
  info: {
    id: "sql-row-type",
    rules: ["SCH-2"],
    summary: "\uD589\uC758 \uD0C0\uC785\uC744 \uC801\uAE30\uB9CC \uD558\uACE0 \uD480\uC9C0 \uC54A\uB294 `sql<T>` (config.sqlRowType). backend \uD30C\uC77C\uB9CC \uBCF8\uB2E4"
  },
  run: (sources, config) => backend(sources, config).flatMap((file) => rowTypes(file).map((node) => violation("sql-row-type", file, node, "the row type of this sql template is asserted and never decoded: query through SqlSchema (findAll, findOne, findOneOption, void) with a Schema for Result"))),
  examined: (config, _root, sources) => backend(sources, config).length
};
var TIME_NAME = /(?:[a-z0-9](?:Ms|Millis|Milliseconds|Seconds|Secs|Sec|Minutes|Mins|Hours|Days)|_(?:MS|MILLIS|MILLISECONDS|SECONDS|SECS|SEC|MINUTES|MINS|HOURS|DAYS|ms|millis|milliseconds|seconds|secs|sec|minutes|mins|hours|days))$/;
var POINT_IN_TIME = /(?:At|Since|Until)(?:Ms|Millis|Seconds|Sec)$|_(?:at|AT)_(?:ms|MS|seconds|SECONDS)$|epoch/i;
var TIMED_CALLEES = new Map([
  ["Effect.sleep", ([length]) => length],
  ["Effect.timeout", ([first, second]) => second ?? first],
  ["Schedule.spaced", ([length]) => length],
  ["Schedule.exponential", ([base]) => base]
]);
function ofSchema(node) {
  let current = node;
  while (current !== undefined && (current.type === "CallExpression" || current.type === "MemberExpression"))
    current = child(current, current.type === "CallExpression" ? "callee" : "object");
  return name(current) === "Schema";
}
var PATTERN_CONTAINERS = new Set([
  "ObjectPattern",
  "ArrayPattern",
  "Property",
  "RestElement",
  "AssignmentPattern",
  "TSParameterProperty"
]);
var FUNCTION_NODES2 = new Set([
  "FunctionDeclaration",
  "FunctionExpression",
  "ArrowFunctionExpression",
  "TSDeclareFunction",
  "TSEmptyBodyFunctionExpression"
]);
function isModuleLevelVariableDecl(ancestors) {
  const parent = ancestors[ancestors.length - 1];
  const grandparent = ancestors[ancestors.length - 2];
  const greatGrandparent = ancestors[ancestors.length - 3];
  if (parent?.type !== "VariableDeclaration")
    return false;
  if (grandparent?.type === "Program")
    return true;
  return grandparent?.type === "ExportNamedDeclaration" && greatGrandparent?.type === "Program";
}
function isInsideFunctionParams(node, ancestors) {
  let current = node;
  for (let index = ancestors.length - 1;index >= 0; index--) {
    const ancestor = ancestors[index];
    if (ancestor === undefined)
      break;
    if (PATTERN_CONTAINERS.has(ancestor.type)) {
      current = ancestor;
      continue;
    }
    if (FUNCTION_NODES2.has(ancestor.type)) {
      return children(ancestor, "params").includes(current);
    }
    return false;
  }
  return false;
}
function isRestoredUnwrapDeclaration(node, ancestors) {
  const [kind, id] = declared(node);
  if (kind === undefined || id === undefined || !TIME_NAME.test(id) || POINT_IN_TIME.test(id)) {
    return false;
  }
  if (kind === "class-property")
    return true;
  if (kind === "param-default")
    return isInsideFunctionParams(node, ancestors);
  return kind === "variable" && isModuleLevelVariableDecl(ancestors);
}
function declared(node) {
  if (node.type === "VariableDeclarator")
    return ["variable", name(child(node, "id")), child(node, "init")];
  if (node.type === "AssignmentPattern")
    return ["param-default", name(child(node, "left")), child(node, "right")];
  if (node.type !== "Property" && node.type !== "PropertyDefinition")
    return [undefined, undefined, undefined];
  const key = child(node, "key");
  const literal = key?.type === "Literal" ? Reflect.get(key, "value") : undefined;
  return [
    node.type === "Property" ? "property" : "class-property",
    typeof literal === "string" ? literal : name(key),
    child(node, "value")
  ];
}
var numericDurationTargets = (sources, config, today) => effectTimedTarget(sources, config, "numeric-duration", today);
function findUnwrappedObjectProperties(file, declSkip) {
  const bindings = durationBindings(file);
  if (bindings.namespaces.size === 0 && bindings.toFns.size === 0)
    return [];
  const skipAllDeclarations = declSkip === "main-thread" || declSkip === "pure-tsx";
  if (skipAllDeclarations)
    return [];
  const skipMainThreadFn = declSkip === "main-thread-fn";
  const found = [];
  for (const { node, ancestors } of walkWithAncestors(file.program)) {
    if (node.type !== "Property")
      continue;
    if (skipMainThreadFn && isInsideMainThreadFunction(ancestors))
      continue;
    if (ancestors.some((ancestor) => ancestor.type === "CallExpression" && ofSchema(ancestor)))
      continue;
    const [, key, valueNode] = declared(node);
    if (key === undefined || valueNode === undefined || POINT_IN_TIME.test(key))
      continue;
    const unwrapped = extractDurationUnwrap(valueNode, bindings);
    if (unwrapped === undefined || unwrapped.constant || unwrapped.dynamicCtor)
      continue;
    found.push({ node, key, fn: unwrapped.fn });
  }
  return found;
}
function findNumericDurations(file, declSkip) {
  const bindings = durationBindings(file);
  const hasDurationImport = bindings.namespaces.size > 0 || bindings.toFns.size > 0;
  const skipAllDeclarations = declSkip === "main-thread" || declSkip === "pure-tsx";
  const skipMainThreadFn = declSkip === "main-thread-fn";
  const found = [];
  for (const { node, ancestors } of walkWithAncestors(file.program)) {
    if (node.type === "CallExpression") {
      const callee = calleeName(node) ?? "";
      const length = TIMED_CALLEES.get(callee)?.(children(node, "arguments"));
      const value = numberOf(length);
      if (length !== undefined && value !== undefined && value > 0) {
        found.push({
          kind: "call",
          node: length,
          valueNode: length,
          what: `the number given to ${callee}`,
          name: undefined,
          value,
          callee,
          ancestors
        });
        continue;
      }
      if (hasDurationImport) {
        const unwrapped = extractDurationUnwrap(node, bindings);
        if (unwrapped !== undefined && unwrapped.constant && !ancestors.some((ancestor) => ancestor.type === "CallExpression" && ofSchema(ancestor))) {
          found.push({
            kind: "wrap-unwrap",
            node,
            valueNode: node,
            what: unwrapped.fn,
            name: undefined,
            value: undefined,
            callee: unwrapped.fn,
            ancestors
          });
        }
      }
      continue;
    }
    if (skipAllDeclarations)
      continue;
    if (skipMainThreadFn && isInsideMainThreadFunction(ancestors))
      continue;
    const [kind, id, valueNode] = declared(node);
    if (kind === undefined || id === undefined || valueNode === undefined || !TIME_NAME.test(id) || POINT_IN_TIME.test(id))
      continue;
    if (ancestors.some((ancestor) => ancestor.type === "CallExpression" && ofSchema(ancestor)))
      continue;
    const value = numberOf(valueNode);
    if (value !== undefined && value > 0) {
      found.push({
        kind,
        node,
        valueNode,
        what: id,
        name: id,
        value,
        callee: undefined,
        ancestors
      });
      continue;
    }
    if (hasDurationImport && isRestoredUnwrapDeclaration(node, ancestors)) {
      const unwrapped = extractDurationUnwrap(valueNode, bindings);
      if (unwrapped !== undefined && !unwrapped.constant && !unwrapped.dynamicCtor) {
        found.push({
          kind: "restored-unwrap",
          node,
          valueNode,
          what: id,
          name: id,
          value: undefined,
          callee: unwrapped.fn,
          ancestors
        });
      }
    }
  }
  return found;
}
var numericDuration = {
  perFile: ownFile,
  info: {
    id: "numeric-duration",
    rules: ["SCHED-10"],
    summary: "`\u2026Ms`\xB7`\u2026_SECONDS` \uAC19\uC740 \uC774\uB984\uC758 \uC22B\uC790, `Effect.sleep` \uB4F1\uC5D0 \uBC14\uB85C \uC801\uC740 \uC22B\uC790, \uC0C1\uC218 `Duration` \uC989\uC2DC \uB798\uD551-\uD574\uC81C \uBC0F \uC0C1\uC218\xB7\uAE30\uBCF8\uAC12 \uC7AC\uC800\uC7A5 (config.numericDuration). backend\xB7browserEffect \uD30C\uC77C\uC744 \uBCF8\uB2E4"
  },
  run: (sources, config, _root, today) => numericDurationTargets(sources, config, today).flatMap((file) => findNumericDurations(file, numericDurationBrowserEffectDeclSkip(file, config)).map(({ kind, node, what }) => violation("numeric-duration", file, node, kind === "wrap-unwrap" ? `${what} wraps a constant Duration only to unwrap it back to a number: store the Duration value and call Duration.toMillis only where an external API takes a number` : kind === "restored-unwrap" ? `${what} unwraps a Duration back into a number constant or default: keep the Duration value and call Duration.toMillis only where an external API takes a number` : `${what} is a length of time written as a number: store a Duration (\`Duration.seconds(30)\`), and call Duration.toMillis only where an external API takes a number`))),
  examined: (config, _root, sources, today) => numericDurationTargets(sources, config, today).length
};
var ATTEMPTS = /(?:^(?:attempts?|tries|retry|retries)|[a-z0-9](?:Attempts?|Tries|Retry|Retries))(?:Count|No|Number|Index)?$/;
var LOOPS = new Set([
  "ForStatement",
  "WhileStatement",
  "DoWhileStatement",
  "ForOfStatement",
  "ForInStatement"
]);
var FUNCTIONS = new Set([
  "FunctionDeclaration",
  "FunctionExpression",
  "ArrowFunctionExpression"
]);
var lastName = (node) => node?.type === "MemberExpression" ? name(child(node, "property")) : name(node);
function counters(loop) {
  const each = loop.type === "ForOfStatement" || loop.type === "ForInStatement";
  const head = each ? [child(loop, "left")] : [child(loop, "init"), child(loop, "test"), child(loop, "update")];
  const nodes = head.flatMap((part) => part === undefined ? [] : [...walk(part)]);
  const body = child(loop, "body");
  const counted = each || body === undefined ? [] : [...walk(body)].flatMap((node) => {
    if (node.type === "UpdateExpression")
      return [lastName(child(node, "argument"))];
    const operator = node.type === "AssignmentExpression" ? Reflect.get(node, "operator") : undefined;
    return operator === "+=" || operator === "-=" ? [lastName(child(node, "left"))] : [];
  });
  return [...nodes.map((node) => name(node)), ...counted].filter((one) => one !== undefined);
}
function yields(node) {
  const pending = [node];
  for (let next = pending.pop();next !== undefined; next = pending.pop()) {
    if (next.type === "YieldExpression" && Reflect.get(next, "delegate") === true)
      return true;
    if (FUNCTIONS.has(next.type))
      continue;
    for (const value of Object.values(next))
      for (const one of Array.isArray(value) ? value : [value])
        if (isNode(one))
          pending.push(one);
  }
  return false;
}
function handRetries(file) {
  if (!file.text.includes("yield*"))
    return [];
  return [...walk(file.program)].filter((node) => {
    if (!LOOPS.has(node.type) || !counters(node).some((counter) => ATTEMPTS.test(counter)))
      return false;
    const body = child(node, "body");
    return body !== undefined && yields(body);
  });
}
var handRetry = {
  perFile: ownFile,
  info: {
    id: "hand-retry",
    rules: ["SCHED-3"],
    summary: "\uD69F\uC218(`attempt`\xB7`tries`\xB7`retries`)\uB97C \uC190\uC73C\uB85C \uC138\uBA70 Effect\uB97C \uB418\uD480\uC774\uD558\uB294 \uBC18\uBCF5\uBB38 (config.handRetry). backend\xB7browserEffect \uD30C\uC77C\uC744 \uBCF8\uB2E4"
  },
  run: (sources, config, _root, today) => effectTimedTarget(sources, config, "hand-retry", today).flatMap((file) => handRetries(file).map((node) => violation("hand-retry", file, node, "this loop counts attempts around an effect: Effect.retry or Effect.retryOrElse with a Schedule (`Effect.retry({ times, while })`)"))),
  examined: (config, _root, sources, today) => effectTimedTarget(sources, config, "hand-retry", today).length
};
var HABIT_CHECKS = [
  [sqlRowType, "sqlRowType"],
  [numericDuration, "numericDuration"],
  [handRetry, "handRetry"]
];

// packs/effect-ts/checks/src/fix-numeric-duration-plan.ts
var UNIT_MS = {
  millis: 1,
  seconds: 1000,
  minutes: 60000,
  hours: 3600000,
  days: 86400000
};
var TO_UNIT_FN = {
  millis: "toMillis",
  seconds: "toSeconds",
  minutes: "toMinutes",
  hours: "toHours",
  days: "toDays"
};
var UNIT_ORDER = ["days", "hours", "minutes", "seconds", "millis"];
var UNIT_SUFFIXES = [
  [
    /(?:[a-z0-9](?:Ms|Millis|Milliseconds)|_(?:MS|MILLIS|MILLISECONDS|ms|millis|milliseconds))$/,
    "millis"
  ],
  [/(?:[a-z0-9](?:Seconds|Secs|Sec)|_(?:SECONDS|SECS|SEC|seconds|secs|sec))$/, "seconds"],
  [/(?:[a-z0-9](?:Minutes|Mins)|_(?:MINUTES|MINS|minutes|mins))$/, "minutes"],
  [/(?:[a-z0-9]Hours|_(?:HOURS|hours))$/, "hours"],
  [/(?:[a-z0-9]Days|_(?:DAYS|days))$/, "days"]
];
function unitFromName(identifier) {
  for (const [pattern, unit] of UNIT_SUFFIXES) {
    if (pattern.test(identifier))
      return unit;
  }
  return;
}
function formatDurationCall(value, unit, durationIdent) {
  const totalMs = value * UNIT_MS[unit];
  if (Number.isSafeInteger(totalMs) && totalMs > 0) {
    for (const candidate of UNIT_ORDER) {
      const divisor = UNIT_MS[candidate];
      if (totalMs % divisor === 0) {
        return `${durationIdent}.${candidate}(${totalMs / divisor})`;
      }
    }
  }
  return `${durationIdent}.${unit}(${value})`;
}
function hasExplicitTypeAnnotation(finding) {
  if (finding.kind !== "variable")
    return false;
  const id = child(finding.node, "id");
  return id !== undefined && child(id, "typeAnnotation") !== undefined;
}
var VALUE_TS_WRAPPERS = new Set([
  "TSAsExpression",
  "TSSatisfiesExpression",
  "TSNonNullExpression",
  "TSTypeAssertion",
  "TSInstantiationExpression"
]);
var SKIP_TYPE_CONTAINERS = new Set([
  "TSTypeAnnotation",
  "TSTypeParameterDeclaration",
  "TSTypeParameterInstantiation",
  "TSTypeAliasDeclaration",
  "TSInterfaceDeclaration",
  "TSDeclareFunction",
  "TSTypeLiteral",
  "TSTypeReference",
  "TSQualifiedName"
]);
var TRANSPARENT_WRAPPERS = new Set([
  "ParenthesizedExpression",
  "TSAsExpression",
  "TSSatisfiesExpression",
  "TSTypeAssertion",
  "TSNonNullExpression"
]);
function wouldLandInRestoredUnwrapTarget(node, ancestors) {
  let expr = node;
  let index = ancestors.length - 1;
  while (index >= 0) {
    const ancestor = ancestors[index];
    if (ancestor === undefined || !TRANSPARENT_WRAPPERS.has(ancestor.type))
      break;
    expr = ancestor;
    index--;
  }
  const holder = ancestors[index];
  if (holder === undefined)
    return false;
  const holderAncestors = ancestors.slice(0, index);
  if (!isRestoredUnwrapDeclaration(holder, holderAncestors))
    return false;
  if (holder.type === "VariableDeclarator")
    return child(holder, "init") === expr;
  if (holder.type === "PropertyDefinition")
    return child(holder, "value") === expr;
  if (holder.type === "AssignmentPattern")
    return child(holder, "right") === expr;
  return false;
}
function isInTypeContext(ancestors, node) {
  let current = node;
  for (let index = ancestors.length - 1;index >= 0; index--) {
    const ancestor = ancestors[index];
    if (ancestor === undefined)
      continue;
    if (SKIP_TYPE_CONTAINERS.has(ancestor.type))
      return true;
    if (ancestor.type.startsWith("TS")) {
      if (VALUE_TS_WRAPPERS.has(ancestor.type) && child(ancestor, "expression") === current) {
        current = ancestor;
        continue;
      }
      if (ancestor.type === "TSEnumMember" && child(ancestor, "initializer") === current) {
        current = ancestor;
        continue;
      }
      return true;
    }
    current = ancestor;
  }
  return false;
}
function isValueReference(parent, grandparent, node) {
  if (parent === undefined)
    return false;
  if (parent.type === "VariableDeclarator" && child(parent, "id") === node)
    return false;
  if (parent.type === "MemberExpression" && child(parent, "property") === node && Reflect.get(parent, "computed") !== true) {
    return false;
  }
  if (parent.type === "Property") {
    const computed = Reflect.get(parent, "computed") === true;
    const shorthand = Reflect.get(parent, "shorthand") === true;
    if (grandparent?.type === "ObjectPattern")
      return false;
    if (!computed && child(parent, "key") === node)
      return false;
    if (shorthand && child(parent, "value") === node)
      return true;
  }
  if ((parent.type === "PropertyDefinition" || parent.type === "MethodDefinition") && child(parent, "key") === node && Reflect.get(parent, "computed") !== true) {
    return false;
  }
  if ((parent.type === "FunctionDeclaration" || parent.type === "FunctionExpression" || parent.type === "ClassDeclaration" || parent.type === "ClassExpression") && child(parent, "id") === node) {
    return false;
  }
  if (parent.type === "ImportSpecifier" || parent.type === "ImportDefaultSpecifier" || parent.type === "ImportNamespaceSpecifier" || parent.type === "ExportSpecifier" || parent.type === "LabeledStatement" || parent.type === "BreakStatement" || parent.type === "ContinueStatement" || parent.type === "MetaProperty") {
    return false;
  }
  return true;
}
function analyzeTopLevelConst(file, ident, unit, durationIdent) {
  let exported = false;
  let usedInTypeQuery = false;
  let mutated = false;
  let wouldCreateRestoredUnwrap = false;
  const uses = [];
  for (const { node, ancestors } of walkWithAncestors(file.program)) {
    if (node.type === "ExportSpecifier") {
      if (name(child(node, "local")) === ident)
        exported = true;
      continue;
    }
    if (node.type === "ExportDefaultDeclaration") {
      const decl = child(node, "declaration");
      if (decl?.type === "Identifier" && name(decl) === ident)
        exported = true;
      continue;
    }
    if (node.type === "TSTypeQuery") {
      const exprName = child(node, "exprName");
      if (exprName?.type === "Identifier" && name(exprName) === ident)
        usedInTypeQuery = true;
      continue;
    }
    if (node.type !== "Identifier" || name(node) !== ident)
      continue;
    const parent = ancestors[ancestors.length - 1];
    const grandparent = ancestors[ancestors.length - 2];
    if (parent?.type === "TSTypeQuery" && child(parent, "exprName") === node) {
      usedInTypeQuery = true;
      continue;
    }
    if (isInTypeContext(ancestors, node))
      continue;
    if (!isValueReference(parent, grandparent, node))
      continue;
    if (parent?.type === "AssignmentExpression" && child(parent, "left") === node || parent?.type === "UpdateExpression") {
      mutated = true;
      continue;
    }
    if (parent?.type === "Property" && Reflect.get(parent, "shorthand") === true && grandparent?.type === "ObjectExpression") {
      uses.push({ kind: "shorthand-prop", node, container: parent });
      continue;
    }
    if (parent?.type === "CallExpression") {
      const callee = calleeName(parent) ?? "";
      const args = children(parent, "arguments");
      if (unit === "millis" && TIMED_CALLEES.get(callee)?.(args) === node) {
        uses.push({ kind: "timed-arg", node, container: parent });
        continue;
      }
      if (callee === `${durationIdent}.${unit}` && args.length === 1 && args[0] === node) {
        uses.push({ kind: "same-unit-duration-ctor", node, container: parent });
        continue;
      }
    }
    if (wouldLandInRestoredUnwrapTarget(node, ancestors)) {
      wouldCreateRestoredUnwrap = true;
    }
    uses.push({ kind: "value", node });
  }
  return { exported, usedInTypeQuery, mutated, wouldCreateRestoredUnwrap, uses };
}
function isTopLevelConst(finding) {
  if (finding.kind !== "variable")
    return false;
  const parent = finding.ancestors[finding.ancestors.length - 1];
  const grandparent = finding.ancestors[finding.ancestors.length - 2];
  return parent?.type === "VariableDeclaration" && Reflect.get(parent, "kind") === "const" && grandparent?.type === "Program";
}
function planFileFix(file, findings, options = {}) {
  if (findings.length === 0) {
    return { path: file.path, rewrites: 0, skipped: [], changed: false, text: file.text };
  }
  if (options.canImportEffect === false) {
    const reason = options.skipReason ?? "no-effect-dependency";
    return {
      path: file.path,
      rewrites: 0,
      skipped: findings.map((finding) => ({
        line: lineOf(file.text, finding.node.start),
        what: finding.what,
        reason
      })),
      changed: false,
      text: file.text
    };
  }
  const bindingCounts = countAllBindings(file);
  const importPlan = planDurationImport(file, bindingCounts);
  const durationIdent = importPlan.ident;
  const edits = [];
  const skipped = [];
  let rewrites = 0;
  for (const finding of findings) {
    if (finding.kind === "call" && finding.value !== undefined) {
      edits.push({
        start: finding.valueNode.start,
        end: finding.valueNode.end,
        replacement: formatDurationCall(finding.value, "millis", durationIdent)
      });
      rewrites++;
      continue;
    }
    if (finding.kind === "wrap-unwrap") {
      skipped.push({
        line: lineOf(file.text, finding.node.start),
        what: finding.what,
        reason: "wrapped-numeric-duration"
      });
      continue;
    }
    if (finding.kind === "restored-unwrap") {
      skipped.push({
        line: lineOf(file.text, finding.node.start),
        what: finding.what,
        reason: "restored-duration-unwrap"
      });
      continue;
    }
    const ident = finding.name;
    const unit = ident === undefined ? undefined : unitFromName(ident);
    if (ident === undefined || unit === undefined || finding.value === undefined) {
      skipped.push({
        line: lineOf(file.text, finding.node.start),
        what: finding.what,
        reason: "unknown-unit"
      });
      continue;
    }
    if (isTopLevelConst(finding) && !hasExplicitTypeAnnotation(finding) && (bindingCounts.get(ident) ?? 0) === 1) {
      const analysis = analyzeTopLevelConst(file, ident, unit, durationIdent);
      const hasDurationUse = analysis.uses.some((use) => use.kind === "timed-arg" || use.kind === "same-unit-duration-ctor");
      if (hasDurationUse && !analysis.exported && !analysis.usedInTypeQuery && !analysis.mutated && !analysis.wouldCreateRestoredUnwrap) {
        edits.push({
          start: finding.valueNode.start,
          end: finding.valueNode.end,
          replacement: formatDurationCall(finding.value, unit, durationIdent)
        });
        for (const use of analysis.uses) {
          if (use.kind === "timed-arg")
            continue;
          if (use.kind === "same-unit-duration-ctor" && use.container !== undefined) {
            edits.push({ start: use.container.start, end: use.container.end, replacement: ident });
          } else if (use.kind === "shorthand-prop" && use.container !== undefined) {
            edits.push({
              start: use.container.start,
              end: use.container.end,
              replacement: `${ident}: ${durationIdent}.${TO_UNIT_FN[unit]}(${ident})`
            });
          } else {
            edits.push({
              start: use.node.start,
              end: use.node.end,
              replacement: `${durationIdent}.${TO_UNIT_FN[unit]}(${ident})`
            });
          }
        }
        rewrites++;
        continue;
      }
    }
    skipped.push({
      line: lineOf(file.text, finding.node.start),
      what: finding.what,
      reason: "needs-duration-refactor"
    });
  }
  if (rewrites === 0) {
    return { path: file.path, rewrites: 0, skipped, changed: false, text: file.text };
  }
  if (importPlan.edit !== undefined)
    edits.push(importPlan.edit);
  const ordered = [...edits].sort((a, b) => b.start - a.start || b.end - a.end);
  for (let index = 1;index < ordered.length; index++) {
    const newer = ordered[index - 1];
    const older = ordered[index];
    if (newer !== undefined && older !== undefined && older.end > newer.start) {
      throw new Unavailable("OVERLAPPING_EDITS", `${file.path}: overlapping edits at ${older.start}..${older.end} and ${newer.start}..${newer.end}`);
    }
  }
  let text = file.text;
  for (const edit of ordered) {
    text = text.slice(0, edit.start) + edit.replacement + text.slice(edit.end);
  }
  const verified = parseSync2(file.path, text, { preserveParens: false });
  const parseError = verified.errors[0];
  if (parseError !== undefined) {
    throw new Unavailable("FIX_PARSE_FAILED", `${file.path}: rewritten source failed to parse: ${parseError.message}`);
  }
  return { path: file.path, rewrites, skipped, changed: text !== file.text, text };
}

// packs/effect-ts/checks/src/rules/layers.ts
import { posix as posix8 } from "path";
var BARREL_FILE = /^index(?:\.(?:[mc]?[jt]sx?))?$/;
function moduleRoot(path, boundaries) {
  if (boundaries.length === 0)
    return;
  const parts = path.split("/");
  for (const pattern of boundaries) {
    const glob = globOf(pattern);
    for (let len = 1;len < parts.length; len++) {
      const prefix = parts.slice(0, len).join("/");
      if (glob.match(prefix))
        return prefix;
    }
  }
  return;
}
var layerOfPath = (layers, path) => layers.find((layer) => inScope(path, layer.paths));
var admitsImport = (layers, path, specifier) => {
  if (layers.length === 0)
    return true;
  const own = layerOfPath(layers, path);
  if (own === undefined || own.empty)
    return false;
  const name = externalName(specifier);
  const listed = (globs) => globs.some((glob) => globOf(glob).match(name));
  return (own.externals.allow === undefined || listed(own.externals.allow)) && !listed(own.externals.deny);
};
var inOneUnit = (layers, a, b) => {
  const own = layerOfPath(layers, a);
  if (own === undefined || own.empty || own !== layerOfPath(layers, b))
    return false;
  return !(own.isolated || own.barrelOnly) || isolationUnit(own, a) === isolationUnit(own, b);
};
function layerOfPackage(layers, specifier) {
  let best;
  for (const layer of layers)
    for (const entry of layer.packages)
      if ((specifier === entry || specifier.startsWith(`${entry}/`)) && entry.length > (best?.length ?? -1))
        best = { layer, length: entry.length };
  return best?.layer;
}
function barrelDir(layer, path) {
  const glob = layer.paths.find((candidate) => globOf(candidate).match(path));
  if (glob === undefined)
    return;
  const segments = glob.split("/");
  if (segments.at(-1) !== "**")
    return posix8.dirname(path);
  const prefixGlob = segments.slice(0, -1).join("/");
  if (prefixGlob === "")
    return ".";
  const parts = path.split("/");
  for (let length = 1;length < parts.length; length++) {
    const prefix = parts.slice(0, length).join("/");
    if (globOf(prefixGlob).match(prefix))
      return prefix;
  }
  return;
}
function isBarrelTarget(layer, targetPath) {
  const dir = barrelDir(layer, targetPath);
  if (dir === undefined)
    return false;
  const rel = dir === "." ? targetPath : posix8.relative(dir, targetPath);
  return !rel.includes("/") && BARREL_FILE.test(rel);
}
function expectedBarrelHint(target, targetPath, value) {
  if (targetPath === undefined) {
    const entry = target.packages.find((pkg) => value === pkg || value.startsWith(`${pkg}/`));
    return entry ?? packageOf(value);
  }
  const dir = barrelDir(target, targetPath);
  return dir === undefined || dir === "." ? "index.ts" : `${dir}/index.ts`;
}
var layerImports = {
  info: {
    id: "layer-imports",
    rules: ["ENF-4", "ARC-1", "ARC-14"],
    summary: "\uB808\uC774\uC5B4\uAC00 \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC740 \uB808\uC774\uC5B4\xB7\uC678\uBD80 \uBAA8\uB4C8 import, \uACC4\uCE35 \uBBF8\uC18C\uC18D \uC18C\uC2A4 \uD30C\uC77C, isolated \uB2E8\uC704 \uAC04 import, barrelOnly \uB0B4\uBD80 \uACBD\uB85C import, moduleBoundary \uD6A1\uB2E8 \uC0C1\uB300 import, \uC790\uAE30 \uD328\uD0A4\uC9C0 \uC774\uB984 import"
  },
  run: (sources, config, root) => {
    const layers = config.layers;
    const boundaries = config.moduleBoundary ?? [];
    const forbidSelfPackage = config.forbidSelfPackageImport ?? false;
    const packageNames = new Map;
    if (layers.length === 0)
      return [];
    const resolve = importResolver(root);
    const placed = new Map;
    const layerAt = (path) => {
      if (!placed.has(path))
        placed.set(path, layerOfPath(layers, path));
      return placed.get(path);
    };
    return sources.flatMap((file) => {
      const own = layerAt(file.path);
      if (own === undefined)
        return [
          {
            check: "layer-imports",
            path: file.path,
            line: 1,
            message: `${file.path} belongs to no layer: add it to a layer's paths in .agent-packs.yaml (layers/declared-in-config)`
          }
        ];
      if (own.empty)
        return [
          {
            check: "layer-imports",
            path: file.path,
            line: 1,
            message: `${file.path} is in layer ${own.name}, which holds no source file: move the code out of ${own.paths.join(", ")}, or take the app out of that layer in .agent-packs.yaml once it gains the part`
          }
        ];
      const srcModule = moduleRoot(file.path, boundaries);
      return specifiers(file).flatMap(({ node, value, typeOnly }) => {
        if (typeOnly && own.allowTypeImports)
          return [];
        const at = { check: "layer-imports", path: file.path, line: lineOf(file.text, node.start) };
        let target;
        let targetPath;
        const to = resolve(file.path, value, typeOnly);
        if (to.kind === "nowhere")
          return [{ ...at, message: `${own.name} imports ${value}: ${to.why}, so its layer is not judged: fix the path or the "imports" (layers/declared-in-config)` }];
        const specifier = to.kind === "package" ? to.specifier : value;
        if (to.kind === "place") {
          const resolvedOnDisk = to.file;
          let resolved = to.path;
          if (srcModule !== undefined && isCodeTarget(resolvedOnDisk, resolved) && resolved !== srcModule && !resolved.startsWith(`${srcModule}/`)) {
            return [
              {
                ...at,
                message: `${own.name} imports ${value} (${resolved}): ${value.startsWith(".") ? "relative import" : "import"} crosses module boundary ${srcModule}; import through its package entry instead (layers/declared-in-config)`
              }
            ];
          }
          target = layerAt(resolved);
          if (target === undefined && resolvedOnDisk === undefined && !/\.[a-z0-9]+$/i.test(posix8.basename(resolved))) {
            const barrelCandidate = `${resolved}/index.ts`;
            const barrelLayer = layerAt(barrelCandidate);
            if (barrelLayer !== undefined) {
              resolved = barrelCandidate;
              target = barrelLayer;
            }
          }
          if (target === undefined) {
            return isCodeTarget(resolvedOnDisk, resolved) ? [{ ...at, message: `${own.name} imports ${value} (${resolved}), which belongs to no layer: add it to a layer's paths in .agent-packs.yaml (layers/declared-in-config)` }] : [];
          }
          targetPath = resolved;
        } else {
          if (forbidSelfPackage) {
            const ownPkg = packageNameOf(root, file.path, packageNames);
            if (ownPkg !== undefined && packageOf(specifier) === ownPkg) {
              const instead = resolve(file.path, "#/_", false).kind === "place" ? "`#/\u2026`" : "a relative import";
              return [
                {
                  ...at,
                  message: `${own.name} imports ${value}: file inside package ${ownPkg} may not import its own package by name; use ${instead} instead (layers/declared-in-config)`
                }
              ];
            }
          }
          target = layerOfPackage(layers, specifier);
        }
        if (target !== undefined) {
          if (target.name === own.name) {
            const same = targetPath === undefined ? packageOf(specifier) === packageNameOf(root, file.path, packageNames) : isolationUnit(own, targetPath) === isolationUnit(own, file.path);
            if (same)
              return [];
            if (own.isolated)
              return [{ ...at, message: `${own.name} is isolated: ${file.path} imports ${value}, another unit of ${own.name}; units of ${own.name} may not import each other` }];
            if (own.barrelOnly) {
              const allowed = targetPath === undefined ? target.packages.includes(specifier) : isBarrelTarget(target, targetPath);
              if (!allowed)
                return [
                  {
                    ...at,
                    message: `${own.name} imports ${value} (${target.name}): ${target.name} is barrelOnly; import through the unit's public barrel (${expectedBarrelHint(target, targetPath, value)}) instead (ARC-14)`
                  }
                ];
            }
            return [];
          }
          if (!own.mayImport.includes(target.name)) {
            const allowed = own.mayImport.length === 0 ? "no other layer" : own.mayImport.join(", ");
            return [{ ...at, message: `${own.name} imports ${value} (${target.name}): ${own.name} may import ${allowed}` }];
          }
          if (target.barrelOnly) {
            const allowed = targetPath === undefined ? target.packages.includes(specifier) : isBarrelTarget(target, targetPath);
            if (!allowed)
              return [
                {
                  ...at,
                  message: `${own.name} imports ${value} (${target.name}): ${target.name} is barrelOnly; import through the unit's public barrel (${expectedBarrelHint(target, targetPath, value)}) instead (ARC-14)`
                }
              ];
          }
          return [];
        }
        const name = externalName(specifier);
        const allowedBy = own.externals.allow;
        if (allowedBy !== undefined && !allowedBy.some((glob) => globOf(glob).match(name)))
          return [{ ...at, message: `${own.name} imports ${value}: ${own.name} may import only ${allowedBy.join(", ")} from outside` }];
        if (own.externals.deny.some((glob) => globOf(glob).match(name)))
          return [{ ...at, message: `${own.name} imports ${value}: ${own.name} reaches outside only through ports` }];
        return [];
      });
    });
  },
  examined: (config, _root, sources) => config.layers.length === 0 ? 0 : sources.length
};

// packs/effect-ts/checks/src/fix-numeric-duration.ts
function canImportEffectInFile(root, file, config, manifestCache) {
  if (config.layers.length > 0 && !admitsImport(config.layers, file.path, "effect")) {
    return { ok: false, reason: "layer-forbids-effect" };
  }
  if (specifiers(file).some(({ value, typeOnly, names }) => packageOf(value) === "effect" && !typeOnly && (names === undefined || names.some((entry) => !entry.typeOnly)))) {
    return { ok: true };
  }
  const resolvedRoot = resolve3(root);
  for (let dir = dirname5(join19(resolvedRoot, file.path));; dir = dirname5(dir)) {
    const pkgPath = join19(dir, "package.json");
    if (existsSync2(pkgPath)) {
      let json = manifestCache.get(pkgPath);
      if (json === undefined) {
        try {
          json = record2(parseJsonc(readFileSync2(pkgPath, "utf8")));
        } catch (error) {
          const rel = relative6(resolvedRoot, pkgPath).replaceAll("\\", "/");
          throw new Unavailable("MANIFEST_UNREADABLE", `${rel} cannot be parsed: ${error instanceof Error ? error.message : String(error)}`);
        }
        manifestCache.set(pkgPath, json);
      }
      const deps = record2(json["dependencies"]);
      const peers = record2(json["peerDependencies"]);
      if (typeof deps["effect"] === "string" || typeof peers["effect"] === "string") {
        return { ok: true };
      }
      const isRoot = resolve3(dir) === resolvedRoot;
      const hasWorkspaces = json["workspaces"] !== undefined;
      if (isRoot && !hasWorkspaces) {
        const devDeps = record2(json["devDependencies"]);
        if (typeof devDeps["effect"] === "string")
          return { ok: true };
      }
      return { ok: false, reason: "no-effect-dependency" };
    }
    if (resolve3(dir) === resolvedRoot || dir === dirname5(dir))
      break;
  }
  return { ok: false, reason: "no-effect-dependency" };
}
function loadFixConfig(root) {
  const entry = readPackEntry(root, "effect-ts");
  const parsed = CONFIG_SCHEMA.safeParse(entry.config ?? {});
  if (!parsed.success) {
    const why = parsed.error.issues.map((issue) => `config${issue.path.length === 0 ? "" : `/${issue.path.join("/")}`} ${issue.message}`).join("; ");
    throw new Unavailable("CONFIG_INVALID", `packs.effect-ts.config: ${why}`);
  }
  return parsed.data;
}
function normalizeFilterPath(root, raw) {
  const full = resolve3(root, raw);
  const rel = relative6(root, full).replaceAll("\\", "/");
  if (rel === "..")
    throw new Unavailable("PATH_OUTSIDE_ROOT", `${raw} is outside ${root}`);
  if (rel.startsWith("../"))
    throw new Unavailable("PATH_OUTSIDE_ROOT", `${raw} is outside ${root}`);
  return rel === "." ? "" : rel.replace(/\/+$/, "");
}
function fixNumericDuration(rootInput, options) {
  const root = resolve3(rootInput);
  const config = loadFixConfig(root);
  const rawPaths = options.paths ?? [];
  const filters = [];
  let includeAll = rawPaths.length === 0;
  for (const raw of rawPaths) {
    const normalized = normalizeFilterPath(root, raw);
    const targetPath = normalized === "" ? root : join19(root, normalized);
    if (statSync(targetPath, { throwIfNoEntry: false }) === undefined) {
      throw new Unavailable("PATH_NOT_FOUND", `${raw} does not exist under ${root}`);
    }
    if (normalized === "")
      includeAll = true;
    else
      filters.push(normalized);
  }
  const sources = loadSources(root, config.roots, config.exclude);
  const targets = numericDurationTargets(sources, config, options.today).filter((file) => includeAll || filters.some((filter) => file.path === filter || file.path.startsWith(`${filter}/`)));
  const manifestCache = new Map;
  const skipped = [];
  const unwrappedObjectProperties = [];
  const files = [];
  let rewrites = 0;
  for (const file of targets) {
    const declSkip = numericDurationBrowserEffectDeclSkip(file, config);
    for (const item of findUnwrappedObjectProperties(file, declSkip)) {
      unwrappedObjectProperties.push({
        path: file.path,
        line: lineOf(file.text, item.node.start),
        key: item.key,
        fn: item.fn
      });
    }
    const findings = findNumericDurations(file, declSkip);
    if (findings.length === 0)
      continue;
    const eligibility = canImportEffectInFile(root, file, config, manifestCache);
    const plan = planFileFix(file, findings, {
      canImportEffect: eligibility.ok,
      ...eligibility.reason === undefined ? {} : { skipReason: eligibility.reason }
    });
    for (const item of plan.skipped)
      skipped.push({ path: file.path, ...item });
    if (!plan.changed)
      continue;
    if (options.write) {
      writeFileSync4(join19(root, file.path), plan.text, "utf8");
    }
    rewrites += plan.rewrites;
    files.push({ path: file.path, rewrites: plan.rewrites, written: options.write });
  }
  return {
    root,
    write: options.write,
    examined: targets.length,
    filesChanged: files.length,
    rewrites,
    skipped,
    unwrappedObjectProperties,
    files
  };
}
var USAGE2 = "usage: pack-effect-ts fix numeric-duration [--root DIR] [--write] [--json] [<path>...]";
function parseFixArgs(argv) {
  let root = process.cwd();
  let write = false;
  let json = false;
  let help = false;
  const positional = [];
  for (let at = 0;at < argv.length; at++) {
    const arg = argv[at] ?? "";
    if (arg === "--help" || arg === "-h") {
      help = true;
    } else if (arg === "--write") {
      write = true;
    } else if (arg === "--json") {
      json = true;
    } else if (arg === "--root") {
      const value = argv[++at];
      if (value === undefined)
        throw new Unavailable("USAGE", `--root needs a value. ${USAGE2}`);
      root = value;
    } else if (arg.startsWith("--root=")) {
      root = arg.slice("--root=".length);
    } else if (arg.startsWith("-")) {
      throw new Unavailable("USAGE", `${arg} is not an option. ${USAGE2}`);
    } else {
      positional.push(arg);
    }
  }
  const [rule, ...paths] = positional;
  return { rule, root, write, json, help, paths };
}
function runFixCommand(argv, version) {
  let jsonMode = argv.includes("--json");
  const meta = { tool: "pack-effect-ts", toolVersion: version, command: "fix numeric-duration" };
  try {
    const parsed = parseFixArgs(argv);
    jsonMode = parsed.json;
    if (parsed.help || parsed.rule === undefined) {
      if (parsed.help) {
        console.log(USAGE2);
        return 0;
      }
      throw new Unavailable("USAGE", USAGE2);
    }
    if (parsed.rule !== "numeric-duration") {
      throw new Unavailable("UNKNOWN_FIX_RULE", `unknown fix rule "${parsed.rule}": supported rules: numeric-duration. ${USAGE2}`);
    }
    const result = fixNumericDuration(parsed.root, {
      write: parsed.write,
      paths: parsed.paths
    });
    if (parsed.json) {
      console.log(envelope(meta, true, { data: result }));
      return 0;
    }
    for (const file of result.files) {
      console.log(`${file.written ? "wrote" : "would-write"} ${file.path} (${file.rewrites} rewrite(s))`);
    }
    for (const item of result.skipped) {
      console.error(`skipped ${item.path}:${item.line} ${item.what} (${item.reason})`);
    }
    for (const item of result.unwrappedObjectProperties) {
      console.error(`object-prop-unwrap ${item.path}:${item.line} ${item.key} (${item.fn})`);
    }
    const verb = result.write ? "wrote" : "would write";
    const extra = [
      result.skipped.length === 0 ? undefined : `${result.skipped.length} remaining`,
      result.unwrappedObjectProperties.length === 0 ? undefined : `${result.unwrappedObjectProperties.length} object-prop-unwrap(s)`
    ].filter((part) => part !== undefined);
    console.error(`pack-effect-ts fix numeric-duration: ${result.examined} examined, ${result.rewrites} rewrite(s) across ${result.filesChanged} file(s) (${verb})${extra.length === 0 ? "" : `, ${extra.join(", ")}`}`);
    return 0;
  } catch (error) {
    const code = error instanceof Unavailable ? error.code : "INTERNAL";
    const message = error instanceof Error ? error.message : String(error);
    if (jsonMode) {
      console.log(envelope(meta, false, { error: { code, message } }));
    } else {
      console.error(`pack-effect-ts fix: ${code}: ${message}`);
    }
    return 2;
  }
}

// packs/effect-ts/checks/src/pack.ts
import { join as join36, posix as posix18 } from "path";

// packs/effect-ts/checks/src/rules/internal-lint.ts
var INTERNAL_LINT_RULES = [];
var INTERNAL_LINT_NON_BASELINABLE = [];
var INTERNAL_LINT_PROBES = [];

// packs/effect-ts/checks/src/rules/language-service.ts
import { dirname as dirname7, join as join22, posix as posix11, resolve as resolve5 } from "path";

// packs/effect-ts/checks/src/effect-tsgo-rules.ts
import { existsSync as existsSync9, readFileSync as readFileSync11, statSync as statSync4 } from "fs";
import { dirname as dirname6, join as join20, resolve as resolve4 } from "path";
import { fileURLToPath } from "url";
var VALID_EFFECT_SEVERITIES = {
  error: "error",
  warning: "warning",
  suggestion: "suggestion",
  message: "message",
  off: "off"
};
var field2 = (value, key) => typeof value === "object" && value !== null && key in value ? Reflect.get(value, key) : undefined;
var isRecord5 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isFile2 = (filePath) => existsSync9(filePath) && statSync4(filePath).isFile();
function toEffectTsgoRuleName(diagnosticKey) {
  const kebab = diagnosticKey.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2").toLowerCase();
  return `effecttsgo/${kebab}`;
}
function parseEffectSeverity(diagnosticKey, severity) {
  if (typeof severity === "string") {
    const parsed = VALID_EFFECT_SEVERITIES[severity];
    if (parsed !== undefined)
      return parsed;
  }
  throw new Error(`tsconfig diagnosticSeverity.${diagnosticKey} has unsupported severity ${JSON.stringify(severity)}`);
}
function resolveEffectTsgoSchemaPath(fromFile) {
  const files = [
    ...fromFile !== undefined ? [resolve4(fromFile)] : [],
    join20(process.cwd(), "package.json"),
    fileURLToPath(import.meta.url)
  ];
  for (const file of files) {
    const tsgo = installed(dirname6(file), "@effect/tsgo");
    const schemaPath = tsgo === undefined ? undefined : join20(tsgo.dir, "schema.json");
    if (schemaPath !== undefined && isFile2(schemaPath))
      return schemaPath;
  }
  throw new Error("Unable to resolve @effect/tsgo/schema.json; install @effect/tsgo to use effectTsgo");
}
function loadEffectTsgoSchemaDefaults(fromFile) {
  const schemaPath = resolveEffectTsgoSchemaPath(fromFile);
  const parsed = parseJsonc(readFileSync11(schemaPath, "utf8"));
  const props = field2(field2(field2(parsed, "definitions"), "effectLanguageServicePluginDiagnosticSeverityDefinition"), "properties");
  if (!isRecord5(props) || Object.keys(props).length === 0) {
    throw new Error(`@effect/tsgo/schema.json at ${schemaPath} is missing diagnosticSeverity default definitions`);
  }
  const defaults = {};
  for (const [diagnosticKey, spec] of Object.entries(props)) {
    defaults[toEffectTsgoRuleName(diagnosticKey)] = parseEffectSeverity(diagnosticKey, field2(spec, "default"));
  }
  return defaults;
}

// packs/effect-ts/checks/src/rules/typecheck.ts
import { join as join21, posix as posix10 } from "path";

// packs/effect-ts/checks/src/typecheck-commands.ts
import { posix as posix9 } from "path";
var UNKNOWN = "\x00";
var NOTHING = { direct: [], parallel: [], checks: false, projects: [] };
var TSC_PATH = /(?:^|\/)(?:\.bin\/tsc|typescript\/(?:bin|lib)\/tsc(?:\.js)?)$/;
var NO_CHECK_FLAG = /^(?:-v|-h|--(?:version|help|all|init|showConfig|listFilesOnly))$/;
var QUIET = {
  echo: true,
  printf: true,
  grep: true,
  egrep: true,
  rg: true,
  sed: true,
  awk: true,
  test: true,
  "[": true,
  "[[": true,
  which: true,
  type: true,
  hash: true,
  ls: true,
  rm: true,
  cp: true,
  mv: true,
  cat: true,
  ln: true,
  chmod: true,
  mkdir: true,
  touch: true,
  for: true,
  case: true,
  select: true,
  git: true,
  trap: true,
  find: true
};
var WRAPPERS = {
  env: true,
  sudo: true,
  command: true,
  exec: true,
  nohup: true,
  nice: true,
  stdbuf: true,
  setsid: true,
  timeout: true,
  "cross-env": true
};
var RUNNERS = { bunx: true, npx: true, pnpx: true };
var PACKAGE_MANAGERS = { bun: true, npm: true, pnpm: true, yarn: true };
var SHELLS = { sh: true, bash: true, zsh: true, dash: true };
var VALUE_FLAGS = {
  "-p": true,
  "--package": true,
  "--registry": true,
  "--cwd": true,
  "--dir": true,
  "-C": true,
  "--prefix": true,
  "--filter": true,
  "-F": true,
  "--env-file": true,
  "--preload": true,
  "-r": true,
  "--import": true,
  "--require": true,
  "-u": true,
  "-n": true,
  "-k": true,
  "--conditions": true,
  "--config": true
};
var XARGS_VALUE_FLAGS = {
  "-P": true,
  "-n": true,
  "-I": true,
  "-L": true,
  "-d": true,
  "-s": true,
  "-a": true,
  "-E": true,
  "--max-procs": true,
  "--max-args": true
};
var CONCURRENTLY_VALUE_FLAGS = {
  "-n": true,
  "--names": true,
  "-c": true,
  "--prefix-colors": true,
  "-p": true,
  "--prefix": true,
  "-m": true,
  "--max-processes": true,
  "-s": true,
  "--success": true
};
var ASSIGNMENT = /^([A-Za-z_]\w*)=([\s\S]*)$/;
var VARIABLE = /^\$\{?([A-Za-z_]\w*)\}?$/;
var programOf = (word) => word.slice(word.lastIndexOf("/") + 1);
var UNREADABLE = /[$*?{}\0]/;
var DIRECTORY_FLAGS = ["--cwd", "--dir", "-C", "--prefix"];
var into = (cwd, to) => cwd === UNKNOWN || UNREADABLE.test(to) || to.startsWith("/") ? UNKNOWN : posix9.join(cwd, to);
function projectNames(args) {
  const build = args.some((arg) => arg === "-b" || arg === "--build");
  const named = build ? args.filter((arg) => !arg.startsWith("-")) : args.flatMap((arg, at) => {
    if (arg === "-p" || arg === "--project")
      return [args[at + 1] ?? ""];
    const [, joined] = /^(?:-p|--project)=(.+)$/.exec(arg) ?? [];
    return joined === undefined ? [] : [joined];
  });
  if (build && named.length === 0)
    return ["tsconfig.json"];
  return named.filter((path) => path !== "" && !UNREADABLE.test(path));
}
var checksNothing = (args) => args.some((arg) => NO_CHECK_FLAG.test(arg));
var starts = (words, args, line, cwd) => ({
  ...NOTHING,
  checks: true,
  projects: projectNames(args).map((path) => ({ path, cwd, command: words.join(" "), line }))
});
function splitFlags(words, values = VALUE_FLAGS) {
  let at = 0;
  while (at < words.length) {
    const word = words[at] ?? "";
    if (word === "--")
      return { flags: words.slice(0, at), rest: words.slice(at + 1) };
    if (!word.startsWith("-") || word === "-")
      break;
    at += values[word] === true ? 2 : 1;
  }
  return { flags: words.slice(0, at), rest: words.slice(at) };
}
var flagValues = (flags, names) => flags.flatMap((flag, at) => {
  const long = names.find((name) => flag.startsWith(`${name}=`));
  if (long !== undefined)
    return [flag.slice(long.length + 1)];
  const next = flags[at + 1];
  return names.includes(flag) && next !== undefined ? [next] : [];
});
var merge2 = (scans) => ({
  direct: scans.flatMap((scan) => scan.direct),
  parallel: scans.flatMap((scan) => scan.parallel),
  checks: scans.some((scan) => scan.checks),
  projects: scans.flatMap((scan) => scan.projects)
});

class TypecheckCommands {
  packages;
  checking = new Set;
  constructor(packages) {
    this.packages = packages;
    for (let before = -1;before !== this.checking.size; ) {
      before = this.checking.size;
      for (const owner of packages)
        for (const [script, command] of Object.entries(owner.scripts))
          if (this.script(command, 0, owner).checks)
            this.checking.add(`${owner.path}#${script}`);
    }
  }
  get scriptNames() {
    return new Set([...this.checking].map((entry) => entry.slice(entry.indexOf("#") + 1)));
  }
  script(text, line, owner) {
    return this.source({ text, line }, { variables: new Map, functions: new Set, owner, cwd: "." });
  }
  words(words, line) {
    return this.command(words, line, {
      variables: new Map,
      functions: new Set,
      owner: undefined,
      cwd: "."
    });
  }
  source(source, shell) {
    return this.jobs(parseShell(source), shell, false);
  }
  jobs(jobs, shell, loop) {
    const scans = [];
    let running = 0;
    for (const [index, job] of jobs.entries()) {
      const line = lineOf2(job);
      if (isWait(job))
        running = 0;
      const scan = merge2(job.steps.map((step) => this.step(step, shell, loop)));
      const next = jobs[index + 1];
      const waited = next !== undefined && isWait(next);
      const fans = scan.checks && (job.background && loop && !waited || running > 0);
      if (scan.checks && job.background)
        running += 1;
      scans.push(fans ? { ...scan, parallel: [...scan.parallel, line] } : scan);
    }
    return merge2(scans);
  }
  step(step, shell, loop) {
    if (step.kind === "simple")
      return merge2([
        ...step.substitutions.map((source) => this.source(source, shell)),
        this.command(step.words, step.line, shell)
      ]);
    if (step.defines === undefined)
      return this.apart(shell, () => this.jobs(step.body, shell, loop || step.loop));
    const scan = this.apart(shell, () => this.jobs(step.body, shell, false));
    if (scan.checks)
      shell.functions.add(step.defines);
    return { ...scan, checks: false };
  }
  apart(shell, read) {
    const { cwd } = shell;
    const scan = read();
    shell.cwd = cwd;
    return scan;
  }
  command(all, line, shell) {
    const first = all.findIndex((word) => !ASSIGNMENT.test(word));
    if (first === -1 || all[0] === "export" || all[0] === "readonly" || all[0] === "local" || all[0] === "declare") {
      for (const word of all) {
        const [, name, value] = ASSIGNMENT.exec(word) ?? [];
        if (name !== undefined && value !== undefined)
          shell.variables.set(name, value);
      }
      return NOTHING;
    }
    const [head = "", ...args] = all.slice(first);
    const variable = shell.variables.get(VARIABLE.exec(head)?.[1] ?? "");
    if (variable !== undefined) {
      const words = variable.split(/\s+/).filter((word) => word !== "");
      return VARIABLE.test(words[0] ?? "") ? NOTHING : this.command([...words, ...args], line, shell);
    }
    if (shell.functions.has(head))
      return { ...NOTHING, checks: true };
    if (head === "cd") {
      shell.cwd = into(shell.cwd, args.find((arg) => !arg.startsWith("-")) ?? "$HOME");
      return NOTHING;
    }
    const program = programOf(head);
    if (program === "tsc" || TSC_PATH.test(head))
      return checksNothing(args) ? NOTHING : { ...starts([head, ...args], args, line, shell.cwd), direct: [line] };
    if (/^@effect\/tsgo(?:@.*)?$/.test(head) || program === "effect-tsgo") {
      const [tool = "", ...given] = splitFlags(args).rest;
      return /^(?:tsc|tsrs)(?:@.*)?$|^diagnostics$/.test(tool) && !checksNothing(given) ? starts([head, ...args], given, line, shell.cwd) : NOTHING;
    }
    if (program === "tsgo")
      return checksNothing(args) ? NOTHING : starts([head, ...args], args, line, shell.cwd);
    if (QUIET[program] === true)
      return NOTHING;
    if (RUNNERS[program] === true)
      return this.command(splitFlags(args).rest, line, shell);
    if (PACKAGE_MANAGERS[program] === true)
      return this.packageManager(program, args, line, shell);
    if (WRAPPERS[program] === true) {
      const { flags, rest } = splitFlags(args, program === "command" ? {} : VALUE_FLAGS);
      if (program === "command" && flags.some((flag) => /^-p*[vV]/.test(flag)))
        return NOTHING;
      return this.command(program === "timeout" ? rest.slice(1) : rest, line, shell);
    }
    if (program === "node")
      return this.command(splitFlags(args).rest, line, shell);
    if (SHELLS[program] === true) {
      const at = args.findIndex((arg) => /^-[a-z]*c$/.test(arg));
      return at === -1 ? NOTHING : this.apart(shell, () => this.source({ text: args[at + 1] ?? "", line }, shell));
    }
    if (program === "eval")
      return this.source({ text: args.join(" "), line }, shell);
    if (program === "xargs") {
      const { flags, rest } = splitFlags(args, XARGS_VALUE_FLAGS);
      const processes = flagValues(flags, ["-P", "--max-procs"])[0] ?? flags.map((flag) => /^-P(.+)$/.exec(flag)?.[1]).find((value) => value !== undefined) ?? "1";
      return several(this.command(rest, line, shell), processes !== "1", line);
    }
    if (program === "parallel")
      return several(this.command(splitFlags(args, { "-j": true, "--jobs": true }).rest, line, shell), true, line);
    if (program === "concurrently") {
      const scans = splitFlags(args, CONCURRENTLY_VALUE_FLAGS).rest.map((text) => this.source({ text, line }, shell));
      return several(merge2(scans), scans.filter((scan) => scan.checks).length > 1, line);
    }
    const nested = args.findIndex((arg, at) => (arg === "tsc" || TSC_PATH.test(arg)) && args[at + 1]?.startsWith("-") === true || arg === "effect-tsgo" || RUNNERS[arg] === true || SHELLS[arg] === true && /^-[a-z]*c$/.test(args[at + 1] ?? ""));
    return nested === -1 ? NOTHING : this.command(args.slice(nested), line, shell);
  }
  packageManager(manager, args, line, shell) {
    const before = splitFlags(args);
    const [verb = "", ...others] = before.rest;
    const started = (flags, words) => this.apart(shell, () => {
      const [to] = flagValues(flags, DIRECTORY_FLAGS);
      if (to !== undefined)
        shell.cwd = into(shell.cwd, to);
      if (flags.some((flag) => /^(?:--filter|-F|--workspaces)(?:=|$)/.test(flag)))
        shell.cwd = UNKNOWN;
      return this.command(words, line, shell);
    });
    if (verb === "x" || verb === "exec" || verb === "dlx") {
      const inner = splitFlags(others);
      return started([...before.flags, ...inner.flags], inner.rest);
    }
    const runs = verb === "run" || verb === "run-script";
    const after = runs ? splitFlags(others) : { flags: [], rest: before.rest };
    const flags = [...before.flags, ...after.flags];
    const [script = "", ...rest] = after.rest;
    const filters = flagValues(flags, ["--filter", "-F"]);
    const everywhere = flags.includes("--workspaces");
    const parallel = flags.includes("--parallel");
    const across = everywhere || filters.length > 0;
    if (manager === "bun" && !runs && !across && !parallel && /^(?:build|test)$/.test(script))
      return NOTHING;
    const names = parallel ? after.rest.filter((word) => !word.startsWith("-")) : [script];
    const elsewhere = flags.some((flag) => /^(?:--cwd|--dir|-C|--prefix)(?:=|$)/.test(flag));
    const among = this.packages.filter((one) => {
      if (everywhere)
        return one !== this.packages[0];
      if (filters.length > 0)
        return filters.some((filter) => selects(filter, one));
      return elsewhere || shell.owner === undefined || one === shell.owner;
    });
    const named = (one) => Object.keys(one.scripts).filter((name) => names.some((pattern) => new Bun.Glob(pattern).match(name)));
    const checking = (one) => named(one).filter((name) => this.checking.has(`${one.path}#${name}`));
    const [root] = this.packages;
    const here = !across && !elsewhere && shell.owner === undefined && root !== undefined && named(root).length ? [root] : among;
    if ((script === "tsc" || TSC_PATH.test(script)) && !here.some((one) => Object.hasOwn(one.scripts, script)))
      return started(flags, [script, ...rest]);
    const counts = here.map((one) => checking(one).length);
    const atOnce = across ? counts.reduce((sum, count) => sum + count, 0) : Math.max(0, ...counts);
    const fans = (across || parallel) && !flags.includes("--sequential") && atOnce > 1;
    return several({ ...NOTHING, checks: among.some((one) => checking(one).length > 0) }, fans, line);
  }
}
var several = (scan, fans, line) => scan.checks && fans ? { ...scan, parallel: [...scan.parallel, line] } : scan;
function selects(filter, one) {
  if (!filter.startsWith("./"))
    return one.name !== undefined && (filter === "*" || new Bun.Glob(filter).match(one.name));
  return new Bun.Glob(filter.slice(2).replace(/\/$/, "")).match(one.path.slice(0, -"/package.json".length));
}
var isWait = (job) => job.steps.some((step) => step.kind === "simple" && step.words[0] === "wait");
function lineOf2(job) {
  const step = job.steps[0];
  if (step === undefined)
    return 0;
  if (step.kind === "simple")
    return step.line;
  const inner = step.body[0];
  return inner === undefined ? 0 : lineOf2(inner);
}

// packs/effect-ts/checks/src/typecheck-scripts.ts
var SPAWNS = {
  spawn: "async",
  execFile: "async",
  exec: "async",
  execa: "async",
  fork: "async",
  execaCommand: "async",
  spawnSync: "sync",
  execFileSync: "sync",
  execSync: "sync",
  execaSync: "sync",
  execaCommandSync: "sync"
};
var SHELL_TEXT = {
  exec: true,
  execSync: true,
  execaCommand: true,
  execaCommandSync: true
};
var REPEATS = { map: true, flatMap: true, forEach: true };
var FUNCTIONS2 = {
  ArrowFunctionExpression: true,
  FunctionExpression: true,
  FunctionDeclaration: true
};
var LOOPS2 = {
  ForStatement: true,
  ForOfStatement: true,
  ForInStatement: true,
  WhileStatement: true,
  DoWhileStatement: true
};
var TRANSPARENT = {
  AwaitExpression: true,
  TSAsExpression: true,
  TSSatisfiesExpression: true,
  TSNonNullExpression: true,
  TSTypeAssertion: true
};
var FLAG = /^--?[A-Za-z][\w-]*(?:=\S*)?$/;
var calledName = (call) => {
  const callee = child(call, "callee");
  return name(callee?.type === "MemberExpression" ? child(callee, "property") : callee);
};

class ToolScript {
  file;
  shell;
  named = new Map;
  commands = new Map;
  direct = [];
  projects = [];
  checking = new Map;
  constructor(file, shell) {
    this.file = file;
    this.shell = shell;
    for (const node of walk(file.program)) {
      const id = name(child(node, "id"));
      const value = node.type === "VariableDeclarator" ? child(node, "init") : node.type === "FunctionDeclaration" ? child(node, "body") : undefined;
      if (id !== undefined && value !== undefined && !this.named.has(id))
        this.named.set(id, value);
    }
    this.collect();
  }
  scan() {
    return {
      direct: this.direct,
      parallel: this.parallel(),
      checks: this.reaches(this.file.program),
      projects: this.projects
    };
  }
  value(node, depth = 0) {
    if (node === undefined || depth > 8)
      return node;
    if (TRANSPARENT[node.type] === true)
      return this.value(child(node, node.type === "AwaitExpression" ? "argument" : "expression"), depth + 1);
    const init = node.type === "Identifier" ? this.named.get(name(node) ?? "") : undefined;
    return init === undefined ? node : this.value(init, depth + 1);
  }
  text(expression, depth = 0) {
    const node = this.value(expression);
    if (node === undefined || depth > 8)
      return UNKNOWN;
    if (node.type === "Literal") {
      const literal = Reflect.get(node, "value");
      return typeof literal === "string" ? literal : UNKNOWN;
    }
    if (node.type === "TemplateLiteral") {
      const parts = children(node, "expressions");
      return children(node, "quasis").map((quasi, at) => {
        const cooked = Reflect.get(Object(Reflect.get(quasi, "value")), "cooked");
        const part = parts[at];
        return (typeof cooked === "string" ? cooked : UNKNOWN) + (part === undefined ? "" : this.text(part, depth + 1));
      }).join("");
    }
    const last = node.type === "CallExpression" ? children(node, "arguments").at(-1) : undefined;
    const called = calledName(node) ?? "";
    if (last !== undefined && /^(?:join|resolve|which)$/.test(called))
      return called === "which" ? this.text(last, depth + 1) : `${UNKNOWN}/${this.text(last, depth + 1)}`;
    return UNKNOWN;
  }
  words(array, depth = 0) {
    const words = [];
    let written = false;
    for (const element of children(array, "elements")) {
      const spread = element.type === "SpreadElement" ? this.value(child(element, "argument")) : undefined;
      if (spread?.type === "ArrayExpression" && depth < 4) {
        const inner = this.words(spread, depth + 1);
        words.push(...inner.words);
        written ||= inner.written || this.isCommand(inner.words);
      } else
        words.push(element.type === "SpreadElement" ? UNKNOWN : this.text(element));
    }
    return { words, written };
  }
  isCommand(words) {
    return words.some((word) => FLAG.test(word)) && this.shell.words(words, 1).direct.length > 0;
  }
  record(node, scan, started, async, written) {
    if (!scan.checks)
      return;
    this.commands.set(node, { node, checks: true, started, async });
    const line = lineOf(this.file.text, node.start);
    this.projects.push(...scan.projects.map((project) => ({ ...project, line })));
    if (scan.direct.length > 0 && !written)
      this.direct.push(line);
  }
  collect() {
    const taken = new Set;
    for (const node of walk(this.file.program)) {
      if (node.type === "TaggedTemplateExpression") {
        const tag = child(node, "tag");
        const quasi = child(node, "quasi");
        if (quasi !== undefined && (name(tag) === "$" || name(tag === undefined ? undefined : child(tag, "property")) === "$"))
          this.record(node, this.shell.script(this.text(quasi), 1), true, true, false);
      } else if (node.type === "CallExpression") {
        const called = calledName(node) ?? "";
        const spawn = SPAWNS[called];
        const [first, second] = children(node, "arguments");
        const head = this.value(first);
        if (first === undefined || head === undefined)
          continue;
        if (SHELL_TEXT[called] === true && head.type !== "ArrayExpression") {
          this.record(node, this.shell.script(this.text(first), 1), true, spawn === "async", false);
          continue;
        }
        const cmd = head.type === "ObjectExpression" ? children(head, "properties").find((property) => name(child(property, "key")) === "cmd") : undefined;
        const list = cmd === undefined ? head : this.value(child(cmd, "value"));
        const rest = this.value(second);
        let words;
        let written = false;
        if (list?.type === "ArrayExpression") {
          ({ words, written } = this.words(list));
          written ||= list !== first && cmd === undefined && this.isCommand(words);
          taken.add(list);
        } else if (rest?.type === "ArrayExpression") {
          const args = this.words(rest);
          words = [this.text(first), ...args.words];
          written = args.written;
          taken.add(rest);
        } else
          words = children(node, "arguments").map((argument) => this.text(argument));
        if (spawn === undefined && !words.some((word) => FLAG.test(word))) {
          if (list?.type !== "ArrayExpression" && rest?.type !== "ArrayExpression")
            continue;
          const scan = this.shell.words(words, 1);
          if (scan.direct.length === 0)
            this.record(node, scan, true, false, false);
          continue;
        }
        const [program = ""] = words;
        if (spawn === undefined && list?.type !== "ArrayExpression" && rest?.type !== "ArrayExpression" && !/(?:^|\/)(?:tsc|tsgo|effect-tsgo|bunx|npx)$/.test(program))
          continue;
        this.record(node, this.shell.words(words, 1), true, spawn === "async", written);
        if (written && list !== undefined)
          taken.delete(list);
      } else if (node.type === "ArrayExpression" && !taken.has(node)) {
        const { words, written } = this.words(node);
        if (this.isCommand(words) || words.length > 1 && this.shell.words(words, 1).checks && this.shell.words(words, 1).direct.length === 0)
          this.record(node, this.shell.words(words, 1), false, false, written);
      }
    }
  }
  reaches(node, data = true) {
    const stack = [node];
    for (let current = stack.pop();current !== undefined; current = stack.pop()) {
      const command = this.commands.get(current);
      if (command !== undefined && (data || command.started))
        return true;
      if (current.type === "Identifier" && this.startsCheck(name(current) ?? ""))
        return true;
      for (const [key, value] of Object.entries(current)) {
        if ((key === "property" || key === "key") && Reflect.get(current, "computed") !== true)
          continue;
        for (const item of Array.isArray(value) ? value : [value])
          if (isNode(item))
            stack.push(item);
      }
    }
    return false;
  }
  startsCheck(id) {
    const known = this.checking.get(id);
    if (known !== undefined)
      return known;
    const body = this.named.get(id);
    this.checking.set(id, false);
    const isFunction = body !== undefined && (body.type === "BlockStatement" || [...walk(body)].some((node) => FUNCTIONS2[node.type] === true));
    const starts = isFunction && this.reaches(body, false);
    this.checking.set(id, starts);
    return starts;
  }
  copies(node) {
    const items = this.value(node);
    if (items === undefined)
      return 0;
    if (items.type === "ConditionalExpression")
      return Math.max(this.copies(child(items, "consequent")), this.copies(child(items, "alternate")));
    if (items.type === "LogicalExpression")
      return Math.max(Reflect.get(items, "operator") === "&&" ? 0 : this.copies(child(items, "left")), this.copies(child(items, "right")));
    if (items.type === "ArrayExpression")
      return children(items, "elements").reduce((sum, element) => sum + (element.type === "SpreadElement" ? this.copies(child(element, "argument")) : this.reaches(element) ? 1 : 0), 0);
    const callee = items.type === "CallExpression" ? child(items, "callee") : undefined;
    if (callee?.type === "MemberExpression" && calledName(items) === "filter")
      return this.copies(child(callee, "object"));
    const base = callee?.type === "MemberExpression" && REPEATS[calledName(items) ?? ""] === true ? this.value(child(callee, "object")) : undefined;
    if (base?.type === "ArrayExpression" && !children(items, "arguments").some((argument) => this.reaches(argument)))
      return this.copies(base);
    return this.reaches(items) ? 2 : 0;
  }
  fans(call) {
    const callee = child(call, "callee");
    if (callee?.type !== "MemberExpression")
      return false;
    const object = name(child(callee, "object"));
    const method = calledName(call) ?? "";
    const args = children(call, "arguments");
    if (object === "Promise" && /^(?:all|allSettled|any|race)$/.test(method))
      return this.copies(args[0]) > 1;
    const options = this.value(args.at(-1));
    const concurrency = options?.type === "ObjectExpression" ? children(options, "properties").find((property) => name(child(property, "key")) === "concurrency") : undefined;
    if (concurrency === undefined || Reflect.get(Object(child(concurrency, "value")), "value") === 1)
      return false;
    if (method === "all")
      return this.copies(args[0]) > 1;
    return args.some((argument) => argument !== args.at(-1) && this.reaches(argument));
  }
  parallel() {
    const lines = [];
    const reported = new Set;
    for (const { node, ancestors } of walkWithAncestors(this.file.program)) {
      if (node.type !== "CallExpression" && node.type !== "TaggedTemplateExpression")
        continue;
      if (ancestors.some((ancestor) => reported.has(ancestor)))
        continue;
      if (node.type === "CallExpression" && this.fans(node)) {
        const items = this.value(children(node, "arguments")[0]);
        if (items !== undefined && [...walk(items)].some((one) => reported.has(one)))
          continue;
      } else if (this.commands.get(node)?.async !== true || !unwaitedLoop(node, ancestors))
        continue;
      reported.add(node);
      lines.push(lineOf(this.file.text, node.start));
    }
    return lines;
  }
}
function unwaitedLoop(node, ancestors) {
  let inner = node;
  for (const ancestor of ancestors.toReversed()) {
    if (LOOPS2[ancestor.type] === true && child(ancestor, "body") === inner)
      return ![...walk(inner)].some((one) => one.type === "AwaitExpression");
    if (FUNCTIONS2[inner.type] === true)
      return ancestor.type === "CallExpression" && REPEATS[calledName(ancestor) ?? ""] === true;
    inner = ancestor;
  }
  return false;
}
var scanToolScript = (file, shell) => new ToolScript(file, shell).scan();

// packs/effect-ts/checks/src/rules/typecheck.ts
var DIRECT = "no-direct-tsc";
var PARALLEL = "no-parallel-typecheck";
function workflowRuns2(value, inherited = ".") {
  if (typeof value !== "object" || value === null)
    return [];
  const set = record2(record2(record2(value)["defaults"])["run"])["working-directory"];
  const fallback = typeof set === "string" ? set : inherited;
  const steps = Reflect.get(value, "steps");
  const own = (Array.isArray(steps) ? steps : []).flatMap((step) => {
    const { run, shell, "working-directory": directory } = record2(step);
    return typeof run === "string" && (typeof shell !== "string" || /^(?:ba|z|da)?sh\b/.test(shell)) ? [{ run, directory: typeof directory === "string" ? directory : fallback }] : [];
  });
  return [
    ...own,
    ...Object.entries(value).flatMap(([key, item]) => key === "steps" ? [] : workflowRuns2(item, fallback))
  ];
}
function workflowScan(path, text, commands) {
  let parsed;
  try {
    parsed = Bun.YAML.parse(text);
  } catch (error) {
    throw new Unavailable("YAML_INVALID", `${path} is not YAML: ${String(error)}`);
  }
  const lines = text.split(`
`);
  const at = (run, line) => {
    const wanted = (run.split(`
`)[line - 1] ?? "").trim();
    return lines.findIndex((one) => !one.trimStart().startsWith("#") && one.includes(wanted)) + 1;
  };
  const scans = workflowRuns2(parsed).map(({ run, directory }) => {
    const scan = commands.script(run.replace(/\$\{\{[\s\S]*?\}\}/g, (expression) => `EXPRESSION${`
`.repeat(expression.split(`
`).length - 1)}`), 1);
    return {
      direct: scan.direct.map((line) => at(run, line)),
      parallel: scan.parallel.map((line) => at(run, line)),
      projects: scan.projects.map((project) => ({
        ...project,
        cwd: project.cwd === UNKNOWN ? UNKNOWN : posix10.join(directory, project.cwd),
        line: at(run, project.line)
      }))
    };
  });
  return {
    direct: scans.flatMap((scan) => scan.direct),
    parallel: scans.flatMap((scan) => scan.parallel),
    checks: false,
    projects: scans.flatMap((scan) => scan.projects)
  };
}
var scanned = untilChange();
var scanRepo = (root, check) => scanned(`${root}\x00${check}`, () => scan(root, check));
function scan(root, check) {
  const files = manifests(root);
  const packages = files.map(({ path, json }) => ({
    path,
    name: typeof json["name"] === "string" ? json["name"] : undefined,
    scripts: Object.fromEntries(Object.entries(record2(json["scripts"])).filter((entry) => typeof entry[1] === "string"))
  }));
  const commands = new TypecheckCommands(packages);
  const scripts = files.flatMap(({ path, text }, index) => {
    const owner = packages[index];
    return Object.entries(owner?.scripts ?? {}).map(([script, command]) => {
      const line = lineOfKey(text, script);
      const { direct, parallel, checks, projects } = commands.script(command, line, owner);
      return {
        path,
        script,
        from: [posix10.dirname(path)],
        scan: {
          direct: direct.map(() => line),
          parallel: parallel.map(() => line),
          checks,
          projects: projects.map((project) => ({ ...project, line }))
        }
      };
    });
  });
  const scripted = [...commands.scriptNames].flatMap((name) => [name, name.split(":")[0] ?? name]);
  const names = ["tsc", "tsgo", "--parallel", ...scripted];
  const folders = packages.map((one) => posix10.dirname(one.path)).sort((a, b) => b.length - a.length);
  const tools = toolScripts(root, packages).flatMap((path) => {
    const text = readFileSync2(join21(root, path), "utf8");
    if (!names.some((name) => text.includes(name)))
      return [];
    const from = [folders.find((folder) => path.startsWith(`${folder}/`)) ?? ".", "."];
    if (/\.(?:sh|bash)$/.test(path))
      return [{ path, from, scan: commands.script(text, 1) }];
    let file;
    try {
      file = parseSource(path, text);
    } catch (error) {
      if (!(error instanceof Unavailable))
        throw error;
      if (/(?:^|\/)evals\/files\//.test(path)) {
        console.error(`pack-effect-ts ${check}: leaves out an eval input: ${error.message}`);
        return [];
      }
      const scan = { direct: [], parallel: [], checks: false, projects: [] };
      return [{ path, from, scan, unparsed: error.message }];
    }
    return [{ path, from, scan: scanToolScript(file, commands) }];
  });
  const workflows = scanFiles(root, WORKFLOWS, []).map((path) => ({
    path,
    from: ["."],
    scan: workflowScan(path, readFileSync2(join21(root, path), "utf8"), commands)
  }));
  return [...scripts, ...tools, ...workflows];
}
function projectFile(root, target) {
  const found = statSync(join21(root, target), { throwIfNoEntry: false });
  if (found === undefined || target.startsWith(".."))
    return;
  if (!found.isDirectory())
    return target;
  const inside = posix10.join(target, "tsconfig.json");
  return statSync(join21(root, inside), { throwIfNoEntry: false })?.isFile() === true ? inside : undefined;
}
function namedProjects(root, exclude) {
  const named = new Map;
  for (const { path, script, scan, from } of scanRepo(root, DIRECT))
    for (const project of scan.projects) {
      if (project.cwd === UNKNOWN || project.path.startsWith("/"))
        continue;
      for (const folder of from) {
        const file = projectFile(root, posix10.join(folder, project.cwd, project.path));
        if (file === undefined)
          continue;
        if (!named.has(file) && !inScope(file, exclude)) {
          const where = script === undefined ? `${path}:${project.line}` : `${path} script ${script}`;
          named.set(file, `${where} (\`${project.command}\`)`);
        }
        break;
      }
    }
  return named;
}
var examined = (_config, root) => {
  const all = manifests(root);
  return all.length + toolScripts(root, all).length + scanFiles(root, WORKFLOWS, []).length;
};
var report = (check, lines, message) => (_sources, _config, root) => scanRepo(root, check).flatMap(({ path, script, scan, unparsed }) => {
  if (unparsed !== undefined)
    return [
      {
        check,
        path,
        line: 0,
        message: `${unparsed}: the type checks it starts are not judged`
      }
    ];
  return lines(scan).map((line) => ({
    check,
    path,
    line,
    message: `${script === undefined ? "" : `script ${script} `}${message}`
  }));
});
var noDirectTsc = {
  info: {
    id: DIRECT,
    rules: ["enforcement/no-direct-tsc"],
    summary: "package.json scripts\xB7`scripts/`\xB7`tools/`\xB7CI workflow\uC5D0\uC11C `effect-tsgo tsc` \uB300\uC2E0 `tsc`\uB97C \uC9C1\uC811 \uC2E4\uD589"
  },
  run: report(DIRECT, (scan) => scan.direct, "calls tsc itself: call `effect-tsgo tsc` with the same arguments, the fast compiler with the Effect diagnostics whether or not `prepare` patched node_modules"),
  examined
};
var noParallelTypecheck = {
  info: {
    id: PARALLEL,
    rules: ["enforcement/no-parallel-typecheck"],
    summary: "\uD0C0\uC785 \uAC80\uC0AC \uD504\uB85C\uC138\uC2A4(`tsc`\xB7`tsgo`)\uB97C \uC5EC\uB7EC \uAC1C \uB3D9\uC2DC\uC5D0 \uB744\uC6B0\uB294 \uB798\uD37C"
  },
  run: report(PARALLEL, (scan) => scan.parallel, "starts several type checks at once: make one `effect-tsgo tsc --noEmit -p <tsconfig>` call over a tsconfig that includes every package"),
  examined
};

// packs/effect-ts/checks/src/rules/language-service.ts
var CHECK = "language-service-gate";
var REQUIRED_BLOCKING = REQUIRED_BLOCKING_DIAGNOSTICS;
var field3 = (value, key) => typeof value === "object" && value !== null && key in value ? Reflect.get(value, key) : undefined;
function gateProblems(tsconfig) {
  return languageServiceGateProblems(field3(field3(tsconfig, "compilerOptions"), "plugins"));
}
var ROOT_TSCONFIG = "tsconfig.json";
var at = (path, message) => ({ check: CHECK, path, line: 0, message });
function ownKeys(root, path) {
  try {
    return record2(parseJsonc(readFileSync2(join22(root, path), "utf8")));
  } catch {
    return {};
  }
}
function solutionProjects(root, path) {
  const { files, include, references } = ownKeys(root, path);
  if (!Array.isArray(files) || files.length > 0 || include !== undefined || !Array.isArray(references) || references.length === 0)
    return;
  return references.flatMap((reference) => {
    const to = record2(reference)["path"];
    if (typeof to !== "string")
      return [];
    const target = posix11.join(posix11.dirname(path), to);
    return [existsSync2(join22(root, target)) && statSync(join22(root, target)).isDirectory() ? posix11.join(target, ROOT_TSCONFIG) : target];
  });
}
function toolConfigsOnly(root, path) {
  const { files, include } = ownKeys(root, path);
  const inputs = [...Array.isArray(files) ? files : [], ...Array.isArray(include) ? include : []];
  return inputs.length > 0 && inputs.every((input) => typeof input === "string" && /\.config\.[cm]?[jt]sx?$/.test(input));
}
function ungatedIn(root) {
  const all = manifests(root);
  const members = all.slice(1).sort((a, b) => b.path.length - a.path.length);
  const rootUsesEffect = all[0] !== undefined && usesEffect(all[0]);
  return (path) => {
    if (toolConfigsOnly(root, path))
      return true;
    const owner = members.find((member) => path.startsWith(`${posix11.dirname(member.path)}/`));
    return owner !== undefined && !rootUsesEffect && !usesEffect(owner);
  };
}
function withReferences(config, root, named, ungated, origins) {
  const paths = new Set;
  for (const path of named) {
    const projects = solutionProjects(root, path);
    if (projects === undefined)
      paths.add(path);
    else
      for (const project of projects) {
        if (inScope(project, config.exclude) || ungated(project))
          continue;
        const origin = origins.get(path);
        if (origin !== undefined && !origins.has(project))
          origins.set(project, origin);
        named.add(project);
      }
  }
  return paths;
}
function commandedProjects(config, root, ungated = ungatedIn(root)) {
  const commands = new Map([...namedProjects(root, config.exclude)].filter(([path]) => !ungated(path)));
  const paths = withReferences(config, root, new Set(commands.keys()), ungated, commands);
  return new Map([...paths].flatMap((path) => commands.has(path) ? [[path, commands.get(path) ?? ""]] : []));
}
function targets(config, root) {
  const named = new Set;
  const missing = [];
  const exists = (path) => existsSync2(join22(root, path));
  for (const pattern of config.tsconfigs) {
    if (/[*?[{]/.test(pattern))
      for (const path of [...scanSync(pattern, { cwd: root })].sort())
        named.add(posix11.normalize(path));
    else if (exists(pattern))
      named.add(posix11.normalize(pattern));
    else
      missing.push(at(pattern, "the configured tsconfig does not exist"));
  }
  const configured = config.tsconfigs.length > 0;
  if (configured && named.size === 0 && missing.length === 0)
    missing.push(at(DECLARATION_FILE, `config.tsconfigs (${config.tsconfigs.join(", ")}) matches no file`));
  const nearest = (dir) => {
    for (let folder = dir;folder !== "."; folder = posix11.dirname(folder)) {
      const path = posix11.join(folder, ROOT_TSCONFIG);
      if (exists(path) && !inScope(path, config.exclude))
        return path;
    }
    return exists(ROOT_TSCONFIG) ? ROOT_TSCONFIG : undefined;
  };
  const all = manifests(root);
  for (const manifest of all) {
    if (!usesEffect(manifest))
      continue;
    const dir = posix11.dirname(manifest.path);
    const found = nearest(dir);
    if (found !== undefined)
      named.add(found);
    else if (!configured)
      missing.push(at(manifest.path, `the package depends on Effect but neither ${posix11.join(dir, ROOT_TSCONFIG)} nor a ${ROOT_TSCONFIG} above it exists: the Effect diagnostics never reach tsc`));
  }
  const ungated = ungatedIn(root);
  const commands = new Map(commandedProjects(config, root, ungated));
  for (const path of commands.keys())
    named.add(path);
  return { paths: withReferences(config, root, named, ungated, commands), missing, commands };
}
var typeCheckedBy = (violation, commands) => {
  const command = commands.get(violation.path);
  return command === undefined ? violation : { ...violation, message: `${violation.message} (type-checked by ${command})` };
};
function judge2(root, path, unresolved = []) {
  let chain;
  try {
    chain = readChain(join22(root, path));
  } catch (error) {
    return [at(path, `not readable as JSONC: ${String(error)}`)];
  }
  unresolved.push(...chain.unresolved);
  const broken = brokenExtends(root, chain.unresolved);
  if (broken.length > 0)
    return broken.map((message) => at(path, message));
  const { plugins } = chain;
  const carried = Array.isArray(plugins) && plugins.some((entry) => record2(entry)["name"] === "@effect/language-service");
  const problems = gateProblems({ compilerOptions: { plugins } });
  return problems.map((problem) => at(path, carried ? problem : `${problem}. Add ${GATE_PLUGINS} to ${path}, or "extends" a tsconfig that has it`));
}
var languageServiceGate = {
  info: { id: CHECK, rules: ["ENF-1", "ENF-3"], summary: "tsc\uB97C \uB9C9\uC9C0 \uBABB\uD558\uB294 Effect language service \uC124\uC815" },
  examined: (config, root) => targets(config, root).paths.size,
  run: (_sources, config, root) => {
    const { paths, missing, commands } = targets(config, root);
    const unresolved = [];
    const found = [...paths].flatMap((path) => judge2(root, path, unresolved));
    warnUninstalled(CHECK, root, unresolved);
    return [...missing, ...found.map((one) => typeCheckedBy(one, commands))];
  }
};
var PACKAGE_CHECK = "package-rules-as-root";
function globMatcher(glob, exclude) {
  let segments = posix11.normalize(glob).replace(/\/$/, "").split("/").filter((segment) => segment !== ".");
  if (segments.at(-1) === "**") {
    if (!exclude)
      return () => false;
    segments = segments.slice(0, -1);
  }
  const last = segments.at(-1);
  if (last === undefined)
    return () => true;
  const source = segments.map((segment, at) => {
    if (segment === "**")
      return "(?:[^/]+/)*";
    const name = segment.replace(/[.+^${}()|[\]\\]/g, "\\$&").replaceAll("*", "[^/]*").replaceAll("?", "[^/]");
    return at < segments.length - 1 ? `${name}/` : name;
  }).join("");
  const pattern = new RegExp(`^${source}${exclude || !/[*?.]/.test(last) ? "(?:/|$)" : "$"}`);
  return (path) => pattern.test(path);
}
var strings = (value) => Array.isArray(value) ? value.filter((one) => typeof one === "string") : [];
function inputsOf(path, leaf, seen = new Set) {
  if (seen.has(path))
    return {};
  const own = record2(parseJsonc(readFileSync2(path, "utf8")));
  const specs = Array.isArray(own["extends"]) ? own["extends"] : [own["extends"]];
  let inputs = {};
  for (const spec of strings(specs)) {
    const base = resolveExtends(dirname7(path), spec, path);
    if (base !== undefined)
      inputs = { ...inputs, ...inputsOf(base, leaf, new Set([...seen, path])) };
  }
  for (const key of ["files", "include", "exclude"])
    if (Array.isArray(own[key]))
      inputs = { ...inputs, [key]: strings(own[key]).map((one) => resolve5(dirname7(path), one.replace("${configDir}", leaf))) };
  return inputs;
}
function covers(tsconfig) {
  const { files, include, exclude } = inputsOf(tsconfig, dirname7(tsconfig));
  const included = include?.map((glob) => globMatcher(glob, false));
  const excluded = (exclude ?? []).map((glob) => globMatcher(glob, true));
  return (path) => files?.includes(path) === true || (included === undefined ? files === undefined : included.some((matches) => matches(path))) && !excluded.some((matches) => matches(path));
}
var RANK = { off: 0, message: 1, suggestion: 2, warning: 3, error: 4 };
var byRuleName = (severity) => Object.fromEntries(Object.entries(record2(severity)).map(([name, level]) => [toEffectTsgoRuleName(name), level]));
function levels(plugin, defaults) {
  const declared = Array.isArray(plugin["overrides"]) ? plugin["overrides"] : [];
  const overrides = declared.map((entry) => {
    const { include, exclude, options } = record2(entry);
    return {
      include: strings(include).map((glob) => globMatcher(glob, false)),
      exclude: strings(exclude).map((glob) => globMatcher(glob, true)),
      severity: byRuleName(record2(options)["diagnosticSeverity"])
    };
  });
  const own = { ...defaults, ...byRuleName(plugin["diagnosticSeverity"]) };
  const level = (severity) => {
    const ignored = plugin["diagnostics"] === false || severity === "error" && plugin["ignoreEffectErrorsInTscExitCode"] === true || severity === "warning" && plugin["ignoreEffectWarningsInTscExitCode"] === true;
    const rank = ignored || typeof severity !== "string" ? 0 : RANK[severity] ?? 0;
    const suggestionFails = plugin["ignoreEffectSuggestionsInTscExitCode"] === false && plugin["includeSuggestionsInTsc"] !== false;
    return { rank, fails: rank > 2 || rank === 2 && suggestionFails };
  };
  return {
    takes: (file) => overrides.flatMap(({ include, exclude }, at) => (include.length === 0 || include.some((matches) => matches(file))) && !exclude.some((matches) => matches(file)) ? [at] : []).join(),
    of: (taken) => {
      const severity = Object.assign({}, own, ...taken === "" ? [] : taken.split(",").map((at) => overrides[Number(at)]?.severity));
      return new Map(Object.entries(severity).map(([name, value]) => [name, level(value)]));
    }
  };
}
var pluginIn = (plugins) => Array.isArray(plugins) ? plugins.map(record2).find((entry) => entry["name"] === "@effect/language-service") : undefined;
function schemaDefaults(from) {
  try {
    return loadEffectTsgoSchemaDefaults(from);
  } catch (error) {
    throw new Unavailable("EFFECT_TSGO_UNAVAILABLE", `${PACKAGE_CHECK}: ${String(error)}`);
  }
}
function weakerThanRoot(config, root) {
  const { paths: judged, commands } = targets(config, root);
  const paths = [...judged].filter((path) => path !== ROOT_TSCONFIG);
  if (paths.length === 0 || !existsSync2(join22(root, ROOT_TSCONFIG)))
    return [];
  const onRoot = (message) => ({ check: PACKAGE_CHECK, path: ROOT_TSCONFIG, line: 0, message });
  let chain;
  try {
    chain = readChain(join22(root, ROOT_TSCONFIG));
  } catch (error) {
    return [onRoot(`not readable as JSONC with its extends, so no package is held to it: ${String(error)}`)];
  }
  const broken = brokenExtends(root, chain.unresolved);
  if (broken.length > 0)
    return broken.map(onRoot);
  const unresolved = [...chain.unresolved];
  const rootPlugin = pluginIn(chain.plugins);
  if (rootPlugin === undefined) {
    warnUninstalled(PACKAGE_CHECK, root, unresolved);
    return [];
  }
  const defaults = schemaDefaults(resolve5(root, ROOT_TSCONFIG));
  const top = levels(rootPlugin, defaults);
  const found = paths.flatMap((path) => {
    const plugin = judge2(root, path, unresolved).length > 0 ? undefined : pluginIn(readChain(join22(root, path)).plugins);
    if (plugin === undefined)
      return [];
    const own = levels(plugin, defaults);
    const dir = posix11.dirname(path);
    const taken = covers(resolve5(root, path));
    const seen = new Set;
    const weaker = new Set;
    for (const file of sourcePaths(root, dir, config.exclude)) {
      if (!taken(resolve5(root, file)))
        continue;
      const above = top.takes(file);
      const here = own.takes(posix11.relative(dir, file));
      if (seen.has(`${above};${here}`))
        continue;
      seen.add(`${above};${here}`);
      const mine = own.of(here);
      for (const [name, { rank, fails }] of top.of(above))
        if (fails && (mine.get(name)?.rank ?? 0) < rank)
          weaker.add(name);
    }
    if (weaker.size === 0)
      return [];
    const names = [...weaker].sort();
    const to = posix11.relative(dir, ROOT_TSCONFIG);
    return [
      {
        check: PACKAGE_CHECK,
        path,
        line: 0,
        message: `${names.length} Effect diagnostic(s) that fail ${ROOT_TSCONFIG} are lower or off here (${names.slice(0, 3).join(", ")}${names.length > 3 ? ", \u2026" : ""}), so these sources pass what the root refuses: "extends": "${to.startsWith(".") ? to : `./${to}`}" and remove the lower settings`
      }
    ];
  });
  warnUninstalled(PACKAGE_CHECK, root, unresolved);
  return found.map((one) => typeCheckedBy(one, commands));
}
var packageRulesAsRoot = {
  info: { id: PACKAGE_CHECK, rules: ["ENF-1", "ENF-13"], summary: "Effect \uD328\uD0A4\uC9C0\uC758 tsconfig\uAC00 \uB8E8\uD2B8 tsconfig.json\uBCF4\uB2E4 Effect \uC9C4\uB2E8\uC744 \uC57D\uD558\uAC8C \uB460" },
  examined: (config, root) => existsSync2(join22(root, ROOT_TSCONFIG)) ? targets(config, root).paths.size : 0,
  run: (_sources, config, root) => weakerThanRoot(config, root)
};

// packs/effect-ts/checks/src/rules/oxlint-scope-probes.ts
var ID = "lint-scope";
var lintScopeProbes = [
  {
    id: "lint-scope-narrowed-src-must-fail",
    check: ID,
    expectedRule: "ENF-17",
    kind: "must-fail",
    expectedMessage: /narrows lint target to \[src\]|lint skipped 1 of 2 expected code file\(s\)/,
    files: {
      "package.json": JSON.stringify({
        name: "probe-lint-scope-narrow",
        private: true,
        scripts: { lint: "vp lint src" }
      }),
      "src/app.ts": `export const app = 1;
`,
      "tools/helper.ts": `export const helper = 2;
`
    }
  },
  {
    id: "lint-scope-prose-only-exclude-must-fail",
    check: ID,
    expectedRule: "ENF-17",
    kind: "must-fail",
    expectedMessage: /prose reason alone/,
    configPatch: (config) => ({
      ...config,
      lintScope: {
        excludes: [{ path: "packages/legacy", reason: "tests excluded" }]
      }
    }),
    files: {
      "package.json": JSON.stringify({
        name: "probe-lint-scope-prose",
        private: true,
        scripts: { lint: "vp lint --deny-warnings" }
      }),
      "src/app.ts": `export const app = 1;
`,
      "packages/legacy/old.ts": `export const old = 1;
`
    }
  },
  {
    id: "lint-scope-oxlint-hidden-ignore-must-fail",
    check: ID,
    expectedRule: "ENF-17",
    kind: "must-fail",
    expectedMessage: /lint skipped 1 of 2 expected code file\(s\).*packages\/hidden\/secret\.ts|ignorePatterns excludes 1 unapproved code file\(s\)/,
    files: {
      "package.json": JSON.stringify({
        name: "probe-lint-scope-runtime",
        private: true
      }),
      ".oxlintrc.json": JSON.stringify({
        ignorePatterns: ["packages/hidden/**"]
      }),
      "src/app.ts": `export const app = 1;
`,
      "packages/hidden/secret.ts": `export const secret = 2;
`
    }
  },
  {
    id: "lint-scope-full-coverage-must-pass",
    check: ID,
    expectedRule: "ENF-17",
    kind: "must-pass",
    configPatch: (config) => ({
      ...config,
      lintScope: {
        excludes: [
          {
            path: "packages/gen",
            kind: "generated",
            generator: "codegen",
            reason: "schema codegen output"
          }
        ]
      }
    }),
    files: {
      "package.json": JSON.stringify({
        name: "probe-lint-scope-clean",
        private: true,
        scripts: { lint: "vp lint --deny-warnings", codegen: "bun scripts/gen.ts" }
      }),
      ".oxlintrc.json": JSON.stringify({
        ignorePatterns: ["packages/gen/**"]
      }),
      "src/app.ts": `export const app = 1;
`,
      "packages/gen/out.ts": `// @generated \u2014 DO NOT EDIT
export const out = 1;
`
    }
  }
];

// packs/effect-ts/checks/src/rules/tsconfig-base.ts
import { join as join23 } from "path";
// packs/effect-ts/checks/tsconfig.compiler.json
var tsconfig_compiler_default = {
  compilerOptions: {
    target: "ES2024",
    module: "Preserve",
    moduleResolution: "Bundler",
    strict: true,
    noEmit: true,
    noUncheckedIndexedAccess: true,
    exactOptionalPropertyTypes: true,
    noImplicitOverride: true,
    verbatimModuleSyntax: true,
    isolatedModules: true,
    resolveJsonModule: true,
    allowImportingTsExtensions: true,
    esModuleInterop: true,
    skipLibCheck: true
  }
};

// packs/effect-ts/checks/src/rules/tsconfig-base.ts
var { module, moduleResolution, ...flags } = tsconfig_compiler_default.compilerOptions;
var MODULE_PAIRS = [
  [module, moduleResolution],
  ["NodeNext", "NodeNext"]
];
var rootConfig = (root) => ["tsconfig.json", "tsconfig.base.json"].find((file) => existsSync2(join23(root, file)));
var caseBlind = (value) => typeof value === "string" ? value.toLowerCase() : value;
var written = (value) => value === undefined ? "missing" : JSON.stringify(value);
var SHIPPED = new Set(["noEmit", "target"]);
var emits = (options) => options["noEmit"] === false && (options["outDir"] !== undefined || options["declaration"] === true);
function optionDifferences(options) {
  const building = emits(options);
  const differing = Object.entries(flags).flatMap(([key, value]) => building && SHIPPED.has(key) || caseBlind(options[key]) === caseBlind(value) ? [] : [`${key} is ${written(options[key])} (write ${JSON.stringify(value)})`]);
  const pair = [options["module"], options["moduleResolution"]];
  if (MODULE_PAIRS.some((allowed) => allowed.every((value, index) => caseBlind(pair[index]) === caseBlind(value))))
    return differing;
  const allowed = MODULE_PAIRS.map(([kind, resolution]) => `"${kind}" and "${resolution}"`).join(", or ");
  return [
    ...differing,
    `module and moduleResolution are ${written(pair[0])} and ${written(pair[1])} (write ${allowed})`
  ];
}
function difference(chain) {
  const options = optionDifferences(chain.compilerOptions);
  const gate = languageServiceGateProblems(chain.plugins);
  const found = [
    ...options.length === 0 ? [] : [`compilerOptions differ from the pack's compiler base: ${options.join(", ")}`],
    ...gate.length === 0 ? [] : [`${gate.join("; ")}. The least block that passes: ${GATE_PLUGINS}`]
  ];
  return found.length === 0 ? undefined : found.join(". ");
}
function heldMessage(root, path) {
  try {
    return difference(readLinks(join23(root, path), { strictExtends: true }));
  } catch (error) {
    return `not readable as JSONC with its extends: ${String(error)}`;
  }
}
function judged2(root, commands) {
  const own = rootConfig(root);
  return new Set([...own === undefined ? [] : [own], ...commands.keys()]);
}
var tsconfigBase = {
  info: {
    id: "tsconfig-base",
    rules: ["ENF-13"],
    summary: "\uB8E8\uD2B8 tsconfig\uC758 compilerOptions\uAC00 \uD329\uC758 \uCEF4\uD30C\uC77C\uB7EC \uBC14\uD0D5\uACFC \uB2E4\uB974\uAC70\uB098 @effect/language-service \uC124\uC815\uC774 tsc\uB97C \uB9C9\uC9C0 \uBABB\uD568"
  },
  run: (_sources, config, root) => {
    const commands = commandedProjects(config, root);
    return [...judged2(root, commands)].flatMap((path) => {
      const message = heldMessage(root, path);
      return message === undefined ? [] : [typeCheckedBy({ check: "tsconfig-base", path, line: 0, message }, commands)];
    });
  },
  examined: (config, root) => judged2(root, commandedProjects(config, root)).size
};
var probe = (id, kind, compilerOptions, expectedMessage) => ({
  id,
  check: "tsconfig-base",
  expectedRule: "ENF-13",
  kind,
  ...expectedMessage === undefined ? {} : { expectedMessage },
  files: { "tsconfig.json": JSON.stringify({ compilerOptions }) }
});
var BLOCKING = {
  name: "@effect/language-service",
  diagnosticSeverity: Object.fromEntries(REQUIRED_BLOCKING_DIAGNOSTICS.map((name) => [name, "error"]))
};
var tsconfigBaseProbes = [
  probe("tsconfig-base-missing-options-must-fail", "must-fail", { strict: true }, /noEmit is missing \(write true\)/),
  probe("tsconfig-base-same-values-must-pass", "must-pass", {
    ...tsconfig_compiler_default.compilerOptions,
    plugins: [BLOCKING]
  })
];

// packs/effect-ts/checks/src/effect-source.ts
var readModule = (module) => `read it first: effect/${module}`;

// packs/effect-ts/checks/src/rules/handmade.ts
var buildsEffects = (file) => /\bEffect\.[a-zA-Z]/.test(file.text) && specifiers(file).some(({ value }) => effectFamily(packageOf(value)));
var judged3 = new WeakMap;
var effectSources = (sources) => sources.filter((file) => {
  let is = judged3.get(file);
  if (is === undefined)
    judged3.set(file, is = !isTestPath(file.path) && buildsEffects(file));
  return is;
});
var dotted2 = (node) => node?.type === "MemberExpression" ? `${dotted2(child(node, "object"))}.${name(child(node, "property")) ?? ""}` : name(node) ?? "";
function handmade(id, summary, find) {
  const marker = `${id}:`;
  const said = `Where Effect cannot replace it, say why above the line: \`// ${marker} <why>\``;
  const places = new WeakMap;
  const of = (file) => {
    let found = places.get(file);
    if (found === undefined)
      places.set(file, found = find(file));
    return found;
  };
  return {
    perFile: ownFile,
    info: { id, rules: [`enforcement/${id}`], summary: `${summary}. Effect\uB97C \uB9CC\uB4DC\uB294 \uD30C\uC77C\uB9CC \uBCF8\uB2E4` },
    run: (sources, config) => effectSources(sources).flatMap((file) => of(file).filter(({ node }) => !marked(file, node, marker)).map(({ node, message }) => violation(id, file, node, `${message(config)}. ${said}`))),
    marked: (sources) => effectSources(sources).reduce((total, file) => total + of(file).filter(({ node }) => marked(file, node, marker)).length, 0),
    examined: (_config, _root, sources) => effectSources(sources).length
  };
}
var LOOP = new Set(["ForStatement", "WhileStatement", "DoWhileStatement"]);
var ATTEMPTS2 = /^(?:attempt\w*|tries|try|retry|retries)$/i;
var forks = (node) => node !== undefined && dotted2(node.type === "CallExpression" ? child(node, "callee") : node).startsWith("Effect.fork");
var isFork = (node) => node.type === "CallExpression" && (forks(node) || dotted2(child(node, "callee")).endsWith(".pipe") && children(node, "arguments").some(forks));
var sleeps = (node, delayed) => node.type === "CallExpression" && (calleeName(node) === "Effect.sleep" || delayed && calleeName(node) === "Effect.delay");
var waits = (part) => [...walkWithAncestors(part)].some(({ node, ancestors }) => sleeps(node, true) && !ancestors.some(isFork) && !isFork(node));
function sleepLoops(file) {
  if (!file.text.includes("Effect.sleep") && !file.text.includes("Effect.delay"))
    return [];
  const found = new Set;
  for (const { node, ancestors } of walkWithAncestors(file.program)) {
    if (sleeps(node, false)) {
      const at = ancestors.findLastIndex((one) => LOOP.has(one.type) || /^For(?:Of|In)/.test(one.type));
      const loop = ancestors[at];
      if (loop !== undefined && LOOP.has(loop.type) && !ancestors.slice(at + 1).some(isFork)) {
        const counted = ["init", "test", "update"].some((key) => {
          const part = child(loop, key);
          return part !== undefined && [...walk(part)].some((one) => one.type === "Identifier" && ATTEMPTS2.test(name(one) ?? ""));
        });
        if (!counted)
          found.add(loop);
      }
    }
    if (node.type === "CallExpression") {
      if (calleeName(node) === "Effect.forever" && children(node, "arguments").some(waits))
        found.add(node);
      const callee = child(node, "callee");
      const chain = [
        callee?.type === "MemberExpression" ? child(callee, "object") : undefined,
        ...children(node, "arguments")
      ];
      const forever = chain.findIndex((part) => dotted2(part) === "Effect.forever");
      const repeated = forever === -1 ? undefined : chain[forever];
      if (repeated !== undefined && chain.slice(0, forever).some((part) => part !== undefined && waits(part)))
        found.add(repeated);
    }
    if (node.type === "VariableDeclarator") {
      const own = name(child(node, "id"));
      const init = child(node, "init");
      if (own === undefined || init === undefined)
        continue;
      const inside = [...walk(init)];
      if (inside.some((one) => sleeps(one, false)) && inside.some((one) => one.type === "CallExpression" && name(child(one, "callee")) === own))
        found.add(node);
    }
  }
  return [...found];
}
var sleepLoop = handmade("sleep-loop", "`Effect.sleep`\uC744 \uB450\uACE0 \uB3C4\uB294 \uBC18\uBCF5\uBB38\xB7`Effect.forever`\xB7\uC790\uAE30\uB97C \uB2E4\uC2DC \uBD80\uB974\uB294 \uD568\uC218 (config.sleepLoop)", (file) => sleepLoops(file).map((node) => ({
  node,
  message: () => `a loop that sleeps is a Schedule written by hand: Effect.repeat or Effect.retry with Schedule.spaced (\`until\`, \`while\`, \`times\`), Cron for a calendar; ${readModule("Schedule")}`
})));
function handedIn(file) {
  const names = new Map;
  for (const { node, ancestors } of walkWithAncestors(file.program)) {
    if (node.type !== "CallExpression")
      continue;
    const callee = child(node, "callee");
    if (callee?.type !== "MemberExpression" || !/^(?:add|push)$/.test(name(child(callee, "property")) ?? ""))
      continue;
    const argument = name(children(node, "arguments")[0]);
    if (argument === undefined)
      continue;
    const at = ancestors.findLastIndex((one) => children(one, "params").some((param) => name(param) === argument));
    if (at === -1)
      continue;
    const object = child(callee, "object");
    const kept = name(object?.type === "MemberExpression" ? child(object, "property") : object);
    if (kept === undefined)
      continue;
    const made = ancestors[at - 1];
    const waiter = made?.type === "NewExpression" && name(child(made, "callee")) === "Promise";
    names.set(kept, waiter && (names.get(kept) ?? true));
  }
  return names;
}
function listenerSets(file) {
  if (!file.text.includes("=>"))
    return [];
  const kept = handedIn(file);
  if (kept.size === 0)
    return [];
  const aliases = new Map([...walk(file.program)].flatMap((node) => node.type === "TSTypeAliasDeclaration" ? [[name(child(node, "id")) ?? "", child(node, "typeAnnotation")]] : []));
  const isFunctionType = (type, depth = 0) => {
    if (type === undefined || depth > 4)
      return false;
    if (type.type === "TSFunctionType")
      return true;
    if (type.type === "TSParenthesizedType")
      return isFunctionType(child(type, "typeAnnotation"), depth + 1);
    return type.type === "TSTypeReference" && isFunctionType(aliases.get(name(child(type, "typeName")) ?? ""), depth + 1);
  };
  const argument = (node) => {
    const given = node === undefined ? undefined : child(node, "typeArguments");
    return given === undefined ? undefined : children(given, "params")[0];
  };
  const holdsFunctions = (node, id) => {
    const init = child(node, "init") ?? child(node, "value");
    if (init?.type === "NewExpression" && name(child(init, "callee")) === "Set")
      return isFunctionType(argument(init));
    if (init?.type !== "ArrayExpression" || children(init, "elements").length > 0)
      return false;
    const annotation = child(id ?? node, "typeAnnotation") ?? child(node, "typeAnnotation");
    const type = annotation === undefined ? undefined : child(annotation, "typeAnnotation");
    if (type?.type === "TSArrayType")
      return isFunctionType(child(type, "elementType"));
    return type?.type === "TSTypeReference" && name(child(type, "typeName")) === "Array" && isFunctionType(argument(type));
  };
  return [...walk(file.program)].flatMap((node) => {
    if (node.type !== "VariableDeclarator" && node.type !== "PropertyDefinition")
      return [];
    const id = child(node, node.type === "VariableDeclarator" ? "id" : "key");
    const waiters = kept.get(name(id) ?? "");
    return waiters !== undefined && holdsFunctions(node, id) ? [{ node, waiters }] : [];
  });
}
var UI_LIBRARY = /^(?:react|react-dom|react-native|@lynx-js\/react)(?:\/|$)/;
var ofScreen = (file, config) => inScope(file.path, config.scopes.browser) || isBrowserEffect(file.path, config) || specifiers(file).some(({ value }) => UI_LIBRARY.test(value));
var listenerSet = handmade("listener-set", "\uBD80\uB974\uB294 \uCABD\uC774 \uB9E1\uAE34 \uD568\uC218\uB97C `Set`\xB7\uBC30\uC5F4\uC5D0 \uBAA8\uC544 \uB450\uB294 \uC190 \uAD6C\uB3C5\uACFC \uB300\uAE30 \uBAA9\uB85D (config.listenerSet)", (file) => listenerSets(file).map(({ node, waiters }) => ({
  node,
  message: (config) => {
    if (waiters)
      return `waiters kept by hand: a Deferred is one value fibers wait for, a Latch a gate they pass once it opens; ${readModule("Deferred")}`;
    return ofScreen(file, config) ? `listeners kept by hand: a UI store holds its state in reactivity/Atom (its registry subscribes and tells); ${readModule("reactivity/Atom")}` : `listeners kept by hand: SubscriptionRef for a state and its changes, PubSub for events; ${readModule("SubscriptionRef")}`;
  }
})));
var EFFECT_BODY = /^Effect\.(?:gen|fn|fnUntraced|tryPromise|try|sync|promise|suspend)$/;
var inEffect = (ancestors) => ancestors.some((node) => {
  if (node.type !== "CallExpression")
    return false;
  const callee = child(node, "callee");
  return EFFECT_BODY.test(dotted2(callee)) || callee?.type === "CallExpression" && EFFECT_BODY.test(dotted2(child(callee, "callee")));
});
var refusedByCompiler = (path) => /^(?:apps|packages|modules)\/[^/]+\/src\//.test(path) && !/(?:^|\/)(?:main\.ts|app-layer[^/]*\.ts)$|(?:^|\/)adapters\//.test(path);
function boundFrom(file, from) {
  return new Set([...walk(file.program)].flatMap((node) => {
    if (node.type !== "ImportDeclaration" || Reflect.get(node, "importKind") === "type")
      return [];
    if (!from.test(String(Reflect.get(child(node, "source") ?? {}, "value"))))
      return [];
    return children(node, "specifiers").flatMap((one) => {
      const local = name(child(one, "local"));
      return local === undefined || Reflect.get(one, "importKind") === "type" ? [] : [local];
    });
  }));
}
function callsInEffect(file, from) {
  const bound = boundFrom(file, from);
  if (bound.size === 0)
    return [];
  return [...walkWithAncestors(file.program)].flatMap(({ node, ancestors }) => {
    if (node.type !== "CallExpression" && node.type !== "NewExpression")
      return [];
    const callee = child(node, "callee");
    const of = name(callee?.type === "MemberExpression" ? child(callee, "object") : callee);
    if (of === undefined || !bound.has(of) || !inEffect(ancestors))
      return [];
    const called = dotted2(callee).split(".").at(-1) ?? "";
    if (/^create(?:Hash|Hmac)$/.test(called)) {
      const next = ancestors.at(-1);
      if (next?.type !== "MemberExpression" || name(child(next, "property")) !== "update")
        return [];
    }
    return [{ node, called }];
  });
}
var moduleOf = (called, table, otherwise) => table.find(([pattern]) => pattern.test(called))?.[1] ?? otherwise;
var JOSE_MODULES = [
  [/JWKSet/, "jose/Jwks"],
  [/jwt/i, "jose/Jwt"],
  [/(?:Encrypt|Decrypt)$/i, "jose/Jwe"],
  [/^(?:import|export|generate|calculate)/, "jose/Jwk"],
  [/(?:Sign|verify)$|^(?:compact|flattened|general)/i, "jose/Jws"]
];
var CRYPTO_MODULES = [
  [/^random|^getRandom/, "crypto/SecureRandom"],
  [/Hmac|^timingSafeEqual$/, "crypto/Mac"],
  [/^(?:hkdf|pbkdf2|scrypt|argon2)/, "crypto/Kdf"],
  [/^(?:sign|verify|createSign|createVerify|generateKey)/i, "crypto/Signature"],
  [/Cipher|Decipher/, "crypto/Cipher"]
];
function callRule(id, summary, from, compiler, message) {
  return handmade(id, summary, (file) => compiler && refusedByCompiler(file.path) ? [] : callsInEffect(file, from).map(({ node, called }) => ({
    node,
    message: () => message(called)
  })));
}
var joseCall = callRule("jose-call", "Effect \uC548\uC5D0\uC11C \uBD80\uB974\uB294 `jose` (config.joseCall)", /^jose(?:\/|$)/, false, (called) => `${called} of jose is called inside an Effect: effect/jose (Jwt, Jwks, Jwk, Jws, Jwe) fails with typed errors and reads the Clock; ${readModule(moduleOf(called, JOSE_MODULES, "jose/Jwt"))}`);
var nodeFsCall = callRule("node-fs-call", "Effect \uC548\uC5D0\uC11C \uBD80\uB974\uB294 `node:fs` (config.nodeFsCall)", /^(?:node:)?fs(?:\/promises)?$/, true, (called) => `${called} of node:fs is called inside an Effect: the FileSystem service does it; ${readModule("FileSystem")}`);
var nodeCryptoCall = callRule("node-crypto-call", "Effect \uC548\uC5D0\uC11C \uBD80\uB974\uB294 `node:crypto` (config.nodeCryptoCall)", /^(?:node:)?crypto$/, true, (called) => `${called} of node:crypto is called inside an Effect: effect/crypto does it; ${readModule(moduleOf(called, CRYPTO_MODULES, "crypto/Digest"))}`);
var HANDMADE_CHECKS = [
  [sleepLoop, "sleepLoop"],
  [listenerSet, "listenerSet"],
  [joseCall, "joseCall"],
  [nodeFsCall, "nodeFsCall"],
  [nodeCryptoCall, "nodeCryptoCall"]
];

// packs/effect-ts/checks/src/rules/until-named.ts
var UNTIL_NAMED = [
  ...HABIT_CHECKS.map(([rule, key]) => ({
    rule,
    key,
    looksAt: "are backend",
    ifNone: "name the server folders in scopes.backend, or take the key out"
  })),
  ...HANDMADE_CHECKS.map(([rule, key]) => ({
    rule,
    key,
    looksAt: "use Effect",
    ifNone: "take the key out"
  }))
];

// packs/effect-ts/checks/src/negative-controls.ts
var BLOCKING_LS_TSCONFIG = JSON.stringify({
  compilerOptions: {
    strict: true,
    plugins: [
      {
        name: "@effect/language-service",
        ignoreEffectErrorsInTscExitCode: false,
        ignoreEffectWarningsInTscExitCode: false,
        diagnosticSeverity: Object.fromEntries(REQUIRED_BLOCKING.map((name) => [name, "error"]))
      }
    ]
  }
});
var PROBE_REQUIRED_IMPORT = {
  name: "probe",
  from: ["modules/*/src/**"],
  exclude: [],
  perUnit: true,
  anyOf: ["@example/module"],
  importNames: ["defineModule"],
  source: "negative control"
};
var probeScopes = (portImplementations) => ({
  scopes: {
    entry: [],
    backend: ["packages/*/src/**"],
    portImplementations,
    browser: [],
    browserEffect: []
  },
  browserEffectDefer: [],
  layers: [],
  layerInclude: [],
  moduleBoundary: [],
  reach: [],
  requiredImports: [],
  silentDrop: undefined,
  sensitiveLog: undefined,
  testNames: undefined,
  ciWorkflow: undefined,
  ...Object.fromEntries(UNTIL_NAMED.map(({ key }) => [key, undefined]))
});
var PROBE_ZOD_MANIFEST = JSON.stringify({
  name: "probe-zod",
  private: true,
  dependencies: { zod: "^4.0.0" }
});
var PROBE_TSC_HOST_PKG = `@typescript/typescript-${process.platform}-${process.arch}`;
var PROBE_TSC_NODE_MODULES = {
  "node_modules/typescript/package.json": JSON.stringify({ name: "typescript", version: "7.0.2" }),
  [`node_modules/${PROBE_TSC_HOST_PKG}/package.json`]: JSON.stringify({
    name: PROBE_TSC_HOST_PKG,
    version: "7.0.2"
  })
};
var EFFECT_NEGATIVE_CONTROLS = [
  {
    id: "language-service-gate-missing-plugin-must-fail",
    check: "language-service-gate",
    expectedRule: "ENF-1",
    kind: "must-fail",
    expectedMessage: /compilerOptions\.plugins has no @effect\/language-service/,
    files: {
      "tsconfig.json": JSON.stringify({ compilerOptions: { strict: true } })
    }
  },
  {
    id: "language-service-gate-blocking-must-pass",
    check: "language-service-gate",
    expectedRule: "ENF-1",
    kind: "must-pass",
    files: {
      "tsconfig.json": BLOCKING_LS_TSCONFIG
    }
  },
  ...tsconfigBaseProbes,
  ...lintScopeProbes,
  {
    id: "prepare-patch-hidden-failure-must-fail",
    check: "prepare-patch",
    expectedRule: "ENF-16",
    kind: "must-fail",
    expectedMessage: /hides a failed `effect-tsgo patch`/,
    files: {
      "package.json": JSON.stringify({
        name: "probe-prepare-patch",
        private: true,
        scripts: { prepare: "effect-tsgo patch --typescript --oxlint || true" }
      })
    }
  },
  {
    id: "prepare-patch-strict-must-pass",
    check: "prepare-patch",
    expectedRule: "ENF-16",
    kind: "must-pass",
    files: {
      "package.json": JSON.stringify({
        name: "probe-prepare-patch-clean",
        private: true,
        scripts: { prepare: "effect-tsgo patch --typescript --oxlint" }
      })
    }
  },
  {
    id: "patch-trusted-dependencies-missing-must-fail",
    check: "patch-trusted-dependencies",
    expectedRule: "ENF-16",
    kind: "must-fail",
    expectedMessage: /rewrites files of @typescript\/typescript-/,
    files: {
      "package.json": JSON.stringify({
        name: "probe-patch-trusted",
        private: true,
        scripts: { prepare: "effect-tsgo patch" }
      }),
      ...PROBE_TSC_NODE_MODULES
    }
  },
  {
    id: "patch-trusted-dependencies-listed-must-pass",
    check: "patch-trusted-dependencies",
    expectedRule: "ENF-16",
    kind: "must-pass",
    files: {
      "package.json": JSON.stringify({
        name: "probe-patch-trusted-clean",
        private: true,
        scripts: { prepare: "effect-tsgo patch" },
        trustedDependencies: [PROBE_TSC_HOST_PKG]
      }),
      ...PROBE_TSC_NODE_MODULES
    }
  },
  {
    id: "lockfile-missing-must-fail",
    check: "lockfile",
    expectedRule: "ENF-15",
    kind: "must-fail",
    expectedMessage: /no bun\.lock/,
    files: {
      "package.json": JSON.stringify({ name: "probe-lockfile", private: true })
    }
  },
  {
    id: "lockfile-committed-must-pass",
    check: "lockfile",
    expectedRule: "ENF-15",
    kind: "must-pass",
    files: {
      "package.json": JSON.stringify({ name: "probe-lockfile-clean", private: true }),
      "bun.lock": `{}
`
    }
  },
  {
    id: "toolchain-pinned-missing-must-fail",
    check: "toolchain-pinned",
    expectedRule: "ENF-15",
    kind: "must-fail",
    expectedMessage: /no "packageManager"/,
    files: {
      "package.json": JSON.stringify({ name: "probe-toolchain", private: true })
    }
  },
  {
    id: "toolchain-pinned-bun-must-pass",
    check: "toolchain-pinned",
    expectedRule: "ENF-15",
    kind: "must-pass",
    files: {
      "package.json": JSON.stringify({
        name: "probe-toolchain-clean",
        private: true,
        packageManager: "bun@1.5.0"
      })
    }
  },
  ...INTERNAL_LINT_PROBES,
  {
    id: "no-unchecked-casts-plain-assertion-must-fail",
    check: "no-unchecked-casts",
    expectedRule: "STY-8",
    kind: "must-fail",
    expectedMessage: /type assertion nothing checks/,
    files: {
      "probe-cast.ts": `export const count = (value: string | number): number => value as number;
`
    }
  },
  {
    id: "no-unchecked-casts-reason-must-pass",
    check: "no-unchecked-casts",
    expectedRule: "STY-8",
    kind: "must-pass",
    files: {
      "probe-cast.ts": `// unchecked-cast: the probe proves that a written reason is accepted
export const count = (value: string | number): number => value as number;
`
    }
  },
  {
    id: "no-json-parse-call-must-fail",
    check: "no-json-parse",
    expectedRule: "SCH-1",
    kind: "must-fail",
    expectedMessage: /JSON\.parse is untyped/,
    files: {
      "probe-json.ts": `export const read = (text: string): unknown => JSON.parse(text);
`
    }
  },
  {
    id: "no-json-parse-schema-must-pass",
    check: "no-json-parse",
    expectedRule: "SCH-1",
    kind: "must-pass",
    files: {
      "probe-json.ts": `import { Schema } from "effect";
export const read = Schema.decodeUnknownEffect(Schema.fromJsonString(Schema.Struct({ a: Schema.String })));
`
    }
  },
  {
    id: "no-json-parse-zod-schema-must-pass",
    check: "no-json-parse",
    expectedRule: "SCH-1",
    kind: "must-pass",
    files: {
      "package.json": PROBE_ZOD_MANIFEST,
      "probe-json.ts": `import * as z from "zod";
const A = z.object({ a: z.string() });
export const read = (text: string) => A.safeParse(JSON.parse(text));
`
    }
  },
  {
    id: "no-json-parse-zod-unchecked-must-fail",
    check: "no-json-parse",
    expectedRule: "SCH-1",
    kind: "must-fail",
    expectedMessage: /z\.any\(\), z\.unknown\(\) and an outermost \.catch\(\) check nothing/,
    files: {
      "package.json": PROBE_ZOD_MANIFEST,
      "probe-json.ts": `import * as z from "zod";
export const read = (text: string): unknown => z.unknown().parse(JSON.parse(text));
`
    }
  },
  {
    id: "no-json-parse-effect-repo-zod-form-must-fail",
    check: "no-json-parse",
    expectedRule: "SCH-1",
    kind: "must-fail",
    expectedMessage: /Schema\.fromJsonString/,
    files: {
      "package.json": JSON.stringify({
        name: "probe-mixed",
        private: true,
        dependencies: { effect: "^4.0.0", zod: "^4.0.0" }
      }),
      "probe-json.ts": `import * as z from "zod";
export const read = (text: string) => z.string().parse(JSON.parse(text));
`
    }
  },
  {
    id: "required-imports-no-value-import-must-fail",
    check: "required-imports",
    expectedRule: "enforcement/required-imports",
    kind: "must-fail",
    expectedMessage: /modules\/b does not import defineModule from @example\/module/,
    configPatch: (config) => ({ ...config, requiredImports: [PROBE_REQUIRED_IMPORT] }),
    files: {
      "modules/a/src/a.module.ts": `import { defineModule } from "@example/module";
export const a = defineModule;
`,
      "modules/b/src/b.module.ts": `// import { defineModule } from "@example/module";
import type { defineModule } from "@example/module";
import { type defineModule as Define, ports } from "@example/module";
export const b: typeof Define = ports;
`,
      "modules/b/src/b.test.ts": `import { defineModule } from "@example/module";
export const b = defineModule;
`
    }
  },
  {
    id: "required-imports-value-import-must-pass",
    check: "required-imports",
    expectedRule: "enforcement/required-imports",
    kind: "must-pass",
    configPatch: (config) => ({ ...config, requiredImports: [PROBE_REQUIRED_IMPORT] }),
    files: {
      "modules/a/src/a.module.ts": `import { defineModule as define } from "@example/module";
export const a = define;
`
    }
  },
  {
    id: "sensitive-log-secret-name-must-fail",
    check: "sensitive-log",
    expectedRule: "OBS-7",
    kind: "must-fail",
    expectedMessage: /"password" goes into Effect\.logInfo/,
    configPatch: (config) => ({ ...config, sensitiveLog: { client: [], clientKeys: [] } }),
    files: {
      "packages/probe/src/leak.ts": `import { Effect } from "effect";
export const seen = (password: string) => Effect.logInfo("login", { password });
`
    }
  },
  {
    id: "sensitive-log-id-must-pass",
    check: "sensitive-log",
    expectedRule: "OBS-7",
    kind: "must-pass",
    configPatch: (config) => ({ ...config, sensitiveLog: { client: [], clientKeys: [] } }),
    files: {
      "packages/probe/src/ids.ts": `import { Effect } from "effect";
export const seen = (sessionId: string) => Effect.logInfo("login", { sessionId });
`
    }
  },
  {
    id: "branded-ids-raw-schema-must-fail",
    check: "branded-ids",
    expectedRule: "SCH-6",
    kind: "must-fail",
    expectedMessage: /schema field "orderId" uses raw Schema\.String without Schema\.brand/,
    configPatch: (config) => ({ ...config, brandedIds: {} }),
    files: {
      "packages/probe/src/order.ts": `import { Schema } from "effect";
export const Order = Schema.Struct({ orderId: Schema.String });
`
    }
  },
  {
    id: "branded-ids-multi-param-must-fail",
    check: "branded-ids",
    expectedRule: "VAL-7",
    kind: "must-fail",
    expectedMessage: /accepts 2 unbranded primitive ID parameters \(userId, orderId\)/,
    configPatch: (config) => ({ ...config, brandedIds: {} }),
    files: {
      "packages/probe/src/assign.ts": "export const assign = (userId: string, orderId: string): string => `${userId}:${orderId}`;\n"
    }
  },
  {
    id: "branded-ids-branded-must-pass",
    check: "branded-ids",
    expectedRule: "SCH-6",
    kind: "must-pass",
    configPatch: (config) => ({ ...config, brandedIds: {} }),
    files: {
      "packages/probe/src/order.ts": `import { Schema } from "effect";
const OrderId = Schema.NonEmptyString.pipe(Schema.brand("OrderId"));
type OrderId = typeof OrderId.Type;
export const Order = Schema.Struct({ orderId: OrderId });
export const read = (orderId: OrderId): string => orderId;
`
    }
  },
  {
    id: "scope-reads-nothing-dead-pattern-must-fail",
    check: "scope-reads-nothing",
    expectedRule: "ENF-5",
    kind: "must-fail",
    expectedMessage: /scopes\.portImplementations: `packages\/probe\/src\/ports\/\*\*` matches no file/,
    configPatch: (config) => ({ ...config, ...probeScopes(["packages/probe/src/ports/**"]) }),
    files: { "packages/probe/src/probe.ts": `export const probe = 1;
` }
  },
  {
    id: "scope-reads-nothing-empty-list-must-pass",
    check: "scope-reads-nothing",
    expectedRule: "ENF-5",
    kind: "must-pass",
    configPatch: (config) => ({ ...config, ...probeScopes([]) }),
    files: { "packages/probe/src/probe.ts": `export const probe = 1;
` }
  },
  ...tsStackPolicyNegativeControls(),
  ...toolchainConsistencyNegativeControls("ENF-15", ["bun"])
];

// packs/effect-ts/checks/src/rules/boundaries.ts
var backendBody = (file, config) => isServerBackend(file.path, config) && !inScope(file.path, config.scopes.entry);
var backendBodies = (sources, config) => sources.filter((file) => backendBody(file, config));
var ambientTimeTargets = (sources, config, today) => sources.filter((file) => !inScope(file.path, config.scopes.entry) && (isServerBackend(file.path, config) || isBrowserEffect(file.path, config) && !isDeferredBrowserEffect(file.path, "no-ambient-time", config, today)));
var AMBIENT_MARKER = "ambient-time:";
var AMBIENT_MEMBERS = ["Date.now", "Bun.sleep", "performance.now"];
var AMBIENT_GLOBALS = ["setTimeout", "setInterval"];
var noAmbientTime = {
  perFile: ownFile,
  info: { id: "no-ambient-time", rules: ["SCHED-1"], summary: "\uBC31\uC5D4\uB4DC\xB7browserEffect \uCF54\uB4DC\uC758 Date.now\xB7new Date()\xB7setTimeout \uB4F1 \uC8FC\uBCC0 \uC2DC\uAC04 \uC0AC\uC6A9" },
  run: (sources, config, _root, today) => ambientTimeTargets(sources, config, today).flatMap((file) => [...walk(file.program)].flatMap((node) => {
    let what;
    if (node.type === "MemberExpression") {
      const member = `${name(child(node, "object")) ?? ""}.${name(child(node, "property")) ?? ""}`;
      if (AMBIENT_MEMBERS.includes(member))
        what = member;
    } else if (node.type === "CallExpression") {
      const callee = name(child(node, "callee"));
      if (callee !== undefined && AMBIENT_GLOBALS.includes(callee))
        what = callee;
    } else if (node.type === "NewExpression") {
      if (name(child(node, "callee")) === "Date" && children(node, "arguments").length === 0)
        what = "new Date()";
    }
    return what === undefined || marked(file, node, AMBIENT_MARKER) ? [] : [
      violation("no-ambient-time", file, node, `${what} is ambient time: use Clock/DateTime.now, Effect.sleep/Schedule and timeoutOrElse (or \`// ${AMBIENT_MARKER} <why>\`)`)
    ];
  })),
  examined: (config, _root, sources, today) => ambientTimeTargets(sources, config, today).length
};
var noEffectPromise = {
  perFile: ownFile,
  info: { id: "no-effect-promise", rules: ["ERR-10"], summary: "\uAC70\uC808\uC744 defect\uB85C \uB9CC\uB4DC\uB294 Effect.promise" },
  run: (sources) => sources.flatMap((file) => [...walk(file.program)].filter((node) => node.type === "MemberExpression" && name(child(node, "object")) === "Effect" && name(child(node, "property")) === "promise").map((node) => violation("no-effect-promise", file, node, "Effect.promise makes a rejection a defect: Effect.tryPromise with a tagged error in catch"))),
  examined: everySource
};
var SYNC_FS = /^(access|appendFile|chmod|chown|close|copyFile|cp|fstat|lstat|mkdir|mkdtemp|open|opendir|read|readdir|readFile|readlink|realpath|rename|rm|rmdir|stat|symlink|truncate|unlink|utimes|write|writeFile)Sync$/;
var effectFolders = (root) => everyManifest(root).filter((manifest) => usesEffect(manifest) || peersOnEffect(manifest)).map(({ path }) => path.slice(0, -"package.json".length));
var syncFsJudged = (sources, config, root) => {
  const folders = effectFolders(root);
  const effectCode = (file) => folders.some((folder) => file.path.startsWith(folder)) || specifiers(file).some(({ value }) => effectFamily(packageOf(value)));
  return sources.filter((file) => backendBody(file, config) && effectCode(file));
};
var noSyncFsOutsideTry = {
  perFile: (_config, root) => effectFolders(root),
  info: { id: "no-sync-fs-outside-try", rules: ["ERR-10"], summary: "Effect.try \uBC16\uC758 \uB3D9\uAE30 node:fs \uD638\uCD9C (Effect\uB97C \uC4F0\uC9C0 \uC54A\uB294 \uD328\uD0A4\uC9C0\uB294 \uBCF4\uC9C0 \uC54A\uB294\uB2E4)" },
  run: (sources, config, root) => syncFsJudged(sources, config, root).flatMap((file) => [...walkWithAncestors(file.program)].flatMap(({ node, ancestors }) => {
    if (node.type !== "CallExpression")
      return [];
    const callee = child(node, "callee");
    const called = callee?.type === "MemberExpression" ? name(child(callee, "property")) : name(callee);
    if (called === undefined || !SYNC_FS.test(called))
      return [];
    if (ancestors.some((ancestor) => calleeName(ancestor) === "Effect.try"))
      return [];
    return [
      violation("no-sync-fs-outside-try", file, node, `${called} throws synchronously: call it inside Effect.try({ try, catch }) (or use node:fs/promises in Effect.tryPromise)`)
    ];
  })),
  examined: (config, root, sources) => syncFsJudged(sources, config, root).length
};
var isJson = (node) => name(node) === "JSON" || node?.type === "MemberExpression" && name(child(node, "property")) === "JSON";
function parsesJson(node) {
  if (node.type === "MemberExpression") {
    const object = child(node, "object");
    const property = child(node, "property");
    if (isJson(object) && (name(property) === "parse" || property?.type === "Literal" && Reflect.get(property, "value") === "parse"))
      return "JSON.parse";
    return object?.type === "NewExpression" && name(child(object, "callee")) === "Response" && name(property) === "json" ? "new Response(\u2026).json()" : undefined;
  }
  const pattern = node.type === "VariableDeclarator" && isJson(child(node, "init")) ? child(node, "id") : undefined;
  return pattern?.type === "ObjectPattern" && children(pattern, "properties").some((property) => name(child(property, "key")) === "parse") ? "JSON.parse" : undefined;
}
var manifestsOf = untilChange();
var everyManifest = (root) => manifestsOf(root, () => [...manifests(root), ...pnpmMembers(root)]);
var peersOnEffect = (manifest) => Object.keys(record2(manifest.json["peerDependencies"])).some(effectFamily);
var zodRepository = (all) => all.some((manifest) => deps(manifest).some((dep) => dep.name === "zod")) && !all.some((manifest) => usesEffect(manifest) || peersOnEffect(manifest));
var ZOD_PARSERS = new Set(["parse", "safeParse", "parseAsync", "safeParseAsync"]);
var UNCHECKED = new Set(["any", "unknown", "custom"]);
var HOLLOW = new Set(["optional", "nullable", "nullish", "readonly", "default", "brand", "describe", "meta", "transform"]);
var TYPE_ONLY = new Set([
  "TSAsExpression",
  "TSSatisfiesExpression",
  "TSNonNullExpression",
  "TSTypeAssertion",
  "TSInstantiationExpression",
  "ParenthesizedExpression",
  "ChainExpression"
]);
var unwrap = (node) => node !== undefined && TYPE_ONLY.has(node.type) ? unwrap(child(node, "expression")) : node;
var fromZod = (source) => source.includes("zod");
function bindingsOf(program) {
  const inits = new Map;
  const imports = new Map;
  const annotated = [];
  const generics = [];
  const bind = (id, init) => {
    if (id !== undefined)
      inits.set(id, [...inits.get(id) ?? [], init]);
  };
  for (const node of walk(program)) {
    if (node.type === "VariableDeclarator") {
      const id = child(node, "id");
      const init = child(node, "init");
      if (id === undefined || init === undefined)
        continue;
      if (id.type === "ObjectPattern")
        for (const property of children(id, "properties"))
          bind(name(child(property, "value")), init);
      else
        bind(name(id), init);
    } else if (node.type === "FunctionDeclaration")
      bind(name(child(node, "id")), node);
    else if (node.type === "ImportDeclaration") {
      const source = Reflect.get(child(node, "source") ?? {}, "value");
      if (typeof source !== "string")
        continue;
      for (const specifier of children(node, "specifiers")) {
        const local = name(child(specifier, "local"));
        if (local !== undefined)
          imports.set(local, { source, exported: name(child(specifier, "imported")) });
      }
    } else if (node.type === "Identifier" && child(node, "typeAnnotation") !== undefined)
      annotated.push(node);
    else if (node.type === "TSTypeParameter")
      generics.push(node);
  }
  const zodTypes = new Set([...imports].filter(([, from]) => fromZod(from.source)).map(([local]) => local));
  const namesZod = (type) => type !== undefined && [...walk(type)].some((part) => zodTypes.has(name(part) ?? ""));
  for (const generic of generics) {
    const id = name(child(generic, "name"));
    if (id !== undefined && namesZod(child(generic, "constraint")))
      zodTypes.add(id);
  }
  const zodTyped = new Set(annotated.filter((node) => namesZod(child(node, "typeAnnotation"))).map((node) => name(node) ?? ""));
  return { inits, imports, zodTyped };
}
var FUNCTIONS3 = new Set(["FunctionDeclaration", "FunctionExpression", "ArrowFunctionExpression"]);
function returnsOf(fn) {
  const body = child(fn, "body");
  if (body === undefined)
    return [];
  if (body.type !== "BlockStatement")
    return [body];
  return [...walkWithAncestors(body)].flatMap(({ node, ancestors }) => node.type === "ReturnStatement" && !ancestors.some((outer) => FUNCTIONS3.has(outer.type)) ? [child(node, "argument") ?? node] : []);
}
function rootOf(node) {
  const bare = unwrap(node);
  if (bare?.type === "MemberExpression")
    return rootOf(child(bare, "object"));
  if (bare?.type === "CallExpression")
    return rootOf(child(bare, "callee"));
  return bare;
}
function isSchemaRoot(root, bindings, workspace, seen = new Set) {
  if (root?.type !== "Identifier")
    return false;
  const id = name(root) ?? "";
  const from = bindings.imports.get(id)?.source;
  if (from !== undefined)
    return fromZod(from) || /^(\.|\/|#|@\/|~\/)/.test(from) || [...workspace].some((own) => from === own || from.startsWith(`${own}/`));
  const inits = bindings.inits.get(id);
  if (inits === undefined)
    return bindings.zodTyped.has(id);
  if (seen.has(id))
    return false;
  const next = new Set(seen).add(id);
  const fromSchema = (value) => isSchemaRoot(rootOf(value), bindings, workspace, next);
  return inits.every((init) => {
    const value = unwrap(init) ?? init;
    if (!FUNCTIONS3.has(value.type))
      return fromSchema(value);
    const returned = returnsOf(value);
    return returned.length > 0 && returned.every(fromSchema);
  });
}
function checksNothing2(expression, bindings, seen = new Set) {
  const node = unwrap(expression);
  if (node === undefined || seen.has(node))
    return false;
  const next = new Set(seen).add(node);
  if (node.type === "Identifier")
    return (bindings.inits.get(name(node) ?? "") ?? []).some((init) => checksNothing2(init, bindings, next));
  if (node.type !== "CallExpression")
    return false;
  const callee = unwrap(child(node, "callee"));
  const args = children(node, "arguments");
  if (callee?.type === "Identifier") {
    const factories = (bindings.inits.get(name(callee) ?? "") ?? []).map((init) => unwrap(init) ?? init).filter((init) => FUNCTIONS3.has(init.type));
    if (factories.some((factory) => returnsOf(factory).some((value) => checksNothing2(value, bindings, next))))
      return true;
    const called = bindings.imports.get(name(callee) ?? "")?.exported ?? name(callee) ?? "";
    if (called === "catch" || UNCHECKED.has(called) && args.length === 0)
      return true;
    return HOLLOW.has(called) && checksNothing2(args[0], bindings, next);
  }
  if (callee?.type !== "MemberExpression")
    return false;
  const object = unwrap(child(callee, "object"));
  const method = name(child(callee, "property")) ?? "";
  if (UNCHECKED.has(method) && args.length === 0 && object?.type === "Identifier")
    return true;
  if (method === "catch")
    return true;
  if (!HOLLOW.has(method))
    return false;
  const imported = bindings.imports.get(name(object) ?? "");
  const namespace = name(object) === "z" || imported !== undefined && fromZod(imported.source) && (imported.exported ?? "z") === "z";
  return checksNothing2(object, bindings, next) || namespace && checksNothing2(args[0], bindings, next);
}
function readBySchema(node, ancestors, bindings, workspace) {
  const call = ancestors.at(-1);
  const reader = ancestors.at(-2);
  if (call?.type !== "CallExpression" || child(call, "callee") !== node || reader?.type !== "CallExpression")
    return false;
  if (children(reader, "arguments")[0] !== call)
    return false;
  const callee = unwrap(child(reader, "callee"));
  if (callee?.type !== "MemberExpression" || !ZOD_PARSERS.has(name(child(callee, "property")) ?? ""))
    return false;
  const schema = child(callee, "object");
  const root = rootOf(schema);
  const held = root?.type === "ThisExpression" ? unwrap(schema)?.type !== "ThisExpression" : isSchemaRoot(root, bindings, workspace);
  return held && !checksNothing2(schema, bindings);
}
function jsonReaders(root) {
  const all = everyManifest(root);
  return {
    zod: zodRepository(all),
    workspace: new Set(all.flatMap((manifest) => typeof manifest.json["name"] === "string" ? [manifest.json["name"]] : []))
  };
}
var noJsonParse = {
  info: { id: "no-json-parse", rules: ["SCH-1", "SCH-4"], summary: "Schema \uB300\uC2E0 JSON.parse\uB098 new Response(\u2026).json()\uC73C\uB85C \uC77D\uB294 JSON (zod \uC800\uC7A5\uC18C\uB294 zod \uC2A4\uD0A4\uB9C8\uAC00 \uBC14\uB85C \uBC1B\uB294 JSON.parse\uB97C \uBC1B\uB294\uB2E4)" },
  perFile: (_config, root) => {
    const { zod, workspace } = jsonReaders(root);
    return [zod, [...workspace]];
  },
  run: (sources, _config, root) => {
    const { zod, workspace } = jsonReaders(root);
    const fix = zod ? "read it with a zod schema, the JSON.parse call as its direct argument (`<schema>.parse(JSON.parse(text))`, safeParse and the async forms); z.any(), z.unknown() and an outermost .catch() check nothing, and a reader that takes any JSON on purpose says z.json()" : "decode with a module-level Schema.decodeUnknown*(Schema.fromJsonString(X)); where the runtime cannot load Effect, call a decoder the build generates from that Schema into a `*.gen.ts` file";
    return sources.flatMap((file) => {
      const bindings = zod ? bindingsOf(file.program) : undefined;
      return [...walkWithAncestors(file.program)].flatMap(({ node, ancestors }) => {
        const what = parsesJson(node);
        if (what === undefined || what === "JSON.parse" && bindings !== undefined && readBySchema(node, ancestors, bindings, workspace))
          return [];
        return [violation("no-json-parse", file, node, `${what} is untyped: ${fix}`)];
      });
    });
  },
  examined: everySource
};
var INLINE_UI_MARKER = "inline-ui:";
var HTML_RESPONSE_HELPERS = ["c.html", "ctx.html", "context.html", "HttpServerResponse.html", "HttpServerResponse.htmlRaw"];
var HTML_CONTENT_TYPE = /text\/html/i;
var HTML_MARKUP = /<!doctype\s+html|<(?:html|body|script|form|input|textarea|canvas)(?=[\s/>]|$)/i;
var literalText = (file, node) => {
  if (node.type === "Literal") {
    const value = Reflect.get(node, "value");
    return typeof value === "string" ? value : undefined;
  }
  if (node.type === "TemplateLiteral")
    return children(node, "quasis").map((quasi) => file.text.slice(quasi.start, quasi.end)).join("");
  return;
};
var helperName = (node) => {
  if (node.type === "CallExpression")
    return calleeName(node);
  if (node.type !== "TaggedTemplateExpression")
    return;
  const tag = child(node, "tag");
  if (tag?.type !== "MemberExpression")
    return;
  const object = name(child(tag, "object"));
  const property = name(child(tag, "property"));
  return object === undefined || property === undefined ? undefined : `${object}.${property}`;
};
var COMPARISON_OPS = new Set(["===", "!==", "==", "!="]);
var COMPARISON_METHODS = new Set([
  "startsWith",
  "includes",
  "endsWith",
  "indexOf",
  "lastIndexOf",
  "has"
]);
var HTML_EXTENSION_KEY = /^\.?html?$/i;
var NON_HTML_EXTENSION_KEY = /^\.?(?:css|js|mjs|cjs|ts|json|md|markdown|txt|csv|xml|svg|png|jpe?g|gif|webp|avif|ico|pdf|wasm|woff2?|ttf|otf|mp3|mp4|webm|ogg|wav|zip|gz|tar|ics|rtf|yaml|yml|toml)$/i;
var MIME_TYPE_KEY = /^[a-z0-9.+-]+\/[a-z0-9.+-]+(?:\s*;.*)?$/i;
var propertyKeyText = (prop) => {
  const key = child(prop, "key");
  if (key === undefined)
    return;
  if (Reflect.get(prop, "computed") !== true && key.type === "Identifier")
    return name(key);
  if (key.type === "Literal") {
    const value = Reflect.get(key, "value");
    return typeof value === "string" ? value : undefined;
  }
  return;
};
function isMimeComparisonOrLookupTable(file, node, text, ancestors) {
  let target = node;
  let parentIndex = ancestors.length - 1;
  while (parentIndex >= 0) {
    const ancestor = ancestors[parentIndex];
    if (ancestor === undefined || !TYPE_ONLY.has(ancestor.type))
      break;
    target = ancestor;
    parentIndex -= 1;
  }
  const parent = parentIndex >= 0 ? ancestors[parentIndex] : undefined;
  if (parent === undefined)
    return false;
  if (parent.type === "BinaryExpression") {
    const operator = Reflect.get(parent, "operator");
    return typeof operator === "string" && COMPARISON_OPS.has(operator);
  }
  if (parent.type === "SwitchCase") {
    return child(parent, "test") === target;
  }
  if (parent.type === "CallExpression") {
    if (!children(parent, "arguments").includes(target))
      return false;
    const callee = unwrap(child(parent, "callee"));
    if (callee?.type !== "MemberExpression")
      return false;
    const method = name(child(callee, "property"));
    return method !== undefined && COMPARISON_METHODS.has(method);
  }
  if (parent.type === "Property") {
    const container = parentIndex > 0 ? ancestors[parentIndex - 1] : undefined;
    if (container?.type !== "ObjectExpression")
      return false;
    const props = children(container, "properties").filter((one) => one.type === "Property");
    if (child(parent, "key") === target) {
      if (!/^text\/html(?:\s*;|$)/i.test(text.trim()))
        return false;
      const valNode = child(parent, "value");
      const valText = valNode === undefined ? undefined : literalText(file, valNode);
      if (valText === undefined || !HTML_EXTENSION_KEY.test(valText.trim()))
        return false;
      return props.some((other) => {
        if (other === parent)
          return false;
        const otherKey = propertyKeyText(other);
        if (otherKey === undefined || !MIME_TYPE_KEY.test(otherKey.trim()) || /^text\/html(?:\s*;|$)/i.test(otherKey.trim()))
          return false;
        const otherValNode = child(other, "value");
        const otherValText = otherValNode === undefined ? undefined : literalText(file, otherValNode);
        return otherValText !== undefined && NON_HTML_EXTENSION_KEY.test(otherValText.trim());
      });
    }
    if (child(parent, "value") === target) {
      if (!/^text\/html(?:\s*;|$)/i.test(text.trim()))
        return false;
      const ownKey = propertyKeyText(parent);
      if (ownKey === undefined || !HTML_EXTENSION_KEY.test(ownKey.trim()))
        return false;
      return props.some((other) => {
        if (other === parent)
          return false;
        const otherKey = propertyKeyText(other);
        if (otherKey === undefined || !NON_HTML_EXTENSION_KEY.test(otherKey.trim()))
          return false;
        const otherValNode = child(other, "value");
        const otherValText = otherValNode === undefined ? undefined : literalText(file, otherValNode);
        return otherValText !== undefined && MIME_TYPE_KEY.test(otherValText.trim()) && !/^text\/html(?:\s*;|$)/i.test(otherValText.trim());
      });
    }
  }
  return false;
}
var noInlineUi = {
  perFile: ownFile,
  info: { id: "no-inline-ui", rules: ["architecture-review/api-no-inline-ui"], summary: "\uBC31\uC5D4\uB4DC \uCF54\uB4DC\uC758 text/html \uC751\uB2F5\uACFC HTML \uD654\uBA74 \uBB38\uC790\uC5F4" },
  run: (sources, config) => backendBodies(sources, config).flatMap((file) => [...walkWithAncestors(file.program)].flatMap(({ node, ancestors }) => {
    let what;
    const helper = helperName(node);
    if (helper !== undefined && HTML_RESPONSE_HELPERS.includes(helper))
      what = `${helper}(\u2026)`;
    else {
      const text = literalText(file, node);
      if (text !== undefined && HTML_MARKUP.test(text))
        what = "an HTML document or interactive element in a string";
      else if (text !== undefined && HTML_CONTENT_TYPE.test(text) && !isMimeComparisonOrLookupTable(file, node, text, ancestors))
        what = "a text/html content type";
    }
    return what === undefined || marked(file, node, INLINE_UI_MARKER) ? [] : [
      violation("no-inline-ui", file, node, `${what} renders a screen in backend code: screens live in the UI apps, the server sends data (or \`// ${INLINE_UI_MARKER} <why>\`)`)
    ];
  })),
  examined: (config, _root, sources) => backendBodies(sources, config).length
};
var isFunction = (node) => node?.type === "ArrowFunctionExpression" || node?.type === "FunctionExpression";
var isEffectFn = (node) => node?.type === "CallExpression" && (calleeName(node) === "Effect.fn" || calleeName(child(node, "callee")) === "Effect.fn");
var annotatedShape = (type) => {
  if (type?.type === "TSTypeAnnotation")
    return annotatedShape(child(type, "typeAnnotation"));
  if (type?.type === "TSTypeReference")
    return name(child(type, "typeName"));
  if (type?.type === "TSIndexedAccessType")
    return annotatedShape(child(type, "objectType"));
  return;
};
var isShape = (type) => type?.endsWith("Shape") ?? false;
var portLiterals = (file) => [...walk(file.program)].flatMap((node) => {
  if (node.type === "CallExpression") {
    const callee = child(node, "callee");
    const [first, second] = children(node, "arguments");
    if (callee?.type === "MemberExpression" && name(child(callee, "property")) === "of" && /^[A-Z]/.test(name(child(callee, "object")) ?? "") && first?.type === "ObjectExpression")
      return [first];
    if (calleeName(node) === "Layer.succeed" && second?.type === "ObjectExpression")
      return [second];
    return [];
  }
  if (isFunction(node) || node.type === "FunctionDeclaration") {
    if (!isShape(annotatedShape(child(node, "returnType"))))
      return [];
    const body = child(node, "body");
    if (body?.type === "ObjectExpression")
      return [body];
    if (body === undefined)
      return [];
    return [...walk(body)].filter((inner) => inner.type === "ReturnStatement").flatMap((inner) => {
      const argument = child(inner, "argument");
      return argument?.type === "ObjectExpression" ? [argument] : [];
    });
  }
  return [];
});
var effectValue = (node) => {
  if (node?.type !== "CallExpression")
    return false;
  const callee = child(node, "callee");
  const piped = () => children(node, "arguments").some((argument) => effectValue(argument) || name(child(argument, "object")) === "Effect");
  if (callee?.type !== "MemberExpression")
    return name(callee) === "pipe" && piped();
  const object = child(callee, "object");
  const member = name(child(callee, "property")) ?? "";
  if (name(object) === "Effect")
    return !/^(?:run|is|fn)/.test(member);
  return member === "pipe" && (effectValue(object) || piped());
};
var returnsEffect = (method) => {
  const annotation = child(method, "returnType");
  const type = annotation === undefined ? undefined : child(annotation, "typeAnnotation");
  const typeName = type?.type === "TSTypeReference" ? child(type, "typeName") : undefined;
  if (typeName !== undefined && (name(typeName) === "Effect" || name(child(typeName, "left")) === "Effect"))
    return true;
  const body = child(method, "body");
  if (body === undefined)
    return false;
  if (body.type !== "BlockStatement")
    return effectValue(body);
  return [...walkWithAncestors(body)].some(({ node, ancestors }) => node.type === "ReturnStatement" && !ancestors.some(isFunction) && effectValue(child(node, "argument")));
};
var builtIntoPorts = (file) => {
  const tags = portTags(file);
  return new Set([...walk(file.program)].flatMap((node) => {
    if (node.type !== "CallExpression")
      return [];
    const callee = child(node, "callee");
    const [first, second] = children(node, "arguments");
    const given = calleeName(node) === "Layer.succeed" ? second : callee?.type === "MemberExpression" && name(child(callee, "property")) === "of" && tags.has(name(child(callee, "object")) ?? "") ? first : undefined;
    const built = given?.type === "NewExpression" ? name(child(given, "callee")) : undefined;
    return built === undefined ? [] : [built];
  }));
};
var portTags = (file) => new Set([...walk(file.program)].flatMap((node) => {
  const ids = node.type === "ImportDeclaration" ? /^effect(?:\/|$)/.test(String(Reflect.get(child(node, "source") ?? {}, "value"))) ? [] : children(node, "specifiers").map((one) => child(one, "local")) : node.type === "VariableDeclarator" || node.type === "ClassDeclaration" ? [child(node, "id")] : [];
  return ids.map((id) => name(id) ?? "").filter((id) => /^[A-Z]/.test(id));
}));
var classMethods = (file, bare) => {
  const built = builtIntoPorts(file);
  return [...walk(file.program)].flatMap((node) => {
    if (node.type !== "ClassDeclaration" && node.type !== "ClassExpression")
      return [];
    const own = name(child(node, "id")) ?? "(class)";
    const implemented = children(node, "implements").map((one) => {
      const named = child(one, "expression");
      return name(named?.type === "MemberExpression" ? child(named, "property") : named) ?? "";
    });
    const all = built.has(own) || implemented.some((type) => isShape(type));
    if (!all && implemented.length === 0)
      return [];
    const body = child(node, "body");
    return (body === undefined ? [] : children(body, "body")).flatMap((member) => {
      const key = child(member, "key");
      const hidden = Reflect.get(member, "accessibility") === "private" || Reflect.get(member, "accessibility") === "protected";
      if (hidden || Reflect.get(member, "static") === true || key?.type === "PrivateIdentifier")
        return [];
      const value = child(member, "value");
      const method = member.type === "MethodDefinition" && Reflect.get(member, "kind") === "method" && value?.type !== "TSEmptyBodyFunctionExpression" || member.type === "PropertyDefinition" && bare(value);
      if (!method)
        return [];
      const shaped = isShape(annotatedShape(child(member, "typeAnnotation")));
      if (!all && !shaped && (value === undefined || !returnsEffect(value)))
        return [];
      return [{ node: member, method: `${own}.${name(key) ?? "(computed)"}` }];
    });
  });
};
var portFiles = (sources, config) => sources.filter((file) => inScope(file.path, config.scopes.portImplementations));
var effectFnPortMethods = {
  perFile: ownFile,
  info: { id: "effect-fn-port-methods", rules: ["OBS-1"], summary: "Effect.fn\uC774 \uC544\uB2CC \uD3EC\uD2B8 \uAD6C\uD604 \uBA54\uC11C\uB4DC" },
  run: (sources, config) => portFiles(sources, config).flatMap((file) => {
    const locals = new Map([...walk(file.program)].flatMap((node) => {
      if (node.type !== "VariableDeclarator")
        return [];
      const id = name(child(node, "id"));
      const init = child(node, "init");
      return id === undefined || init === undefined ? [] : [[id, init]];
    }));
    const bare = (value) => isFunction(value) || value?.type === "Identifier" && isFunction(locals.get(name(value) ?? ""));
    const fromLiterals = portLiterals(file).flatMap((literal) => children(literal, "properties").filter((property) => property.type === "Property" && (Reflect.get(property, "method") === true || bare(child(property, "value")))).map((property) => violation("effect-fn-port-methods", file, property, `port method ${name(child(property, "key")) ?? "(computed)"} is a bare function: Effect.fn("Impl.method")(function* (\u2026) { \u2026 })`)));
    const fromAnnotations = [...walk(file.program)].flatMap((node) => {
      if (node.type !== "VariableDeclarator")
        return [];
      const id = child(node, "id");
      if (!isShape(annotatedShape(child(id ?? node, "typeAnnotation"))))
        return [];
      const init = child(node, "init");
      return isFunction(init) && !isEffectFn(init) ? [violation("effect-fn-port-methods", file, node, `port method ${name(id) ?? "(pattern)"} is a bare function: Effect.fn("Impl.method")(function* (\u2026) { \u2026 })`)] : [];
    });
    const fromClasses = classMethods(file, bare).map(({ node, method }) => violation("effect-fn-port-methods", file, node, `port method ${method} of a class is a bare function: readonly ${method.slice(method.indexOf(".") + 1)} = Effect.fn("${method}")(function* (\u2026) { \u2026 })`));
    return [...fromLiterals, ...fromAnnotations, ...fromClasses];
  }),
  examined: (config, _root, sources) => portFiles(sources, config).length
};

// packs/effect-ts/checks/src/rules/cycles.ts
var byPath = (a, b) => a.file.path < b.file.path ? -1 : 1;
function graphOf(sources, root, exclude) {
  const nodes = sources.map((file) => ({ file, imports: new Map, order: -1, low: 0, open: false })).sort(byPath);
  const known = new Map(nodes.map((node) => [node.file.path, node]));
  const workspace = loadWorkspacePackages(root, exclude);
  const resolve = importResolver(root);
  const lost = [];
  for (const node of nodes) {
    const found = new Map;
    for (const spec of specifiers(node.file)) {
      if (spec.typeOnly || spec.names?.every((one) => one.typeOnly) === true)
        continue;
      const to = resolve(node.file.path, spec.value, false);
      if (to.kind === "nowhere")
        lost.push({
          check: "import-cycles",
          path: node.file.path,
          line: lineOf(node.file.text, spec.node.start),
          message: `the file imports ${spec.value}: ${to.why}, so what it closes is not judged: fix the path or the "imports"`
        });
      const paths = to.kind === "place" ? [to.file] : to.kind === "package" ? workspace.resolve(to.specifier, { includeTypes: false }) : [];
      for (const path of paths) {
        const target = path === undefined ? undefined : known.get(path);
        if (target !== undefined)
          found.set(target, Math.min(found.get(target) ?? spec.node.start, spec.node.start));
      }
    }
    node.imports = new Map([...found].sort(([a], [b]) => byPath(a, b)));
  }
  return { nodes, lost };
}
function components(nodes) {
  const found = [];
  const stack = [];
  const calls = [];
  let seen = 0;
  const enter = (node) => {
    node.order = node.low = seen++;
    node.open = true;
    stack.push(node);
    calls.push({ node, rest: node.imports.keys() });
  };
  for (const start of nodes) {
    if (start.order !== -1)
      continue;
    enter(start);
    for (let call = calls.at(-1);call !== undefined; call = calls.at(-1)) {
      const { node, rest } = call;
      const next = rest.next();
      if (next.done !== true) {
        if (next.value.order === -1)
          enter(next.value);
        else if (next.value.open)
          node.low = Math.min(node.low, next.value.order);
        continue;
      }
      calls.pop();
      const parent = calls.at(-1)?.node;
      if (parent !== undefined)
        parent.low = Math.min(parent.low, node.low);
      if (node.low !== node.order)
        continue;
      const component = stack.splice(stack.lastIndexOf(node));
      for (const member of component)
        member.open = false;
      found.push(component);
    }
  }
  return found;
}
function closedPath(start, component) {
  const members = new Set(component);
  const from = new Map;
  const queue = [start];
  for (const node of queue) {
    for (const target of node.imports.keys()) {
      if (target === start) {
        if (node === start && members.size > 1)
          continue;
        const back = [start];
        for (let at = node;at !== undefined && at !== start; at = from.get(at))
          back.push(at);
        back.push(start);
        return back.reverse();
      }
      if (members.has(target) && !from.has(target)) {
        from.set(target, node);
        queue.push(target);
      }
    }
  }
  return;
}
function cycleOf(component) {
  const sorted = [...component].sort(byPath);
  const [first] = sorted;
  if (first === undefined)
    return [];
  const path = closedPath(first, component);
  const [, second] = path ?? [];
  const at = second === undefined ? undefined : first.imports.get(second);
  if (path === undefined || at === undefined)
    return [];
  const shown = path.map((node) => node.file.path).join(" -> ");
  return [
    {
      check: "import-cycles",
      path: first.file.path,
      line: lineOf(first.file.text, at),
      members: sorted.map((node) => node.file.path),
      metric: component.length,
      message: component.length === 1 ? `the file imports itself (${shown}): remove that import` : `import cycle of ${component.length} files, the shortest through this one is ${shown}: move what they need from each other into a third file, or make the import type-only (\`import type\`)`
    }
  ];
}
var importCycles = {
  info: {
    id: "import-cycles",
    rowIsSize: true,
    rules: ["ENF-4"],
    summary: "\uC2E4\uD589 \uC2DC\uC810\uC5D0 \uB0A8\uB294 import\uC758 \uC21C\uD658: \uC11C\uB85C \uC774\uC5B4\uC9C0\uB294 \uD30C\uC77C \uBB36\uC74C(2\uAC1C \uC774\uC0C1)\uACFC \uC790\uAE30 \uC790\uC2E0\uC758 import"
  },
  run: (sources, config, root) => {
    const { nodes, lost } = graphOf(sources, root, config.stackPolicy?.exclude ?? []);
    return [...components(nodes).flatMap(cycleOf), ...lost];
  },
  examined: everySource
};

// packs/effect-ts/checks/src/rules/reach.ts
import { join as join24, posix as posix12 } from "path";
function resolverOf(root, workspace) {
  const resolve = importResolver(root);
  const targets = new Map;
  const packaged = new Map;
  return {
    target: (from, specifier, typeOnly) => {
      const key = `${posix12.dirname(from)}\x00${typeOnly}\x00${specifier}`;
      const known = targets.get(key);
      if (known !== undefined)
        return known;
      const to = resolve(from, specifier, typeOnly);
      targets.set(key, to);
      return to;
    },
    packaged: (specifier, includeTypes) => {
      const key = `${includeTypes}\x00${specifier}`;
      const known = packaged.get(key);
      if (known !== undefined)
        return known;
      const found = workspace.resolve(specifier, { includeTypes });
      packaged.set(key, found);
      return found;
    }
  };
}
function getOrParse(root, path, cache) {
  const cached = cache.get(path);
  if (cached !== undefined)
    return cached;
  const full = join24(root, path);
  if (!existsSync2(full))
    return;
  const parsed = parseSource(path, readFileSync2(full, "utf8"));
  cache.set(path, parsed);
  return parsed;
}
var entriesOf = (rule, root, roots, cache) => loadMatchingSources(root, roots, rule.from, rule.exclude ?? [], cache);
function stepsOf(rule, refused, resolve, file) {
  return specifiers(file).flatMap((spec) => {
    if (spec.typeOnly && rule.allowTypeImports)
      return [];
    const at = spec.node.start;
    const to = resolve.target(file.path, spec.value, spec.typeOnly);
    if (to.kind === "nowhere")
      return [{ at, target: spec.value, kind: "lost", why: to.why }];
    if (to.kind === "place") {
      const target = to.file;
      if (target === undefined)
        return [];
      return [{ at, target, kind: refused(target) ? "forbidden" : "on", tail: [target] }];
    }
    const ext = externalName(to.specifier);
    const extMatched = refused(ext);
    if (extMatched || refused(spec.value)) {
      const shown = extMatched ? ext : spec.value;
      return [{ at, target: shown, kind: "forbidden", tail: [shown] }];
    }
    return resolve.packaged(to.specifier, !rule.allowTypeImports).map((target) => {
      if (refused(target))
        return { at, target, kind: "forbidden", tail: [spec.value, target] };
      return { at, target, kind: "on", tail: [`${spec.value} (${target})`] };
    });
  });
}
function reaching(graph) {
  const importers = new Map;
  const found = new Set;
  for (const [path, steps] of graph)
    for (const step of steps) {
      if (step.kind !== "on")
        found.add(path);
      else {
        const known = importers.get(step.target);
        if (known === undefined)
          importers.set(step.target, [path]);
        else
          known.push(path);
      }
    }
  for (const path of found)
    for (const from of importers.get(path) ?? [])
      found.add(from);
  return found;
}
var chainOf = (visit) => {
  const parts = [];
  for (let at = visit;at !== undefined; at = at.from)
    parts.push(at.tail);
  return parts.reverse().flat();
};
function checkOneReachRule(rule, root, roots, cache, resolve) {
  const entries = entriesOf(rule, root, roots, cache);
  if (entries.length === 0)
    return [];
  const forbidGlobs = rule.forbid.map(globOf);
  const judged = new Map;
  const refused = (target) => {
    let known = judged.get(target);
    if (known === undefined) {
      known = forbidGlobs.some((glob) => glob.match(target));
      judged.set(target, known);
    }
    return known;
  };
  const graph = new Map;
  const pending = [...entries];
  for (const file of pending) {
    if (graph.has(file.path))
      continue;
    const steps = stepsOf(rule, refused, resolve, file);
    graph.set(file.path, steps);
    for (const step of steps) {
      if (step.kind !== "on" || graph.has(step.target))
        continue;
      const next = getOrParse(root, step.target, cache);
      if (next !== undefined)
        pending.push(next);
    }
  }
  const bad = reaching(graph);
  const violations = [];
  for (const start of entries) {
    if (!bad.has(start.path))
      continue;
    const visited = new Set([start.path]);
    const reportedTargets = new Set;
    const queue = [
      { path: start.path, tail: [start.path], from: undefined, firstLine: 1 }
    ];
    for (const current of queue) {
      for (const step of graph.get(current.path) ?? []) {
        const firstLine = current.from === undefined ? lineOf(start.text, step.at) : current.firstLine;
        if (step.kind === "on") {
          if (bad.has(step.target) && !visited.has(step.target)) {
            visited.add(step.target);
            queue.push({ path: step.target, tail: step.tail, from: current, firstLine });
          }
          continue;
        }
        if (reportedTargets.has(step.target))
          continue;
        reportedTargets.add(step.target);
        violations.push({
          check: "layer-reach",
          path: start.path,
          line: firstLine,
          message: step.kind === "lost" ? `reach/${rule.name}: ${current.path} imports ${step.target}: ${step.why}, so what it reaches is not judged: fix the path or the "imports" (layers/declared-in-config)` : `reach/${rule.name}: ${start.path} reaches forbidden ${step.target} via ${[...chainOf(current), ...step.tail].join(" -> ")} (layers/declared-in-config)`
        });
      }
    }
  }
  return violations;
}
var layerReach = {
  info: {
    id: "layer-reach",
    rules: ["ENF-4", "ARC-1"],
    summary: "\uC804\uC774 import \uB3C4\uB2EC \uAE08\uC9C0(reach): \uC0C1\uB300 \uACBD\uB85C\xB7\uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4 exports \uACBD\uC720 \uAE08\uC9C0 \uD30C\uC77C\xB7\uC678\uBD80 \uBAA8\uB4C8 \uB3C4\uB2EC \uCC28\uB2E8"
  },
  run: (sources, config, root) => {
    const reachRules = config.reach ?? [];
    if (reachRules.length === 0)
      return [];
    const cache = parsedBeside(sources);
    const resolve = resolverOf(root, loadWorkspacePackages(root, config.stackPolicy?.exclude ?? []));
    return reachRules.flatMap((rule) => checkOneReachRule(rule, root, config.roots, cache, resolve));
  },
  examined: (config, root, sources) => {
    const cache = parsedBeside(sources);
    return new Set((config.reach ?? []).flatMap((rule) => entriesOf(rule, root, config.roots, cache).map((file) => file.path))).size;
  }
};

// packs/effect-ts/checks/src/rules/required-imports.ts
var ID2 = "required-imports";
var CONFIG_KEY = "packs.effect-ts.config.requiredImports";
var namesUnitDirectory = (glob) => {
  const segments = glob.split("/");
  const last = segments.findLastIndex((segment) => segment !== "**" && segment.includes("*"));
  return last >= 0 && last < segments.length - 1;
};
function requiredImportProblems(rows) {
  const names = new Set;
  return rows.flatMap((row) => {
    const problems = [];
    if (names.has(row.name))
      problems.push(`duplicate requiredImports row name "${row.name}"`);
    names.add(row.name);
    if (row.importNames === undefined && row.anyOf.some((pattern) => ["effect", "effect/Effect"].some((common) => new Bun.Glob(pattern).match(common))))
      problems.push(`requiredImports/${row.name}: anyOf matches \`effect\` or \`effect/Effect\`, which nearly every file imports: add the importNames that show the use`);
    if (row.perUnit)
      for (const glob of row.from.filter((one) => !namesUnitDirectory(one)))
        problems.push(`requiredImports/${row.name}: perUnit needs a \`*\` directory in every from glob (modules/*/src/**), ${glob} has none`);
    return problems;
  });
}
function takesFrom(file, namespace, wanted) {
  for (const node of walk(file.program)) {
    if (node.type !== "MemberExpression" && node.type !== "JSXMemberExpression")
      continue;
    if (name(child(node, "object")) !== namespace || Reflect.get(node, "computed") === true)
      continue;
    if (wanted.has(name(child(node, "property")) ?? ""))
      return true;
  }
  return false;
}
function proof(row) {
  const packages = row.anyOf.map((pattern) => new Bun.Glob(pattern));
  const wanted = row.importNames === undefined ? undefined : new Set(row.importNames);
  return (file, { value, typeOnly, names, namespace }) => {
    if (typeOnly || value.startsWith("."))
      return false;
    const external = externalName(value);
    if (!packages.some((glob) => glob.match(external)))
      return false;
    if (wanted === undefined)
      return names === undefined || names.some((one) => !one.typeOnly);
    if (names?.some((one) => !one.typeOnly && wanted.has(one.name)) === true)
      return true;
    return namespace !== undefined && takesFrom(file, namespace, wanted);
  };
}
var unitLayer = (row) => ({
  name: row.name,
  paths: row.from,
  packages: [],
  mayImport: [],
  externals: { deny: [] },
  allowTypeImports: false,
  isolated: true,
  empty: false
});
function judgeRequiredImports(sources, config, root) {
  const cache = parsedBeside(sources);
  const violations = [];
  const rows = (config.requiredImports ?? []).map((row) => {
    const area = row.from.join(", ");
    const wanted = `${row.importNames === undefined ? "a value" : row.importNames.join(" or ")} from ${row.anyOf.join(" or ")}`;
    const why = `(source: ${row.source.replaceAll(/\s+/g, " ")}; row in .agent-packs.yaml ${CONFIG_KEY})`;
    const files = loadMatchingSources(root, config.roots, row.from, [...row.exclude, ...TEST_GLOBS, ...DEFAULT_GENERATED_EXEMPT], cache);
    const layer = row.perUnit ? unitLayer(row) : undefined;
    const units = new Map;
    for (const file of files) {
      const unit = (layer === undefined ? undefined : isolationUnit(layer, file.path)) ?? area;
      const members = units.get(unit);
      if (members === undefined)
        units.set(unit, [file]);
      else
        members.push(file);
    }
    if (units.size === 0)
      violations.push({
        check: ID2,
        path: ".agent-packs.yaml",
        line: 0,
        message: `requiredImports/${row.name}: ${area} matches no source file, so nothing shows the import of ${wanted}: point from at the code or remove the row ${why}`
      });
    const proves = proof(row);
    for (const [unit, members] of units) {
      if (members.some((file) => specifiers(file).some((one) => proves(file, one))))
        continue;
      violations.push({
        check: ID2,
        path: members[0]?.path ?? unit,
        line: 1,
        message: `requiredImports/${row.name}: ${unit} does not import ${wanted} ${why}`
      });
    }
    return { name: row.name, files: files.length, units: units.size };
  });
  return { violations, rows };
}
var requiredImports = {
  info: {
    id: ID2,
    rules: ["enforcement/required-imports"],
    summary: "`requiredImports` \uD589\uC758 \uC601\uC5ED(`perUnit`\uC774\uBA74 \uB2E8\uC704\uB9C8\uB2E4)\uC774 \uC815\uD55C \uD328\uD0A4\uC9C0\uB97C \uAC12\uC73C\uB85C import\uD558\uC9C0 \uC54A\uC74C"
  },
  run: (sources, config, root) => judgeRequiredImports(sources, config, root).violations,
  examined: (config, root, sources) => judgeRequiredImports(sources, config, root).rows.reduce((total, row) => total + row.files, 0)
};

// packs/effect-ts/checks/src/rules/scopes.ts
import { join as join28 } from "path";

// packs/effect-ts/checks/src/rules/oxlint-scope.ts
import { join as join27, posix as posix15, relative as relative7, resolve as resolve7 } from "path";

// packs/effect-ts/checks/src/rules/oxlint-scope-commands.ts
import { dirname as dirname8, join as join25, posix as posix13, resolve as resolve6 } from "path";
var ID3 = "lint-scope";
var CONFIG_KEY2 = "packs.effect-ts.config.lintScope.excludes";
var GENERATED_SUFFIX = /\.(?:gen|generated)\.[cm]?[jt]sx?$/;
var PRIMARY_LINT_SCRIPTS = new Set(["lint", "check", "lint:all", "ci"]);
var FORBIDDEN_INLINE_RULES = new Set([
  "typescript/no-explicit-any",
  "@typescript-eslint/no-explicit-any",
  "no-explicit-any",
  "react-hooks/exhaustive-deps",
  "react/exhaustive-deps",
  "no-empty",
  "eslint/no-empty",
  "no-unused-vars",
  "eslint/no-unused-vars",
  "typescript/no-unused-vars",
  "@typescript-eslint/no-unused-vars",
  "no-restricted-imports",
  "eslint/no-restricted-imports"
]);
var WEAKENED_CATEGORIES = new Set([
  "all",
  "correctness",
  "suspicious",
  "pedantic",
  "restriction",
  "nursery",
  "style",
  "perf"
]);
var DISABLE_DIRECTIVE_RE = /^\s*(oxlint|eslint)-disable(?:-next-line|-line)?(?:$|[\s:,]+(.*))$/s;
var BEFORE_LINTER = /^(?:[A-Za-z_]\w*=.*|-.*|\d+[smhd]?|bun|bunx|npx|npm|pnpm|yarn|exec|x|dlx|effect-tsgo|timeout|env|nice|time|nohup|command)$/s;
var SHELL2 = /^(?:ba|z|da)?sh$/;
var FLAGS_WITH_VALUE = new Set([
  "-c",
  "--config",
  "-f",
  "--format",
  "--debug",
  "--threads",
  "--max-warnings",
  "--tsconfig",
  "--ignore-path",
  "--ignore-pattern",
  "--import-plugin",
  "-A",
  "--allow",
  "-D",
  "--deny",
  "-W",
  "--warn",
  "-F",
  "--fix-type",
  "--report-unused-disable-directives-severity"
]);
var EXIT_MASK_WORDS = new Set(["true", ":"]);
function isNoopSuccessJob(job) {
  if (job === undefined || job.steps.length !== 1)
    return false;
  const only = job.steps[0];
  if (only === undefined || only.kind !== "simple")
    return false;
  const first = only.words[0];
  if (first !== undefined && EXIT_MASK_WORDS.has(first))
    return true;
  return first === "exit" && (only.words[1] === "0" || only.words[1] === undefined);
}
function parseLintInvocation(words, dir, path, line, by, masked) {
  const idx = words.findIndex((word) => {
    const base = posix13.basename(word);
    return base === "vp" || base === "oxlint";
  });
  if (idx === -1)
    return;
  const bin = posix13.basename(words[idx] ?? "");
  if (!words.slice(0, idx).every((word) => BEFORE_LINTER.test(word) || BEFORE_LINTER.test(posix13.basename(word)))) {
    return;
  }
  const rest = words.slice(idx + 1);
  if (rest.includes("--help") || rest.includes("-h") || rest.includes("--version")) {
    return;
  }
  let tool;
  let subcommand;
  let args;
  if (bin === "vp") {
    const subIdx = rest.findIndex((arg) => !arg.startsWith("-"));
    const sub = subIdx === -1 ? undefined : rest[subIdx];
    if (sub !== "lint" && sub !== "check")
      return;
    if (sub === "check" && rest.includes("--no-lint"))
      return;
    tool = "vp";
    subcommand = sub;
    args = rest.slice(subIdx + 1);
  } else {
    tool = "oxlint";
    args = rest;
  }
  const targets = [];
  let configPath;
  for (let i = 0;i < args.length; i++) {
    const arg = args[i];
    if (arg === undefined)
      continue;
    if (arg === "--") {
      targets.push(...args.slice(i + 1));
      break;
    }
    if (arg === "-c" || arg === "--config") {
      const next = args[i + 1];
      if (next !== undefined)
        configPath = posix13.join(dir, next);
      i++;
      continue;
    }
    if (arg.startsWith("--config=")) {
      configPath = posix13.join(dir, arg.slice("--config=".length));
      continue;
    }
    if (FLAGS_WITH_VALUE.has(arg)) {
      i++;
      continue;
    }
    if (arg.startsWith("-"))
      continue;
    targets.push(arg);
  }
  return {
    tool,
    subcommand,
    dir,
    targets,
    config: configPath,
    rawArgs: args,
    path,
    line,
    by,
    masked
  };
}
function commandsInJobs(jobs, dir, path, line, by, referencedScripts, knownScripts, inheritedMasked) {
  const found = [];
  let at = dir;
  for (let jIdx = 0;jIdx < jobs.length; jIdx++) {
    const job = jobs[jIdx];
    if (job === undefined)
      continue;
    const followedByNoop = isNoopSuccessJob(jobs[jIdx + 1]);
    for (let sIdx = 0;sIdx < job.steps.length; sIdx++) {
      const step = job.steps[sIdx];
      if (step === undefined)
        continue;
      const nextOp = job.operators?.[sIdx];
      const stepMasked = inheritedMasked || nextOp === "||" || nextOp === "|" || sIdx === job.steps.length - 1 && followedByNoop;
      if (step.kind === "group") {
        found.push(...commandsInJobs(step.body, at, path, line, by, referencedScripts, knownScripts, stepMasked));
        continue;
      }
      for (const sub of step.substitutions) {
        found.push(...commandsInJobs(parseShell({ text: sub.text, line }), at, path, line, by, referencedScripts, knownScripts, stepMasked));
      }
      const { words } = step;
      if (words[0] === "cd") {
        const to = words[1];
        if (to !== undefined && !/[$~`]|^[-/]/.test(to))
          at = posix13.join(at, to);
        continue;
      }
      if ((words[0] === "bun" || words[0] === "npm" || words[0] === "pnpm" || words[0] === "yarn") && words[1] === "run" && typeof words[2] === "string" && !words[2].startsWith("-")) {
        referencedScripts.set(words[2], (referencedScripts.get(words[2]) ?? false) || stepMasked);
      } else if ((words[0] === "bun" || words[0] === "yarn" || words[0] === "pnpm") && typeof words[1] === "string" && knownScripts.has(words[1])) {
        referencedScripts.set(words[1], (referencedScripts.get(words[1]) ?? false) || stepMasked);
      }
      const cmd = parseLintInvocation(words, at, path, line, by, stepMasked);
      if (cmd !== undefined) {
        found.push(cmd);
        continue;
      }
      const dashC = words.findIndex((word) => /^-[a-z]*c$/.test(word));
      if (dashC > 0 && SHELL2.test(posix13.basename(words[0] ?? ""))) {
        const subText = words[dashC + 1] ?? "";
        found.push(...commandsInJobs(parseShell({ text: subText, line }), at, path, line, by, referencedScripts, knownScripts, stepMasked));
      }
    }
  }
  return found;
}
function workflowRunStrings(value, dir) {
  if (typeof value !== "object" || value === null)
    return [];
  const step = record2(value);
  const own = step["working-directory"] ?? record2(record2(step["defaults"])["run"])["working-directory"];
  const at = typeof own === "string" && !own.includes("$") ? posix13.join(".", own) : dir;
  if (typeof step["run"] === "string") {
    return [{ run: step["run"], dir: at, continueOnError: step["continue-on-error"] === true }];
  }
  return Object.values(step).flatMap((one) => Array.isArray(one) ? one.flatMap((item) => workflowRunStrings(item, at)) : workflowRunStrings(one, at));
}
function collectLintCommands(root, allManifests, violations) {
  const out = [];
  const rootManifest = allManifests[0];
  const scriptsObj = rootManifest !== undefined && rootManifest.path === "package.json" ? record2(rootManifest.json["scripts"]) : {};
  const knownScripts = new Set(Object.entries(scriptsObj).filter(([, val]) => typeof val === "string").map(([k]) => k));
  const workflowScripts = new Map;
  const maskedScripts = new Set;
  for (const wfPath of scanFiles(root, WORKFLOWS, [])) {
    try {
      const parsed = Bun.YAML.parse(readFileSync2(join25(root, wfPath), "utf8"));
      for (const { run, dir, continueOnError } of workflowRunStrings(parsed, ".")) {
        const stepRefs = new Map;
        out.push(...commandsInJobs(parseShell({ text: run, line: 1 }), dir, wfPath, 1, wfPath, stepRefs, knownScripts, continueOnError));
        for (const [ref, masked] of stepRefs) {
          workflowScripts.set(ref, (workflowScripts.get(ref) ?? false) || masked);
          if (masked)
            maskedScripts.add(ref);
        }
      }
    } catch (error) {
      violations.push({
        check: ID3,
        path: wfPath,
        line: 1,
        message: `${wfPath} is not valid YAML: ${String(error)}`
      });
    }
  }
  if (rootManifest !== undefined && rootManifest.path === "package.json") {
    const queue = [...PRIMARY_LINT_SCRIPTS, ...workflowScripts.keys()];
    const visited = new Set;
    while (queue.length > 0) {
      const key = queue.shift();
      if (key === undefined || key === "lint:baseline" || visited.has(key))
        continue;
      visited.add(key);
      const val = scriptsObj[key];
      if (typeof val !== "string")
        continue;
      const line = lineOfKey(rootManifest.text, key);
      const inheritedMasked = maskedScripts.has(key);
      const nextRefs = new Map;
      out.push(...commandsInJobs(parseShell({ text: val, line }), ".", rootManifest.path, line, `package.json script "${key}"`, nextRefs, knownScripts, inheritedMasked));
      for (const [ref, masked] of nextRefs) {
        if (masked)
          maskedScripts.add(ref);
        if (!visited.has(ref))
          queue.push(ref);
      }
    }
  }
  return out;
}
function scanComments(relPath, text) {
  const parsed = parseSync2(relPath, text, {
    ...relPath.endsWith(".js") && { lang: "jsx" }
  });
  return parsed.comments.map((comment) => ({
    body: comment.value,
    line: lineOf(text, comment.start)
  }));
}
function checkInlineDisableDirectives(root, expectedLinted, violations) {
  for (const rel of expectedLinted) {
    if (GENERATED_SUFFIX.test(rel))
      continue;
    const full = join25(root, rel);
    if (!existsSync2(full))
      continue;
    const text = readFileSync2(full, "utf8");
    if (!text.includes("-disable"))
      continue;
    for (const comment of scanComments(rel, text)) {
      const match = DISABLE_DIRECTIVE_RE.exec(comment.body);
      if (match === null)
        continue;
      const rawTail = (match[2] ?? "").replace(/(?:^|\s+)--(?:\s.*|$)/s, "").trim();
      const rules = rawTail.split(/[\s,]+/).map((r) => r.trim()).filter((r) => r.length > 0 && !r.startsWith("--"));
      if (rules.length === 0) {
        violations.push({
          check: ID3,
          path: rel,
          line: comment.line,
          message: `${rel}:${comment.line} uses a blanket lint-disable comment (${match[1]}-disable with no rule name): remove the suppression and fix the underlying violation`
        });
        continue;
      }
      const forbidden = rules.filter((rule) => FORBIDDEN_INLINE_RULES.has(rule) || rule.startsWith("effecttsgo/"));
      if (forbidden.length > 0) {
        violations.push({
          check: ID3,
          path: rel,
          line: comment.line,
          message: `${rel}:${comment.line} suppresses locked lint rule(s) [${forbidden.join(", ")}] via inline ${match[1]}-disable comment: remove the suppression and fix the code`
        });
      }
    }
  }
}
function checkCommandFlagsAndMasking(cmd, expectedLinted, matcherOf, violations) {
  if (cmd.masked === true) {
    violations.push({
      check: ID3,
      path: cmd.path,
      line: cmd.line,
      message: `${cmd.by} masks lint failures (e.g. \`|| true\`, \`; true\`, or \`continue-on-error: true\`): let lint exit non-zero on findings`
    });
  }
  const args = cmd.rawArgs;
  for (let i = 0;i < args.length; i++) {
    const arg = args[i];
    if (arg === undefined)
      continue;
    let flag;
    let val;
    if (arg === "-A" || arg === "--allow" || arg === "-W" || arg === "--warn") {
      flag = arg;
      val = args[i + 1];
      i++;
    } else if (arg.startsWith("-A") && arg.length > 2) {
      flag = "-A";
      val = arg.slice(2);
    } else if (arg.startsWith("-W") && arg.length > 2) {
      flag = "-W";
      val = arg.slice(2);
    } else if (arg.startsWith("--allow=")) {
      flag = "--allow";
      val = arg.slice("--allow=".length);
    } else if (arg.startsWith("--warn=")) {
      flag = "--warn";
      val = arg.slice("--warn=".length);
    } else if (arg === "--ignore-pattern") {
      const pat = args[i + 1];
      i++;
      if (pat !== undefined) {
        const matched = expectedLinted.filter(matcherOf(pat));
        if (matched.length > 0) {
          violations.push({
            check: ID3,
            path: cmd.path,
            line: cmd.line,
            message: `${cmd.by} excludes ${matched.length} unapproved file(s) via \`--ignore-pattern ${pat}\` (first: ${matched[0]}): remove CLI ignore or declare in ${CONFIG_KEY2}`
          });
        }
      }
      continue;
    } else if (arg.startsWith("--ignore-pattern=")) {
      const pat = arg.slice("--ignore-pattern=".length);
      const matched = expectedLinted.filter(matcherOf(pat));
      if (matched.length > 0) {
        violations.push({
          check: ID3,
          path: cmd.path,
          line: cmd.line,
          message: `${cmd.by} excludes ${matched.length} unapproved file(s) via \`--ignore-pattern=${pat}\` (first: ${matched[0]}): remove CLI ignore or declare in ${CONFIG_KEY2}`
        });
      }
      continue;
    }
    if (flag !== undefined && val !== undefined) {
      if (WEAKENED_CATEGORIES.has(val) || FORBIDDEN_INLINE_RULES.has(val) || val.startsWith("effecttsgo/")) {
        violations.push({
          check: ID3,
          path: cmd.path,
          line: cmd.line,
          message: `${cmd.by} weakens lint via \`${flag} ${val}\`: remove CLI rule/category weakening so required rules stay "error"`
        });
      }
    }
  }
}
function isWildcardRootTarget(target) {
  const norm = posix13.normalize(target.replaceAll("\\", "/")).replace(/\/+$/, "");
  return norm === "." || norm === "";
}
function effectiveTargetsOf(cmd) {
  const normDir = posix13.normalize(cmd.dir.replaceAll("\\", "/")).replace(/\/+$/, "");
  if (normDir === "." || normDir === "")
    return cmd.targets;
  if (cmd.targets.length === 0)
    return [normDir];
  return cmd.targets.map((target) => posix13.join(normDir, target));
}
function findAncestorBin(startDir, binName) {
  let cur = resolve6(startDir);
  for (let depth = 0;depth < 8; depth++) {
    const candidate = join25(cur, "node_modules", ".bin", binName);
    if (existsSync2(candidate))
      return candidate;
    const parent = dirname8(cur);
    if (parent === cur)
      break;
    cur = parent;
  }
  return;
}
function findFallbackBin(binNames, hostRoot) {
  const searchDirs = [];
  if (hostRoot !== undefined)
    searchDirs.push(hostRoot);
  searchDirs.push(process.cwd(), import.meta.dir);
  for (const dir of searchDirs) {
    for (const binName of binNames) {
      const found = findAncestorBin(dir, binName);
      if (found !== undefined)
        return found;
    }
  }
  for (const binName of binNames) {
    const onPath = Bun.which(binName);
    if (onPath !== null)
      return onPath;
  }
  return;
}
function sanitizeLintArgs(rawArgs) {
  const cleaned = [];
  for (let i = 0;i < rawArgs.length; i++) {
    const arg = rawArgs[i];
    if (arg === undefined)
      continue;
    if (arg === "--fix" || arg === "--fix-suggestions" || arg === "--fix-dangerously" || arg === "--deny-warnings" || arg === "--quiet" || arg === "--no-fmt" || arg === "--no-typecheck" || arg.startsWith("--format=") || arg.startsWith("--max-warnings=") || arg.startsWith("--debug=")) {
      continue;
    }
    if (arg === "--format" || arg === "-f" || arg === "--max-warnings" || arg === "--debug") {
      i++;
      continue;
    }
    cleaned.push(arg);
  }
  return cleaned;
}
function resolveRuntimeCommand(root, hostRoot, vitePath, oxlintPath, lintCommands, config, violations) {
  if (config.lintScope?.command !== undefined) {
    const cmd = config.lintScope.command;
    const bin = posix13.basename(cmd[0] ?? "");
    const valid = bin === "oxlint" || bin === "vp" && cmd[1] === "lint";
    if (!valid) {
      violations.push({
        check: ID3,
        path: ".agent-packs.yaml",
        line: 0,
        message: `packs.effect-ts.config.lintScope.command must invoke \`vp lint\` or \`oxlint\`, got "${cmd.join(" ")}"`
      });
      return;
    }
    return { argv: cmd, cwd: root, display: cmd.join(" ") };
  }
  const rootLintCmd = lintCommands.find((cmd) => cmd.path === "package.json" && cmd.by.includes('"lint"')) ?? lintCommands.find((cmd) => cmd.path === "package.json");
  const localVp = join25(root, "node_modules", ".bin", "vp");
  const localOxlint = join25(root, "node_modules", ".bin", "oxlint");
  if (rootLintCmd !== undefined) {
    const cwd = rootLintCmd.dir === "." ? root : join25(root, rootLintCmd.dir);
    if (rootLintCmd.tool === "vp" && existsSync2(localVp)) {
      const args = ["lint", ...sanitizeLintArgs(rootLintCmd.rawArgs)];
      return { argv: [localVp, ...args], cwd, display: `vp ${args.join(" ")}` };
    }
    if (rootLintCmd.tool === "oxlint") {
      const bin = existsSync2(localOxlint) ? localOxlint : vitePath === undefined ? findFallbackBin(["oxlint", "vp"], hostRoot) : undefined;
      if (bin !== undefined) {
        const isVp = posix13.basename(bin) === "vp";
        const extraConfig = isVp && oxlintPath !== undefined && rootLintCmd.config === undefined ? ["--config", oxlintPath] : [];
        const args = [
          ...isVp ? ["lint"] : [],
          ...extraConfig,
          ...sanitizeLintArgs(rootLintCmd.rawArgs)
        ];
        return { argv: [bin, ...args], cwd, display: `${posix13.basename(bin)} ${args.join(" ")}` };
      }
    }
  }
  if (vitePath !== undefined && existsSync2(localVp)) {
    return { argv: [localVp, "lint"], cwd: root, display: "vp lint" };
  }
  if (oxlintPath !== undefined) {
    const bin = existsSync2(localOxlint) ? localOxlint : existsSync2(localVp) ? localVp : findFallbackBin(["vp", "oxlint"], hostRoot);
    if (bin !== undefined) {
      const isVp = posix13.basename(bin) === "vp";
      const args = [...isVp ? ["lint"] : [], "--config", oxlintPath];
      return {
        argv: [bin, ...args],
        cwd: root,
        display: `${posix13.basename(bin)} ${args.join(" ")}`
      };
    }
  }
  return;
}

// packs/effect-ts/checks/src/rules/oxlint-scope-config.ts
import { join as join26, posix as posix14 } from "path";
var ID4 = "lint-scope";
var CONFIG_KEY3 = "packs.effect-ts.config.lintScope.excludes";
var REACT_PACKAGES = new Set(["react", "react-dom", "@lynx-js/react"]);
var TEST_PATTERN_RE = /(?:^|\/)(?:test|tests|__tests__|e2e)(?:\/|$)|\.(?:test|spec|e2e)\./;
var LOCKED_RULE_CANONICAL = {
  "typescript/no-explicit-any": "typescript/no-explicit-any",
  "@typescript-eslint/no-explicit-any": "typescript/no-explicit-any",
  "no-explicit-any": "typescript/no-explicit-any",
  "react-hooks/exhaustive-deps": "react-hooks/exhaustive-deps",
  "react/exhaustive-deps": "react-hooks/exhaustive-deps"
};
function canonicalLockedRule(key) {
  return LOCKED_RULE_CANONICAL[key] ?? (key.startsWith("effecttsgo/") ? key : undefined);
}
var PRESET_SPECIFIER_RE = /(?:^|\/)pack-effect-ts\/vite-preset(?:\.js)?$/;
function unwrapExpr2(node) {
  let cur = node;
  while (cur.type === "TSAsExpression" || cur.type === "TSSatisfiesExpression" || cur.type === "TSTypeAssertion" || cur.type === "TSNonNullExpression" || cur.type === "ParenthesizedExpression") {
    const inner = child(cur, "expression");
    if (inner === undefined)
      break;
    cur = inner;
  }
  return cur;
}
function booleanLiteralValue(node) {
  const inner = unwrapExpr2(node);
  if (inner.type !== "Literal")
    return;
  const value = Reflect.get(inner, "value");
  return typeof value === "boolean" ? value : undefined;
}
function numberLiteralValue(node) {
  const inner = unwrapExpr2(node);
  if (inner.type !== "Literal")
    return;
  const value = Reflect.get(inner, "value");
  return typeof value === "number" ? value : undefined;
}
function propertyKeyName(prop) {
  const key = child(prop, "key");
  if (key === undefined)
    return;
  if (Reflect.get(prop, "computed") === true)
    return staticString(key);
  return name(key) ?? staticString(key);
}
function arrayElements(node) {
  if (node === undefined)
    return [];
  const inner = unwrapExpr2(node);
  if (inner.type !== "ArrayExpression")
    return [];
  const raw = Reflect.get(inner, "elements");
  if (!Array.isArray(raw))
    return [];
  return raw.filter((item) => item !== null && typeof item === "object");
}
function objectEntries(node) {
  if (node === undefined)
    return [];
  const inner = unwrapExpr2(node);
  if (inner.type !== "ObjectExpression")
    return [];
  const raw = Reflect.get(inner, "properties");
  if (!Array.isArray(raw))
    return [];
  return raw.filter((item) => item !== null && typeof item === "object");
}
function isAstNode(value) {
  return value !== null && typeof value === "object" && typeof Reflect.get(value, "type") === "string";
}
function collectTopLevelBindings(program) {
  const bindings = new Map;
  const body = Reflect.get(program, "body");
  if (!Array.isArray(body))
    return bindings;
  for (const stmt of body) {
    if (!isAstNode(stmt))
      continue;
    const decl = stmt.type === "ExportNamedDeclaration" ? child(stmt, "declaration") : stmt;
    if (decl === undefined || decl.type !== "VariableDeclaration")
      continue;
    const decls = Reflect.get(decl, "declarations");
    if (!Array.isArray(decls))
      continue;
    for (const one of decls) {
      if (!isAstNode(one))
        continue;
      const id = child(one, "id");
      const init = child(one, "init");
      const idName = id === undefined ? undefined : name(id);
      if (idName !== undefined && init !== undefined)
        bindings.set(idName, init);
    }
  }
  return bindings;
}
function resolveNode(node, env, seen = new Set) {
  const inner = unwrapExpr2(node);
  if (inner.type === "Identifier") {
    const idName = name(inner);
    if (idName !== undefined && !seen.has(idName)) {
      const bound = env.get(idName);
      if (bound !== undefined) {
        const nextSeen = new Set(seen);
        nextSeen.add(idName);
        return resolveNode(bound, env, nextSeen);
      }
    }
  }
  return inner;
}
function collectStringLiterals(node, env, out, sourceText, seen = new Set) {
  if (node === undefined)
    return;
  const resolved = resolveNode(node, env, seen);
  const str = staticString(resolved);
  if (str !== undefined) {
    out.push({ value: str, line: lineOf(sourceText, node.start) });
    return;
  }
  if (resolved.type === "ArrayExpression") {
    for (const el of arrayElements(resolved)) {
      if (el.type === "SpreadElement") {
        collectStringLiterals(child(el, "argument"), env, out, sourceText, seen);
      } else {
        collectStringLiterals(el, env, out, sourceText, seen);
      }
    }
    return;
  }
  for (const cur of walk(resolved)) {
    const val = staticString(cur);
    if (val !== undefined)
      out.push({ value: val, line: lineOf(sourceText, cur.start) });
  }
}
function isLoweredRuleLevel(level) {
  if (level === "off" || level === "allow" || level === "warn" || level === 0 || level === 1) {
    return true;
  }
  if (Array.isArray(level) && level.length > 0) {
    return isLoweredRuleLevel(level[0]);
  }
  return false;
}
function astRuleLevel(node, env, seen = new Set) {
  const resolved = resolveNode(node, env, seen);
  const str = staticString(resolved);
  if (str !== undefined)
    return str;
  const num = numberLiteralValue(resolved);
  if (num !== undefined)
    return num;
  if (resolved.type === "ArrayExpression") {
    const first = arrayElements(resolved)[0];
    return first === undefined ? undefined : astRuleLevel(first, env, seen);
  }
  return;
}
function checkRulesObjectAst(rulesNode, filePath, text, env, violations, seen = new Set) {
  const resolved = resolveNode(rulesNode, env, seen);
  if (resolved.type === "ObjectExpression") {
    for (const entry of objectEntries(resolved)) {
      if (entry.type === "SpreadElement") {
        const arg = child(entry, "argument");
        if (arg !== undefined)
          checkRulesObjectAst(arg, filePath, text, env, violations, seen);
        continue;
      }
      if (entry.type !== "Property")
        continue;
      const key = propertyKeyName(entry);
      const val = child(entry, "value");
      if (key === undefined || val === undefined)
        continue;
      const canonical = canonicalLockedRule(key);
      if (canonical === undefined)
        continue;
      const level = astRuleLevel(val, env);
      if (level === undefined || isLoweredRuleLevel(level)) {
        violations.push({
          check: ID4,
          path: filePath,
          line: lineOf(text, entry.start),
          message: `${filePath} lowers required preset rule "${key}" (${canonical}) to ${JSON.stringify(level ?? "dynamic")}: remove the override so "${canonical}" stays "error"`
        });
      }
    }
    return;
  }
  if (resolved.type === "CallExpression") {
    const callee = child(resolved, "callee");
    if (callee !== undefined && memberKey(callee) === "assign" && name(child(callee, "object") ?? callee) === "Object") {
      const argsRaw = Reflect.get(resolved, "arguments");
      if (Array.isArray(argsRaw)) {
        for (const arg of argsRaw) {
          if (isAstNode(arg)) {
            checkRulesObjectAst(arg, filePath, text, env, violations, seen);
          }
        }
      }
    }
  }
}
function checkRulesObjectJson(rulesObj, filePath, violations) {
  for (const [key, level] of Object.entries(record2(rulesObj))) {
    const canonical = canonicalLockedRule(key);
    if (canonical === undefined)
      continue;
    if (isLoweredRuleLevel(level)) {
      violations.push({
        check: ID4,
        path: filePath,
        line: 1,
        message: `${filePath} lowers required preset rule "${key}" (${canonical}) to ${JSON.stringify(level)}: remove the override so "${canonical}" stays "error"`
      });
    }
  }
}
function resolveRelativePattern(configPath, pattern) {
  const dir = posix14.dirname(configPath);
  if (dir === "." || pattern.startsWith("**/") || pattern.startsWith("/"))
    return pattern;
  return posix14.join(dir, pattern);
}
function checkIgnoreNodeAst(val, key, filePath, text, env, expectedLinted, matcherOf, violations) {
  const lits = [];
  collectStringLiterals(val, env, lits, text);
  for (const lit of lits) {
    const resolvedPat = resolveRelativePattern(filePath, lit.value);
    const matchedUnverified = expectedLinted.filter(matcherOf(resolvedPat));
    if (matchedUnverified.length === 0)
      continue;
    const isTest = TEST_PATTERN_RE.test(lit.value);
    violations.push({
      check: ID4,
      path: filePath,
      line: lit.line,
      message: isTest ? `${filePath} excludes ${matchedUnverified.length} test file(s) via "${lit.value}" (first: ${matchedUnverified[0]}): remove test exclusions or declare an approved entry in ${CONFIG_KEY3}` : `${filePath} ${key} excludes ${matchedUnverified.length} unapproved code file(s) via "${lit.value}" (first: ${matchedUnverified[0]}): remove ${key} or declare a verified generated/approved entry in ${CONFIG_KEY3}`
    });
  }
}
function repoUsesReact(allManifests) {
  for (const manifest of allManifests) {
    for (const dep of deps(manifest)) {
      if (REACT_PACKAGES.has(dep.name))
        return true;
    }
    const checkCatalog = (obj) => {
      for (const pkg of Object.keys(record2(obj))) {
        if (REACT_PACKAGES.has(pkg))
          return true;
      }
      return false;
    };
    if (checkCatalog(manifest.json["catalog"]))
      return true;
    for (const group of Object.values(record2(manifest.json["catalogs"]))) {
      if (checkCatalog(group))
        return true;
    }
    const workspaces = record2(manifest.json["workspaces"]);
    if (checkCatalog(workspaces["catalog"]))
      return true;
    for (const group of Object.values(record2(workspaces["catalogs"]))) {
      if (checkCatalog(group))
        return true;
    }
  }
  return false;
}
function checkStaticViteConfig(root, vitePath, allManifests, config, expectedLinted, matcherOf, violations) {
  const text = readFileSync2(join26(root, vitePath), "utf8");
  const parsed = parseSource(vitePath, text);
  const env = collectTopLevelBindings(parsed.program);
  const definePresetNames = new Set(["definePreset"]);
  const defaultPresetNames = new Set;
  for (const node of walk(parsed.program)) {
    if (node.type !== "ImportDeclaration")
      continue;
    const source = child(node, "source");
    const spec = source === undefined ? undefined : staticString(source);
    if (spec === undefined || !PRESET_SPECIFIER_RE.test(spec))
      continue;
    const specs = Reflect.get(node, "specifiers");
    if (!Array.isArray(specs))
      continue;
    for (const one of specs) {
      if (!isAstNode(one))
        continue;
      const local = child(one, "local");
      const localName = local === undefined ? undefined : name(local);
      if (localName === undefined)
        continue;
      if (one.type === "ImportDefaultSpecifier")
        defaultPresetNames.add(localName);
      if (one.type === "ImportSpecifier") {
        const imported = child(one, "imported");
        const importedName = imported === undefined ? undefined : name(imported) ?? staticString(imported);
        if (importedName === "definePreset")
          definePresetNames.add(localName);
      }
    }
  }
  let usesPreset = false;
  let hasReactOptionTrue = false;
  let hasReactPlugin = false;
  for (const node of walk(parsed.program)) {
    if (node.type === "CallExpression") {
      const callee = child(node, "callee");
      const calleeName = callee === undefined ? undefined : name(callee);
      if (calleeName !== undefined && definePresetNames.has(calleeName)) {
        usesPreset = true;
        const argsRaw = Reflect.get(node, "arguments");
        const firstArg = Array.isArray(argsRaw) ? argsRaw[0] : undefined;
        if (isAstNode(firstArg)) {
          const resolvedArg = resolveNode(firstArg, env);
          for (const prop of objectEntries(resolvedArg)) {
            if (prop.type !== "Property")
              continue;
            const propKey = propertyKeyName(prop);
            const propVal = child(prop, "value");
            if (propKey === "react" && propVal !== undefined && booleanLiteralValue(resolveNode(propVal, env)) === true) {
              hasReactOptionTrue = true;
            }
            if ((propKey === "ignore" || propKey === "lintIgnore") && propVal !== undefined) {
              checkIgnoreNodeAst(propVal, propKey, vitePath, text, env, expectedLinted, matcherOf, violations);
            }
          }
        }
      }
    }
    if (node.type === "SpreadElement") {
      const arg = child(node, "argument");
      const argName = arg === undefined ? undefined : name(arg);
      if (argName !== undefined && defaultPresetNames.has(argName))
        usesPreset = true;
    }
    if (node.type !== "Property")
      continue;
    const key = propertyKeyName(node);
    const val = child(node, "value");
    if (val === undefined)
      continue;
    if (key === "lint") {
      const lintObj = resolveNode(val, env);
      if (lintObj.type === "ObjectExpression") {
        for (const lintProp of objectEntries(lintObj)) {
          if (lintProp.type !== "Property")
            continue;
          const lintKey = propertyKeyName(lintProp);
          const lintVal = child(lintProp, "value");
          if (lintVal === undefined)
            continue;
          if (lintKey === "plugins") {
            const resolvedPlugins = resolveNode(lintVal, env);
            if (resolvedPlugins.type === "ArrayExpression") {
              const pluginNames = [];
              for (const el of arrayElements(resolvedPlugins)) {
                const s = staticString(resolveNode(el, env));
                if (s !== undefined)
                  pluginNames.push(s);
              }
              if (pluginNames.includes("react"))
                hasReactPlugin = true;
              if (!pluginNames.includes("typescript")) {
                violations.push({
                  check: ID4,
                  path: vitePath,
                  line: lineOf(text, lintProp.start),
                  message: `${vitePath} lint.plugins omits required "typescript" plugin: keep "typescript" enabled so typescript/no-explicit-any and TypeScript rules run`
                });
              }
            } else {
              violations.push({
                check: ID4,
                path: vitePath,
                line: lineOf(text, lintProp.start),
                message: `${vitePath} lint.plugins uses a dynamic expression that cannot be verified to include "typescript": declare a static plugin array including "typescript"`
              });
            }
          }
          if (lintKey === "rules")
            checkRulesObjectAst(lintVal, vitePath, text, env, violations);
          if (lintKey === "overrides") {
            const resolvedOverrides = resolveNode(lintVal, env);
            if (resolvedOverrides.type === "ArrayExpression") {
              for (const ov of arrayElements(resolvedOverrides)) {
                const resolvedOv = resolveNode(ov, env);
                for (const ovProp of objectEntries(resolvedOv)) {
                  if (ovProp.type === "Property" && propertyKeyName(ovProp) === "rules") {
                    const ovRules = child(ovProp, "value");
                    if (ovRules !== undefined) {
                      checkRulesObjectAst(ovRules, vitePath, text, env, violations);
                    }
                  }
                }
              }
            }
          }
          if (lintKey === "ignorePatterns") {
            checkIgnoreNodeAst(lintVal, "lint.ignorePatterns", vitePath, text, env, expectedLinted, matcherOf, violations);
          }
        }
      }
    }
  }
  if (!vitePath.includes("/") && config.lintScope?.requireReactPlugin !== false && repoUsesReact(allManifests) && usesPreset && !hasReactOptionTrue && !hasReactPlugin) {
    violations.push({
      check: ID4,
      path: vitePath,
      line: 1,
      message: `${vitePath} uses the pack-effect-ts vite preset in a React repository without enabling the react plugin: pass \`react: true\` to definePreset() (or include "react" in lint.plugins) so react-hooks/exhaustive-deps runs`
    });
  }
}
function checkStaticOxlintJson(root, jsonPath, allManifests, config, hasViteConfig, expectedLinted, matcherOf, violations) {
  try {
    const parsed = record2(parseJsonc(readFileSync2(join26(root, jsonPath), "utf8")));
    const ignores = parsed["ignorePatterns"];
    if (Array.isArray(ignores)) {
      for (const pat of ignores) {
        if (typeof pat !== "string")
          continue;
        const resolvedPat = resolveRelativePattern(jsonPath, pat);
        const matchedUnverified = expectedLinted.filter(matcherOf(resolvedPat));
        if (matchedUnverified.length > 0) {
          const isTest = TEST_PATTERN_RE.test(pat);
          violations.push({
            check: ID4,
            path: jsonPath,
            line: 1,
            message: isTest ? `${jsonPath} excludes ${matchedUnverified.length} test file(s) via "${pat}" (first: ${matchedUnverified[0]}): remove test exclusions or declare an approved entry in ${CONFIG_KEY3}` : `${jsonPath} ignorePatterns excludes ${matchedUnverified.length} unapproved code file(s) via "${pat}" (first: ${matchedUnverified[0]}): remove ignorePatterns or declare a verified generated/approved entry in ${CONFIG_KEY3}`
          });
        }
      }
    }
    const plugins = parsed["plugins"];
    if (Array.isArray(plugins) && !plugins.includes("typescript")) {
      violations.push({
        check: ID4,
        path: jsonPath,
        line: 1,
        message: `${jsonPath} plugins omits required "typescript" plugin: keep "typescript" enabled so typescript/no-explicit-any and TypeScript rules run`
      });
    }
    checkRulesObjectJson(parsed["rules"], jsonPath, violations);
    const overrides = parsed["overrides"];
    if (Array.isArray(overrides)) {
      for (const ov of overrides)
        checkRulesObjectJson(record2(ov)["rules"], jsonPath, violations);
    }
    if (!hasViteConfig && !jsonPath.includes("/") && config.lintScope?.requireReactPlugin !== false && repoUsesReact(allManifests)) {
      const hasReact = Array.isArray(plugins) && plugins.includes("react");
      if (!hasReact) {
        violations.push({
          check: ID4,
          path: jsonPath,
          line: 1,
          message: `${jsonPath} configures oxlint in a React repository without enabling the "react" plugin: add "react" to plugins so react-hooks/exhaustive-deps runs`
        });
      }
    }
  } catch (error) {
    violations.push({
      check: ID4,
      path: jsonPath,
      line: 1,
      message: `${jsonPath} is not valid JSONC: ${String(error)}`
    });
  }
}

// packs/effect-ts/checks/src/rules/oxlint-scope.ts
var ID5 = "lint-scope";
var CONFIG_KEY4 = "packs.effect-ts.config.lintScope.excludes";
var VITE_CONFIGS2 = ["ts", "mts", "cts", "js", "mjs", "cjs"].map((ext) => `vite.config.${ext}`);
var OXLINT_JSON_CONFIGS = [".oxlintrc.json", "oxlint.json"];
var OXLINT_JS_CONFIGS = [
  "oxlint.config.ts",
  "oxlint.config.mts",
  "oxlint.config.mjs",
  "oxlint.config.js"
];
var CODE_EXT = /\.(?:[cm]?[jt]s|[jt]sx)$/;
var BUILTIN_NON_SOURCE = /(?:^|\/)(?:node_modules|\.git|\.canon|\.omp|\.agent-packs\.seeds|\.next|\.turbo|\.nuxt|\.svelte-kit|\.output|\.vite)\/|^repos\//;
var GENERATED_SUFFIX2 = /\.(?:gen|generated)\.[cm]?[jt]sx?$/;
var COMMENT_LINE = /^\s*(?:\/\/|\/\*|\*)/;
var GENERATED_MARKER = /@generated\b|DO NOT EDIT|AUTO-?GENERATED|Code generated by\b|Generated by\b|This file is (?:auto-)?generated\b/i;
var APPROVAL_REF = /^(?:GT-[1-9]\d*|dir_[0-9a-f]{12})$/;
var PLACEHOLDER_DIR_HEX = /^dir_(?:([0-9a-f])\1{11}|01234567|12345678|abcdef|.*(?:deadbeef|cafebabe|feedface|baadf00d|deadc0de|beefcafe))/i;
var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
var WHOLE_REPO_PATTERN = /^(?:\.?\/?|\*{1,2}(?:\/\*{1,2})?)$/;
var GENERIC_GENERATOR_SCRIPTS = new Set([
  "build",
  "test",
  "lint",
  "check",
  "fmt",
  "format",
  "typecheck",
  "prepare",
  "dev",
  "start",
  "ci",
  "clean",
  "install"
]);
function isInsidePackageDist(root, rel) {
  const dirs = rel.split("/").slice(0, -1);
  for (let i = 0;i < dirs.length; i++) {
    if (dirs[i] !== "dist")
      continue;
    if (i === 0)
      return true;
    const pkgParent = join27(root, ...dirs.slice(0, i), "package.json");
    if (existsSync2(pkgParent))
      return true;
  }
  return false;
}
function repoCodeFiles(root, sources) {
  let raw;
  if (existsSync2(join27(root, ".git"))) {
    const listed = Bun.spawnSync([
      "git",
      "ls-files",
      "-z",
      "--cached",
      "--others",
      "--exclude-standard",
      "--",
      "*.ts",
      "*.tsx",
      "*.mts",
      "*.cts",
      "*.js",
      "*.jsx",
      "*.mjs",
      "*.cjs"
    ], { cwd: root, stdout: "pipe", stderr: "pipe" });
    raw = listed.success ? listed.stdout.toString().split("\x00").filter((one) => one.length > 0) : scanFiles(root, ["**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}"], ["**/node_modules/**"]);
  } else {
    raw = scanFiles(root, ["**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}"], ["**/node_modules/**"]);
  }
  const seen = new Set;
  for (const rel of raw) {
    const norm = rel.replaceAll("\\", "/");
    if (!CODE_EXT.test(norm) || BUILTIN_NON_SOURCE.test(norm) || isInsidePackageDist(root, norm)) {
      continue;
    }
    if (lstatSync(join27(root, norm), { throwIfNoEntry: false })?.isFile())
      seen.add(norm);
  }
  if (sources !== undefined) {
    for (const file of sources) {
      const norm = file.path.replaceAll("\\", "/");
      if (!CODE_EXT.test(norm) || BUILTIN_NON_SOURCE.test(norm) || isInsidePackageDist(root, norm)) {
        continue;
      }
      if (lstatSync(join27(root, norm), { throwIfNoEntry: false })?.isFile())
        seen.add(norm);
    }
  }
  return [...seen].toSorted();
}
function matcherOf(pattern) {
  const raw = pattern.replaceAll("\\", "/");
  const trailingSlash = raw.endsWith("/");
  const norm = posix15.normalize(raw).replace(/\/+$/, "");
  if (!/[*?[\]{}]/.test(norm)) {
    if (trailingSlash && !norm.includes("/")) {
      return (file) => file.startsWith(`${norm}/`) || file.includes(`/${norm}/`);
    }
    return (file) => file === norm || file.startsWith(`${norm}/`);
  }
  const glob = new Bun.Glob(norm);
  return (file) => glob.match(file);
}
function hasGeneratedHeader(root, relPath) {
  if (GENERATED_SUFFIX2.test(relPath))
    return true;
  const full = join27(root, relPath);
  if (!existsSync2(full))
    return false;
  const lines = readFileSync2(full, "utf8").split(`
`, 25);
  return lines.some((line) => COMMENT_LINE.test(line) && GENERATED_MARKER.test(line));
}
function generatorExists(root, generator, allManifests) {
  for (const manifest of allManifests) {
    const scripts = record2(manifest.json["scripts"]);
    if (typeof scripts[generator] === "string")
      return true;
  }
  return lstatSync(join27(root, generator), { throwIfNoEntry: false })?.isFile() === true;
}
function validateExcludes(root, expectedFiles, excludes, allManifests, today, violations) {
  const verified = new Set;
  for (const entry of excludes) {
    const normPath = entry.path.replaceAll("\\", "/").trim();
    if (WHOLE_REPO_PATTERN.test(normPath)) {
      violations.push({
        check: ID5,
        path: ".agent-packs.yaml",
        line: 0,
        key: `.agent-packs.yaml#lint-scope:${entry.path}`,
        message: `${CONFIG_KEY4} entry "${entry.path}" excludes the entire repository: narrow it to the specific generated or approved path`
      });
      continue;
    }
    const matched = expectedFiles.filter(matcherOf(entry.path));
    if (matched.length === 0) {
      violations.push({
        check: ID5,
        path: ".agent-packs.yaml",
        line: 0,
        key: `.agent-packs.yaml#lint-scope:${entry.path}`,
        message: `${CONFIG_KEY4} entry "${entry.path}" matches 0 code files: remove the stale exclusion`
      });
      continue;
    }
    if (expectedFiles.length > 1 && matched.length === expectedFiles.length && /[*?[\]{}]/.test(normPath)) {
      violations.push({
        check: ID5,
        path: ".agent-packs.yaml",
        line: 0,
        key: `.agent-packs.yaml#lint-scope:${entry.path}`,
        message: `${CONFIG_KEY4} entry "${entry.path}" matches all ${expectedFiles.length} code files in the repository: narrow it to the specific generated or approved path`
      });
      continue;
    }
    if (entry.kind === "generated") {
      if (entry.generator === undefined || entry.generator.trim() === "") {
        violations.push({
          check: ID5,
          path: ".agent-packs.yaml",
          line: 0,
          key: `.agent-packs.yaml#lint-scope:${entry.path}`,
          message: `${CONFIG_KEY4} entry "${entry.path}" claims kind: "generated" without a \`generator\`: name the dedicated codegen script in package.json or generator file in the repository`
        });
        continue;
      }
      if (GENERIC_GENERATOR_SCRIPTS.has(entry.generator)) {
        violations.push({
          check: ID5,
          path: ".agent-packs.yaml",
          line: 0,
          key: `.agent-packs.yaml#lint-scope:${entry.path}`,
          message: `${CONFIG_KEY4} entry "${entry.path}" names generic script "${entry.generator}" as generator: name a dedicated codegen script or file`
        });
        continue;
      }
      if (!generatorExists(root, entry.generator, allManifests)) {
        violations.push({
          check: ID5,
          path: ".agent-packs.yaml",
          line: 0,
          key: `.agent-packs.yaml#lint-scope:${entry.path}`,
          message: `${CONFIG_KEY4} entry "${entry.path}" names generator "${entry.generator}", which is neither a package.json script nor an existing file in the repository`
        });
        continue;
      }
      const unverified = matched.filter((file) => !hasGeneratedHeader(root, file));
      if (unverified.length > 0) {
        violations.push({
          check: ID5,
          path: ".agent-packs.yaml",
          line: 0,
          key: `.agent-packs.yaml#lint-scope:${entry.path}`,
          message: `${CONFIG_KEY4} entry "${entry.path}" claims kind: "generated", but ${unverified.length} of ${matched.length} file(s) lack a generated comment header (@generated / DO NOT EDIT / Code generated by) or .gen.* suffix (first: ${unverified[0]})`
        });
        continue;
      }
      for (const file of matched)
        verified.add(file);
      continue;
    }
    if (entry.kind === "approved") {
      const approval = entry.approval?.trim();
      if (approval === undefined || !APPROVAL_REF.test(approval) || PLACEHOLDER_DIR_HEX.test(approval)) {
        violations.push({
          check: ID5,
          path: ".agent-packs.yaml",
          line: 0,
          key: `.agent-packs.yaml#lint-scope:${entry.path}`,
          message: `${CONFIG_KEY4} entry "${entry.path}" is non-generated and requires an approval reference (GT-<num> or dir_<12-hex>); prose reason or placeholder ("${approval ?? entry.reason}") is not accepted`
        });
        continue;
      }
      if (entry.expires === undefined || !ISO_DATE_RE.test(entry.expires)) {
        violations.push({
          check: ID5,
          path: ".agent-packs.yaml",
          line: 0,
          key: `.agent-packs.yaml#lint-scope:${entry.path}`,
          message: `${CONFIG_KEY4} entry "${entry.path}" (${approval}) requires an explicit \`expires: YYYY-MM-DD\` date`
        });
        continue;
      }
      if (entry.expires < today) {
        violations.push({
          check: ID5,
          path: ".agent-packs.yaml",
          line: 0,
          key: `.agent-packs.yaml#lint-scope:${entry.path}`,
          message: `${CONFIG_KEY4} entry "${entry.path}" (${approval}) expired on ${entry.expires}: fix and remove the exclusion or renew approval`
        });
        continue;
      }
      for (const file of matched)
        verified.add(file);
      continue;
    }
    violations.push({
      check: ID5,
      path: ".agent-packs.yaml",
      line: 0,
      key: `.agent-packs.yaml#lint-scope:${entry.path}`,
      message: `${CONFIG_KEY4} entry "${entry.path}" has no kind: set kind: "generated" (verified by generator + generated comment header or .gen.* suffix) or kind: "approved" (with GT-<num> or dir_<12-hex> approval and expires); prose reason alone ("${entry.reason}") is not accepted`
    });
  }
  return verified;
}
var AGENT_ENV_VARS = [
  "CLAUDECODE",
  "AGENT",
  "OMPCODE",
  "OPENCODE",
  "CODEX_CI",
  "CODEX_THREAD_ID",
  "CURSOR_AGENT",
  "AI_AGENT",
  "GEMINI_CLI"
];
function withDebugFiles(argv) {
  const insertAt = posix15.basename(argv[0] ?? "") === "vp" && argv[1] === "lint" ? 2 : 1;
  const out = [...argv.slice(0, insertAt), "--debug=files"];
  let pastDoubleDash = false;
  for (let i = insertAt;i < argv.length; i++) {
    const arg = argv[i];
    if (arg === undefined)
      continue;
    if (pastDoubleDash) {
      out.push(arg);
    } else if (arg === "--") {
      pastDoubleDash = true;
      out.push(arg);
    } else if (arg === "--debug") {
      i++;
    } else if (!arg.startsWith("--debug=")) {
      out.push(arg);
    }
  }
  return out;
}
function lintCommandArgv(argv) {
  return ["env", ...AGENT_ENV_VARS.flatMap((key) => ["-u", key]), ...argv];
}
function parseObservedFiles(stdout, cwd, root) {
  const realRoot = existsSync2(root) ? realpathSync(root) : resolve7(root);
  const observed = new Set;
  for (const rawLine of stdout.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.length === 0)
      continue;
    const resolved = resolve7(cwd, line);
    let rel = relative7(root, resolved).replaceAll("\\", "/");
    if (rel.startsWith("../") || rel === "..") {
      const realRel = relative7(realRoot, resolved).replaceAll("\\", "/");
      if (!realRel.startsWith("../") && realRel !== "..")
        rel = realRel;
    }
    observed.add(rel.startsWith("./") ? rel.slice(2) : rel);
  }
  return observed;
}
function discoverConfigFiles(root, patterns, verifiedExcluded) {
  return scanFiles(root, patterns, [
    "**/node_modules/**",
    "**/.git/**",
    "**/.agent-packs.seeds/**",
    "fixtures/**",
    "**/checks/fixtures/**",
    "**/test/**/fixtures/**",
    "**/tests/**/fixtures/**",
    "**/__tests__/**/fixtures/**",
    "**/__fixtures__/**"
  ]).map((p) => p.replaceAll("\\", "/")).filter((p) => !BUILTIN_NON_SOURCE.test(p) && !isInsidePackageDist(root, p) && !verifiedExcluded.has(p)).toSorted();
}
var lintScope = {
  info: {
    id: ID5,
    rules: ["ENF-17"],
    summary: "vp lint\xB7oxlint\uAC00 \uC800\uC7A5\uC18C\uC758 \uCF54\uB4DC \uD30C\uC77C\uBCF4\uB2E4 \uC801\uAC8C \uBCF4\uAC70\uB098, \uACBD\uB85C\uB97C \uC881\uD788\uAC70\uB098, \uADDC\uCE59\uC744 \uB044\uAC70\uB098, \uC778\uB77C\uC778 \uC5B5\uC81C\xB7CLI \uC57D\uD654\xB7\uC885\uB8CC\uCF54\uB4DC \uC740\uD3D0\uB97C \uC4F0\uAC70\uB098, \uAC80\uC99D\xB7\uC2B9\uC778 \uC5C6\uC774 \uC81C\uC678\uD558\uAC70\uB098, React/TS \uD50C\uB7EC\uADF8\uC778\uC744 \uBE60\uB728\uB9BC"
  },
  run: (sources, config, root, todayArg, hostRoot) => {
    const allManifests = manifests(root);
    const vitePath = VITE_CONFIGS2.find((one) => existsSync2(join27(root, one)));
    const oxlintPath = OXLINT_JSON_CONFIGS.find((one) => existsSync2(join27(root, one)));
    const oxlintJsPath = OXLINT_JS_CONFIGS.find((one) => existsSync2(join27(root, one)));
    const violations = [];
    const lintCommands = collectLintCommands(root, allManifests, violations);
    const hasLintSetup = vitePath !== undefined || oxlintPath !== undefined || oxlintJsPath !== undefined || lintCommands.length > 0 || config.lintScope !== undefined;
    if (!hasLintSetup)
      return violations;
    const expectedFiles = repoCodeFiles(root, sources);
    const today = todayArg ?? new Date().toISOString().slice(0, 10);
    const verifiedExcluded = validateExcludes(root, expectedFiles, config.lintScope?.excludes ?? [], allManifests, today, violations);
    const expectedLinted = expectedFiles.filter((file) => !verifiedExcluded.has(file));
    for (const cmd of lintCommands) {
      checkCommandFlagsAndMasking(cmd, expectedLinted, matcherOf, violations);
      const effective = effectiveTargetsOf(cmd);
      if (effective.length === 0 || effective.some(isWildcardRootTarget))
        continue;
      const targetMatchers = effective.map((t) => matcherOf(t));
      const uncovered = expectedLinted.filter((file) => !targetMatchers.some((m) => m(file)));
      if (uncovered.length > 0) {
        violations.push({
          check: ID5,
          path: cmd.path,
          line: cmd.line,
          message: `${cmd.by} narrows lint target to [${effective.join(", ")}], leaving ${uncovered.length} of ${expectedLinted.length} code file(s) unlinted (first: ${uncovered[0]}): lint the full repository instead of a sub-path`
        });
      }
    }
    const allViteConfigs = new Set(discoverConfigFiles(root, ["**/vite.config.{ts,mts,cts,js,mjs,cjs}"], verifiedExcluded));
    if (vitePath !== undefined)
      allViteConfigs.add(vitePath);
    for (const cfg of allViteConfigs) {
      checkStaticViteConfig(root, cfg, allManifests, config, expectedLinted, matcherOf, violations);
    }
    const jsonConfigs = new Set(discoverConfigFiles(root, ["**/.oxlintrc.json", "**/oxlint.json"], verifiedExcluded));
    if (oxlintPath !== undefined)
      jsonConfigs.add(oxlintPath);
    for (const cmd of lintCommands) {
      if (cmd.config !== undefined && cmd.config.endsWith(".json") && existsSync2(join27(root, cmd.config))) {
        jsonConfigs.add(cmd.config);
      }
    }
    for (const cfgPath of jsonConfigs) {
      checkStaticOxlintJson(root, cfgPath, allManifests, config, vitePath !== undefined, expectedLinted, matcherOf, violations);
    }
    checkInlineDisableDirectives(root, expectedLinted, violations);
    const runtime = resolveRuntimeCommand(root, hostRoot, vitePath, oxlintPath, lintCommands, config, violations);
    if (runtime !== undefined && expectedLinted.length > 0) {
      const debugArgv = withDebugFiles(runtime.argv);
      const display = [posix15.basename(debugArgv[0] ?? ""), ...debugArgv.slice(1)].join(" ");
      const proc = Bun.spawnSync(lintCommandArgv(debugArgv), {
        cwd: runtime.cwd,
        stdout: "pipe",
        stderr: "pipe",
        timeout: 120000
      });
      if (proc.signalCode === "SIGTERM" || proc.exitCode === null) {
        violations.push({
          check: ID5,
          path: vitePath ?? oxlintPath ?? "package.json",
          line: 1,
          message: `${ID5}: lint command \`${display}\` timed out after 120s before listing linted files`
        });
      } else if (proc.exitCode !== 0) {
        const detail = (proc.stderr.toString().trim() || proc.stdout.toString().trim()).split(/\r?\n/, 1)[0];
        violations.push({
          check: ID5,
          path: vitePath ?? oxlintPath ?? "package.json",
          line: 1,
          message: `${ID5}: lint command \`${display}\` exited with code ${proc.exitCode}${detail ? ` (${detail})` : ""}: ensure lint config loads cleanly and covers all ${expectedLinted.length} code file(s)`
        });
      } else {
        const observedFiles = parseObservedFiles(proc.stdout.toString(), runtime.cwd, root);
        if (observedFiles.size === 0) {
          violations.push({
            check: ID5,
            path: vitePath ?? oxlintPath ?? "package.json",
            line: 1,
            message: `${ID5}: lint command \`${display}\` reported 0 files (expected ${expectedLinted.length} code file(s), first: ${expectedLinted[0]}): ensure lint runs cleanly and covers all ${expectedLinted.length} code file(s)`
          });
        } else {
          const missing = expectedLinted.filter((file) => !observedFiles.has(file));
          if (missing.length > 0) {
            const sample = missing.slice(0, 5).join(", ");
            const more = missing.length > 5 ? `, +${missing.length - 5} more` : "";
            violations.push({
              check: ID5,
              path: vitePath ?? oxlintPath ?? "package.json",
              line: 1,
              message: `${ID5}: lint skipped ${missing.length} of ${expectedLinted.length} expected code file(s) (missing: ${sample}${more}; ${observedFiles.size} reported, ${expectedFiles.length} total minus ${verifiedExcluded.size} verified excluded): remove unapproved ignorePatterns/lintIgnore, unanchored .gitignore entries (e.g. \`dist/\` hiding \`src/dist/\`), LINT_BASELINE skips, or path narrowing, or declare verified generated/approved exclusions in ${CONFIG_KEY4}`
            });
          }
        }
      }
    } else if (vitePath !== undefined && expectedLinted.length > 0 && config.lintScope?.command === undefined) {
      console.error(`warning: pack-effect-ts ${ID5}: runtime file-list check skipped for ${vitePath} because node_modules/.bin/vp is not installed; install dependencies first`);
    }
    return violations;
  },
  examined: (config, root, sources) => {
    const allManifests = manifests(root);
    const vitePath = VITE_CONFIGS2.find((one) => existsSync2(join27(root, one)));
    const oxlintPath = OXLINT_JSON_CONFIGS.find((one) => existsSync2(join27(root, one)));
    const oxlintJsPath = OXLINT_JS_CONFIGS.find((one) => existsSync2(join27(root, one)));
    const lintCommands = collectLintCommands(root, allManifests, []);
    if (vitePath === undefined && oxlintPath === undefined && oxlintJsPath === undefined && lintCommands.length === 0 && config.lintScope === undefined) {
      return 0;
    }
    return repoCodeFiles(root, sources).length;
  }
};

// packs/effect-ts/checks/src/rules/scopes.ts
var ID6 = "scope-reads-nothing";
var CODE = /\.[cm]?[jt]sx?$/;
var KEY = "packs.effect-ts.config";
var DEFAULT_WORKFLOWS = ".github/workflows/*.yml .github/workflows/*.yaml";
var finding = (message) => ({
  check: ID6,
  path: ".agent-packs.yaml",
  line: 0,
  message
});
var unmatched = (key, patterns, matches, read = "the check reads (.ts/.tsx under roots, after exclude)") => patterns.filter((pattern) => !matches(new Bun.Glob(pattern))).map((pattern) => finding(`${KEY}.${key}: \`${pattern}\` matches no file ${read}, so nothing is judged under it: point it at the code, or take it out of the list (\`[]\` says there is none)`));
var among = (paths) => (glob) => paths.some((path) => glob.match(path));
var above = (paths) => (glob) => paths.some((path) => path.split("/").slice(0, -1).some((_, at, parts) => glob.match(parts.slice(0, at + 1).join("/"))));
function scopes(sources, config) {
  const paths = sources.map((file) => file.path);
  const backend = paths.some((path) => isServerBackend(path, config));
  const lists = [
    ["entry", config.scopes.entry, DEFAULT_ENTRY],
    ["backend", config.scopes.backend, DEFAULT_BACKEND],
    ["portImplementations", config.scopes.portImplementations, DEFAULT_PORT_IMPLEMENTATIONS],
    ["browser", config.scopes.browser, undefined],
    ["browserEffect", config.scopes.browserEffect, undefined]
  ];
  return lists.flatMap(([scope, patterns, defaults]) => {
    if (patterns !== defaults)
      return unmatched(`scopes.${scope}`, patterns, among(paths));
    if (!backend || paths.some((path) => inScope(path, patterns)))
      return [];
    return [
      finding(`${KEY}.scopes.${scope} is left to its default (${patterns.join(", ")}), which matches no file while scopes.backend does: name the folder that holds it, or write \`scopes.${scope}: []\``)
    ];
  });
}
function browserEffectDefers(sources, config, today) {
  if (config.browserEffectDefer.length === 0)
    return [];
  const browserEffectPaths = sources.filter((file) => isBrowserEffect(file.path, config)).map((file) => file.path);
  const expired = new Set(expiredBrowserEffectDefers(config, today));
  return config.browserEffectDefer.flatMap((entry, index) => [
    ...unmatched(`browserEffectDefer[${index}].paths`, entry.paths, among(browserEffectPaths), "under scopes.browserEffect"),
    ...expired.has(entry) ? [
      finding(`${KEY}.browserEffectDefer[${index}] (${entry.rule}, ${entry.ticket}) expired on ${entry.until}: fix remaining findings and remove this defer entry`)
    ] : []
  ]);
}
function layerLists(sources, config, root) {
  const include = config.layerInclude ?? [];
  const extra = include.length === 0 ? [] : loadMatchingSources(root, config.roots, include, config.layerExclude ?? [], parsedBeside(sources));
  const paths = [...new Set([...sources, ...extra].map((file) => file.path))];
  const exclude = [...config.layerExclude ?? [], "**/node_modules/**"];
  const placed = (glob) => {
    if (among(paths)(glob))
      return true;
    for (const path of glob.scanSync({ cwd: root, dot: true }))
      if (CODE.test(path) && !inScope(path, exclude))
        return true;
    return false;
  };
  return [
    ...config.layers.flatMap((layer) => layer.empty ? [] : unmatched(`layers.${layer.name}.paths`, layer.paths, placed, "of code in the repository, the excluded ones counted")),
    ...unmatched("moduleBoundary", config.moduleBoundary ?? [], above(paths)),
    ...unmatched("layerInclude", include, among(paths))
  ];
}
function areas(sources, config, root) {
  const reach = config.reach ?? [];
  const required = config.requiredImports ?? [];
  const globs = [...reach, ...required].flatMap((row) => row.from);
  if (globs.length === 0)
    return [];
  const paths = loadMatchingSources(root, config.roots, globs, [], parsedBeside(sources)).map((file) => file.path);
  const without = (exclude) => paths.filter((path) => !inScope(path, exclude));
  return [
    ...reach.flatMap((rule) => unmatched(`reach.${rule.name}.from`, rule.from, among(without(rule.exclude ?? [])))),
    ...required.flatMap((row) => {
      const found = among(without([...row.exclude, ...TEST_GLOBS, ...DEFAULT_GENERATED_EXEMPT]));
      return row.from.some((glob) => found(new Bun.Glob(glob))) ? unmatched(`requiredImports.${row.name}.from`, row.from, found) : [];
    })
  ];
}
function fileLists(config, root) {
  const onDisk = (glob) => [...new Bun.Glob(glob).scanSync({ cwd: root })].length > 0;
  const tsconfigs = config.tsconfigs.filter((pattern) => /[*?[{]/.test(pattern));
  const namesOne = config.tsconfigs.some((pattern) => /[*?[{]/.test(pattern) ? onDisk(pattern) : existsSync2(join28(root, pattern)));
  const tests = config.testNames;
  const workflows = config.ciWorkflow?.workflows ?? [];
  const someWorkflow = workflows.join(" ") !== DEFAULT_WORKFLOWS && scanFiles(root, workflows, []).length > 0;
  return [
    ...namesOne ? tsconfigs.filter((pattern) => !onDisk(pattern)).map((pattern) => finding(`${KEY}.tsconfigs: \`${pattern}\` matches no file: name the tsconfigs that exist, or take it out of the list`)) : [],
    ...(tests?.globs ?? []).filter((pattern) => scanFiles(root, [pattern], tests?.exclude ?? []).length === 0).map((pattern) => finding(`${KEY}.testNames.globs: \`${pattern}\` matches no file, so no test name is judged under it: point it at the tests or take it out`)),
    ...someWorkflow ? workflows.filter((pattern) => scanFiles(root, [pattern], []).length === 0).map((pattern) => finding(`${KEY}.ciWorkflow.workflows: \`${pattern}\` matches no file: point it at the workflows or take it out`)) : []
  ];
}
var unjudged = (sources, config, root, today) => UNTIL_NAMED.filter(({ rule, key }) => config[key] !== undefined && rule.examined(config, root, sources, today) === 0).map(({ rule, key, looksAt, ifNone }) => finding(`${KEY}.${key}: ${rule.info.id} looked at no file (0 of ${sources.length} files ${looksAt}), so nothing was judged: ${ifNone}`));
var ALLOWED_CUSTOM_EXCLUDE_PATH = /(?:^|\/)(?:test|tests|__tests__|testing|suite|scripts|__fixtures__)\/|(?:^|\/)(?:test\/.*|checks)\/fixtures\/|^fixtures\/|\.test-d\.ts$/;
function customExcludeHidesSource(sources, config, root) {
  if (config.exclude === DEFAULT_EXCLUDE)
    return [];
  const defaultFiles = config.roots.flatMap((one) => sourcePaths(root, one, DEFAULT_EXCLUDE));
  if (defaultFiles.length === 0)
    return [];
  const actual = new Set(sources.map((file) => file.path));
  const declaredExcludes = (config.lintScope?.excludes ?? []).filter((entry) => entry.kind === "generated" || entry.kind === "approved").map((entry) => matcherOf(entry.path));
  const hidden = defaultFiles.filter((file) => !actual.has(file) && !isTestPath(file) && !inScope(file, DEFAULT_GENERATED_EXEMPT) && !ALLOWED_CUSTOM_EXCLUDE_PATH.test(file) && !declaredExcludes.some((match) => match(file)));
  if (hidden.length === 0)
    return [];
  return [
    finding(`${KEY}.exclude hides ${hidden.length} first-party source file(s) from checks (first: ${hidden[0]}): remove the unapproved exclusion or declare a verified generated/approved entry in ${KEY}.lintScope.excludes`)
  ];
}
var scopeReadsNothing = {
  info: {
    id: ID6,
    rules: ["ENF-5"],
    summary: "\uC544\uBB34 \uD30C\uC77C\uB3C4 \uB9DE\uC9C0 \uC54A\uB294 \uC124\uC815\uC758 glob, \uCF30\uB294\uB370 \uBCF8 \uD30C\uC77C\uC774 0\uAC1C\uC778 \uC190\uBC84\uB987 \uAC80\uC0AC, \uB9CC\uB8CC\uB41C browserEffectDefer, \uBBF8\uC2B9\uC778 exclude\uB85C \uC18C\uC2A4\uB97C \uAC00\uB9B0 \uC124\uC815: \uAC80\uC0AC\uAC00 \uB9D0\uC5C6\uC774 \uBE44\uC5B4 \uC9C0\uB098\uAC04\uB2E4"
  },
  run: (sources, config, root, today) => {
    const paths = sources.map((file) => file.path);
    const server = sources.filter((file) => !isPlainBrowser(file.path, config)).map((file) => file.path);
    return [
      ...scopes(sources, config),
      ...customExcludeHidesSource(sources, config, root),
      ...browserEffectDefers(sources, config, today),
      ...layerLists(sources, config, root),
      ...areas(sources, config, root),
      ...unmatched("silentDrop.strict", config.silentDrop?.strict ?? [], among(server)),
      ...unmatched("sensitiveLog.client", config.sensitiveLog?.client ?? [], among(paths)),
      ...fileLists(config, root),
      ...unjudged(sources, config, root, today)
    ];
  },
  examined: everySource
};

// packs/effect-ts/checks/src/rules/sensitive-keys.ts
var KEY_RULES = keyRules({
  exact: [
    "authorization",
    "cookie",
    "set-cookie",
    "x-api-key",
    "x-api_key",
    "x-vault-token",
    "password",
    "token",
    "secret",
    "apikey",
    "api_key",
    "privatekey",
    "private_key",
    "clientsecret",
    "client_secret",
    "access_token",
    "accesstoken",
    "refresh_token",
    "refreshtoken"
  ],
  normalized: [
    "otp",
    "proxyauthorization",
    "oauthcode",
    "oauthstate",
    "codeverifier",
    "nonce",
    "loginurl",
    "sdp",
    "username"
  ],
  suffixes: ["otp"],
  substrings: [
    "otpcode",
    "authorization",
    "cookie",
    "token",
    "secret",
    "password",
    "passwd",
    "passphrase",
    "apikey",
    "privatekey",
    "credential",
    "bearer",
    "session"
  ],
  allowed: [
    "tokencount",
    "maxtokens",
    "prompttokens",
    "completiontokens",
    "totaltokens",
    "inputtokens",
    "outputtokens",
    "cachedtokens",
    "tokenusage",
    "tokenbudget",
    "maxinputtokens",
    "maxoutputtokens",
    "cachereadtokens",
    "cachewritetokens",
    "cachecreationtokens",
    "cachereadinputtokens",
    "cachecreationinputtokens",
    "reasoningtokens",
    "pagetoken",
    "nextpagetoken",
    "mcpsessionid",
    "tokentype",
    "tokenlimit",
    "cookiecount",
    "sessionid",
    "sessioncount",
    "sessionstate",
    "sessionstatus",
    "sessionduration",
    "sessiondurationms",
    "sessionage",
    "sessionagems",
    "sessiontype",
    "sessionkind",
    "sessionmode",
    "authorizationtype",
    "authorizationmode",
    "sessions",
    "sessionref",
    "credentialid",
    "tokenhash",
    "secretname",
    "secretpath",
    "secretversion",
    "genaiusageinputtokens",
    "genaiusageoutputtokens",
    "genaiusagecachereadinputtokens",
    "genaiusagecachewriteinputtokens",
    "genaiusagecachecreationinputtokens",
    "genaiusagereasoningoutputtokens",
    "genairequestmaxtokens",
    "genaitokentype"
  ].map((name) => ({ name }))
});
var KEY_LIST = "names that hold a secret, such as password, token, secret and cookie";

// packs/effect-ts/checks/src/rules/structure.ts
var tagged = new WeakMap;
var taggedErrors = (file) => {
  let found = tagged.get(file);
  if (found !== undefined)
    return found;
  found = [...walk(file.program)].flatMap((node) => {
    if (node.type !== "ClassDeclaration" && node.type !== "ClassExpression")
      return [];
    const outer = child(node, "superClass");
    if (outer?.type !== "CallExpression" || calleeName(child(outer, "callee")) !== "Schema.TaggedError")
      return [];
    const first = children(outer, "arguments")[0];
    const tag = first?.type === "Literal" ? Reflect.get(first, "value") : undefined;
    return [
      { className: name(child(node, "id")), tag: typeof tag === "string" ? tag : undefined, node }
    ];
  });
  tagged.set(file, found);
  return found;
};
var taggedErrorTags = {
  info: {
    id: "tagged-error-tags",
    rules: ["ERR-2", "ENF-12"],
    summary: "\uD074\uB798\uC2A4 \uC774\uB984\uACFC \uB2E4\uB974\uAC70\uB098 \uC911\uBCF5\uB41C TaggedError \uD0DC\uADF8"
  },
  run: (sources) => {
    const all = sources.flatMap((file) => taggedErrors(file).map((error) => ({ ...error, file })));
    return all.flatMap((error) => {
      const at = (message) => violation("tagged-error-tags", error.file, error.node, message);
      if (error.tag === undefined)
        return [at("the tag of a Schema.TaggedError is a string literal")];
      if (error.className !== error.tag)
        return [
          at(`tag "${error.tag}" differs from its class ${error.className ?? "(anonymous)"}: name the class after the tag`)
        ];
      const first = all.find((other) => other.tag === error.tag);
      return first !== undefined && first !== error ? [
        at(`tag "${error.tag}" is already declared at ${first.file.path}:${lineOf(first.file.text, first.node.start)}: tags are unique`)
      ] : [];
    });
  },
  examined: everySource
};
var programFiles = (sources, config, rule, today) => sources.filter((file) => !inScope(file.path, config.scopes.entry) && !isPlainBrowser(file.path, config) && !isDeferredBrowserEffect(file.path, rule, config, today));
var RUN = /^run(Promise|Fork|Sync|Callback)(Exit|With)?$|^runMain$/;
var runOnlyAtEntry = {
  perFile: ownFile,
  info: {
    id: "effect-run-only-at-entry",
    rules: ["RUN-1", "LAY-7"],
    summary: "\uC9C4\uC785\uC810 \uBC16\uC5D0\uC11C Effect\uB97C \uC2E4\uD589\uD558\uB294 run*\xB7ManagedRuntime.make"
  },
  run: (sources, config, _root, today) => programFiles(sources, config, "effect-run-only-at-entry", today).flatMap((file) => [...walk(file.program)].filter((node) => {
    if (node.type === "MemberExpression") {
      const object = name(child(node, "object"));
      const property = name(child(node, "property"));
      return property !== undefined && RUN.test(property) || object === "ManagedRuntime" && property === "make";
    }
    if (node.type === "ObjectPattern")
      return children(node, "properties").some((property) => RUN.test(name(child(property, "key")) ?? ""));
    return false;
  }).map((node) => violation("effect-run-only-at-entry", file, node, "Effects run only at the entry: return the Effect instead"))),
  examined: (config, _root, sources, today) => programFiles(sources, config, "effect-run-only-at-entry", today).length
};
var envOnlyAtEntry = {
  perFile: ownFile,
  info: {
    id: "env-only-at-entry",
    rules: ["CFG-1"],
    summary: "\uC9C4\uC785\uC810 \uBC16\uC5D0\uC11C process.env\xB7Bun.env \uC9C1\uC811 \uC77D\uAE30"
  },
  run: (sources, config, _root, today) => programFiles(sources, config, "env-only-at-entry", today).flatMap((file) => [...walk(file.program)].filter((node) => {
    if (node.type !== "MemberExpression" || name(child(node, "property")) !== "env")
      return false;
    const object = name(child(node, "object"));
    return object === "process" || object === "Bun";
  }).map((node) => violation("env-only-at-entry", file, node, "the environment is read through Config (or by the entry), never directly"))),
  examined: (config, _root, sources, today) => programFiles(sources, config, "env-only-at-entry", today).length
};
var sized = (sources, config) => sources.flatMap((file) => {
  const limit = inScope(file.path, TEST_GLOBS) ? undefined : resolveFileLineLimit(file.path, config.maxFileLines);
  return limit === undefined ? [] : [{ path: file.path, lines: countPosixLines(file.text), limit }];
});
var maxFileLines = {
  perFile: ownFile,
  info: {
    id: "max-file-lines",
    rowIsSize: true,
    rules: ["ARC-10"],
    summary: "\uC124\uC815\uB41C \uC904 \uC218 \uC0C1\uD55C(\uAE30\uBCF8 900\uC904)\uC744 \uB118\uB294 \uC18C\uC2A4 \uD30C\uC77C(\uC0DD\uC131 \uD30C\uC77C\uACFC \uC2DC\uD5D8 \uC81C\uC678)"
  },
  run: (sources, config) => sized(sources, config).flatMap(({ path, lines, limit }) => lines > limit ? [
    {
      check: "max-file-lines",
      path,
      line: limit + 1,
      metric: lines,
      message: `${lines} lines: a file this long is searched, no longer read; split it by meaning, never to meet a number (limit ${limit})`
    }
  ] : []),
  examined: (config, _root, sources) => sized(sources, config).length
};
var longFile = {
  perFile: ownFile,
  info: {
    id: "long-file",
    rowIsSize: true,
    rules: ["ARC-10"],
    severity: "warning",
    summary: "\uACBD\uACE0 \uC904 \uC218(\uAE30\uBCF8 600\uC904)\uB97C \uB118\uACE0 \uC0C1\uD55C \uC774\uD558\uC778 \uC18C\uC2A4 \uD30C\uC77C. \uC54C\uB9AC\uAE30\uB9CC \uD55C\uB2E4"
  },
  run: (sources, config) => {
    const warn = config.maxFileLines.warn ?? MAX_FILE_LINES_WARN;
    return sized(sources, config).flatMap(({ path, lines, limit }) => lines > warn && lines <= limit ? [
      {
        check: "long-file",
        path,
        line: warn + 1,
        metric: lines,
        message: `${lines} lines: a hint, not a limit (fails above ${limit}); split only where it holds more than one responsibility`
      }
    ] : []);
  },
  examined: (config, _root, sources) => sized(sources, config).length
};
var lineSlack = (config) => (check, path) => {
  if (check !== maxFileLines.info.id)
    return 0;
  return inScope(path, TEST_GLOBS) ? Number.POSITIVE_INFINITY : resolveFileLineLimit(path, config.maxFileLines) ?? 0;
};
var SWALLOW_METHODS = new Set([
  "catch",
  "catchAll",
  "catchCause",
  "catchDefect",
  "ignoreCause",
  "option",
  "orElse",
  "orElseSucceed",
  "exit",
  "result"
]);
var MATCH_METHODS = new Set([
  "match",
  "matchEffect",
  "matchCause",
  "matchCauseEffect"
]);
var POLICY = "failure-policy:";
var POLICY_WITH_REASON = /\bfailure-policy:[ \t]+(?!\*\/)\S/;
var ignoreLogs = (node) => children(node, "arguments").some((argument) => argument.type === "ObjectExpression" && children(argument, "properties").some((property) => name(child(property, "key")) === "log"));
var unwrapExpression = (node) => {
  let current = node;
  while (current !== undefined && (current.type === "ParenthesizedExpression" || current.type === "TSAsExpression" || current.type === "TSSatisfiesExpression" || current.type === "TSNonNullExpression")) {
    current = child(current, "expression");
  }
  return current;
};
var nonEmptyStatements = (block) => block?.type === "BlockStatement" ? children(block, "body").filter((statement) => statement.type !== "EmptyStatement") : [];
var isNoOpStatement = (statement) => {
  if (statement.type !== "ExpressionStatement")
    return false;
  const expr = unwrapExpression(child(statement, "expression"));
  if (expr === undefined)
    return false;
  if (expr.type === "Identifier")
    return true;
  if (expr.type === "UnaryExpression" && Reflect.get(expr, "operator") === "void") {
    const arg = unwrapExpression(child(expr, "argument"));
    return arg?.type === "Identifier" || arg?.type === "Literal";
  }
  return false;
};
var isEffectSilentSucceedExpr = (node, aliases) => {
  const expr = unwrapExpression(node);
  if (expr === undefined)
    return false;
  if (expr.type === "MemberExpression") {
    const obj = name(child(expr, "object"));
    return obj !== undefined && aliases.has(obj) && memberKey(expr) === "void";
  }
  if (expr.type === "CallExpression") {
    const callee = child(expr, "callee");
    if (callee?.type !== "MemberExpression")
      return false;
    const obj = name(child(callee, "object"));
    if (obj === undefined || !aliases.has(obj) || memberKey(callee) !== "succeed")
      return false;
    const args = children(expr, "arguments");
    return args.length === 0 || args.length === 1 && isSilentFallbackExpr(args[0], aliases);
  }
  return false;
};
var isSilentFallbackExpr = (node, aliases) => {
  const expr = unwrapExpression(node);
  if (expr === undefined)
    return true;
  if (isEffectSilentSucceedExpr(expr, aliases))
    return true;
  if (expr.type === "Literal") {
    const value = Reflect.get(expr, "value");
    return value === null || typeof value === "boolean" || value === "" || value === 0;
  }
  if (expr.type === "TemplateLiteral" && children(expr, "expressions").length === 0) {
    return staticString(expr) === "";
  }
  if (expr.type === "Identifier")
    return name(expr) === "undefined";
  if (expr.type === "UnaryExpression" && Reflect.get(expr, "operator") === "void") {
    const argument = unwrapExpression(child(expr, "argument"));
    return argument?.type === "Literal" || isSilentFallbackExpr(argument, aliases);
  }
  if (expr.type === "ArrayExpression")
    return children(expr, "elements").length === 0;
  if (expr.type === "ObjectExpression")
    return children(expr, "properties").length === 0;
  if (expr.type === "ConditionalExpression") {
    return isSilentFallbackExpr(child(expr, "consequent"), aliases) && isSilentFallbackExpr(child(expr, "alternate"), aliases);
  }
  return false;
};
var isSilentReturnOnly = (statements, aliases) => {
  const effective = statements.filter((statement) => !isNoOpStatement(statement));
  if (effective.length === 0)
    return statements.length > 0;
  if (effective.length !== 1)
    return false;
  const only = effective[0];
  return only?.type === "ReturnStatement" && isSilentFallbackExpr(child(only, "argument"), aliases);
};
var isSilentHandler = (handler, aliases) => {
  if (handler?.type !== "ArrowFunctionExpression" && handler?.type !== "FunctionExpression")
    return false;
  const body = child(handler, "body");
  if (body?.type === "BlockStatement") {
    const statements = nonEmptyStatements(body);
    return statements.length === 0 || isSilentReturnOnly(statements, aliases);
  }
  return isSilentFallbackExpr(body, aliases);
};
var hasPolicyMarker = (file, node) => {
  const line = lineOf(file.text, node.start);
  const lines = file.text.split(`
`);
  return lines.slice(Math.max(0, line - 4), line).some((one) => POLICY_WITH_REASON.test(one));
};
var catchHasPolicy = (file, node, body) => {
  if (hasPolicyMarker(file, node))
    return true;
  if (body === undefined)
    return false;
  const startLine = lineOf(file.text, node.start);
  const endLine = lineOf(file.text, body.end);
  return file.text.split(`
`).slice(startLine - 1, Math.min(endLine, startLine + 3)).some((line) => POLICY_WITH_REASON.test(line));
};
var catchClauseMessage = (file, node, aliases) => {
  const body = child(node, "body");
  if (catchHasPolicy(file, node, body))
    return;
  const bare = child(node, "param") === undefined;
  const statements = nonEmptyStatements(body);
  const empty = statements.length === 0;
  const silentFallback = isSilentReturnOnly(statements, aliases);
  if (bare && empty)
    return `bare empty catch discards the thrown error without binding or handling it: bind catch (error) and log/handle it, or add a \`// ${POLICY} <why>\` comment`;
  if (bare && silentFallback)
    return `bare catch silently returns a fallback value without binding or logging the error: bind catch (error) and log/handle it, or add a \`// ${POLICY} <why>\` comment`;
  if (bare)
    return `bare catch omits the error binding: bind catch (error) and handle or log it, or add a \`// ${POLICY} <why>\` comment`;
  if (empty)
    return `empty catch discards the thrown error: handle or log it, or add a \`// ${POLICY} <why>\` comment`;
  if (silentFallback)
    return `catch silently returns a fallback value without handling or logging the error: handle or log it, or add a \`// ${POLICY} <why>\` comment`;
  return;
};
var promiseRejectionMessage = (reference, handler, aliases, requireSilent) => {
  if (handler?.type === "ArrowFunctionExpression" || handler?.type === "FunctionExpression") {
    const bare = children(handler, "params").length === 0;
    const body = child(handler, "body");
    const empty = body?.type === "BlockStatement" && nonEmptyStatements(body).length === 0;
    const silentFallback = body?.type === "BlockStatement" ? isSilentReturnOnly(nonEmptyStatements(body), aliases) : isSilentFallbackExpr(body, aliases);
    if (bare && (empty || silentFallback || !requireSilent))
      return `${reference} omits the rejection binding: bind the error and handle or log it, or add a \`// ${POLICY} <why>\` comment above it`;
    if (empty)
      return `${reference} has an empty handler that discards the rejection: handle or log it, or add a \`// ${POLICY} <why>\` comment above it`;
    if (silentFallback)
      return `${reference} silently returns a fallback value without handling or logging the rejection: handle or log it, or add a \`// ${POLICY} <why>\` comment above it`;
    if (requireSilent)
      return;
  } else if (requireSilent) {
    return;
  }
  return `${reference} turns a failure into a value: catchTag(s) for the expected failures, or a \`// ${POLICY} <why>\` comment above it`;
};
var propKeyName = (prop) => {
  const key = child(prop, "key");
  if (key === undefined)
    return;
  return Reflect.get(prop, "computed") === true ? staticString(key) : name(key) ?? staticString(key);
};
var noSilentSwallow = {
  perFile: ownFile,
  info: {
    id: "no-silent-swallow",
    rules: ["ERR-9", "ERR-17"],
    summary: "\uC815\uCC45 \uC8FC\uC11D \uC5C6\uC774 \uC2E4\uD328\uB97C \uAC12\uC73C\uB85C \uBC14\uAFB8\uB294 catch\xB7option\xB7ignore \uBC0F \uBB34\uC74C try/catch"
  },
  run: (sources) => sources.flatMap((file) => {
    const aliases = effectAliases(file);
    const nodes = [...walk(file.program)];
    const loggedIgnores = new Set;
    const callByCallee = new Map;
    for (const node of nodes) {
      if (node.type !== "CallExpression")
        continue;
      const callee = child(node, "callee");
      if (callee === undefined)
        continue;
      callByCallee.set(callee, node);
      if (callee.type === "MemberExpression") {
        const obj = name(child(callee, "object"));
        if (obj !== undefined && aliases.has(obj) && memberKey(callee) === "ignore" && ignoreLogs(node)) {
          loggedIgnores.add(callee.start);
        }
      }
    }
    return nodes.flatMap((node) => {
      if (node.type === "CatchClause") {
        const message = catchClauseMessage(file, node, aliases);
        return message === undefined ? [] : [violation("no-silent-swallow", file, node, message)];
      }
      if (node.type !== "MemberExpression")
        return [];
      const object = name(child(node, "object"));
      const propNode = child(node, "property");
      const property = memberKey(node);
      if (property === undefined)
        return [];
      const isEffect = object !== undefined && aliases.has(object);
      const reference = `${object ?? "(value)"}.${property}`;
      let message;
      const target = (property === "catch" || property === "then") && propNode !== undefined ? propNode : node;
      if (isEffect && property === "ignore") {
        if (!loggedIgnores.has(node.start))
          message = `${reference} discards a failure unseen: Effect.ignore({ log: "Warn", message })`;
      } else if (isEffect && SWALLOW_METHODS.has(property)) {
        if (!hasPolicyMarker(file, node))
          message = `${reference} turns a failure into a value: catchTag(s) for the expected failures, or a \`// ${POLICY} <why>\` comment above it`;
      } else if (isEffect && (property === "catchIf" || property === "catchTag")) {
        const call = callByCallee.get(node);
        const args = call === undefined ? [] : children(call, "arguments");
        const handler = args.at(-1);
        const policyMarked = hasPolicyMarker(file, node) || handler !== undefined && catchHasPolicy(file, handler, child(handler, "body"));
        if (!policyMarked && isSilentHandler(handler, aliases)) {
          message = `${reference} silently discards the failure without handling or logging it: handle or log it, or add a \`// ${POLICY} <why>\` comment above it`;
        }
      } else if (isEffect && property === "catchTags") {
        const call = callByCallee.get(node);
        const args = call === undefined ? [] : children(call, "arguments");
        const table = args.find((arg) => arg.type === "ObjectExpression");
        if (table !== undefined && !hasPolicyMarker(file, node)) {
          const silentProps = children(table, "properties").filter((prop) => {
            const val = child(prop, "value");
            return isSilentHandler(val, aliases) && !catchHasPolicy(file, prop, val === undefined ? undefined : child(val, "body"));
          });
          if (silentProps.length > 0) {
            return silentProps.map((prop) => violation("no-silent-swallow", file, prop, `${reference} silently discards a tagged failure without handling or logging it: handle or log it, or add a \`// ${POLICY} <why>\` comment above it`));
          }
        }
      } else if (isEffect && MATCH_METHODS.has(property)) {
        const call = callByCallee.get(node);
        const args = call === undefined ? [] : children(call, "arguments");
        const options = args.find((arg) => arg.type === "ObjectExpression");
        const onFailureProp = options === undefined ? undefined : children(options, "properties").find((prop) => propKeyName(prop) === "onFailure");
        const onFailure = onFailureProp === undefined ? undefined : child(onFailureProp, "value");
        const policyMarked = hasPolicyMarker(file, node) || onFailureProp !== undefined && catchHasPolicy(file, onFailureProp, onFailure === undefined ? undefined : child(onFailure, "body"));
        if (!policyMarked && isSilentHandler(onFailure, aliases)) {
          message = `${reference} silently discards the failure in onFailure without handling or logging it: handle or log it, or add a \`// ${POLICY} <why>\` comment above it`;
        }
      } else if (property === "catch" && !isEffect) {
        const call = callByCallee.get(node);
        const handler = call === undefined ? undefined : children(call, "arguments")[0];
        const policyMarked = hasPolicyMarker(file, target) || handler !== undefined && catchHasPolicy(file, handler, child(handler, "body"));
        if (!policyMarked)
          message = promiseRejectionMessage(reference, handler, aliases, false);
      } else if (property === "then" && !isEffect) {
        const call = callByCallee.get(node);
        const args = call === undefined ? [] : children(call, "arguments");
        const onRejected = args.length >= 2 ? args[1] : undefined;
        if (onRejected !== undefined) {
          const policyMarked = hasPolicyMarker(file, target) || catchHasPolicy(file, onRejected, child(onRejected, "body"));
          if (!policyMarked)
            message = promiseRejectionMessage(reference, onRejected, aliases, true);
        }
      }
      return message === undefined ? [] : [violation("no-silent-swallow", file, target, message)];
    });
  }),
  examined: everySource
};

// packs/effect-ts/checks/src/rules/observability.ts
var isFunction2 = (node) => node?.type === "ArrowFunctionExpression" || node?.type === "FunctionExpression";
var stringOf = (node) => {
  if (node?.type === "Literal") {
    const value = Reflect.get(node, "value");
    return typeof value === "string" ? value : undefined;
  }
  if (node?.type !== "TemplateLiteral" || children(node, "expressions").length > 0)
    return;
  const quasi = children(node, "quasis")[0];
  const value = quasi === undefined ? undefined : Reflect.get(quasi, "value");
  const cooked = typeof value === "object" && value !== null ? Reflect.get(value, "cooked") : undefined;
  return typeof cooked === "string" ? cooked : undefined;
};
var member = (node) => {
  if (node?.type !== "MemberExpression")
    return;
  const object = child(node, "object");
  if (object?.type !== "Identifier")
    return;
  const property = child(node, "property");
  const key = Reflect.get(node, "computed") === true ? stringOf(property) : name(property);
  const owner = name(object);
  return owner === undefined || key === undefined ? undefined : [owner, key];
};
var keyName = (property) => {
  const key = child(property, "key");
  if (Reflect.get(property, "computed") !== true && key?.type === "Identifier")
    return name(key);
  return key?.type === "Literal" ? stringOf(key) : undefined;
};
var ownerOf = (callee) => {
  if (callee.type !== "MemberExpression")
    return;
  const object = child(callee, "object");
  return object?.type === "MemberExpression" ? name(child(object, "property")) : name(object);
};
var isLogCall = (callee) => {
  if (callee.type === "Identifier")
    return /^(?:deviceLog|log(?!(?:In|Out|On|Off)(?![a-z]))(?:[A-Z]\w*)?)$/.test(name(callee) ?? "");
  const owner = ownerOf(callee);
  return owner !== undefined && /^(?:console|log|logger|\w*(?:Log|Logger))$/.test(owner);
};
var CATCH_ALL = new Set([
  "catch",
  "catchAll",
  "catchCause",
  "catchDefect",
  "match",
  "matchEffect",
  "matchCause",
  "matchCauseEffect"
]);
var HANDLERS = new Set([
  ...CATCH_ALL,
  "catchTag",
  "catchTags",
  "catchIf",
  "orElseSucceed"
]);
var MATCH_COMBINATORS = new Set([
  "match",
  "matchEffect",
  "matchCause",
  "matchCauseEffect"
]);
var DEFAULT_EFFECT_ALIASES = new Set(["Effect"]);
var isEffectObj = (object, aliases = DEFAULT_EFFECT_ALIASES) => object !== undefined && aliases.has(object);
var literal2 = (node) => Reflect.get(node, "value");
var isNothing = (node) => node !== undefined && (node.type === "Identifier" && name(node) === "undefined" || node.type === "Literal" && literal2(node) === null || node.type === "UnaryExpression" && Reflect.get(node, "operator") === "void" || node.type === "ObjectExpression" && children(node, "properties").length === 0);
var isVoid = (node, aliases = DEFAULT_EFFECT_ALIASES) => {
  if (node?.type === "CallExpression") {
    const callee = member(child(node, "callee"));
    return isEffectObj(callee?.[0], aliases) && callee?.[1] === "succeed" && children(node, "arguments").length === 0;
  }
  const reference = member(node);
  return isEffectObj(reference?.[0], aliases) && reference?.[1] === "void";
};
var isAnswer = (node, aliases = DEFAULT_EFFECT_ALIASES) => {
  if (node === undefined)
    return false;
  if (isVoid(node, aliases) || isNothing(node) || node.type === "Literal")
    return true;
  if (node.type === "ArrayExpression")
    return children(node, "elements").length === 0;
  const callee = node.type === "CallExpression" ? member(child(node, "callee")) : undefined;
  return isEffectObj(callee?.[0], aliases) && callee?.[1] === "succeed";
};
var readsFailure = (handler, body) => {
  const caught = new Set;
  for (const param of children(handler, "params"))
    for (const node of walk(param))
      if (node.type === "Identifier")
        caught.add(name(node) ?? "");
  if (caught.size === 0)
    return false;
  for (const { node, ancestors } of walkWithAncestors(body)) {
    if (node.type !== "Identifier" || !caught.has(name(node) ?? ""))
      continue;
    const parent = ancestors.at(-1);
    const isLabel = parent !== undefined && Reflect.get(parent, "computed") !== true && (parent.type === "MemberExpression" && child(parent, "property")?.start === node.start || parent.type === "Property" && Reflect.get(parent, "shorthand") !== true && child(parent, "key")?.start === node.start);
    if (!isLabel)
      return true;
  }
  return false;
};
var records = (body, aliases = DEFAULT_EFFECT_ALIASES) => {
  for (const node of walk(body)) {
    if (node.type === "ThrowStatement")
      return true;
    const callee = node.type === "CallExpression" ? child(node, "callee") : undefined;
    if (callee === undefined)
      continue;
    const [object, property = ""] = member(callee) ?? [];
    if (isEffectObj(object, aliases)) {
      if (/^(?:log|fail|die)/.test(property) || property === "annotateLogs")
        return true;
      continue;
    }
    const owner = ownerOf(callee) ?? "";
    if (isLogCall(callee) || /^(?:log|logger|metrics?)$/i.test(owner) || /(?:Logger|Metrics?)$/.test(owner))
      return true;
  }
  return false;
};
var logs = (node, aliases = DEFAULT_EFFECT_ALIASES) => {
  if (records(node, aliases))
    return true;
  for (const inner of walk(node)) {
    const reference = member(inner);
    if (isEffectObj(reference?.[0], aliases) && reference?.[1].startsWith("log"))
      return true;
  }
  return false;
};
var pipeOf = (node, aliases = DEFAULT_EFFECT_ALIASES) => {
  if (node?.type !== "CallExpression")
    return;
  const callee = child(node, "callee");
  if (callee === undefined)
    return;
  const args = children(node, "arguments");
  if (callee.type === "MemberExpression" && memberKey(callee) === "pipe")
    return { source: child(callee, "object"), steps: args };
  if (callee.type === "Identifier" && name(callee) === "pipe")
    return { source: args[0], steps: args.slice(1) };
  const [object, method] = member(callee.type === "CallExpression" ? child(callee, "callee") : callee) ?? [];
  return isEffectObj(object, aliases) && (method === "fn" || method === "fnUntraced") ? { source: undefined, steps: args.slice(1) } : undefined;
};
var NOTHING2 = { error: false, defect: false, tags: new Set };
var tagsOf = (node) => {
  const all = node?.type === "ArrayExpression" ? children(node, "elements") : node === undefined ? [] : [node];
  const tags = all.flatMap((one) => stringOf(one) ?? []);
  return tags.length > 0 && tags.length === all.length ? tags : undefined;
};
var combinator = (step) => member(step.type === "CallExpression" ? child(step, "callee") : step);
var tapped = (step, before, aliases = DEFAULT_EFFECT_ALIASES) => {
  const [, method] = combinator(step) ?? [];
  const args = step.type === "CallExpression" ? children(step, "arguments") : [];
  const handler = args.at(-1);
  if (handler === undefined || !logs(handler, aliases))
    return before;
  if (method === "tapCause")
    return { ...before, error: true, defect: true };
  if (method === "tapError")
    return { ...before, error: true };
  if (method === "tapDefect")
    return { ...before, defect: true };
  const tags = method === "tapErrorTag" ? tagsOf(args.at(-2)) : undefined;
  return tags === undefined ? before : { ...before, tags: new Set([...before.tags, ...tags]) };
};
var NO_NEW_FAILURE = new Set([
  "map",
  "as",
  "asVoid",
  "asSome",
  "mapError",
  "retry",
  "ensuring",
  "onInterrupt",
  "uninterruptible",
  "interruptible",
  "withSpan",
  "withLogSpan",
  "annotateLogs",
  "annotateLogsScoped",
  "annotateSpans",
  "annotateCurrentSpan",
  "ignore",
  "orElseSucceed",
  "delay",
  "timed",
  "onExit"
]);
var isLogger = (node, aliases = DEFAULT_EFFECT_ALIASES) => {
  const [object, method = ""] = member(node) ?? [];
  return isEffectObj(object, aliases) && method.startsWith("log");
};
var onlyLogCalls = (handler) => {
  const body = child(handler, "body");
  if (body === undefined)
    return false;
  const all = body.type === "BlockStatement" ? children(body, "body").map((statement) => child(statement, "expression")) : [body];
  return all.every((one) => {
    const callee = one?.type === "CallExpression" ? child(one, "callee") : undefined;
    return callee !== undefined && isLogCall(callee);
  });
};
var isLogging = (node, aliases = DEFAULT_EFFECT_ALIASES) => {
  if (node?.type !== "CallExpression")
    return false;
  const pipe = pipeOf(node, aliases);
  if (pipe !== undefined)
    return isLogging(pipe.source, aliases) && pipe.steps.every((step) => {
      const [object, method = ""] = combinator(step) ?? [];
      return isEffectObj(object, aliases) && NO_NEW_FAILURE.has(method);
    });
  const callee = child(node, "callee");
  if (callee === undefined)
    return false;
  if (isLogger(callee, aliases))
    return true;
  const [object, method] = member(callee) ?? [];
  const thunk = children(node, "arguments")[0];
  return isEffectObj(object, aliases) && method === "sync" && isFunction2(thunk) && onlyLogCalls(thunk);
};
var answerOf = (handler) => {
  const body = child(handler, "body");
  if (body?.type !== "BlockStatement")
    return body;
  const last = children(body, "body").at(-1);
  return last === undefined ? undefined : child(last, "argument");
};
var tapsALog = (tap, aliases = DEFAULT_EFFECT_ALIASES) => tap !== undefined && (isLogger(tap, aliases) || isLogging(isFunction2(tap) ? answerOf(tap) : tap, aliases));
var answersOnly = (handler, aliases = DEFAULT_EFFECT_ALIASES) => {
  if (isLogger(handler, aliases))
    return true;
  if (!isFunction2(handler))
    return false;
  const answer = answerOf(handler);
  if (answer === undefined)
    return child(handler, "body")?.type === "BlockStatement";
  return isAnswer(answer, aliases) || isLogging(answer, aliases);
};
var after = (before, step, dataFirst = false, aliases = DEFAULT_EFFECT_ALIASES) => {
  const [object, method = ""] = combinator(step) ?? [];
  if (!isEffectObj(object, aliases))
    return NOTHING2;
  if (/^tap(?:Error|Cause|Defect)/.test(method))
    return tapped(step, before, aliases);
  if (NO_NEW_FAILURE.has(method))
    return before;
  if (step.type !== "CallExpression")
    return NOTHING2;
  const args = children(step, "arguments").slice(dataFirst ? 1 : 0);
  if (method === "tap")
    return tapsALog(args[0], aliases) ? before : NOTHING2;
  if (!HANDLERS.has(method))
    return NOTHING2;
  const handlers = args.slice(method === "catchTag" || method === "catchIf" ? 1 : 0).flatMap((argument) => argument.type === "ObjectExpression" ? children(argument, "properties").map((one) => child(one, "value") ?? one) : [argument]);
  return handlers.every((handler) => answersOnly(handler, aliases)) ? before : NOTHING2;
};
var coveredBy = (node, aliases = DEFAULT_EFFECT_ALIASES) => {
  if (node === undefined)
    return NOTHING2;
  const pipe = pipeOf(node, aliases);
  if (pipe !== undefined)
    return pipe.steps.reduce((covered, step) => after(covered, step, false, aliases), coveredBy(pipe.source, aliases));
  if (node.type !== "CallExpression" || !isEffectObj(member(child(node, "callee"))?.[0], aliases))
    return NOTHING2;
  const [first, ...rest] = children(node, "arguments");
  return first === undefined || rest.length === 0 || isFunction2(first) || stringOf(first) !== undefined ? NOTHING2 : after(coveredBy(first, aliases), node, true, aliases);
};
var onRecord = (covered, method, args) => {
  if (method === "catchCause" || method === "matchCause" || method === "matchCauseEffect")
    return covered.error && covered.defect;
  if (method === "catchDefect")
    return covered.defect;
  if (covered.error)
    return true;
  if (method !== "catchTag")
    return false;
  const tags = tagsOf(args[stringOf(args[0]) === undefined && args[0]?.type !== "ArrayExpression" ? 1 : 0]);
  return tags !== undefined && tags.every((tag) => covered.tags.has(tag));
};
var drops = (handler, strict, always = false, aliases = DEFAULT_EFFECT_ALIASES, acceptNothing = false) => {
  if (!isFunction2(handler))
    return false;
  const body = child(handler, "body");
  const empty = (expr) => strict ? isAnswer(expr, aliases) : isVoid(expr, aliases) || acceptNothing && isNothing(expr);
  if (body === undefined || records(body, aliases) || !strict && readsFailure(handler, body))
    return false;
  if (always)
    return true;
  if (body.type !== "BlockStatement")
    return empty(body);
  const last = children(body, "body").at(-1);
  if (last === undefined)
    return true;
  return last.type === "ReturnStatement" && empty(child(last, "argument"));
};
var emptyRejection = (handler) => {
  if (!isFunction2(handler))
    return false;
  const body = child(handler, "body");
  if (body?.type !== "BlockStatement")
    return isNothing(body);
  const [first, second] = children(body, "body");
  if (first === undefined)
    return true;
  if (second !== undefined || first.type !== "ReturnStatement")
    return false;
  const argument = child(first, "argument");
  return argument === undefined || isNothing(argument);
};
var logsIgnored = (call) => children(call, "arguments").some((argument) => argument.type === "ObjectExpression" && children(argument, "properties").some((property) => {
  const value = child(property, "value");
  if (keyName(property) !== "log" || value === undefined)
    return false;
  if (value.type === "Identifier")
    return name(value) !== "undefined";
  return value.type !== "Literal" || Boolean(literal2(value));
}));
var discardedCall = (statement) => {
  let node = child(statement, "expression");
  while (node !== undefined && (node.type === "AwaitExpression" || node.type === "ChainExpression" || node.type === "UnaryExpression"))
    node = child(node, node.type === "ChainExpression" ? "expression" : "argument");
  return node;
};
function dropsOf(file, strict) {
  const aliases = effectAliases(file);
  const found = [];
  const called = new Set;
  const discarded = new Set;
  const ahead = new Map;
  for (const node of walk(file.program)) {
    if (node.type === "ExpressionStatement") {
      const call = discardedCall(node);
      if (call !== undefined)
        discarded.add(call);
      continue;
    }
    if (node.type === "CatchClause") {
      const body = child(node, "body");
      if (body !== undefined && children(body, "body").length === 0)
        found.push({ node, what: "empty catch drops the error" });
      continue;
    }
    if (node.type === "MemberExpression") {
      const reference = member(node);
      if (isEffectObj(reference?.[0], aliases) && reference?.[1] === "ignore" && !called.has(node) && ahead.get(node)?.error !== true)
        found.push({ node, what: "Effect.ignore drops the failure without a log" });
      continue;
    }
    if (node.type !== "CallExpression")
      continue;
    const pipe = pipeOf(node, aliases);
    if (pipe !== undefined) {
      let covered = coveredBy(pipe.source, aliases);
      for (const step of pipe.steps) {
        ahead.set(step, covered);
        covered = after(covered, step, false, aliases);
      }
    }
    const callee = child(node, "callee");
    if (callee === undefined)
      continue;
    const [object, method] = member(callee) ?? [];
    if (!isEffectObj(object, aliases)) {
      const propKey = memberKey(callee);
      const property = callee.type === "MemberExpression" ? child(callee, "property") : undefined;
      const args = children(node, "arguments");
      if (property === undefined || propKey !== "catch" && propKey !== "then")
        continue;
      const handler = propKey === "then" ? args[1] : args[0];
      if (!emptyRejection(handler))
        continue;
      const block = handler === undefined ? undefined : child(handler, "body");
      if (strict || discarded.has(node) || block?.type === "BlockStatement")
        found.push({
          node: property,
          what: propKey === "then" ? ".then rejection handler drops the rejection" : ".catch drops the rejection"
        });
      continue;
    }
    const args = children(node, "arguments");
    const covered = ahead.get(node) ?? coveredBy(args[0], aliases);
    if (method === "ignore") {
      called.add(callee);
      if (!covered.error && !logsIgnored(node))
        found.push({ node: callee, what: "Effect.ignore drops the failure without a log" });
      continue;
    }
    if (method === undefined || !(strict ? HANDLERS : CATCH_ALL).has(method))
      continue;
    if (method !== "catchTags" && onRecord(covered, method, args))
      continue;
    const what = `Effect.${method} drops the failure`;
    if (method === "catchTags") {
      for (const table of children(node, "arguments"))
        for (const property of table.type === "ObjectExpression" ? children(table, "properties") : [])
          if (!covered.error && !covered.tags.has(keyName(property) ?? "") && drops(child(property, "value"), strict, false, aliases))
            found.push({ node: property, what });
      continue;
    }
    if (MATCH_COMBINATORS.has(method)) {
      const options = args.find((arg) => arg.type === "ObjectExpression");
      const onFailureProp = options === undefined ? undefined : children(options, "properties").find((prop) => keyName(prop) === "onFailure");
      const onFailure = onFailureProp === undefined ? undefined : child(onFailureProp, "value");
      if (drops(onFailure, strict, false, aliases, method === "match" || method === "matchCause")) {
        found.push({ node: callee, what });
      }
      continue;
    }
    const callbacks = children(node, "arguments").filter(isFunction2);
    for (const handler of method === "catchIf" && callbacks.length >= 2 ? callbacks.slice(-1) : callbacks)
      if (drops(handler, strict, method === "orElseSucceed", aliases))
        found.push({ node: callee, what });
  }
  return found;
}
var silentDropFiles = (sources, config, today) => sources.filter((file) => !isPlainBrowser(file.path, config) && !isDeferredBrowserEffect(file.path, "silent-drop", config, today));
var silentDrop = {
  perFile: ownFile,
  info: {
    id: "silent-drop",
    rules: ["ERR-9", "OBS-8"],
    summary: "\uC0AC\uC720 \uC8FC\uC11D\uC774 \uC788\uC5B4\uB3C4 \uC2E4\uD328\uB97C \uB0A8\uAE30\uB294 \uAC83 \uC5C6\uC774 \uD1B5\uC9F8\uB85C \uBC84\uB9AC\uB294 \uC790\uB9AC (config.silentDrop)"
  },
  run: (sources, config, root, today) => {
    const on = config.silentDrop;
    if (on === undefined)
      return [];
    return silentDropFiles(sources, config, today).flatMap((file) => {
      const found = dropsOf(file, inScope(file.path, on.strict));
      if (found.length === 0)
        return [];
      const swallowed = new Set(noSilentSwallow.run([file], config, root).map((one) => one.line));
      return found.map((drop) => violation("silent-drop", file, drop.node, `${drop.what} with no log, metric or rethrow: record the cause (a failure-policy comment does not excuse this check)`)).filter((one) => !swallowed.has(one.line));
    });
  },
  examined: (config, _root, sources, today) => config.silentDrop === undefined ? 0 : silentDropFiles(sources, config, today).length
};
var isText = (node) => node?.type === "TemplateLiteral" || stringOf(node) !== undefined;
var ANNOTATE = new Set([
  "annotateLogs",
  "annotateLogsScoped",
  "annotateSpans",
  "annotateCurrentSpan"
]);
var writtenBy = (method, args) => {
  if (method.startsWith("log"))
    return { data: args };
  if (method === "withSpan")
    return {
      data: args.length === 1 || isText(args[0]) || args.length === 2 && args[1]?.type === "ObjectExpression" ? args : args.slice(1)
    };
  if (method === "fn")
    return { data: args.length > 1 && isText(args[0]) ? args.slice(1, 2) : [] };
  if (!ANNOTATE.has(method))
    return { data: [] };
  if (args.length === 1)
    return { data: args };
  const own = method === "annotateCurrentSpan" || method === "annotateLogsScoped";
  if (args.length === 2 && (own || isText(args[0])))
    return { data: args, key: args[0] };
  return { data: args.slice(1), key: args.length === 3 ? args[1] : undefined };
};
function effectLeaks(call, method) {
  const { data, key: position } = writtenBy(method, children(call, "arguments"));
  const sink = `Effect.${method}`;
  const found = [];
  for (const argument of data)
    for (const node of walk(argument)) {
      const key = node.type === "Property" ? keyName(node) : undefined;
      if (key !== undefined && isSensitiveKey(KEY_RULES, key))
        found.push({ node, key, sink });
    }
  const key = stringOf(position);
  if (position !== undefined && key !== undefined && isSensitiveKey(KEY_RULES, key))
    found.push({ node: position, key, sink });
  return found;
}
function clientLeaks(call, clientKeys) {
  const found = [];
  for (const argument of children(call, "arguments"))
    for (const { node, ancestors } of walkWithAncestors(argument)) {
      const parent = ancestors.at(-1);
      const key = node.type === "Property" ? keyName(node) : node.type === "Identifier" && !(parent?.type === "Property" && child(parent, "key") === node) ? name(node) : undefined;
      if (key === undefined)
        continue;
      const bare = key.toLowerCase().replace(/[-_.\s]+/g, "");
      if (isSensitiveKey(KEY_RULES, key) || clientKeys.some((part) => bare.includes(part.toLowerCase())))
        found.push({ node, key, sink: "a client log call" });
    }
  return found;
}
function leaksIn(file, config) {
  const client = inScope(file.path, config.client);
  const found = new Map;
  for (const node of walk(file.program)) {
    if (node.type !== "CallExpression")
      continue;
    const callee = child(node, "callee");
    if (callee === undefined)
      continue;
    const [object, method] = member(callee) ?? [];
    const leaks = object === "Effect" && method !== undefined ? effectLeaks(node, method) : client && isLogCall(callee) ? clientLeaks(node, config.clientKeys) : [];
    for (const leak of leaks) {
      const one = violation("sensitive-log", file, leak.node, `"${leak.key}" goes into ${leak.sink}: a secret is not logged, log a non-secret id (${KEY_LIST})`);
      found.set(`${one.line}:${leak.key}`, one);
    }
  }
  return [...found.values()];
}
var sensitiveLog = {
  perFile: ownFile,
  info: {
    id: "sensitive-log",
    rules: ["OBS-7"],
    summary: "\uBE44\uBC00\uC744 \uB2F4\uB294 \uC774\uB984\uC774 \uB85C\uADF8\uB098 span\uC5D0 \uB4E4\uC5B4\uAC00\uB294 \uC790\uB9AC (config.sensitiveLog). baseline\uC5D0 \uB2F4\uC9C0 \uC54A\uB294\uB2E4"
  },
  run: (sources, config) => {
    const on = config.sensitiveLog;
    return on === undefined ? [] : sources.flatMap((file) => leaksIn(file, on));
  },
  examined: (config, _root, sources) => config.sensitiveLog === undefined ? 0 : sources.length
};

// packs/effect-ts/checks/src/rules/repo.ts
import { join as join29 } from "path";
var LOCKFILE = "bun.lock";
var BUN_VERSION = /^bun@\d+\.\d+\.\d+(?:[-+].+)?$/;
function ignoredAt(text, name) {
  let at = 0;
  for (const [index, line] of text.split(`
`).entries()) {
    const trimmed = line.trim();
    if (trimmed === "" || trimmed.startsWith("#"))
      continue;
    const negated = trimmed.startsWith("!");
    if (new Bun.Glob(trimmed.slice(negated ? 1 : 0).replace(/^\//, "")).match(name))
      at = negated ? 0 : index + 1;
  }
  return at;
}
var examined2 = (root) => existsSync2(join29(root, "package.json")) ? 1 : 0;
var lockfileRule = {
  info: {
    id: "lockfile",
    rules: ["ENF-15"],
    summary: "`bun.lock`\uC774 \uC5C6\uAC70\uB098 `.gitignore`\uAC00 \uBE7C\uB294 \uC800\uC7A5\uC18C"
  },
  run: (_sources, _config, root) => {
    if (examined2(root) === 0)
      return [];
    const gitignore = join29(root, ".gitignore");
    const line = existsSync2(gitignore) ? ignoredAt(readFileSync2(gitignore, "utf8"), LOCKFILE) : 0;
    if (line > 0)
      return [
        {
          check: "lockfile",
          path: ".gitignore",
          line,
          message: `.gitignore ignores ${LOCKFILE}: remove the line and commit the lockfile`
        }
      ];
    if (existsSync2(join29(root, LOCKFILE)))
      return [];
    return [
      {
        check: "lockfile",
        path: LOCKFILE,
        line: 0,
        message: `no ${LOCKFILE}: run \`bun install\` and commit it`
      }
    ];
  },
  examined: (_config, root) => examined2(root)
};
var toolchainPinnedRule = {
  info: {
    id: "toolchain-pinned",
    rules: ["ENF-15"],
    summary: "\uB8E8\uD2B8 `package.json`\uC758 `packageManager`\uAC00 \uC5C6\uAC70\uB098 `bun@<\uBC84\uC804>`\uC774 \uC544\uB2D8"
  },
  run: (_sources, _config, root) => {
    const top = manifests(root)[0];
    if (top === undefined)
      return [];
    const declared = top.json["packageManager"];
    if (typeof declared === "string" && BUN_VERSION.test(declared))
      return [];
    const found = declared === undefined ? 'no "packageManager"' : `"packageManager" is ${JSON.stringify(declared)}, no bun version`;
    return [
      {
        check: "toolchain-pinned",
        path: top.path,
        line: lineOfKey(top.text, "packageManager") || 1,
        message: `${found}: write the bun version the repository runs, e.g. "packageManager": "bun@1.5.0"`
      }
    ];
  },
  examined: (_config, root) => examined2(root)
};

// packs/effect-ts/checks/src/rules/std.ts
import { join as join30 } from "path";
var COMMANDS = ["bun run check", "vp lint", "pack-effect-ts check"];
var TEST_FILES = ["**/*.test.ts", "**/*.test.tsx", "**/*.spec.ts", "**/*.spec.tsx", "**/test/**/*.ts", "**/tests/**/*.ts"];
var ciWorkflowRule = {
  info: stdCheckInfo("ci-workflow", ["ENF-15"]),
  run: (_sources, config, root) => config.ciWorkflow === undefined ? [] : ciWorkflow(root, { stack: "ts", config: config.ciWorkflow, commands: COMMANDS }),
  examined: (config, root) => config.ciWorkflow === undefined ? 0 : scanFiles(root, config.ciWorkflow.workflows, []).length
};
var renovatePresetRule = {
  info: stdCheckInfo("renovate-preset", ["ENF-14"]),
  run: (_sources, config, root) => config.renovatePreset === undefined ? [] : renovatePreset(root, config.renovatePreset),
  examined: (config, root) => config.renovatePreset?.files.some((file) => existsSync2(join30(root, file))) === true ? 1 : 0
};
var testNamesRule = {
  info: stdCheckInfo("test-names", ["TST-13"]),
  run: (_sources, config, root) => config.testNames === undefined ? [] : testNames(root, config.testNames, TEST_FILES),
  examined: (config, root) => config.testNames === undefined ? 0 : scanFiles(root, config.testNames.globs ?? TEST_FILES, config.testNames.exclude).length
};
var STACK_POLICY_CHECKS = [
  {
    id: "stack-banned-packages",
    rules: ["dependencies/banned-packages"],
    summary: "stack-policy.json\uC5D0 \uAE08\uC9C0\uB41C \uBE44\uD45C\uC900 \uC758\uC874\uC131(\uD14C\uC2A4\uD2B8\xB7HTTP\xB7\uC720\uD2F8\xB7ORM\xB7\uBC88\uB4E4\uB7EC) \uCC28\uB2E8"
  },
  {
    id: "stack-single-schema",
    rules: ["dependencies/single-schema-tool"],
    summary: "Effect \uC800\uC7A5\uC18C\uC5D0 Effect Schema \uD558\uB098\uB9CC \uD5C8\uC6A9(ajv\xB7zod \uBCD1\uD589 \uBC0F \uAD6C \uBA54\uC774\uC800 \uCC28\uB2E8)"
  },
  {
    id: "stack-no-second-lint",
    rules: ["lint-format/no-second-tool"],
    summary: "\uBE44\uD45C\uC900 \uB9B0\uD130\xB7\uD3EC\uB9F7\uD130(eslint\xB7prettier\xB7biome) \uC758\uC874\uC131\uACFC \uC124\uC815 \uD30C\uC77C \uCC28\uB2E8"
  },
  {
    id: "stack-no-deprecated-scope",
    rules: ["dependencies/no-deprecated-scope"],
    summary: "\uC774\uC804 \uC644\uB8CC\uB41C \uAD6C \uC2A4\uCF54\uD504(@journeykit/*) \uC758\uC874\uC131\uACFC mise.toml \uCC38\uC870 \uCC28\uB2E8"
  },
  {
    id: "stack-toolchain-consistency",
    rules: ["ENF-15"],
    summary: "\uC800\uC7A5\uC18C \uB0B4 Bun \uD234\uCCB4\uC778 \uC120\uC5B8 \uD30C\uC77C \uAC04 \uBC84\uC804 \uBD88\uC77C\uCE58 \uBC0F stack-matrix \uD45C\uC900 \uBC84\uC804 \uC774\uD0C8 \uCC28\uB2E8"
  }
];

// packs/effect-ts/checks/src/rules/loops.ts
var HANDLES = new Set([
  "catch",
  "catchTag",
  "catchTags",
  "catchIf",
  "catchFilter",
  "catchReason",
  "catchReasons",
  "eventually",
  "ignore",
  "match",
  "matchEager",
  "matchEffect",
  "option",
  "orElseSucceed",
  "result"
]);
var TAKES = new Set([
  "catchCause",
  "catchCauseFilter",
  "catchCauseIf",
  "catchDefect",
  "exit",
  "ignoreCause",
  "matchCause",
  "matchCauseEager",
  "matchCauseEffect",
  "sandbox"
]);
var MAY_LOOP = /\b(?:repeat|repeatOrElse|forever|schedule|scheduleFrom|fromEffectRepeat|fromEffectSchedule)\b/;
var REASON = "loop-defect:";
var declarationsOf = (program) => {
  const found = new Map;
  for (const node of walk(program)) {
    if (node.type !== "VariableDeclarator" && node.type !== "FunctionDeclaration")
      continue;
    const id = child(node, "id");
    const value = node.type === "VariableDeclarator" ? child(node, "init") : node;
    const declared = id?.type === "Identifier" ? name(id) : undefined;
    if (declared !== undefined && value !== undefined)
      found.set(declared, value);
  }
  return found;
};
var ends = (node, declared, seen = new Set) => {
  if (node === undefined)
    return false;
  if (node.type === "Identifier") {
    const key = name(node) ?? "";
    if (seen.has(key))
      return false;
    seen.add(key);
    return ends(declared.get(key), declared, seen);
  }
  if (node.type === "ArrayExpression")
    return children(node, "elements").some((one) => ends(one, declared, seen));
  if (node.type === "MemberExpression")
    return member(node)?.[1] === "once";
  const pipe = pipeOf(node);
  if (pipe !== undefined)
    return pipe.steps.reduce((ended, step) => {
      const [, method] = combinator(step) ?? [];
      if (method === "upTo" || method === "while")
        return true;
      if (method === "andThen" || method === "concat")
        return ended && ends(children(step, "arguments")[0], declared, seen);
      return ended;
    }, ends(pipe.source, declared, seen));
  if (node.type !== "CallExpression")
    return false;
  const [object, method] = member(child(node, "callee")) ?? [];
  const args = children(node, "arguments");
  if (object !== "Schedule")
    return false;
  if (method === "recurs" || method === "during" || method === "duration" || method === "upTo" || method === "while")
    return true;
  if (method === "andThen" || method === "concat" || method === "min") {
    const parts = args[0]?.type === "ArrayExpression" ? children(args[0], "elements") : args;
    return parts.every((one) => ends(one, declared, new Set(seen)));
  }
  return ends(args[0], declared, seen);
};
var bounded = (argument, declared) => {
  if (argument?.type !== "ObjectExpression")
    return ends(argument, declared);
  let schedule;
  for (const property of children(argument, "properties")) {
    const key = property.type === "Property" ? keyName(property) : undefined;
    if (key === "times" || key === "while" || key === "until")
      return true;
    if (key === "schedule")
      schedule = child(property, "value");
  }
  return schedule !== undefined && ends(schedule, declared);
};
var repeats = (step, declared) => {
  const [object, method] = combinator(step) ?? [];
  if (object !== "Effect" && object !== "Stream")
    return false;
  if (method === "forever")
    return true;
  const args = step.type === "CallExpression" ? children(step, "arguments") : [];
  if (method === "repeat" || method === "repeatOrElse" || method === "schedule")
    return !bounded(args[0], declared);
  return method === "scheduleFrom" && !bounded(args[1], declared);
};
var repeated = (call, declared) => {
  const [object, method] = member(child(call, "callee")) ?? [];
  if (object !== "Effect" && object !== "Stream")
    return;
  const [first, second, third] = children(call, "arguments");
  if (object === "Stream" && method === "fromEffectRepeat")
    return first;
  if (object === "Stream" && method === "fromEffectSchedule")
    return bounded(second, declared) ? undefined : first;
  if (method === "forever")
    return first?.type === "ObjectExpression" ? undefined : first;
  if (method === "repeat" || method === "schedule")
    return second === undefined || bounded(second, declared) ? undefined : first;
  if (method === "repeatOrElse")
    return third === undefined || bounded(second, declared) ? undefined : first;
  return;
};
var forkedIn = (node) => {
  const spans = [];
  for (const call of walk(node)) {
    if (call.type !== "CallExpression")
      continue;
    const pipe = pipeOf(call);
    const fork = pipe?.steps.find((step) => isFork2(step));
    if (fork !== undefined)
      spans.push([call.start, fork.start]);
    if (!isFork2(call))
      continue;
    const [first] = children(call, "arguments");
    if (first !== undefined && first.type !== "ObjectExpression")
      spans.push([first.start, first.end]);
  }
  return spans;
};
var isFork2 = (node) => {
  const [object, method = ""] = combinator(node) ?? [];
  return object === "Effect" && method.startsWith("fork");
};
var letsDefectThrough = (round, declared) => {
  let handles = false;
  const seen = new Set;
  const queue = [...round];
  for (let at = 0;at < queue.length; at++) {
    const part = queue[at];
    if (part === undefined)
      continue;
    const forked = forkedIn(part);
    for (const { node, ancestors } of walkWithAncestors(part)) {
      if (forked.some(([from, to]) => node.start >= from && node.end <= to))
        continue;
      const [object, method = ""] = member(node) ?? [];
      if (object === "Effect" || object === "Stream") {
        if (TAKES.has(method))
          return false;
        handles ||= HANDLES.has(method);
        continue;
      }
      if (node.type !== "Identifier")
        continue;
      const parent = ancestors.at(-1);
      if (parent?.type === "MemberExpression" && name(child(parent, "property")) !== "pipe")
        continue;
      const key = name(node) ?? "";
      const value = declared.get(key);
      if (value === undefined || seen.has(key))
        continue;
      seen.add(key);
      queue.push(value);
    }
  }
  return handles;
};
var MESSAGE = "a defect ends this loop: forked, it stops unseen while the rest goes on, so put Effect.catchDefect, with its failure-policy comment, inside the round; where the process is meant to end and start again, say so above this line with `// loop-defect: <why>`";
var ended = new WeakMap;
function loopsIn(file) {
  let found = ended.get(file);
  if (found === undefined)
    ended.set(file, found = findLoops(file));
  return found;
}
function findLoops(file) {
  if (isTestPath(file.path) || !MAY_LOOP.test(file.text))
    return [];
  const declared = declarationsOf(file.program);
  const found = [];
  for (const node of walk(file.program)) {
    if (node.type !== "CallExpression")
      continue;
    const pipe = pipeOf(node);
    if (pipe === undefined) {
      const effect = repeated(node, declared);
      if (effect !== undefined && letsDefectThrough([effect], declared))
        found.push(child(node, "callee") ?? node);
      continue;
    }
    const source = pipe.source ?? children(node, "arguments")[0];
    pipe.steps.forEach((step, index) => {
      if (!repeats(step, declared))
        return;
      const round = [...source === undefined ? [] : [source], ...pipe.steps.slice(0, index)];
      if (letsDefectThrough(round, declared))
        found.push(step);
    });
  }
  return found;
}
var loopDefect = {
  perFile: ownFile,
  info: {
    id: "loop-defect",
    rules: ["SCHED-9"],
    severity: "warning",
    summary: "\uC2E4\uD328\uB294 \uCC98\uB9AC\uD558\uACE0 defect\uB294 \uADF8\uB0E5 \uB118\uAE30\uB294 \uBC18\uBCF5 \uACE0\uB9AC: defect \uD558\uB098\uC5D0 \uACE0\uB9AC\uAC00 \uB05D\uB09C\uB2E4. \uC54C\uB9AC\uAE30\uB9CC \uD55C\uB2E4"
  },
  run: (sources) => sources.flatMap((file) => loopsIn(file).flatMap((at) => marked(file, at, REASON) ? [] : [violation("loop-defect", file, at, MESSAGE)])),
  marked: (sources) => sources.reduce((sum, file) => sum + loopsIn(file).filter((at) => marked(file, at, REASON)).length, 0),
  examined: (_config, _root, sources) => sources.filter((file) => !isTestPath(file.path)).length
};

// packs/effect-ts/checks/src/rules/repeats.ts
var reference = (node) => {
  if (node.type === "SpreadElement") {
    const argument = child(node, "argument");
    return argument !== undefined && reference(argument);
  }
  if (node.type === "Identifier")
    return name(node) !== "undefined";
  return node.type === "MemberExpression" && Reflect.get(node, "computed") !== true;
};
var textOf = (file, node) => file.text.slice(node.start, node.end).replaceAll(/\s+/g, "");
var repeated2 = (file, list) => {
  const seen = new Set;
  return list.filter((node) => {
    const text = textOf(file, node);
    if (seen.has(text))
      return true;
    seen.add(text);
    return false;
  });
};
var repeatedInArray = (file, array) => {
  const elements = children(array, "elements");
  if (elements.length < 4 || !elements.every(reference))
    return [];
  const again = repeated2(file, elements);
  const differing = elements.length - again.length;
  if (again.length === 0 || differing < 3 || again.length * 2 >= differing)
    return [];
  return again.filter((copy) => elements.every((other) => other === copy || textOf(file, other) !== textOf(file, copy) || lineOf(file.text, other.start) !== lineOf(file.text, copy.start)));
};
var againIn = (file, node) => {
  if (node.type === "ArrayExpression")
    return { what: "this array", again: repeatedInArray(file, node) };
  if (node.type === "TSUnionType")
    return { what: "this union", again: repeated2(file, children(node, "types")) };
  if (node.type === "ExportNamedDeclaration")
    return { what: "this export list", again: repeated2(file, children(node, "specifiers")) };
  if (node.type === "Program") {
    const all = children(node, "body").filter((one) => one.type === "ExportAllDeclaration");
    return { what: "the module's `export *`", again: repeated2(file, all) };
  }
  if (node.type !== "CallExpression")
    return;
  const [object, method] = member(child(node, "callee")) ?? [];
  if (object !== "Layer" || method !== "mergeAll")
    return;
  return { what: "`Layer.mergeAll`", again: repeated2(file, children(node, "arguments")) };
};
var repeatedElement = {
  perFile: ownFile,
  info: {
    id: "repeated-element",
    rules: ["ARC-24"],
    severity: "warning",
    summary: "\uD0C0\uC785\uC774 \uBC1B\uC544 \uC8FC\uB294 \uBAA9\uB85D(\uBC30\uC5F4, union, export, Layer \uC778\uC790)\uC5D0 \uAC19\uC740 \uAC83\uC774 \uB450 \uBC88. \uC54C\uB9AC\uAE30\uB9CC \uD55C\uB2E4"
  },
  run: (sources) => sources.flatMap((file) => {
    if (isTestPath(file.path))
      return [];
    return [...walk(file.program)].flatMap((node) => {
      const found = againIn(file, node);
      return (found?.again ?? []).map((copy) => violation("repeated-element", file, copy, `\`${file.text.slice(copy.start, copy.end).slice(0, 60)}\` is in ${found?.what} twice: a merge without a conflict keeps both copies of a line; remove one`));
    });
  }),
  examined: (_config, _root, sources) => sources.filter((file) => !isTestPath(file.path)).length
};

// packs/effect-ts/checks/src/rules/test-globals.ts
import { join as join32 } from "path";

// packs/effect-ts/checks/src/rules/test-source.ts
import { join as join31 } from "path";
var TEST_FILE = /\.(?:test|spec)\.tsx?$/;
var SKIPPED2 = {
  ".git": true,
  node_modules: true,
  vendor: true,
  vendors: true,
  repos: true,
  fixtures: true,
  __fixtures__: true,
  dist: true,
  build: true,
  ".canon": true,
  ".turbo": true,
  ".next": true
};
var SCHEME = /^[a-z][a-z0-9+.-]*:/i;
var NARROWING = { filter: true, endsWith: true, test: true };
var CONTENT_READS = /^(?:readFile(?:Sync|String)?|text|json)$/;
var MAY_READ = /\breadFile(?:Sync|String)?\b|\bBun\.file\(|\?raw["']|\btype:\s*["']text["']/;
var EXTENSIONS2 = "(?:[cm]?[jt]sx?|rs|swift|kts?|dart)";
var SOURCE_FILE = new RegExp(`[^/\\0]\\.${EXTENSIONS2}$`);
var NOT_SOURCE = /(?:^|\/)(?:node_modules|dist|build|fixtures|__fixtures__|golden|__snapshots__)\/|\.(?:gen|d)\.[a-z]+$/;
var SOURCE_PATTERN = new RegExp(`\\.\\{?(?:${EXTENSIONS2},)*${EXTENSIONS2}\\}?$`);
var SOURCE_REGEX = new RegExp(`\\\\\\.\\(?(?:\\?:)?${EXTENSIONS2}`);
var FS_MODULES = {
  fs: true,
  "node:fs": true,
  "fs/promises": true,
  "node:fs/promises": true
};
var FS_READS = { readFile: true, readFileSync: true };
var ITERATORS = { map: true, flatMap: true, forEach: true, filter: true };
function readThere(path, read, none) {
  try {
    return unlessGone(read, none, ["ENOTDIR"]);
  } catch (error) {
    throw new Unavailable("TEST_UNREADABLE", `${path === "" ? "." : path} cannot be read: ${error instanceof Error ? error.message : String(error)}`);
  }
}
function testFiles(root, exclude, under = "") {
  const dir = join31(root, under);
  return readThere(under, () => readdirSync(dir, { withFileTypes: true }), []).flatMap((entry) => {
    const path = under === "" ? entry.name : `${under}/${entry.name}`;
    if (entry.isDirectory())
      return SKIPPED2[entry.name] === true || isCargoOutput(dir, entry.name) || inScope(path, exclude) || inScope(`${path}/`, exclude) ? [] : testFiles(root, exclude, path);
    return entry.isFile() && TEST_FILE.test(entry.name) ? [path] : [];
  });
}
function parseTest(path, text) {
  try {
    return parseSource(path, text);
  } catch (error) {
    if (error instanceof Unavailable && error.code === "PARSE_FAILED")
      return { path, why: error.message };
    throw error;
  }
}
var stringValue = (node) => {
  if (node?.type !== "Literal")
    return;
  const value = Reflect.get(node, "value");
  return typeof value === "string" ? value : undefined;
};
var UNKNOWN2 = { text: "\x00", anchored: false };
var HERE = { text: ".", anchored: true };
function bindingOf(names, id) {
  const around = (names.bound.get(name(id) ?? "") ?? []).filter((binding) => binding.from <= id.start && id.start <= binding.to);
  const from = Math.max(...around.map((binding) => binding.from));
  const inner = around.filter((binding) => binding.from === from);
  return inner.findLast((binding) => binding.at < id.start) ?? inner[0];
}
function targetsOf(pattern) {
  switch (pattern?.type) {
    case "Identifier":
      return [pattern];
    case "ObjectPattern":
      return children(pattern, "properties").flatMap((property) => targetsOf(child(property, property.type === "RestElement" ? "argument" : "value")));
    case "ArrayPattern":
      return children(pattern, "elements").flatMap(targetsOf);
    case "AssignmentPattern":
      return targetsOf(child(pattern, "left"));
    case "RestElement":
      return targetsOf(child(pattern, "argument"));
    default:
      return [];
  }
}
var readsFile = (node) => [...walk(node)].some((part) => {
  const callee = part.type === "CallExpression" ? child(part, "callee") : undefined;
  return callee !== undefined && CONTENT_READS.test(name(callee) ?? name(child(callee, "property")) ?? "");
});
function narrowingOf(body, variable) {
  const derived = new Set([variable]);
  const usesVariable = (node) => {
    const labels = new Set;
    return [...walk(node)].some((part) => {
      const label = part.type === "MemberExpression" ? child(part, "property") : part.type === "Property" && Reflect.get(part, "shorthand") !== true ? child(part, "key") : undefined;
      if (label !== undefined && Reflect.get(part, "computed") !== true)
        labels.add(label);
      return part.type === "Identifier" && derived.has(name(part)) && !labels.has(part);
    });
  };
  return [...walk(body)].flatMap((node) => {
    if (node.type === "VariableDeclarator") {
      const value = child(node, "init");
      if (value !== undefined && usesVariable(value) && !readsFile(value))
        for (const id of targetsOf(child(node, "id")))
          derived.add(name(id));
      return [];
    }
    if (node.type === "SwitchStatement") {
      const over = child(node, "discriminant");
      return over !== undefined && usesVariable(over) ? children(node, "cases").flatMap((one) => child(one, "test") ?? []) : [];
    }
    const callee = node.type === "CallExpression" ? child(node, "callee") : undefined;
    const condition = node.type === "IfStatement" || node.type === "ConditionalExpression" ? child(node, "test") : node.type === "LogicalExpression" && Reflect.get(node, "operator") === "&&" ? child(node, "left") : callee !== undefined && NARROWING[name(child(callee, "property")) ?? ""] === true ? node : undefined;
    return condition !== undefined && usesVariable(condition) ? [condition] : [];
  });
}
function namesOf(program) {
  const bound = new Map;
  const fsReads = new Set;
  const fsObjects = new Set;
  const assigned = [];
  const add = (id, scope, meaning) => {
    const key = name(id);
    if (id === undefined || key === undefined)
      return;
    const list = bound.get(key) ?? [];
    list.push({ from: scope.start, to: scope.end, at: id.start, ...meaning });
    bound.set(key, list);
  };
  const declare = (pattern, scope, meaning) => {
    for (const id of targetsOf(pattern))
      add(id, scope, id === pattern ? meaning : {});
  };
  for (const { node, ancestors } of walkWithAncestors(program)) {
    const scope = ancestors.findLast((above) => /Function/.test(above.type)) ?? program;
    if (node.type === "FunctionDeclaration")
      add(child(node, "id"), scope, { value: node });
    if (node.type === "VariableDeclarator")
      declare(child(node, "id"), scope, { value: child(node, "init") });
    else if (node.type === "AssignmentExpression")
      assigned.push(...targetsOf(child(node, "left")));
    else if (node.type === "ForOfStatement") {
      const left = child(node, "left");
      const over = child(node, "right");
      const body = child(node, "body");
      if (left === undefined || over === undefined || body === undefined)
        continue;
      if (left.type !== "VariableDeclaration")
        assigned.push(...targetsOf(left));
      else {
        const id = children(left, "declarations").map((declaration) => child(declaration, "id"))[0];
        declare(id, node, { list: [over, ...narrowingOf(body, name(id))] });
      }
    } else if (node.type === "CallExpression") {
      const callee = child(node, "callee");
      if (callee?.type !== "MemberExpression" || ITERATORS[name(child(callee, "property")) ?? ""] !== true)
        continue;
      const callback = children(node, "arguments")[0];
      const over = child(callee, "object");
      if (callback === undefined || over === undefined)
        continue;
      const id = children(callback, "params")[0];
      add(id, callback, { list: [over, ...narrowingOf(callback, name(id))] });
    } else if (/Function/.test(node.type)) {
      for (const id of children(node, "params").flatMap(targetsOf)) {
        if (!(bound.get(name(id) ?? "") ?? []).some((binding) => binding.from === node.start))
          add(id, node, {});
      }
    } else if (node.type === "ImportDeclaration") {
      if (FS_MODULES[stringValue(child(node, "source")) ?? ""] !== true)
        continue;
      for (const specifier of children(node, "specifiers")) {
        const local = name(child(specifier, "local"));
        const imported = name(child(specifier, "imported"));
        if (local === undefined)
          continue;
        if (imported === undefined || imported === "promises")
          fsObjects.add(local);
        else if (FS_READS[imported] === true)
          fsReads.add(local);
      }
    }
  }
  const names = { bound, fsReads, fsObjects };
  for (const id of assigned) {
    const target = bindingOf(names, id);
    const key = name(id);
    if (target === undefined || key === undefined)
      continue;
    bound.set(key, (bound.get(key) ?? []).map((binding) => binding.from === target.from && binding.to === target.to ? { from: binding.from, to: binding.to, at: binding.at } : binding));
  }
  return names;
}
var isPathCall = (callee) => {
  if (callee.type === "Identifier")
    return ["join", "resolve"].includes(name(callee) ?? "");
  if (callee.type !== "MemberExpression")
    return false;
  return /^(?:node)?path$|^posix$/i.test(name(child(callee, "object")) ?? "") && ["join", "resolve"].includes(name(child(callee, "property")) ?? "");
};
function pathOf(names, node, depth = 0) {
  if (node === undefined || depth > 8)
    return UNKNOWN2;
  const at = (next) => pathOf(names, next, depth + 1);
  switch (node.type) {
    case "Literal": {
      const value = stringValue(node);
      return value === undefined ? UNKNOWN2 : { text: value, anchored: value !== "" && !value.startsWith("/") && !SCHEME.test(value) };
    }
    case "TemplateLiteral": {
      const quasis = children(node, "quasis").map((quasi) => {
        const value = Reflect.get(quasi, "value");
        return typeof value === "object" && value !== null && "cooked" in value ? String(value.cooked) : "";
      });
      const parts = children(node, "expressions").map(at);
      const head = quasis[0] ?? "";
      return {
        text: quasis.map((quasi, index) => quasi + (parts[index]?.text ?? "")).join(""),
        anchored: head === "" ? parts[0]?.anchored ?? false : !head.startsWith("/") && !SCHEME.test(head)
      };
    }
    case "BinaryExpression": {
      const left = at(child(node, "left"));
      return { text: left.text + at(child(node, "right")).text, anchored: left.anchored };
    }
    case "CallExpression": {
      const callee = child(node, "callee");
      const args = children(node, "arguments");
      if (callee === undefined)
        return UNKNOWN2;
      if (isPathCall(callee)) {
        const parts = args.map(at);
        return {
          text: parts.map((part) => part.text).join("/"),
          anchored: parts[0]?.anchored ?? false
        };
      }
      if (name(callee) === "fileURLToPath")
        return at(args[0]);
      if (name(callee) === "dirname") {
        const inner = at(args[0]);
        return { text: `${inner.text}/..`, anchored: inner.anchored };
      }
      return name(child(callee, "object")) === "process" && name(child(callee, "property")) === "cwd" ? HERE : UNKNOWN2;
    }
    case "NewExpression": {
      const [path, base] = children(node, "arguments");
      if (name(child(node, "callee")) !== "URL" || base === undefined)
        return UNKNOWN2;
      const written = at(path).text;
      return { text: written, anchored: !SCHEME.test(written) && at(base).anchored };
    }
    case "MemberExpression": {
      const object = child(node, "object");
      if (object?.type === "MetaProperty")
        return HERE;
      return ["pathname", "href"].includes(name(child(node, "property")) ?? "") ? at(object) : UNKNOWN2;
    }
    case "Identifier": {
      if (name(node) === "__dirname" || name(node) === "__filename")
        return HERE;
      return at(bindingOf(names, node)?.value);
    }
    case "TSAsExpression":
    case "TSNonNullExpression":
      return at(child(node, "expression"));
    case "AwaitExpression":
      return at(child(node, "argument"));
    default:
      return UNKNOWN2;
  }
}
function picksSources(names, nodes, depth = 0) {
  if (depth > 3)
    return false;
  return nodes.some((root) => {
    for (const node of walk(root)) {
      const literal = stringValue(node);
      if (literal !== undefined && SOURCE_PATTERN.test(literal))
        return true;
      const regex = Reflect.get(node, "regex");
      if (typeof regex === "object" && regex !== null && "pattern" in regex && SOURCE_REGEX.test(String(regex.pattern)))
        return true;
      if (node.type !== "Identifier")
        continue;
      const value = bindingOf(names, node)?.value;
      if (value !== undefined && value !== root && picksSources(names, [value], depth + 1))
        return true;
    }
    return false;
  });
}
var lastPart = (node) => {
  const callee = node.type === "CallExpression" ? child(node, "callee") : undefined;
  if (callee === undefined || !isPathCall(callee))
    return node;
  const last = children(node, "arguments").at(-1);
  return last === undefined ? node : lastPart(last);
};
function sourceRead(names, node) {
  const path = pathOf(names, node);
  if (!path.anchored || NOT_SOURCE.test(path.text))
    return;
  const shown = path.text.replaceAll("\x00", "\u2026").replace(/^(?:\.\/)+/, "");
  if (SOURCE_FILE.test(path.text))
    return shown;
  const last = lastPart(node);
  const list = last.type === "Identifier" ? bindingOf(names, last)?.list : undefined;
  return list !== undefined && picksSources(names, list) ? `${shown} (a list of source files)` : undefined;
}
function bunFile(names, node) {
  const call = node?.type === "Identifier" ? bindingOf(names, node)?.value : node;
  const callee = call?.type === "CallExpression" ? child(call, "callee") : undefined;
  if (call === undefined || callee === undefined)
    return;
  return name(child(callee, "object")) === "Bun" && name(child(callee, "property")) === "file" ? children(call, "arguments")[0] : undefined;
}
function readPath(names, call) {
  const callee = child(call, "callee");
  if (callee === undefined)
    return;
  const first = children(call, "arguments")[0];
  if (callee.type === "Identifier")
    return names.fsReads.has(name(callee) ?? "") ? first : undefined;
  const object = child(callee, "object");
  const property = name(child(callee, "property"));
  if (property === "text")
    return bunFile(names, object);
  if (property === "readFileString")
    return first;
  const holder = object?.type === "MemberExpression" ? child(object, "object") : object;
  return FS_READS[property ?? ""] === true && names.fsObjects.has(name(holder) ?? "") ? first : undefined;
}
function helperOf(names, fn) {
  if (fn === undefined || !/Function/.test(fn.type))
    return;
  const params = children(fn, "params").map((param) => name(param));
  let helper;
  for (const node of walk(fn)) {
    if (node.type !== "CallExpression")
      continue;
    const path = readPath(names, node);
    if (path === undefined)
      continue;
    const last = lastPart(path);
    const parameter = last.type === "Identifier" ? params.indexOf(name(last)) : -1;
    if (parameter !== -1)
      helper = { parameter, anchored: last === path ? undefined : pathOf(names, path).anchored };
  }
  return helper;
}
function helpersOf(names) {
  const out = new Map;
  for (const binding of [...names.bound.values()].flat()) {
    const helper = helperOf(names, binding.value);
    if (helper !== undefined)
      out.set(binding, helper);
  }
  return out;
}
function sourceReads(file) {
  const names = namesOf(file.program);
  const helpers = helpersOf(names);
  const out = [];
  for (const node of walk(file.program)) {
    if (node.type === "ImportDeclaration") {
      const source = stringValue(child(node, "source")) ?? "";
      const asText = children(node, "attributes").some((attribute) => stringValue(child(attribute, "value")) === "text");
      const path = source.replace(/\?raw$/, "");
      if ((asText || path !== source) && SOURCE_FILE.test(path) && !NOT_SOURCE.test(path))
        out.push({ node, read: path });
      continue;
    }
    if (node.type !== "CallExpression")
      continue;
    const path = readPath(names, node);
    if (path !== undefined) {
      const read = sourceRead(names, path);
      if (read !== undefined)
        out.push({ node, read });
      continue;
    }
    const callee = child(node, "callee");
    const binding = callee?.type === "Identifier" ? bindingOf(names, callee) : undefined;
    const helper = binding === undefined ? undefined : helpers.get(binding);
    const argument = helper === undefined ? undefined : children(node, "arguments")[helper.parameter];
    if (helper === undefined || argument === undefined)
      continue;
    const written = pathOf(names, argument);
    if (!(helper.anchored ?? written.anchored) || NOT_SOURCE.test(written.text))
      continue;
    if (SOURCE_FILE.test(written.text))
      out.push({ node, read: written.text.replaceAll("\x00", "\u2026") });
  }
  return out;
}
var excused = (file, line) => file.comments.some(({ text, start }) => {
  const at = lineOf(file.text, start);
  return at <= line && at >= line - 3 && /^\s*reads-source:\s*\S/.test(text);
});
var testReadsSourceRule = {
  info: {
    id: "test-reads-source",
    rules: ["TST-13"],
    summary: "\uC18C\uC2A4 \uD30C\uC77C\uC758 \uAE00\uC744 \uC77D\uC5B4 \uB2E8\uC5B8\uD558\uB294 \uD14C\uC2A4\uD2B8",
    severity: "warning"
  },
  run: (_sources, config, root) => testFiles(root, config.stackPolicy?.exclude ?? []).flatMap((path) => {
    const text = readThere(path, () => readFileSync2(join31(root, path), "utf8"), "");
    const file = MAY_READ.test(text) ? parseTest(path, text) : undefined;
    if (file === undefined)
      return [];
    if ("why" in file)
      return [
        { check: "test-reads-source", path, line: 0, message: `${file.why}: it is not judged` }
      ];
    return sourceReads(file).flatMap(({ node, read }) => {
      const line = lineOf(file.text, node.start);
      if (excused(file, line))
        return [];
      return [
        {
          check: "test-reads-source",
          path,
          line,
          message: `the test reads the text of ${read}: assert what a user can notice and move a structure rule into a check, or write above the read // reads-source: <why>`
        }
      ];
    });
  }),
  examined: (config, root) => testFiles(root, config.stackPolicy?.exclude ?? []).length
};

// packs/effect-ts/checks/src/rules/test-globals.ts
var MAY_WRITE = /\b(?:globalThis|global|window|lynx|NativeModules)\b|\bReflect\.set\b|\bObject\.(?:defineProperty|defineProperties|assign)\b/;
var AFTER = {
  after: true,
  afterAll: true,
  afterEach: true,
  onTestFinished: true
};
var DISPOSES = /^(?:dispose|cleanup|cleanUp|clean|restore|reset|teardown|tearDown|unmount|uninstall|remove|close|stop)(?:[A-Z]\w*)?$/;
var GLOBAL_OBJECT = { globalThis: true, global: true };
var ANY = "*";
var bare = (node) => {
  let current = node;
  while (current !== undefined && (current.type === "TSAsExpression" || current.type === "TSSatisfiesExpression" || current.type === "TSNonNullExpression" || current.type === "TSTypeAssertion" || current.type === "ParenthesizedExpression" || current.type === "ChainExpression"))
    current = child(current, "expression");
  return current;
};
var literalKey = (node) => {
  if (node?.type !== "Literal")
    return;
  const value = Reflect.get(node, "value");
  return typeof value === "string" || typeof value === "number" ? String(value) : undefined;
};
var chain = (node) => {
  const current = bare(node);
  if (current?.type === "Identifier")
    return [name(current) ?? ANY];
  if (current?.type !== "MemberExpression")
    return;
  const object = chain(child(current, "object"));
  if (object === undefined)
    return;
  const property = child(current, "property");
  const key = Reflect.get(current, "computed") === true ? literalKey(property) : name(property);
  return [...object, key ?? ANY];
};
var touches = (node) => {
  if (node.type === "AssignmentExpression" || node.type === "UnaryExpression" && Reflect.get(node, "operator") === "delete") {
    const removes = node.type === "UnaryExpression";
    const target = bare(child(node, removes ? "argument" : "left"));
    const path = target?.type === "MemberExpression" ? chain(target) : undefined;
    return path === undefined ? [] : [{ node, path, removes }];
  }
  if (node.type !== "CallExpression")
    return [];
  const [object, method] = member(child(node, "callee")) ?? [];
  const [first, second] = children(node, "arguments");
  const target = chain(first);
  if (target === undefined)
    return [];
  const removes = object === "Reflect" && method === "deleteProperty";
  if (removes || object === "Reflect" && method === "set" || object === "Object" && method === "defineProperty")
    return [{ node, path: [...target, literalKey(second) ?? ANY], removes }];
  if (object !== "Object" || method !== "assign" && method !== "defineProperties")
    return [];
  const table = bare(second);
  return table?.type === "ObjectExpression" ? children(table, "properties").map((property) => ({
    node,
    path: [...target, (property.type === "Property" ? keyName(property) : undefined) ?? ANY],
    removes
  })) : [{ node, path: [...target, ANY], removes }];
};
var onGlobal = (path, globals, declared) => {
  const [root = "", ...rest] = path;
  if (!globals.has(root) || declared.has(root))
    return;
  return GLOBAL_OBJECT[root] === true && rest.length > 0 ? rest : path;
};
var declaredNames = (program) => {
  const found = new Set;
  const add = (pattern) => {
    if (pattern === undefined)
      return;
    for (const node of walk(pattern))
      if (node.type === "Identifier")
        found.add(name(node) ?? "");
  };
  for (const node of walk(program)) {
    if (node.type === "VariableDeclarator")
      add(child(node, "id"));
    if (node.type === "FunctionDeclaration" || isFunction2(node))
      for (const param of children(node, "params"))
        add(param);
    if (node.type === "ImportSpecifier" || node.type === "ImportDefaultSpecifier" || node.type === "ImportNamespaceSpecifier")
      add(child(node, "local"));
  }
  return found;
};
var afterParts = (program, hooksOnly = false) => {
  const functions = new Map;
  const parts = [];
  const names = [];
  const keep = (node) => {
    if (node === undefined)
      return;
    if (node.type === "Identifier")
      names.push(name(node) ?? "");
    else
      parts.push(node);
  };
  for (const { node, ancestors } of walkWithAncestors(program)) {
    if (node.type === "FunctionDeclaration") {
      const own = name(child(node, "id")) ?? "";
      functions.set(own, node);
      if (!hooksOnly && DISPOSES.test(own))
        parts.push(node);
    }
    if (node.type === "VariableDeclarator") {
      const own = name(child(node, "id")) ?? "";
      const value = child(node, "init");
      if (value !== undefined)
        functions.set(own, value);
      if (!hooksOnly && isFunction2(value) && DISPOSES.test(own))
        parts.push(value);
    }
    if (!hooksOnly && (node.type === "Property" || node.type === "MethodDefinition")) {
      const key = child(node, "key");
      const own = Reflect.get(node, "computed") === true ? member(key)?.[1] : name(key);
      if (own !== undefined && (own === "dispose" || own === "asyncDispose" || DISPOSES.test(own)))
        keep(child(node, "value"));
    }
    if (node.type === "TryStatement")
      keep(child(node, "finalizer"));
    if (node.type === "CallExpression") {
      const callee = child(node, "callee");
      if (callee?.type === "Identifier" && AFTER[name(callee) ?? ""] === true)
        for (const argument of children(node, "arguments"))
          keep(argument);
    }
    if (!hooksOnly && isFunction2(node) && ancestors.at(-1)?.type === "ReturnStatement")
      parts.push(node);
  }
  const seen = new Set;
  for (let at = 0;at < parts.length; at++) {
    for (const node of walk(parts[at] ?? program))
      if (node.type === "CallExpression" && child(node, "callee")?.type === "Identifier")
        names.push(name(child(node, "callee")) ?? "");
    for (const own of names.splice(0)) {
      const body = functions.get(own);
      if (body === undefined || seen.has(own))
        continue;
      seen.add(own);
      parts.push(body);
    }
  }
  for (const own of names) {
    const body = functions.get(own);
    if (body !== undefined && !seen.has(own))
      parts.push(body);
  }
  return parts;
};
var covers2 = (removed, written) => removed.length <= written.length && removed.every((key, at) => key === written[at] || key === ANY || written[at] === ANY);
var excused2 = (file, line) => file.comments.some(({ text, start }) => {
  const at = lineOf(file.text, start);
  return at <= line && at >= line - 3 && /^\s*test-global:\s*\S/.test(text);
});
var savedIn = (program) => {
  const found = new Map;
  for (const node of walk(program)) {
    if (node.type !== "VariableDeclarator")
      continue;
    const value = bare(child(node, "init"));
    if (value === undefined)
      continue;
    const [object, method] = value.type === "CallExpression" ? member(child(value, "callee")) ?? [] : [];
    let path = value.type === "MemberExpression" ? chain(value) : undefined;
    if (object === "Reflect" && method === "get") {
      const [target, key] = children(value, "arguments");
      const on = chain(target);
      path = on === undefined ? undefined : [...on, literalKey(key) ?? ANY];
    }
    const own = name(child(node, "id"));
    if (path !== undefined && own !== undefined)
      found.set(own, path.join("."));
  }
  return found;
};
var written2 = (node) => {
  const value = node.type === "AssignmentExpression" ? bare(child(node, "right")) : bare(children(node, "arguments")[2]);
  return value?.type === "Identifier" ? name(value) : undefined;
};
var handed = (node) => {
  if (node.type !== "CallExpression" || child(node, "callee")?.type !== "Identifier")
    return;
  const [first, second] = children(node, "arguments");
  const target = chain(first);
  const key = literalKey(second);
  return target === undefined || key === undefined ? undefined : [...target, key];
};
var helper = (root, base, read) => {
  if (read.has(base))
    return read.get(base);
  let found;
  for (const path of [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`]) {
    if (!/\.tsx?$/.test(path))
      continue;
    const text = readThere(path, () => readFileSync2(join32(root, path), "utf8"), undefined);
    if (text === undefined)
      continue;
    found = parseTest(path, text);
    break;
  }
  read.set(base, found);
  return found;
};
var helperParts = (root, file, unparsed, helpers) => {
  const imported = new Map;
  const resolve = importResolver(root);
  for (const node of walk(file.program)) {
    if (node.type !== "ImportDeclaration")
      continue;
    const specifier = child(node, "source");
    const from = specifier === undefined ? undefined : Reflect.get(specifier, "value");
    if (typeof from !== "string")
      continue;
    const to = resolve(file.path, from, false);
    if (to.kind !== "place")
      continue;
    for (const one of children(node, "specifiers")) {
      const local = name(child(one, "local"));
      if (local !== undefined)
        imported.set(local, to.path);
    }
  }
  const used = new Map;
  for (const node of walk(file.program)) {
    if (node.type !== "CallExpression")
      continue;
    const callee = child(node, "callee");
    const called = callee?.type === "Identifier" ? name(callee) ?? "" : "";
    if (imported.has(called) && !used.has(called))
      used.set(called, DISPOSES.test(called));
    if (AFTER[called] !== true)
      continue;
    for (const argument of children(node, "arguments"))
      for (const inner of walk(argument))
        if (inner.type === "Identifier" && imported.has(name(inner) ?? ""))
          used.set(name(inner) ?? "", true);
  }
  return [...used].flatMap(([own, whole]) => {
    const module = helper(root, imported.get(own) ?? "", helpers);
    if (module === undefined)
      return [];
    if ("why" in module) {
      unparsed.set(module.path, module.why);
      return [];
    }
    for (const node of walk(module.program)) {
      if (node.type !== "FunctionDeclaration" && node.type !== "VariableDeclarator")
        continue;
      if (name(child(node, "id")) !== own)
        continue;
      const body = node.type === "VariableDeclarator" ? child(node, "init") : node;
      if (body === undefined)
        return [];
      return whole ? [body] : afterParts(body, true);
    }
    return [];
  });
};
var leftIn = (root, file, globals, unparsed, helpers) => {
  const declared = declaredNames(file.program);
  const saved = savedIn(file.program);
  const restoring = new Set;
  const taken = [];
  const take = (path) => {
    const on = path === undefined ? undefined : onGlobal(path, globals, new Set);
    if (on !== undefined)
      taken.push(on);
  };
  for (const part of [...afterParts(file.program), ...helperParts(root, file, unparsed, helpers)])
    for (const node of walk(part)) {
      take(handed(node));
      for (const touch of touches(node)) {
        restoring.add(node);
        take(touch.path);
      }
    }
  const found = new Map;
  for (const node of walk(file.program)) {
    if (restoring.has(node))
      continue;
    for (const touch of touches(node)) {
      const path = touch.removes ? undefined : onGlobal(touch.path, globals, declared);
      if (path === undefined || taken.some((removed) => covers2(removed, path)))
        continue;
      if (saved.get(written2(node) ?? "") === touch.path.join("."))
        continue;
      const key = path.join(".");
      const line = lineOf(file.text, node.start);
      if (!found.has(key) && !excused2(file, line))
        found.set(key, line);
    }
  }
  return [...found].map(([path, line]) => ({ line, path }));
};
var isolates = (root) => {
  const text = readThere("package.json", () => readFileSync2(join32(root, "package.json"), "utf8"), "{}");
  let script;
  try {
    const manifest = Bun.JSONC.parse(text);
    const scripts = typeof manifest === "object" && manifest !== null ? Reflect.get(manifest, "scripts") : undefined;
    script = typeof scripts === "object" && scripts !== null ? Reflect.get(scripts, "test") : undefined;
  } catch {
    return false;
  }
  return typeof script === "string" && /\bbun test\b[^&|;]*--(?:isolate|parallel)\b/.test(script) && !script.includes("--no-isolate");
};
var testGlobalLeft = {
  info: {
    id: "test-global-left",
    rules: ["TST-14"],
    summary: "\uC804\uC5ED\uC5D0 \uAC00\uC9DC\uB97C \uAE54\uACE0 \uB05D\uB0A0 \uB54C \uCE58\uC6B0\uC9C0 \uC54A\uB294 \uD14C\uC2A4\uD2B8. \uC54C\uB9AC\uAE30\uB9CC \uD55C\uB2E4",
    severity: "warning"
  },
  run: (_sources, config, root) => {
    if (isolates(root))
      return [];
    const globals = new Set(config.testGlobals);
    const unparsed = new Map;
    const helpers = new Map;
    const violation = (path, line, message) => ({
      check: "test-global-left",
      path,
      line,
      message
    });
    const found = testFiles(root, config.stackPolicy?.exclude ?? []).flatMap((path) => {
      const text = readThere(path, () => readFileSync2(join32(root, path), "utf8"), "");
      const file = MAY_WRITE.test(text) ? parseTest(path, text) : undefined;
      if (file === undefined)
        return [];
      if ("why" in file) {
        unparsed.set(path, file.why);
        return [];
      }
      return leftIn(root, file, globals, unparsed, helpers).map((left) => violation(path, left.line, `\`${left.path}\` stays on the global for the test files that run after this one: take it away in afterEach, afterAll or a finally (as the last line of a test it is skipped when the test fails), or say why above this line with // test-global: <why>`));
    });
    return [
      ...found,
      ...[...unparsed].map(([path, why]) => violation(path, 0, `${why}: it is not judged`))
    ];
  },
  examined: (config, root) => isolates(root) ? 0 : testFiles(root, config.stackPolicy?.exclude ?? []).length
};

// packs/effect-ts/checks/src/rules/casts.ts
var ID7 = "no-unchecked-casts";
var MARKER = "unchecked-cast:";
var REACH = 3;
var UNTYPED_CALLS = [
  "Object.keys",
  "Object.values",
  "Object.entries",
  "Object.fromEntries",
  "JSON.parse"
];
var isAssertion = (node) => node?.type === "TSAsExpression" || node?.type === "TSTypeAssertion";
function untypedCall(node) {
  let value = node;
  while (value?.type === "TSSatisfiesExpression" || value?.type === "ChainExpression" || value?.type === "AwaitExpression")
    value = child(value, value.type === "AwaitExpression" ? "argument" : "expression");
  const called = calleeName(value);
  if (called !== undefined && UNTYPED_CALLS.includes(called))
    return called;
  const callee = value?.type === "CallExpression" ? child(value, "callee") : undefined;
  return value !== undefined && callee?.type === "MemberExpression" && name(child(callee, "property")) === "json" && children(value, "arguments").length === 0 ? ".json" : undefined;
}
var LITERAL_KEYWORDS = {
  string: "TSStringKeyword",
  number: "TSNumberKeyword",
  boolean: "TSBooleanKeyword"
};
function spelled(file, value, type) {
  const members = type.type === "TSUnionType" ? children(type, "types") : [type];
  if (value.type === "Identifier")
    return name(value) === "undefined" && members.some((one) => one.type === "TSUndefinedKeyword");
  if (value.type !== "Literal")
    return false;
  const literal = Reflect.get(value, "value");
  if (literal === null)
    return file.text.slice(value.start, value.end) === "null" && members.some((one) => one.type === "TSNullKeyword");
  return members.some((one) => {
    const written = one.type === "TSLiteralType" ? child(one, "literal") : undefined;
    return one.type === LITERAL_KEYWORDS[typeof literal] || written?.type === "Literal" && Reflect.get(written, "value") === literal;
  });
}
var isArrayType = (type) => type.type === "TSArrayType" || type.type === "TSTypeOperator" && child(type, "typeAnnotation")?.type === "TSArrayType" || type.type === "TSTypeReference" && /^(?:Readonly)?Array$/.test(name(child(type, "typeName")) ?? "");
var PRIMITIVES = [
  "TSStringKeyword",
  "TSNumberKeyword",
  "TSBooleanKeyword",
  "TSBigIntKeyword",
  "TSSymbolKeyword",
  "TSNullKeyword",
  "TSUndefinedKeyword",
  "TSVoidKeyword",
  "TSNeverKeyword",
  "TSLiteralType",
  "TSTemplateLiteralType"
];
function keptByPartial(type) {
  if (isArrayType(type) || type.type === "TSTupleType" || PRIMITIVES.includes(type.type))
    return true;
  if (type.type === "TSUnionType")
    return children(type, "types").every(keptByPartial);
  if (type.type === "TSTypeOperator") {
    const operand = child(type, "typeAnnotation");
    return Reflect.get(type, "operator") !== "readonly" || operand !== undefined && keptByPartial(operand);
  }
  if (type.type !== "TSTypeReference")
    return false;
  const [wrapped] = children(child(type, "typeArguments") ?? type, "params");
  return wrapped !== undefined && /^(?:Partial|Required|Readonly)$/.test(name(child(type, "typeName")) ?? "") && keptByPartial(wrapped);
}
function holdsEmptyObject(type) {
  if (type.type === "TSTypeLiteral")
    return children(type, "members").every((member) => member.type === "TSPropertySignature" && Reflect.get(member, "optional") === true);
  if (type.type !== "TSTypeReference")
    return false;
  const reference = name(child(type, "typeName"));
  const [first] = children(child(type, "typeArguments") ?? type, "params");
  if (reference === "Partial")
    return first !== undefined && !keptByPartial(first);
  return reference === "Record" && (first?.type === "TSStringKeyword" || first?.type === "TSNumberKeyword");
}
var isEmpty = (node, key) => {
  const items = Reflect.get(node, key);
  return Array.isArray(items) && items.length === 0;
};
function onlyWidens(file, value, type) {
  if (type.type === "TSTypeReference" && name(child(type, "typeName")) === "const")
    return true;
  if (value.type === "TSSatisfiesExpression") {
    const checked = child(value, "typeAnnotation");
    const text = (node) => file.text.slice(node.start, node.end).replace(/\s+/g, " ");
    return checked !== undefined && text(checked) === text(type);
  }
  if (value.type === "ArrayExpression")
    return isEmpty(value, "elements") && isArrayType(type);
  if (value.type === "ObjectExpression")
    return isEmpty(value, "properties") && holdsEmptyObject(type);
  return spelled(file, value, type);
}
function holdsAny(type) {
  for (const node of walk(type))
    if (node.type === "TSAnyKeyword")
      return true;
  return false;
}
function castMessage(file, node) {
  if (node.type === "TSNonNullExpression")
    return "non-null assertion `!`: handle the missing case (Option, a guard) instead";
  if (!isAssertion(node))
    return;
  const type = child(node, "typeAnnotation");
  const value = child(node, "expression");
  if (type === undefined || value === undefined)
    return;
  const members = type.type === "TSUnionType" ? children(type, "types") : [type];
  if (members.some((one) => one.type === "TSAnyKeyword" || one.type === "TSUnknownKeyword"))
    return "cast through any/unknown: type the value (Schema, satisfies, a guard) instead";
  const called = untypedCall(value);
  if (called !== undefined)
    return `cast of ${called}(\u2026): decode it with Schema or type the source instead`;
  if (isAssertion(value) && castMessage(file, value) !== undefined)
    return;
  if (holdsAny(type))
    return "cast to a type with `any` in it, which `satisfies` does not check: write the type that is there, `unknown` where it is not known";
  if (onlyWidens(file, value, type))
    return;
  return "type assertion nothing checks: decode the value with Schema or narrow it with a guard; where it only widens, write `x satisfies T as T`, which the compiler checks";
}
var judged4 = new WeakMap;
function judge3(file) {
  const known = judged4.get(file);
  if (known !== undefined)
    return known;
  const casts = [...walk(file.program)].flatMap((node) => {
    const message = castMessage(file, node);
    return message === undefined ? [] : [{ node, message, line: lineOf(file.text, node.start) }];
  });
  const lines = new Set(casts.map((cast) => cast.line));
  const reasoned = new Set;
  const unreasoned = new Set;
  for (const { text, start } of casts.length === 0 ? [] : file.comments) {
    const at = text.indexOf(MARKER);
    if (at === -1)
      continue;
    const line = lineOf(file.text, start + at);
    const covered = Array.from({ length: REACH + 1 }, (_, below) => line + below).find((one) => lines.has(one));
    if (covered !== undefined)
      (/[\p{L}\p{N}]/u.test(text.slice(at + MARKER.length)) ? reasoned : unreasoned).add(covered);
  }
  const refused = casts.filter((cast) => !reasoned.has(cast.line));
  const result = {
    marked: casts.length - refused.length,
    violations: refused.map(({ node, message, line }) => violation(ID7, file, node, `${message} (${unreasoned.has(line) ? `the \`// ${MARKER}\` here gives no reason` : `what cannot be typed carries \`// ${MARKER} <why>\` on this line or up to ${REACH} above`})`))
  };
  judged4.set(file, result);
  return result;
}
var noUncheckedCasts = {
  info: {
    id: ID7,
    rules: ["STY-8"],
    summary: "\uC774\uC720\uB97C \uC801\uC9C0 \uC54A\uC740 \uD0C0\uC785 \uB2E8\uC5B8(`as T`\xB7`<T>x`\xB7`as any`\xB7`as unknown`\xB7`!`)"
  },
  run: (sources) => sources.flatMap((file) => judge3(file).violations),
  marked: (sources) => sources.reduce((sum, file) => sum + judge3(file).marked, 0),
  examined: everySource
};

// packs/effect-ts/checks/src/rules/frontend.ts
import { join as join33, posix as posix16 } from "path";
var unwrap2 = (node) => {
  let current = node;
  while (current !== undefined && (current.type === "ParenthesizedExpression" || current.type === "TSAsExpression" || current.type === "TSSatisfiesExpression" || current.type === "TSNonNullExpression" || current.type === "TSTypeAssertion")) {
    current = child(current, "expression");
  }
  return current;
};
var stringLiteral = (node) => {
  const inner = unwrap2(node);
  if (inner?.type !== "Literal")
    return;
  const value = Reflect.get(inner, "value");
  return typeof value === "string" ? value : undefined;
};
var booleanLiteral = (node) => {
  const inner = unwrap2(node);
  if (inner?.type !== "Literal")
    return;
  const value = Reflect.get(inner, "value");
  return typeof value === "boolean" ? value : undefined;
};
var memberProperty = (node) => {
  const property = child(node, "property");
  return Reflect.get(node, "computed") === true ? stringLiteral(property) : name(property);
};
var propertyKey = (node) => {
  const key = child(node, "key");
  if (Reflect.get(node, "computed") === true)
    return stringLiteral(key);
  return key?.type === "Identifier" ? name(key) : stringLiteral(key);
};
var importedName2 = (specifier, field) => {
  const target = child(specifier, field);
  return name(target) ?? stringLiteral(target);
};
var ROOT_ENTRY = /(?:^|\/)[^/]+\.root\.tsx?$/;
var REACTIVITY_INDEX = /^(?:effect\/(?:unstable\/)?reactivity|@effect\/atom)(?:\/index)?(?:\.[cm]?[jt]s)?$/;
var ATOM_REGISTRY_MODULE = /^(?:effect\/(?:unstable\/)?reactivity\/AtomRegistry|@effect\/atom\/Registry)(?:\.[cm]?[jt]s)?$/;
var isRegistryAllowed = (file, config) => inScope(file.path, config.scopes.entry) || ROOT_ENTRY.test(file.path) || inScope(file.path, TEST_GLOBS);
var nonEntrySources = (sources, config) => sources.filter((file) => !isRegistryAllowed(file, config));
function isolatedAtomRegistries(file) {
  const registryObjects = new Set(["AtomRegistry"]);
  const reactivityNamespaces = new Set;
  const directMakes = new Set;
  const nodes = walk(file.program);
  for (const node of nodes) {
    if (node.type !== "ImportDeclaration" || Reflect.get(node, "importKind") === "type")
      continue;
    const source = stringLiteral(child(node, "source"));
    if (source === undefined)
      continue;
    if (REACTIVITY_INDEX.test(source)) {
      for (const specifier of children(node, "specifiers")) {
        const local = name(child(specifier, "local"));
        if (local === undefined)
          continue;
        if (specifier.type === "ImportNamespaceSpecifier") {
          reactivityNamespaces.add(local);
        } else if (specifier.type === "ImportSpecifier" && Reflect.get(specifier, "importKind") !== "type") {
          const imported = importedName2(specifier, "imported");
          if (imported === "AtomRegistry" || imported === "Registry")
            registryObjects.add(local);
        }
      }
    } else if (ATOM_REGISTRY_MODULE.test(source)) {
      for (const specifier of children(node, "specifiers")) {
        const local = name(child(specifier, "local"));
        if (local === undefined)
          continue;
        if (specifier.type === "ImportNamespaceSpecifier" || specifier.type === "ImportDefaultSpecifier") {
          registryObjects.add(local);
        } else if (specifier.type === "ImportSpecifier" && Reflect.get(specifier, "importKind") !== "type") {
          if (importedName2(specifier, "imported") === "make")
            directMakes.add(local);
        }
      }
    }
  }
  const out = [];
  for (const node of nodes) {
    if (node.type !== "CallExpression")
      continue;
    const callee = unwrap2(child(node, "callee"));
    const calleeObj = callee?.type === "MemberExpression" ? unwrap2(child(callee, "object")) : undefined;
    const isDirectRegistryMake = callee?.type === "MemberExpression" && memberProperty(callee) === "make" && registryObjects.has(name(calleeObj) ?? "");
    const isNamespaceRegistryMake = callee?.type === "MemberExpression" && memberProperty(callee) === "make" && calleeObj?.type === "MemberExpression" && reactivityNamespaces.has(name(unwrap2(child(calleeObj, "object"))) ?? "") && (memberProperty(calleeObj) === "AtomRegistry" || memberProperty(calleeObj) === "Registry");
    const isMemberMake = isDirectRegistryMake || isNamespaceRegistryMake;
    const isDirectMake = callee?.type === "Identifier" && directMakes.has(name(callee) ?? "");
    if (!isMemberMake && !isDirectMake)
      continue;
    out.push(violation("no-isolated-atom-registry", file, node, "AtomRegistry.make() creates an isolated registry outside the root: share one AtomRegistry from the app root Layer (AtomRegistry.layer) or *.root.ts(x)"));
  }
  return out;
}
var noIsolatedAtomRegistry = {
  perFile: ownFile,
  info: {
    id: "no-isolated-atom-registry",
    rules: ["FE-2"],
    summary: "\uC9C4\uC785\uC810\xB7\uB8E8\uD2B8(*.root.ts(x))\xB7\uD14C\uC2A4\uD2B8 \uBC16\uC5D0\uC11C AtomRegistry.make()\uB85C \uACE0\uB9BD\uB41C \uB808\uC9C0\uC2A4\uD2B8\uB9AC\uB97C \uC0DD\uC131"
  },
  run: (sources, config) => nonEntrySources(sources, config).flatMap(isolatedAtomRegistries),
  examined: (config, _root, sources) => nonEntrySources(sources, config).length
};
var LYNX_DEP_FIELDS = [
  "dependencies",
  "peerDependencies",
  "devDependencies",
  "optionalDependencies"
];
var isLynxSpecifier = (value) => value.startsWith("@lynx-js/") || value === "reactlynx" || value.startsWith("reactlynx/");
var isReactPackage = (source) => source === "react";
var isAtomReactPackage = (source) => source === "@effect/atom-react" || source.startsWith("@effect/atom-react/");
function hasLynxDependency(manifestPath) {
  const text = unlessGone(() => readFileSync2(manifestPath, "utf8"), undefined);
  if (text === undefined)
    return false;
  const json = record2(parseJsonc(text));
  return LYNX_DEP_FIELDS.some((field) => Object.keys(record2(json[field])).some(isLynxSpecifier));
}
function isInLynxPackage(root, path, cache) {
  const dir = posix16.dirname(path);
  const cached = cache.get(dir);
  if (cached !== undefined)
    return cached;
  const manifest = join33(root, dir, "package.json");
  let found = false;
  if (existsSync2(manifest)) {
    found = hasLynxDependency(manifest);
  } else if (dir !== "." && dir !== "/" && dir !== "") {
    found = isInLynxPackage(root, dir, cache);
  }
  cache.set(dir, found);
  return found;
}
var isLynxFile = (file, root, cache) => isInLynxPackage(root, file.path, cache) || specifiers(file).some(({ value }) => isLynxSpecifier(value));
var lynxFiles = (sources, root) => {
  const cache = new Map;
  return sources.filter((file) => isLynxFile(file, root, cache));
};
var REACT_USESYNC_MSG = `useSyncExternalStore from "react" conflicts with ReactLynx hook slots: use "@lynx-js/react"'s useSyncExternalStore or subscribe to the shared AtomRegistry`;
var ATOM_REACT_MSG = `@effect/atom-react relies on "react"'s useSyncExternalStore and conflicts with ReactLynx hook slots: use a thin adapter over the shared AtomRegistry`;
function bannedLynxStoreHooks(file) {
  const nodes = walk(file.program);
  const reactNamespaces = new Set;
  const out = [];
  for (const node of nodes) {
    if (node.type === "ImportDeclaration") {
      const source = stringLiteral(child(node, "source"));
      if (source === undefined)
        continue;
      if (isAtomReactPackage(source)) {
        out.push(violation("no-use-sync-external-store", file, node, ATOM_REACT_MSG));
      } else if (isReactPackage(source) && Reflect.get(node, "importKind") !== "type") {
        for (const specifier of children(node, "specifiers")) {
          const local = name(child(specifier, "local"));
          if (specifier.type === "ImportDefaultSpecifier" || specifier.type === "ImportNamespaceSpecifier") {
            if (local !== undefined)
              reactNamespaces.add(local);
          } else if (specifier.type === "ImportSpecifier" && Reflect.get(specifier, "importKind") !== "type") {
            if (importedName2(specifier, "imported") === "useSyncExternalStore") {
              out.push(violation("no-use-sync-external-store", file, specifier, REACT_USESYNC_MSG));
            }
          }
        }
      }
      continue;
    }
    if (node.type === "ExportNamedDeclaration" || node.type === "ExportAllDeclaration") {
      const source = stringLiteral(child(node, "source"));
      if (source === undefined)
        continue;
      if (isAtomReactPackage(source)) {
        out.push(violation("no-use-sync-external-store", file, node, ATOM_REACT_MSG));
      } else if (node.type === "ExportNamedDeclaration" && isReactPackage(source) && Reflect.get(node, "exportKind") !== "type") {
        for (const specifier of children(node, "specifiers")) {
          if (Reflect.get(specifier, "exportKind") !== "type" && importedName2(specifier, "local") === "useSyncExternalStore") {
            out.push(violation("no-use-sync-external-store", file, specifier, REACT_USESYNC_MSG));
          }
        }
      }
      continue;
    }
    if (node.type === "ImportExpression") {
      const source = stringLiteral(child(node, "source"));
      if (source !== undefined && isAtomReactPackage(source)) {
        out.push(violation("no-use-sync-external-store", file, node, ATOM_REACT_MSG));
      }
      continue;
    }
    if (node.type === "TSImportEqualsDeclaration") {
      const modRef = child(node, "moduleReference");
      if (modRef?.type !== "TSExternalModuleReference")
        continue;
      const source = stringLiteral(child(modRef, "expression"));
      if (source === undefined)
        continue;
      if (isAtomReactPackage(source)) {
        out.push(violation("no-use-sync-external-store", file, node, ATOM_REACT_MSG));
      } else if (isReactPackage(source) && Reflect.get(node, "importKind") !== "type") {
        const local = name(child(node, "id"));
        if (local !== undefined)
          reactNamespaces.add(local);
      }
    }
  }
  if (reactNamespaces.size === 0)
    return out;
  for (const node of nodes) {
    if (node.type === "MemberExpression") {
      const object = name(unwrap2(child(node, "object")));
      if (object !== undefined && reactNamespaces.has(object) && memberProperty(node) === "useSyncExternalStore") {
        out.push(violation("no-use-sync-external-store", file, node, REACT_USESYNC_MSG));
      }
    } else if (node.type === "VariableDeclarator") {
      const init = unwrap2(child(node, "init"));
      const id = child(node, "id");
      if (init?.type !== "Identifier" || !reactNamespaces.has(name(init) ?? "") || id?.type !== "ObjectPattern")
        continue;
      for (const prop of children(id, "properties")) {
        if (prop.type === "Property" && propertyKey(prop) === "useSyncExternalStore") {
          out.push(violation("no-use-sync-external-store", file, prop, REACT_USESYNC_MSG));
        }
      }
    }
  }
  return out;
}
var noUseSyncExternalStore = {
  info: {
    id: "no-use-sync-external-store",
    rules: ["FE-3"],
    summary: 'Lynx \uD328\uD0A4\uC9C0\uC5D0\uC11C "react"\uC758 useSyncExternalStore \uB610\uB294 @effect/atom-react \uC0AC\uC6A9 ("@lynx-js/react"\uB294 \uD5C8\uC6A9)'
  },
  run: (sources, _config, root) => lynxFiles(sources, root).flatMap(bannedLynxStoreHooks),
  examined: (_config, root, sources) => lynxFiles(sources, root).length
};
var EFFECT_HOOKS = new Set(["useEffect", "useLayoutEffect"]);
var FUNCTION_TYPES = new Set([
  "ArrowFunctionExpression",
  "FunctionExpression",
  "FunctionDeclaration"
]);
var LIVE_FLAG_NAME = /^(?:is_?)?(?:live|active|mounted|alive|cancelled|canceled|aborted|disposed|unmounted)$/i;
var effectHookName = (call) => {
  const callee = unwrap2(child(call, "callee"));
  if (callee?.type === "Identifier") {
    const id = name(callee);
    return id !== undefined && EFFECT_HOOKS.has(id) ? id : undefined;
  }
  if (callee?.type === "MemberExpression") {
    const prop = memberProperty(callee);
    return prop !== undefined && EFFECT_HOOKS.has(prop) ? prop : undefined;
  }
  return;
};
var patternBindsName = (pattern, flagName) => {
  if (pattern === undefined)
    return false;
  switch (pattern.type) {
    case "Identifier":
      return name(pattern) === flagName;
    case "AssignmentPattern":
      return patternBindsName(child(pattern, "left"), flagName);
    case "RestElement":
      return patternBindsName(child(pattern, "argument"), flagName);
    case "TSParameterProperty":
      return patternBindsName(child(pattern, "parameter"), flagName);
    case "ArrayPattern":
      return children(pattern, "elements").some((el) => patternBindsName(el, flagName));
    case "ObjectPattern":
      return children(pattern, "properties").some((prop) => prop.type === "RestElement" ? patternBindsName(child(prop, "argument"), flagName) : patternBindsName(child(prop, "value"), flagName));
    default:
      return false;
  }
};
var declaresName = (scope, flagName, exclude) => {
  for (const param of children(scope, "params")) {
    if (patternBindsName(param, flagName))
      return true;
  }
  const body = scope.type === "BlockStatement" ? scope : child(scope, "body");
  if (body?.type !== "BlockStatement")
    return false;
  for (const statement of children(body, "body")) {
    if (statement.type !== "VariableDeclaration")
      continue;
    for (const decl of children(statement, "declarations")) {
      if (decl !== exclude && patternBindsName(child(decl, "id"), flagName))
        return true;
    }
  }
  return false;
};
function hasOppositeReassignment(body, flagName, initialValue, declarator) {
  for (const { node, ancestors } of walkWithAncestors(body)) {
    if (node.type !== "AssignmentExpression" || Reflect.get(node, "operator") !== "=")
      continue;
    if (!ancestors.some((ancestor) => FUNCTION_TYPES.has(ancestor.type)))
      continue;
    const left = child(node, "left");
    if (left?.type !== "Identifier" || name(left) !== flagName)
      continue;
    const assigned = booleanLiteral(child(node, "right"));
    if (assigned !== !initialValue)
      continue;
    const shadowed = ancestors.some((ancestor) => (FUNCTION_TYPES.has(ancestor.type) || ancestor.type === "BlockStatement") && ancestor !== body && declaresName(ancestor, flagName, declarator));
    if (!shadowed)
      return true;
  }
  return false;
}
function manualLiveFlags(file) {
  const out = [];
  for (const node of walk(file.program)) {
    if (node.type !== "CallExpression")
      continue;
    const hookName = effectHookName(node);
    if (hookName === undefined)
      continue;
    const callback = unwrap2(children(node, "arguments")[0]);
    if (callback === undefined || callback.type !== "ArrowFunctionExpression" && callback.type !== "FunctionExpression")
      continue;
    const body = child(callback, "body");
    if (body?.type !== "BlockStatement")
      continue;
    for (const { node: inner, ancestors } of walkWithAncestors(body)) {
      if (inner.type !== "VariableDeclaration")
        continue;
      const kind = Reflect.get(inner, "kind");
      if (kind !== "let" && kind !== "var")
        continue;
      if (ancestors.some((ancestor) => FUNCTION_TYPES.has(ancestor.type)))
        continue;
      const searchScope = kind === "let" ? [...ancestors].reverse().find((ancestor) => ancestor.type === "BlockStatement") ?? body : body;
      for (const declarator of children(inner, "declarations")) {
        const id = child(declarator, "id");
        const flagName = id?.type === "Identifier" ? name(id) : undefined;
        if (flagName === undefined || !LIVE_FLAG_NAME.test(flagName))
          continue;
        const initialValue = booleanLiteral(child(declarator, "init"));
        if (initialValue === undefined)
          continue;
        if (!hasOppositeReassignment(searchScope, flagName, initialValue, declarator))
          continue;
        out.push(violation("no-manual-live-flag", file, declarator, `manual boolean flag \`${flagName}\` in ${hookName} tracks cancellation by hand: bind work to a mount Scope (Effect.forkIn(scope)) and close the Scope on unmount`));
      }
    }
  }
  return out;
}
var nonTestSources = (sources) => sources.filter((file) => !inScope(file.path, TEST_GLOBS));
var noManualLiveFlag = {
  perFile: ownFile,
  info: {
    id: "no-manual-live-flag",
    rules: ["FE-6"],
    summary: "useEffect \uC548\uC5D0\uC11C let live/cancelled/mounted \uB4F1 \uC218\uB3D9 \uBD88\uB9AC\uC5B8 \uD50C\uB798\uADF8\uB85C \uCDE8\uC18C\uB97C \uCD94\uC801"
  },
  run: (sources) => nonTestSources(sources).flatMap(manualLiveFlags),
  examined: (_config, _root, sources) => nonTestSources(sources).length
};

// packs/effect-ts/checks/src/rules/union-split.ts
import { join as join35, posix as posix17 } from "path";

// packs/effect-ts/checks/src/rules/union-types.ts
import { createRequire as createRequire4 } from "module";
import { join as join34, resolve as resolve8 } from "path";
async function load(root) {
  const typescript = installed(resolve8(root), "typescript");
  if (typescript !== undefined) {
    const require2 = createRequire4(join34(resolve8(root), "package.json"));
    for (const specifier of ["typescript/async", "typescript/unstable/async"]) {
      let resolved;
      try {
        resolved = require2.resolve(specifier);
      } catch {
        continue;
      }
      const loaded = await import(resolved);
      return loaded;
    }
  }
  throw new Unavailable("TYPES_UNAVAILABLE", `unguarded-union-split reads types with the repository's TypeScript, 7 or later, and ${typescript === undefined ? `none resolves from ${root}: install its dependencies` : `typescript ${typescript.version} is installed`}`);
}
var TRIVIA = /^(?:\s|\/\/[^\n]*\n|\/\*[^*]*(?:\*(?!\/)[^*]*)*\*\/|(?:export|default|async)\b)*$/;
function nodeAt(text, node, start, end, innermost = false) {
  const here = node.end === end && node.pos <= start && TRIVIA.test(text.slice(node.pos, start));
  if (here && !innermost)
    return node;
  const below = node.forEachChild((inner) => inner.pos <= start && inner.end >= end ? nodeAt(text, inner, start, end, innermost) : undefined);
  return below ?? (here ? node : undefined);
}
async function closed(typescript, checker, type) {
  const of = (...names) => bits(typescript, ...names);
  const open = of("Any", "Unknown", "String", "Number", "TemplateLiteral", "StringMapping");
  const values = [];
  const add = async (one) => {
    if (one.flags & open)
      return false;
    if (one.flags & of("TypeParameter")) {
      const constraint = await checker.getConstraintOfTypeParameter(one);
      return constraint !== undefined && add(constraint);
    }
    const parts = one.flags & of("Union", "Intersection") ? await one.getTypes?.() : undefined;
    if (parts !== undefined) {
      for (const part of parts) {
        if (one.flags & of("Intersection") && part.flags & of("Object"))
          continue;
        if (!await add(part))
          return false;
      }
      return true;
    }
    if (typeof one.value === "string" && one.flags & of("StringLiteral", "EnumLiteral"))
      values.push(one.value);
    return true;
  };
  return await add(type) && values.length > 0 ? values : undefined;
}
var bits = ({ TypeFlags }, ...names) => names.reduce((all, one) => all | (TypeFlags[one] ?? 0), 0);
async function holds(type, flags, union) {
  if (type.flags & flags)
    return true;
  if (!(type.flags & union))
    return false;
  return (await type.getTypes?.() ?? []).some((part) => part.flags & flags);
}
async function mustReturn({ checker, options, source, typescript }, ends) {
  const fn = nodeAt(source.text, source, ends.fn.start, ends.fn.end);
  if (fn === undefined)
    return false;
  const signatureReturn = async (type) => {
    if (type === undefined)
      return;
    const [signature] = await checker.getSignaturesOfType(type, typescript.SignatureKind["Call"] ?? 0);
    return signature === undefined ? undefined : checker.getReturnTypeOfSignature(signature);
  };
  const returnOf = async (type) => {
    const returned = await signatureReturn(type);
    if (returned === undefined || !ends.async)
      return returned;
    return (await checker.getTypeArguments(returned))[0];
  };
  const own = async () => {
    const [type] = await checker.getTypeAtLocation([fn]);
    return ends.member === "getter" ? type : returnOf(type);
  };
  const union = bits(typescript, "Union");
  if (options.noImplicitReturns === true) {
    const returned = await own();
    return returned !== undefined && !await holds(returned, bits(typescript, "Void", "Any"), union) && !(returned.flags & bits(typescript, "Never", "Undefined"));
  }
  if (!ends.annotated && ends.member !== undefined)
    return false;
  const wanted = ends.annotated ? await own() : await returnOf(await checker.getContextualType(fn));
  const open = bits(typescript, "Void", "Undefined", "Any", "Unknown");
  if (wanted === undefined || await holds(wanted, open, union))
    return false;
  if (ends.annotated)
    return true;
  if (await holds(wanted, bits(typescript, "TypeParameter"), union))
    return false;
  const call = ends.call === undefined ? undefined : nodeAt(source.text, source, ends.call.start, ends.call.end);
  const signature = call === undefined ? undefined : await checker.getResolvedSignature(call);
  if (call === undefined || signature?.target === undefined)
    return true;
  const generic = await signature.getTarget();
  if (generic !== undefined && ends.argument !== undefined) {
    const taken = await signatureReturn(await checker.getParameterType(generic, ends.argument));
    if (taken !== undefined && taken.flags & bits(typescript, "TypeParameter"))
      return ends.written === true;
  }
  const outer = await checker.getContextualType(call);
  return outer !== undefined && !await holds(outer, bits(typescript, "Any", "Unknown", "TypeParameter"), union);
}
async function mustAssign({ checker, options, source, typescript }, span) {
  if ((options.strictNullChecks ?? options.strict) === false)
    return false;
  const annotation = nodeAt(source.text, source, span.start, span.end);
  const [type] = annotation === undefined ? [] : await checker.getTypeAtLocation([annotation]);
  return type !== undefined && !await holds(type, bits(typescript, "Void", "Undefined", "Any", "Unknown"), bits(typescript, "Union"));
}
async function takesOnly({ checker, typescript }, target, field, only) {
  const parts = target.flags & bits(typescript, "Union") ? await target.getTypes?.() ?? [] : [target];
  let taken = false;
  for (const part of parts) {
    if (part.flags & bits(typescript, "Undefined", "Null"))
      continue;
    let value = part;
    if (field !== undefined) {
      const symbol = (await checker.getPropertiesOfType(part)).find((one) => one.name === field);
      value = symbol === undefined ? undefined : await checker.getTypeOfSymbol(symbol);
    }
    const values = value === undefined ? undefined : await closed(typescript, checker, value);
    if (values === undefined || values.some((one) => one !== only))
      return false;
    taken = true;
  }
  return taken;
}
async function keptByRest(asked, probe, type, object) {
  const { checker, source, typescript } = asked;
  const declared = {
    subject: type,
    object: object === undefined ? undefined : (await checker.getTypeAtLocation([object]))[0]
  };
  const { reads = [], members = [], uses = [], named = [] } = probe;
  if (declared.object !== undefined && reads.length > 0) {
    const shared = new Set((await checker.getPropertiesOfType(declared.object)).map((one) => one.name));
    if (reads.some((one) => !shared.has(one)))
      return true;
  }
  if (members.length > 0) {
    const parts = type.flags & bits(typescript, "Union") ? await type.getTypes?.() ?? [] : [type];
    const literal = parts.find((one) => one.flags & bits(typescript, "StringLiteral"));
    if (literal !== undefined) {
      const has = new Set((await checker.getPropertiesOfType(literal)).map((one) => one.name));
      if (members.some((one) => !has.has(one)))
        return true;
    }
  }
  const left = uses.length === 0 ? undefined : (await closed(typescript, checker, type))?.filter((one) => !named.includes(one));
  const only = left?.length === 1 ? left[0] : undefined;
  for (const use of uses) {
    const given = declared[use.of];
    if (given === undefined)
      continue;
    if (use.index !== undefined) {
      const table = nodeAt(source.text, source, use.index.start, use.index.end, true);
      const [record] = table === undefined ? [] : await checker.getTypeAtLocation([table]);
      if (record === undefined || (await checker.getIndexInfosOfType(record)).length > 0)
        continue;
      const keys = await checker.getPropertiesOfType(record);
      if (keys.length === 1 && keys[0]?.name === only)
        return true;
      continue;
    }
    const value = nodeAt(source.text, source, use.start, use.end, true);
    const wanted = value === undefined ? undefined : await checker.getContextualType(value);
    if (wanted === undefined || await checker.isTypeAssignableTo(given, wanted))
      continue;
    const call = use.call === undefined ? undefined : nodeAt(source.text, source, use.call.start, use.call.end);
    if (wanted.flags & bits(typescript, "Never"))
      return true;
    if (call !== undefined && (await checker.getResolvedSignature(call))?.target !== undefined)
      continue;
    if (only !== undefined && await takesOnly(asked, wanted, use.field, only))
      return true;
  }
  return false;
}
async function namesRest({ checker, source, typescript }, closing) {
  const typeAt = async ({ start, end }) => {
    const node = nodeAt(source.text, source, start, end);
    return node === undefined ? undefined : (await checker.getTypeAtLocation([node]))[0];
  };
  const enumeration = bits(typescript, "Enum", "EnumLiteral");
  for (const { value, names } of closing) {
    const left = await typeAt(value);
    let exact = left !== undefined;
    for (const span of names) {
      const named = exact ? await typeAt(span) : undefined;
      exact = left !== undefined && named !== undefined && (named.flags & enumeration) !== 0 && await checker.isTypeAssignableTo(named, left);
    }
    if (exact)
      return true;
  }
  return false;
}
async function guardsAmong({ checker, source, typescript }, calls, subject, object) {
  const held = object === undefined ? undefined : (await checker.getTypeAtLocation([object]))[0];
  const found = new Set;
  for (const { start, end, of, at } of calls) {
    const call = nodeAt(source.text, source, start, end);
    const signature = call === undefined ? undefined : await checker.getResolvedSignature(call);
    if (signature === undefined || signature.target !== undefined)
      continue;
    const predicate = await checker.getTypePredicateOfSignature?.(signature);
    const taken = predicate?.type;
    const given = of === "subject" ? subject : held;
    if (taken === undefined || given === undefined || predicate?.parameterIndex !== at)
      continue;
    if (taken.flags & bits(typescript, "Any", "Unknown"))
      continue;
    const parts = given.flags & bits(typescript, "Union") ? await given.getTypes?.() ?? [] : [given];
    for (const part of parts)
      if (!(part.flags & bits(typescript, "Undefined", "Null")) && !await checker.isTypeAssignableTo(part, taken)) {
        found.add(start);
        break;
      }
  }
  return found;
}
var ANSWER_LIMIT_MS = 120000;
async function domainsOf(root, probes, limitMs = ANSWER_LIMIT_MS) {
  const typescript = await load(root);
  const api = new typescript.API({ cwd: root });
  let asking = "";
  let timer;
  let giveUp = () => {};
  const silent = new Promise((_, reject) => {
    giveUp = reject;
  });
  const about = (what) => {
    asking = what;
    clearTimeout(timer);
    timer = setTimeout(() => giveUp(new Unavailable("TYPES_UNAVAILABLE", `the type checker gave no answer in ${limitMs / 1000} s about ${asking}`)), limitMs);
  };
  try {
    return await Promise.race([answers(typescript, api, root, probes, about), silent]);
  } catch (error) {
    if (error instanceof Unavailable)
      throw error;
    throw new Unavailable("TYPES_UNAVAILABLE", `the type checker failed on ${asking}: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    clearTimeout(timer);
    let closing;
    await Promise.race([
      api.close().catch(() => {}),
      new Promise((resolve) => {
        closing = setTimeout(resolve, 1000);
      })
    ]);
    clearTimeout(closing);
  }
}
var listed2 = (files) => files.length <= 3 ? files.join(", ") : `${files.slice(0, 3).join(", ")} and ${files.length - 3} more`;
async function answers(typescript, api, root, probes, about) {
  const files = [...new Set(probes.map((probe) => probe.file))];
  about(listed2(files));
  const openFiles = files.map((file) => join34(root, file));
  const snapshot = await (api.createSnapshot ?? api.updateSnapshot)?.call(api, { openFiles });
  if (snapshot === undefined)
    throw new Unavailable("TYPES_UNAVAILABLE", `${root}: this TypeScript has no snapshot API the pack knows`);
  const values = probes.map(() => {
    return;
  });
  const unresolved = [];
  const byProject = new Map;
  for (const [index, probe] of probes.entries()) {
    about(probe.file);
    const file = join34(root, probe.file);
    const project = await snapshot.getDefaultProjectForFile(file);
    const source = await project?.program.getSourceFile(file);
    const node = source === undefined ? undefined : nodeAt(source.text, source, probe.start, probe.end);
    if (project === undefined || source === undefined || node === undefined)
      throw new Unavailable("TYPES_UNAVAILABLE", `${probe.file}: the type checker has no node at ${probe.start}-${probe.end}`);
    const placed = byProject.get(project);
    if (placed === undefined)
      byProject.set(project, [{ index, probe, source, node }]);
    else
      placed.push({ index, probe, source, node });
  }
  const error = bits(typescript, "Any");
  for (const [project, placed] of byProject) {
    const { checker } = project;
    const options = project.compilerOptions ?? project.parsedCommandLine?.options ?? {};
    about(listed2([...new Set(placed.map(({ probe }) => probe.file))]));
    const types = await checker.getTypeAtLocation(placed.map(({ node }) => node));
    for (const [at, { index, probe, source }] of placed.entries()) {
      about(probe.file);
      const asked = { checker, options, source, typescript };
      let type = types[at];
      if (type !== undefined && probe.property !== undefined && !(type.flags & error)) {
        const symbol = (await checker.getPropertiesOfType(type)).find((one) => one.name === probe.property);
        type = symbol === undefined ? undefined : await checker.getTypeOfSymbol(symbol);
      }
      if (types[at] === undefined)
        unresolved.push(index);
      if (type === undefined)
        continue;
      if (type.flags & error) {
        if (type.intrinsicName !== "any")
          unresolved.push(index);
        continue;
      }
      const span = probe.object;
      const object = span === undefined ? undefined : nodeAt(source.text, source, span.start, span.end);
      let evidence = probe;
      if (probe.guarded !== undefined) {
        const guards = await guardsAmong(asked, probe.guarded.calls, type, object);
        if (guards.size > 0)
          evidence = { ...probe, closing: undefined, ...probe.guarded.past(guards) };
      }
      if (await keptByRest(asked, evidence, type, object))
        continue;
      if (probe.ends !== undefined && await mustReturn(asked, probe.ends))
        continue;
      if (probe.assigns !== undefined && await mustAssign(asked, probe.assigns))
        continue;
      if (evidence.closing !== undefined && await namesRest(asked, evidence.closing))
        continue;
      values[index] = await closed(typescript, checker, type);
    }
  }
  return { values, unresolved };
}

// packs/effect-ts/checks/src/rules/union-split/syntax.ts
var unwrap3 = (node) => node.type === "ChainExpression" || node.type === "TSNonNullExpression" ? unwrap3(child(node, "expression") ?? node) : node;
var textOf2 = (file, node) => file.text.slice(node.start, node.end).replace(/\?\./g, ".").replace(/[\s!]/g, "");
var baseOf = (subject) => {
  const dot = subject.lastIndexOf(".");
  return dot < 0 ? undefined : subject.slice(0, dot);
};
var literalString = (node) => {
  if (node?.type !== "Literal")
    return;
  const value = Reflect.get(node, "value");
  return typeof value === "string" ? value : undefined;
};
function fixedValue(file, node) {
  if (node.type === "Literal")
    return literalString(node);
  if (node.type === "TemplateLiteral") {
    if (children(node, "expressions").length > 0)
      return;
    return textOf2(file, node).slice(1, -1);
  }
  if (node.type !== "MemberExpression")
    return;
  const object = name(child(node, "object"));
  return object !== undefined && /^[A-Z][A-Z0-9_]+$/.test(object) ? textOf2(file, node) : undefined;
}
var objectOf = (node) => {
  const object = node.type === "MemberExpression" ? child(node, "object") : undefined;
  return object === undefined ? {} : { object: { start: object.start, end: object.end } };
};
var EXITS = {
  ReturnStatement: true,
  ThrowStatement: true,
  ContinueStatement: true,
  BreakStatement: true
};
function exits(node) {
  if (node === undefined)
    return false;
  if (node.type === "BlockStatement")
    return exits(children(node, "body").at(-1));
  if (node.type === "IfStatement")
    return exits(child(node, "consequent")) && exits(child(node, "alternate"));
  return EXITS[node.type] === true;
}
var keysOf = (pattern) => children(pattern, "properties").flatMap((property) => {
  const key = child(property, "key");
  return name(key) ?? literalString(key) ?? [];
});
function* ownNodes(node) {
  yield node;
  for (const value of Object.values(node))
    for (const item of Array.isArray(value) ? value : [value])
      if (isNode(item) && FUNCTIONS4[item.type] !== true)
        yield* ownNodes(item);
}
function boundNames(pattern) {
  const under = (key) => {
    const inner = child(pattern, key);
    return inner === undefined ? [] : boundNames(inner);
  };
  switch (pattern.type) {
    case "Identifier":
      return [pattern];
    case "ObjectPattern":
      return children(pattern, "properties").flatMap((property) => {
        const value = child(property, property.type === "RestElement" ? "argument" : "value");
        return value === undefined ? [] : boundNames(value);
      });
    case "ArrayPattern":
      return children(pattern, "elements").flatMap(boundNames);
    case "AssignmentPattern":
      return under("left");
    case "RestElement":
      return under("argument");
    default:
      return [];
  }
}
var FUNCTIONS4 = {
  FunctionDeclaration: true,
  FunctionExpression: true,
  ArrowFunctionExpression: true
};
var textOfCallee = (file, call) => textOf2(file, child(call, "callee") ?? call);
var WRAPS = {
  BlockStatement: true,
  IfStatement: true,
  TryStatement: true,
  CatchClause: true,
  LabeledStatement: true
};
function endsFunction(node, up) {
  const parent = up.get(node);
  if (parent === undefined)
    return false;
  if (FUNCTIONS4[parent.type] === true)
    return true;
  if (parent.type === "BlockStatement" && children(parent, "body").at(-1) !== node)
    return false;
  return WRAPS[parent.type] === true && endsFunction(parent, up);
}

// packs/effect-ts/checks/src/rules/union-split/condition.ts
function compared(file, test, out, holds = true, joined = false) {
  const node = unwrap3(test);
  const add = (subject, value, probe, sign = holds) => {
    const both = joined && !sign;
    const seen = out.get(subject);
    if (seen === undefined)
      out.set(subject, { values: new Set([value]), probe, signs: new Set([sign]), both });
    else {
      seen.values.add(value);
      seen.signs.add(sign);
      seen.both ||= both;
    }
  };
  if (node.type === "LogicalExpression") {
    const and = Reflect.get(node, "operator") === (holds ? "&&" : "||");
    for (const side of ["left", "right"]) {
      const operand = child(node, side);
      if (operand !== undefined)
        compared(file, operand, out, holds, joined || and);
    }
  } else if (node.type === "UnaryExpression" && Reflect.get(node, "operator") === "!") {
    const operand = child(node, "argument");
    if (operand !== undefined)
      compared(file, operand, out, !holds, joined);
  } else if (node.type === "BinaryExpression" && /^[!=]==?$/.test(String(Reflect.get(node, "operator")))) {
    const left = child(node, "left");
    const right = child(node, "right");
    if (left === undefined || right === undefined)
      return;
    for (const [subject, other] of [
      [left, right],
      [right, left]
    ]) {
      const asked = unwrap3(subject);
      if (asked.type === "UnaryExpression" || fixedValue(file, asked) !== undefined)
        continue;
      const value = fixedValue(file, unwrap3(other));
      if (value !== undefined)
        return add(textOf2(file, asked), value, { start: subject.start, end: subject.end, ...objectOf(asked) }, holds !== String(Reflect.get(node, "operator")).startsWith("!"));
    }
  } else if (node.type === "CallExpression") {
    const callee = child(node, "callee");
    const called = callee === undefined ? "" : textOf2(file, callee);
    if (called !== "Predicate.isTagged" && called !== "isTagged")
      return;
    const [value, tag] = children(node, "arguments");
    const literal = tag === undefined ? undefined : fixedValue(file, tag);
    if (value !== undefined && literal !== undefined)
      add(`${textOf2(file, value)}._tag`, literal, {
        start: value.start,
        end: value.end,
        property: "_tag",
        object: { start: value.start, end: value.end }
      });
  }
}
function mentions(file, node, object) {
  for (const one of walk(node))
    if (one.type === "MemberExpression" && textOf2(file, child(one, "object") ?? one) === object)
      return true;
  return false;
}
function exempted(file, test, subject) {
  const condition = unwrap3(test);
  if (condition.type !== "LogicalExpression" || Reflect.get(condition, "operator") !== "&&")
    return false;
  const object = baseOf(subject);
  return ["left", "right"].some((side) => {
    const operand = child(condition, side);
    if (operand === undefined)
      return false;
    const asked = new Map;
    compared(file, operand, asked);
    if (asked.has(subject))
      return exempted(file, operand, subject);
    return object === undefined || !mentions(file, operand, object);
  });
}
function narrows(file, test, subject, object) {
  const asks = (node, ...texts) => node !== undefined && texts.includes(textOf2(file, unwrap3(node)));
  for (const one of walk(test)) {
    if (one.type === "BinaryExpression") {
      const operator = String(Reflect.get(one, "operator"));
      if (operator === "in" && asks(child(one, "right"), subject, object))
        return true;
      if (/^[!=]==?$/.test(operator) && (asks(child(one, "left"), subject) || asks(child(one, "right"), subject)))
        return true;
    } else if (one.type === "CallExpression" && children(one, "arguments").some((argument) => asks(argument, subject, object)))
      return true;
  }
  return false;
}
var NO_GUARDS = new Set;
function constantsOf(fn) {
  const held = new Map;
  if (fn === undefined)
    return held;
  for (const node of walk(fn)) {
    if (node.type !== "VariableDeclaration" || Reflect.get(node, "kind") !== "const")
      continue;
    for (const declarator of children(node, "declarations")) {
      const declared = name(child(declarator, "id"));
      if (declared !== undefined)
        held.set(declared, held.has(declared) ? undefined : child(declarator, "init"));
    }
  }
  return held;
}
function forNewCase(asked, test, depth = 0) {
  const { file, subject } = asked;
  const node = unwrap3(test);
  const of = (key) => {
    const operand = child(node, key);
    return operand === undefined ? undefined : forNewCase(asked, operand, depth);
  };
  if (node.type === "Identifier") {
    const held = name(node);
    const init = held === undefined || depth > 3 ? undefined : asked.constants().get(held);
    return init === undefined ? undefined : forNewCase(asked, init, depth + 1);
  }
  if (node.type === "UnaryExpression" && Reflect.get(node, "operator") === "!") {
    const operand = of("argument");
    return operand === undefined ? undefined : !operand;
  }
  if (node.type === "LogicalExpression") {
    const operator = String(Reflect.get(node, "operator"));
    if (operator !== "&&" && operator !== "||")
      return;
    const settles = operator === "||";
    const sides = [of("left"), of("right")];
    if (sides.includes(settles))
      return settles;
    return sides.includes(undefined) ? undefined : !settles;
  }
  const object = baseOf(subject);
  if (node.type === "BinaryExpression") {
    const operator = String(Reflect.get(node, "operator"));
    const left = child(node, "left");
    const right = child(node, "right");
    if (left === undefined || right === undefined)
      return;
    if (operator === "in" || operator === "instanceof") {
      const narrowed = textOf2(file, unwrap3(operator === "in" ? right : left));
      if (narrowed !== subject && narrowed !== object)
        return;
      return operator === "in" && object !== undefined && literalString(left) === subject.slice(object.length + 1);
    }
    if (!/^[!=]==?$/.test(operator))
      return;
    const negated = operator.startsWith("!");
    for (const [side, other] of [
      [unwrap3(left), unwrap3(right)],
      [unwrap3(right), unwrap3(left)]
    ]) {
      if (side.type === "UnaryExpression" && Reflect.get(side, "operator") === "typeof") {
        const argument = child(side, "argument");
        const kind = literalString(other);
        if (argument !== undefined && kind !== undefined && textOf2(file, unwrap3(argument)) === subject)
          return kind === "string" !== negated;
      }
      if (textOf2(file, side) !== subject)
        continue;
      const namesACase = fixedValue(file, other) !== undefined || name(other) === "undefined" || other.type === "Literal" && Reflect.get(other, "value") === null;
      return namesACase ? negated : undefined;
    }
    return;
  }
  if (node.type === "CallExpression") {
    const callee = child(node, "callee");
    const called = callee === undefined ? "" : textOf2(file, callee);
    const args = children(node, "arguments");
    if (called === "Predicate.isTagged" || called === "isTagged") {
      const [value, tag] = args;
      return value !== undefined && tag !== undefined && fixedValue(file, tag) !== undefined && `${textOf2(file, value)}._tag` === subject ? false : undefined;
    }
    for (const [at, argument] of args.entries()) {
      const handed = textOf2(file, unwrap3(argument));
      if (handed !== subject && handed !== object)
        continue;
      asked.calls.set(node.start, {
        start: node.start,
        end: node.end,
        of: handed === subject ? "subject" : "object",
        at
      });
      return asked.guards.has(node.start) ? false : undefined;
    }
  }
  return;
}
function fromDefault(node) {
  const cases = children(node, "cases");
  const at = cases.findIndex((one) => child(one, "test") === undefined);
  return at === -1 ? [] : cases.slice(at);
}
function leaves(asked, node, breaks = true) {
  const does = (inner) => inner !== undefined && leaves(asked, inner, breaks);
  switch (node.type) {
    case "ReturnStatement":
    case "ThrowStatement":
    case "ContinueStatement":
      return true;
    case "BreakStatement":
      return breaks;
    case "BlockStatement":
      return children(node, "body").some(does);
    case "LabeledStatement":
      return does(child(node, "body"));
    case "IfStatement": {
      const test = child(node, "test");
      const held = test === undefined ? undefined : forNewCase(asked, test);
      return [
        held === false ? null : child(node, "consequent"),
        held === true ? null : child(node, "alternate")
      ].every((taken) => taken === null || does(taken));
    }
    case "TryStatement": {
      const handler = child(node, "handler");
      return does(child(node, "finalizer")) || does(child(node, "block")) && (handler === undefined || does(child(handler, "body")));
    }
    case "DoWhileStatement":
    case "WhileStatement":
    case "ForStatement": {
      const test = child(node, "test");
      const body = child(node, "body");
      return (node.type === "DoWhileStatement" || test === undefined || Reflect.get(test, "value") === true) && body !== undefined && ![...walk(body)].some((one) => one.type === "BreakStatement" || one.type === "ContinueStatement") && does(body);
    }
    case "SwitchStatement": {
      const discriminant = child(node, "discriminant");
      if (discriminant === undefined || textOf2(asked.file, unwrap3(discriminant)) !== asked.subject)
        return false;
      for (const one of fromDefault(node).flatMap((each) => children(each, "consequent"))) {
        if (one.type === "BreakStatement")
          return false;
        if (leaves(asked, one, false))
          return true;
      }
      return false;
    }
    default:
      return false;
  }
}
function* reached(asked, node, ancestors = []) {
  yield { node, ancestors };
  const below = [...ancestors, node];
  const visit = (inner) => inner === undefined ? [] : reached(asked, inner, below);
  const branch = (test, when, taken) => {
    if (test === undefined)
      return visit(taken);
    const held = forNewCase(asked, test);
    if (held === !when)
      return [];
    return held === undefined && narrows(asked.file, test, asked.subject, baseOf(asked.subject)) ? [] : visit(taken);
  };
  switch (node.type) {
    case "IfStatement":
    case "ConditionalExpression": {
      const test = child(node, "test");
      yield* visit(test);
      yield* branch(test, true, child(node, "consequent"));
      yield* branch(test, false, child(node, "alternate"));
      return;
    }
    case "LogicalExpression": {
      const left = child(node, "left");
      yield* visit(left);
      yield* branch(left, Reflect.get(node, "operator") !== "||", child(node, "right"));
      return;
    }
    case "BlockStatement":
    case "SwitchCase": {
      if (node.type === "SwitchCase")
        yield* visit(child(node, "test"));
      for (const one of children(node, node.type === "SwitchCase" ? "consequent" : "body")) {
        yield* visit(one);
        if (leaves(asked, one))
          return;
      }
      return;
    }
    case "SwitchStatement": {
      const discriminant = child(node, "discriminant");
      if (discriminant === undefined || textOf2(asked.file, unwrap3(discriminant)) !== asked.subject)
        break;
      yield* visit(discriminant);
      for (const one of fromDefault(node)) {
        yield* visit(one);
        if (children(one, "consequent").some((each) => leaves(asked, each)))
          return;
      }
      return;
    }
  }
  for (const value of Object.values(node))
    for (const item of Array.isArray(value) ? value : [value])
      if (isNode(item))
        yield* reached(asked, item, below);
}
function certain(asked, above, node) {
  if (above.type === "IfStatement" || above.type === "ConditionalExpression") {
    const test = child(above, "test");
    if (test === undefined || node === test)
      return false;
    return forNewCase(asked, test) === (node === child(above, "consequent"));
  }
  if (above.type === "SwitchCase")
    return true;
  const discriminant = above.type === "SwitchStatement" ? child(above, "discriminant") : undefined;
  return discriminant !== undefined && textOf2(asked.file, unwrap3(discriminant)) === asked.subject;
}

// packs/effect-ts/checks/src/rules/union-split/evidence.ts
function caseNames(type) {
  switch (type.type) {
    case "TSLiteralType":
    case "TSNullKeyword":
    case "TSUndefinedKeyword":
      return [];
    case "TSTypeReference":
      return child(type, "typeArguments") === undefined ? [type] : undefined;
    case "TSParenthesizedType": {
      const inner = child(type, "typeAnnotation");
      return inner === undefined ? undefined : caseNames(inner);
    }
    case "TSUnionType": {
      const parts = children(type, "types").map(caseNames);
      return parts.some((part) => part === undefined) ? undefined : parts.flatMap((part) => part ?? []);
    }
    default:
      return;
  }
}
var IN_LINE = {
  BlockStatement: true,
  ExpressionStatement: true,
  ReturnStatement: true,
  ThrowStatement: true,
  VariableDeclaration: true,
  VariableDeclarator: true,
  SequenceExpression: true,
  CallExpression: true,
  ObjectExpression: true,
  Property: true,
  ArrayExpression: true,
  TemplateLiteral: true
};
var namesLiterals = (rest) => rest.closing?.some(({ names }) => names.length === 0) === true;
var asksType = (file, nodes, subject) => nodes.some((root) => [...walk(root)].some((one) => {
  if (one.type !== "UnaryExpression" || Reflect.get(one, "operator") !== "typeof")
    return false;
  const argument = child(one, "argument");
  return argument !== undefined && textOf2(file, unwrap3(argument)) === subject;
}));
function handedTo(node, ancestors, around) {
  let value = node;
  let returning = false;
  for (let at = ancestors.length - 1;at >= 0; at -= 1) {
    const above = ancestors[at];
    if (above === undefined)
      break;
    if (above.type === "CallExpression")
      return children(above, "arguments").includes(value) && child(above, "typeArguments") === undefined ? { start: above.start, end: above.end } : undefined;
    if (FUNCTIONS4[above.type] === true) {
      if (child(above, "returnType") !== undefined)
        return;
      if (!returning && child(above, "body") !== value)
        return;
      returning = false;
    } else if (above.type === "ReturnStatement")
      returning = true;
    else if (!returning && !(above.type === "ObjectExpression" || above.type === "ArrayExpression" || above.type === "SpreadElement" || above.type === "LogicalExpression" || above.type === "Property" && child(above, "value") === value || above.type === "ConditionalExpression" && child(above, "test") !== value))
      return;
    value = above;
  }
  return returning ? around : undefined;
}
function evidenceOf(asked, lists, around) {
  const { file, subject } = asked;
  const object = baseOf(subject);
  const reads = new Set;
  const members = new Set;
  const uses = [];
  const satisfied = [];
  let touched = Number.POSITIVE_INFINITY;
  const takenFrom = (text) => text === subject ? members : text !== undefined && text === object ? reads : undefined;
  const textOfValue = (node) => node === undefined ? undefined : textOf2(file, unwrap3(node));
  const plainly = { ...asked, guards: NO_GUARDS, calls: new Map };
  const collect = ({ node, ancestors }) => {
    const read = node.type === "Identifier" || node.type === "MemberExpression" ? textOf2(file, node) : undefined;
    if (EXITS[node.type] === true || read !== undefined && (read === subject || read === object) && !ancestors.some((above) => (above.type === "BinaryExpression" || above.type === "CallExpression") && forNewCase(plainly, above) !== undefined))
      touched = Math.min(touched, node.end);
    const parent = ancestors.at(-1);
    if (node.type === "VariableDeclarator") {
      const id = child(node, "id");
      const into = takenFrom(textOfValue(child(node, "init")));
      if (id?.type === "ObjectPattern" && into !== undefined)
        for (const key of keysOf(id))
          into.add(key);
    }
    if (node.type === "CallExpression") {
      const args = children(node, "arguments");
      const handed = args.map((argument) => textOfValue(argument));
      const into = takenFrom(handed.find((text) => text === object) ?? handed.find((text) => text === subject));
      if (into !== undefined)
        for (const argument of args) {
          const [param] = FUNCTIONS4[argument.type] === true ? children(argument, "params") : [];
          if (param?.type === "ObjectPattern")
            for (const key of keysOf(param))
              into.add(key);
        }
    }
    if (node.type === "TSSatisfiesExpression") {
      const value = child(node, "expression");
      const type = child(node, "typeAnnotation");
      const text = textOfValue(value);
      if (value !== undefined && type !== undefined && (text === subject || text === object))
        satisfied.push({
          value,
          names: text === subject ? caseNames(type) : undefined,
          inLine: ancestors.every((above, at) => IN_LINE[above.type] === true || certain(asked, above, ancestors[at + 1] ?? node))
        });
    }
    if (node.type !== "Identifier" && node.type !== "MemberExpression")
      return;
    const text = textOf2(file, node);
    const of = text === subject ? "subject" : text === object ? "object" : undefined;
    if (node.type === "MemberExpression" && Reflect.get(node, "computed") !== true) {
      const property = name(child(node, "property"));
      if (property !== undefined && text !== subject)
        takenFrom(textOfValue(child(node, "object")))?.add(property);
    }
    if (of === undefined || parent === undefined)
      return;
    const computed = parent.type === "MemberExpression" && Reflect.get(parent, "computed") === true;
    if (parent.type === "MemberExpression" && (child(parent, "object") === node || !computed && child(parent, "property") === node))
      return;
    if (parent.type === "Property" && child(parent, "key") === node)
      return;
    if (parent.type === "BinaryExpression" || parent.type === "VariableDeclarator" && child(parent, "id") === node)
      return;
    const call = handedTo(node, ancestors, around);
    const table = computed ? child(parent, "object") : undefined;
    uses.push({
      start: node.start,
      end: node.end,
      of,
      ...of === "object" && object !== undefined ? { field: subject.slice(object.length + 1) } : {},
      ...table === undefined ? {} : { index: { start: table.start, end: table.end } },
      ...call === undefined ? {} : { call }
    });
  };
  for (const list of lists)
    for (const root of list) {
      for (const one of reached(asked, root))
        collect(one);
      if (leaves(asked, root))
        break;
    }
  const met = satisfied.filter(({ value, inLine }) => inLine && value.start < touched);
  const passed = new Set(satisfied.flatMap((one) => met.includes(one) ? [] : [one.value.start]));
  const closing = met.flatMap(({ value, names }) => names === undefined ? [] : [
    {
      value: { start: value.start, end: value.end },
      names: names.map(({ start, end }) => ({ start, end }))
    }
  ]);
  return {
    reads: [...reads],
    members: asksType(file, lists.flat(), subject) ? [] : [...members],
    uses: uses.filter((use) => !passed.has(use.start)),
    ...closing.length === 0 ? {} : { closing }
  };
}
function restUses(file, lists, subject, fn, around) {
  let constants;
  const calls = new Map;
  const past = (guards) => evidenceOf({ file, subject, calls, guards, constants: () => constants ??= constantsOf(fn) }, lists, around);
  const plain = past(NO_GUARDS);
  return calls.size === 0 ? plain : { ...plain, guarded: { calls: [...calls.values()], past } };
}

// packs/effect-ts/checks/src/rules/union-split/guards.ts
function isValue(node) {
  if (node === undefined)
    return false;
  const one = unwrap3(node);
  switch (one.type) {
    case "Literal":
    case "Identifier":
      return true;
    case "TemplateLiteral":
      return children(one, "expressions").length === 0;
    case "MemberExpression":
      return isValue(child(one, "object"));
    case "ArrayExpression":
      return children(one, "elements").every(isValue);
    case "ObjectExpression":
      return children(one, "properties").every((property) => isValue(child(property, "value")));
    default:
      return false;
  }
}
function yieldsValue(statements) {
  const [first, ...rest] = statements.filter((node) => node.type !== "BreakStatement");
  if (first === undefined || rest.length > 0)
    return false;
  if (first.type === "BlockStatement")
    return yieldsValue(children(first, "body"));
  if (first.type === "ReturnStatement")
    return isValue(child(first, "argument"));
  return isValue(first);
}
function readsOtherMember(file, node, object, subject) {
  for (const one of walk(node)) {
    if (one.type !== "MemberExpression")
      continue;
    const of = child(one, "object");
    if (of !== undefined && textOf2(file, unwrap3(of)) === object && textOf2(file, one) !== subject)
      return true;
  }
  return false;
}
function judgesTwoFields(file, subject, arms) {
  if (subject.startsWith("`") && subject.split("${").length > 2)
    return true;
  const object = baseOf(subject);
  if (object === undefined)
    return false;
  let joined = 0;
  for (const { test } of arms) {
    if (test === undefined)
      continue;
    const condition = unwrap3(test);
    if (condition.type !== "LogicalExpression")
      continue;
    if (!readsOtherMember(file, condition, object, subject))
      continue;
    if (Reflect.get(condition, "operator") === "||")
      return true;
    joined += 1;
  }
  return joined >= 2;
}
function refused(file, fn) {
  const out = [];
  for (const node of walk(fn)) {
    let operand;
    if (node.type === "TSSatisfiesExpression" && child(node, "typeAnnotation")?.type === "TSNeverKeyword")
      operand = child(node, "expression");
    else if (node.type === "CallExpression" && /^(?:assertNever|absurd)$/.test(name(child(node, "callee")) ?? ""))
      [operand] = children(node, "arguments");
    else if (node.type === "VariableDeclarator") {
      const annotation = child(child(node, "id") ?? node, "typeAnnotation");
      if (annotation !== undefined && child(annotation, "typeAnnotation")?.type === "TSNeverKeyword")
        operand = child(node, "init");
    }
    if (operand !== undefined)
      out.push(textOf2(file, unwrap3(operand)));
  }
  return out;
}
function returned(fn) {
  let type = child(child(fn, "returnType") ?? fn, "typeAnnotation");
  if (type !== undefined && Reflect.get(fn, "async") === true)
    [type] = children(child(type, "typeArguments") ?? type, "params");
  if (type === undefined)
    return [];
  return type.type === "TSUnionType" ? children(type, "types") : [type];
}
var HOLDS_UNDEFINED = {
  TSVoidKeyword: true,
  TSUndefinedKeyword: true,
  TSAnyKeyword: true,
  TSUnknownKeyword: true
};
function returnsTheRest(file, rest, subject, fn) {
  const members = returned(fn);
  const [only, ...more] = children(rest, "consequent");
  const back = only?.type === "ReturnStatement" ? child(only, "argument") : undefined;
  if (back === undefined || more.length > 0 || textOf2(file, back) !== baseOf(subject))
    return false;
  const param = children(fn, "params").find((one) => name(one) === textOf2(file, back));
  const declared = child(child(param ?? fn, "typeAnnotation") ?? fn, "typeAnnotation");
  if (param === undefined || declared?.type !== "TSUnionType" || members.length === 0)
    return false;
  const takes = children(declared, "types").map((one) => textOf2(file, one));
  return members.every((one) => takes.includes(textOf2(file, one))) && members.length < takes.length;
}
function declaredNarrow(fn) {
  const members = returned(fn);
  return members.length > 0 && members.every((one) => HOLDS_UNDEFINED[one.type] !== true && one.type !== "TSTypeReference");
}
function assigns(statements, variable) {
  return statements.some((node) => {
    switch (node.type) {
      case "ReturnStatement":
      case "ThrowStatement":
        return true;
      case "ExpressionStatement": {
        const one = child(node, "expression");
        return one?.type === "AssignmentExpression" && name(child(one, "left")) === variable;
      }
      case "BlockStatement":
        return assigns(children(node, "body"), variable);
      case "IfStatement": {
        const then = child(node, "consequent");
        const otherwise = child(node, "alternate");
        return then !== undefined && otherwise !== undefined && assigns([then], variable) && assigns([otherwise], variable);
      }
      case "TryStatement": {
        const tried = child(node, "block");
        const caught = child(child(node, "handler") ?? node, "body");
        return tried !== undefined && assigns([tried], variable) && (caught === undefined || assigns([caught], variable));
      }
      default:
        return false;
    }
  });
}
function assignedByEveryCase(node, groups, fn) {
  const own = [...ownNodes(fn)];
  for (const declarator of own) {
    if (declarator.type !== "VariableDeclarator" || child(declarator, "init") !== undefined)
      continue;
    const id = child(declarator, "id");
    const variable = name(id);
    const annotation = child(child(id ?? declarator, "typeAnnotation") ?? declarator, "typeAnnotation");
    if (variable === undefined || annotation === undefined || declarator.end > node.start)
      continue;
    if (Reflect.get(declarator, "definite") === true)
      continue;
    if (!groups.every((statements) => assigns(statements, variable)))
      continue;
    const unread = new Set;
    let read = false;
    let elsewhere = false;
    for (const one of own) {
      if (one.type === "MemberExpression" && Reflect.get(one, "computed") !== true)
        unread.add(child(one, "property") ?? one);
      else if (one.type === "Property" && Reflect.get(one, "shorthand") !== true)
        unread.add(child(one, "key") ?? one);
      else if (one.type === "AssignmentExpression") {
        const left = child(one, "left");
        const to = left === undefined ? [] : boundNames(left);
        const target = to.filter((bound) => name(bound) === variable);
        if (target.length === 0)
          continue;
        for (const bound of target)
          unread.add(bound);
        if (one.start < node.start || one.end > node.end)
          elsewhere = true;
      } else if (one.type === "Identifier" && one.start >= node.end && !unread.has(one) && name(one) === variable)
        read = true;
    }
    if (read && !elsewhere)
      return annotation;
  }
  return;
}
function recurses(fn, fnName) {
  if (fn === undefined || fnName === undefined)
    return false;
  for (const node of walk(fn)) {
    if (node.type !== "CallExpression")
      continue;
    if (name(child(node, "callee")) === fnName)
      return true;
    if (children(node, "arguments").some((argument) => name(argument) === fnName))
      return true;
  }
  return false;
}
var neverNames = (texts, subject) => texts.some((text) => subject === text || subject.startsWith(`${text}.`));
var readsSibling = (file, subject, arms) => {
  const object = baseOf(subject);
  return object !== undefined && arms.some((arm) => arm.body.some((branch) => readsOtherMember(file, branch, object, subject)));
};
var insteadOf = (file, subject, arms) => arms.every((arm) => yieldsValue(arm.body)) ? "table" : subject.endsWith("._tag") ? "valueTags" : readsSibling(file, subject, arms) ? "discriminators" : "when";

// packs/effect-ts/checks/src/rules/union-split/match.ts
var OPEN_END = /^Match\.(?:orElse|orElseAbsurd|option|result)$/;
function pattern(file, step) {
  const callee = child(step, "callee");
  const args = children(step, "arguments");
  const strings = (nodes) => nodes.flatMap((node) => fixedValue(file, node) ?? []);
  const keys = (node) => node === undefined ? [] : children(node, "properties").flatMap((property) => {
    const key = child(property, "key");
    return name(key) ?? literalString(key) ?? [];
  });
  if (callee?.type === "CallExpression") {
    const of = child(callee, "callee");
    const kind = of === undefined ? "" : textOf2(file, of);
    const field = literalString(children(callee, "arguments")[0]);
    if (field === undefined)
      return { literals: [] };
    if (kind === "Match.discriminator")
      return { literals: strings(args.slice(0, -1)), field };
    return kind === "Match.discriminators" ? { literals: keys(args[0]), field } : { literals: [] };
  }
  switch (callee === undefined ? "" : textOf2(file, callee)) {
    case "Match.when": {
      const [first] = args;
      if (first?.type !== "ObjectExpression")
        return { literals: strings(args.slice(0, 1)) };
      const [property] = children(first, "properties");
      const field = name(child(property ?? first, "key"));
      const value = strings(property === undefined ? [] : [child(property, "value") ?? property]);
      return field === undefined ? { literals: [] } : { literals: value, field };
    }
    case "Match.whenOr":
      return { literals: strings(args.slice(0, -1)) };
    case "Match.tag":
      return { literals: strings(args.slice(0, -1)), field: "_tag" };
    case "Match.tags":
      return { literals: keys(args[0]), field: "_tag" };
    default:
      return { literals: [] };
  }
}
var REFUSES = /^(?:assertNever|absurd)$/;
function orElseUses(file, steps, over, field) {
  const step = steps.find((one) => one.type === "CallExpression" && textOfCallee(file, one) === "Match.orElse");
  const [handler] = step === undefined ? [] : children(step, "arguments");
  if (handler === undefined)
    return {};
  if (FUNCTIONS4[handler.type] !== true)
    return REFUSES.test(name(child(handler, "property")) ?? name(handler) ?? "") ? "never" : {};
  const [param] = children(handler, "params");
  const body = child(handler, "body");
  if (param === undefined || body === undefined)
    return {};
  const object = { start: over.start, end: over.end };
  if (param.type === "ObjectPattern")
    return { reads: keysOf(param), object };
  const rest = name(param);
  if (rest === undefined)
    return {};
  const subject = field === undefined ? rest : `${rest}.${field}`;
  if (neverNames(refused(file, handler), subject))
    return "never";
  const around = step === undefined || child(handler, "returnType") !== undefined ? undefined : { start: step.start, end: step.end };
  return {
    ...restUses(file, [[body]], subject, handler, around),
    ...field === undefined ? {} : { object }
  };
}
function matchSplit(file, node) {
  const callee = child(node, "callee");
  if (callee?.type !== "MemberExpression" || name(child(callee, "property")) !== "pipe")
    return;
  const start = child(callee, "object");
  const opened = start === undefined ? undefined : child(start, "callee");
  if (start === undefined || opened === undefined)
    return;
  const by = textOf2(file, opened);
  const steps = children(node, "arguments");
  const open = steps.some((step) => OPEN_END.test(textOf2(file, step.type === "CallExpression" ? child(step, "callee") ?? step : step)));
  const over = by === "Match.value" ? children(start, "arguments")[0] : by === "Match.type" ? children(child(start, "typeArguments") ?? start, "params")[0] : undefined;
  if (!open || over === undefined)
    return;
  const found = steps.map((step) => pattern(file, step)).filter((one) => one.literals.length > 0);
  const literals = [...new Set(found.flatMap((one) => one.literals))];
  if (literals.length < 2)
    return;
  const field = found.find((one) => one.field !== undefined)?.field;
  const subject = field === undefined ? textOf2(file, over) : `${textOf2(file, over)}.${field}`;
  const rest = orElseUses(file, steps, over, field);
  return {
    line: lineOf(file.text, node.start),
    kind: "match",
    subject,
    literals,
    arms: found.length,
    remainder: "default",
    guard: rest === "never" ? "never" : namesLiterals(rest) ? "cases" : undefined,
    instead: field === "_tag" ? "valueTags" : field === undefined ? "when" : "discriminators",
    probe: {
      start: over.start,
      end: over.end,
      ...field === undefined ? {} : { property: field },
      ...rest === "never" ? {} : rest
    }
  };
}

// packs/effect-ts/checks/src/rules/union-split/splits.ts
function distinct(arms) {
  const literals = new Set;
  let fresh = 0;
  for (const arm of arms) {
    const before = literals.size;
    for (const literal of arm.literals)
      literals.add(literal);
    if (literals.size > before)
      fresh += 1;
  }
  return { literals: [...literals], arms: fresh };
}
function chainSplit(file, subject, arms, scope, around) {
  const [first] = arms;
  const found = distinct(arms);
  if (first === undefined || found.literals.length < 2)
    return;
  const rest = restUses(file, arms.at(-1)?.rest ?? [], subject, scope.fn, around);
  const guard = scope.fn !== undefined && neverNames(refused(file, scope.fn), subject) ? "never" : namesLiterals(rest) ? "cases" : judgesTwoFields(file, subject, arms) ? "two fields" : recurses(scope.fn, scope.name) ? "walker" : undefined;
  return {
    line: lineOf(file.text, first.node.start),
    kind: arms.every((arm) => arm.kind === first.kind) ? first.kind : "mixed",
    subject,
    ...found,
    remainder: arms.some((arm) => arm.remainder) ? "default" : "fallthrough",
    guard,
    instead: insteadOf(file, subject, arms),
    probe: { ...first.probe, ...rest }
  };
}
function switchSplit(file, node, scope, following, up) {
  const discriminant = child(node, "discriminant");
  if (discriminant === undefined)
    return;
  const subject = textOf2(file, unwrap3(discriminant));
  const probe = { start: discriminant.start, end: discriminant.end };
  const arms = [];
  let grouped = [];
  let remainder = false;
  for (const one of children(node, "cases")) {
    const test = child(one, "test");
    if (test === undefined)
      remainder = true;
    else {
      const value = fixedValue(file, unwrap3(test));
      if (value === undefined)
        return;
      grouped.push(value);
    }
    const then = children(one, "consequent");
    if (then.length === 0)
      continue;
    if (grouped.length > 0)
      arms.push({
        node,
        kind: "switch",
        literals: grouped,
        body: then,
        probe,
        remainder,
        rest: []
      });
    grouped = [];
  }
  const found = distinct(arms);
  if (found.literals.length < 2)
    return;
  const fallback = children(node, "cases").find((one) => child(one, "test") === undefined);
  const { fn } = scope;
  const plain = fn !== undefined && Reflect.get(fn, "generator") !== true;
  const last = plain && fallback === undefined && endsFunction(node, up);
  const kept = plain && (fallback === undefined ? last && declaredNarrow(fn) : returnsTheRest(file, fallback, subject, fn));
  const call = fn === undefined ? undefined : up.get(fn);
  const member = last ? memberOf(call) : undefined;
  const spanned = member === undefined ? fn : call;
  const ends = last && !kept ? {
    fn: { start: (spanned ?? fn).start, end: (spanned ?? fn).end },
    member,
    annotated: child(fn, "returnType") !== undefined,
    async: Reflect.get(fn, "async") === true,
    ...call?.type === "CallExpression" ? {
      call: { start: call.start, end: call.end },
      argument: children(call, "arguments").indexOf(fn),
      written: typedByHand(call, up)
    } : {}
  } : undefined;
  const assigned = plain && fallback === undefined ? assignedByEveryCase(node, arms.map((arm) => arm.body), fn) : undefined;
  const read = restUses(file, [fallback === undefined ? following : children(fallback, "consequent")], subject, fn, returnedTo(fn, up));
  const guard = fn !== undefined && neverNames(refused(file, fn), subject) ? "never" : namesLiterals(read) ? "cases" : kept ? "return type" : judgesTwoFields(file, subject, arms) ? "two fields" : remainder && recurses(scope.fn, scope.name) ? "walker" : undefined;
  return {
    line: lineOf(file.text, node.start),
    kind: "switch",
    subject,
    ...found,
    remainder: remainder ? "default" : "fallthrough",
    guard,
    instead: insteadOf(file, subject, arms),
    probe: {
      ...probe,
      ...objectOf(unwrap3(discriminant)),
      ...read,
      ...ends === undefined ? {} : { ends },
      ...assigned === undefined ? {} : { assigns: { start: assigned.start, end: assigned.end } }
    }
  };
}
function memberOf(above) {
  if (above?.type !== "MethodDefinition" && above?.type !== "Property")
    return;
  if (Reflect.get(above, "kind") === "get")
    return "getter";
  return above.type === "MethodDefinition" || Reflect.get(above, "method") === true ? "method" : undefined;
}
function returnedTo(fn, up) {
  if (fn === undefined || child(fn, "returnType") !== undefined)
    return;
  const call = up.get(fn);
  return call?.type === "CallExpression" && child(call, "typeArguments") === undefined ? { start: call.start, end: call.end } : undefined;
}
function lastStep(above, node) {
  if (above.type !== "CallExpression" || children(above, "arguments").at(-1) !== node)
    return false;
  const callee = child(above, "callee");
  const called = callee?.type === "MemberExpression" ? name(child(callee, "property")) : callee === undefined ? undefined : name(callee);
  return called === "pipe";
}
function typedByHand(call, up) {
  let above = up.get(call);
  for (let step = call;above !== undefined && lastStep(above, step); above = up.get(step))
    step = above;
  if (above?.type === "VariableDeclarator")
    return child(child(above, "id") ?? above, "typeAnnotation") !== undefined;
  if (above?.type === "ReturnStatement")
    while (above !== undefined && FUNCTIONS4[above.type] !== true)
      above = up.get(above);
  return above !== undefined && FUNCTIONS4[above.type] === true && child(above, "returnType") !== undefined;
}
function skipped(node) {
  const returns = child(node, "returnType");
  if (returns !== undefined && child(returns, "typeAnnotation")?.type === "TSTypePredicate")
    return true;
  const body = child(node, "body");
  const [first] = body?.type === "BlockStatement" ? children(body, "body") : [];
  const directive = first?.type === "ExpressionStatement" ? child(first, "expression") : undefined;
  return literalString(directive) === "main thread";
}
function declaredBy(node, outer) {
  const declarations = node.type === "BlockStatement" || node.type === "Program" ? children(node, "body") : node.type === "ForOfStatement" || node.type === "ForInStatement" ? [child(node, "left")] : node.type === "ForStatement" ? [child(node, "init")] : [];
  let names;
  const declare = (pattern) => {
    if (pattern === undefined)
      return;
    for (const one of boundNames(pattern)) {
      const declared = name(one);
      if (declared !== undefined)
        (names ??= new Map(outer)).set(declared, pattern.start);
    }
  };
  for (const one of declarations)
    if (one?.type === "VariableDeclaration")
      for (const declarator of children(one, "declarations"))
        declare(child(declarator, "id"));
  if (node.type === "CatchClause")
    declare(child(node, "param"));
  return names ?? outer;
}
function splitsOf(file) {
  const found = [];
  const up = new Map;
  const placed = new Map;
  const elseIfs = new Set;
  const asks = (node, subject) => {
    const test = node?.type === "IfStatement" ? child(node, "test") : undefined;
    if (test === undefined)
      return false;
    const asked = new Map;
    compared(file, test, asked);
    return asked.has(subject) && !exempted(file, test, subject);
  };
  const alone = (node, subject) => {
    if (node.type !== "IfStatement" || child(node, "alternate") !== undefined || elseIfs.has(node))
      return false;
    if (exits(child(node, "consequent")))
      return false;
    const where = placed.get(node);
    return where === undefined || !asks(where.list[where.at - 1], subject) && !asks(where.list[where.at + 1], subject);
  };
  const after = (node) => {
    const otherwise = child(node, "alternate");
    if (otherwise !== undefined)
      return otherwise.type === node.type ? [] : [otherwise];
    const where = placed.get(node);
    return where === undefined ? [] : where.list.slice(where.at + 1);
  };
  const visit = (node, scope, inJsx, declared, outer) => {
    const names = declaredBy(node, outer);
    const statements = node.type === "SwitchCase" ? children(node, "consequent") : node.type === "BlockStatement" || node.type === "Program" ? children(node, "body") : [];
    for (const [at, statement] of statements.entries())
      placed.set(statement, { list: statements, at });
    let inside = scope;
    if (FUNCTIONS4[node.type] === true) {
      if (skipped(node))
        return;
      inside = { arms: new Map, fn: node, name: name(child(node, "id")) ?? declared };
    } else if (node.type === "SwitchCase")
      inside = { ...scope, arms: new Map };
    const branch = (test, kind, then, remainder) => {
      if (test === undefined || then === undefined)
        return;
      const bySubject = new Map;
      compared(file, test, bySubject);
      for (const [subject, asked] of bySubject) {
        if (exempted(file, test, subject) || alone(node, subject))
          continue;
        const key = `${subject} ${names.get(/^[^.[(]*/.exec(subject)?.[0] ?? "") ?? ""}`;
        const [sign, mixed] = asked.signs;
        const arm = {
          node,
          kind,
          literals: [...asked.values],
          body: [then],
          test,
          probe: asked.probe,
          remainder,
          rest: mixed !== undefined ? [] : sign === false ? asked.both ? [[then], after(node)] : [[then]] : [after(node)]
        };
        const group = inside.arms.get(key);
        if (group === undefined)
          inside.arms.set(key, { subject, arms: [arm] });
        else
          group.arms.push(arm);
      }
    };
    if (node.type === "IfStatement") {
      const otherwise = child(node, "alternate");
      if (otherwise?.type === "IfStatement")
        elseIfs.add(otherwise);
      branch(child(node, "test"), "if", child(node, "consequent"), otherwise !== undefined && otherwise.type !== "IfStatement");
    } else if (node.type === "ConditionalExpression")
      branch(child(node, "test"), "ternary", child(node, "consequent"), child(node, "alternate")?.type !== "ConditionalExpression");
    else if (node.type === "LogicalExpression" && inJsx && Reflect.get(node, "operator") === "&&")
      branch(child(node, "left"), "and", child(node, "right"), false);
    else if (node.type === "SwitchStatement") {
      const one = switchSplit(file, node, inside, after(node), up);
      if (one !== undefined)
        found.push(one);
    } else if (node.type === "CallExpression") {
      const one = matchSplit(file, node);
      if (one !== undefined)
        found.push(one);
    }
    const jsx = node.type === "JSXExpressionContainer";
    const bound = node.type === "VariableDeclarator" ? name(child(node, "id")) : undefined;
    const holds = FUNCTIONS4[node.type] === true || WRAPS[node.type] === true || node.type === "CallExpression" || node.type === "VariableDeclarator" || node.type === "ReturnStatement" || node.type === "MethodDefinition" || node.type === "Property";
    for (const value of Object.values(node)) {
      for (const item of Array.isArray(value) ? value : [value])
        if (isNode(item)) {
          if (holds)
            up.set(item, node);
          visit(item, inside, jsx, bound, names);
        }
    }
    if (inside !== scope || node.type === "Program") {
      for (const { subject, arms } of inside.arms.values()) {
        const one = chainSplit(file, subject, arms, inside, returnedTo(inside.fn, up));
        if (one !== undefined)
          found.push(one);
      }
    }
  };
  visit(file.program, { arms: new Map, fn: undefined, name: undefined }, false, undefined, new Map);
  return found.sort((a, b) => a.line - b.line);
}
var isCandidate = (one) => one.literals.length >= 3 && one.arms >= 2 && one.guard === undefined;

// packs/effect-ts/checks/src/rules/union-split.ts
var ID8 = "unguarded-union-split";
var GUIDE = "effect-dev-guide reference/style.md STY-14";
var DEPENDENCY_FIELDS = ["dependencies", "devDependencies", "peerDependencies"];
function usesEffect2(root, path, cache) {
  const dir = posix17.dirname(path);
  const known = cache.get(dir);
  if (known !== undefined)
    return known;
  const manifest = join35(root, dir, "package.json");
  let uses = false;
  if (existsSync2(manifest)) {
    const parsed = Bun.JSONC.parse(readFileSync2(manifest, "utf8"));
    uses = DEPENDENCY_FIELDS.some((field) => {
      const deps = typeof parsed === "object" && parsed !== null ? Reflect.get(parsed, field) : undefined;
      return typeof deps === "object" && deps !== null && "effect" in deps;
    });
  } else if (dir !== ".")
    uses = usesEffect2(root, dir, cache);
  cache.set(dir, uses);
  return uses;
}
var judged5 = (sources, root, cache) => sources.filter((file) => !isTestPath(file.path) && !inScope(file.path, DEFAULT_GENERATED_EXEMPT) && usesEffect2(root, file.path, cache));
async function findingsOf(sources, root) {
  const cache = new Map;
  const candidates = judged5(sources, root, cache).flatMap(candidatesIn);
  if (candidates.length === 0)
    return { findings: [], unresolved: [] };
  const answers = await answersTo(root, candidates);
  const findings = candidates.flatMap((candidate) => {
    const { path, split } = candidate;
    const values = answers.get(candidate)?.values;
    if (values === undefined)
      return [];
    const named = split.literals.every((literal) => values.includes(literal));
    return [
      {
        path,
        split,
        missing: named ? values.filter((value) => !split.literals.includes(value)) : undefined
      }
    ];
  });
  return {
    findings,
    unresolved: candidates.filter((candidate) => answers.get(candidate)?.unresolved === true)
  };
}
var candidatesOf = new WeakMap;
function candidatesIn(file) {
  let known = candidatesOf.get(file);
  if (known === undefined)
    candidatesOf.set(file, known = splitsOf(file).filter(isCandidate).map((split) => ({ path: file.path, split })));
  return known;
}
var kept;
async function answersTo(root, candidates) {
  if (!treeHeld())
    kept = undefined;
  if (kept?.epoch !== treeTypeEpoch())
    kept = { epoch: treeTypeEpoch(), answers: new WeakMap };
  const { answers } = kept;
  const asked = candidates.filter((candidate) => !answers.has(candidate));
  if (asked.length === 0)
    return answers;
  const { values, unresolved } = await domainsOf(root, asked.map(({ path, split }) => ({ file: path, ...split.probe, named: split.literals })));
  const open = new Set(unresolved);
  for (const [index, candidate] of asked.entries())
    answers.set(candidate, { values: values[index], unresolved: open.has(index) });
  return answers;
}
var writeInstead = (split) => {
  const object = baseOf(split.subject) ?? split.subject;
  switch (split.instead) {
    case "table":
      return "a `{ \u2026 } satisfies Record<Union, Value>` table";
    case "valueTags":
      return `\`Match.valueTags(${object}, { \u2026 })\``;
    case "discriminators":
      return `\`Match.value(${object}).pipe(Match.discriminatorsExhaustive("${split.subject.slice(object.length + 1)}")({ \u2026 }))\``;
    case "when":
      return `\`Match.value(${split.subject}).pipe(Match.when(\u2026), \u2026, Match.exhaustive)\``;
  }
};
var message = ({ split, missing }) => {
  const unnamed = missing === undefined || missing.length === 0 ? "" : ` (no branch names ${missing.map((one) => `"${one}"`).join(", ")})`;
  return `\`${split.subject}\` is split over ${split.literals.length} cases and a new one may pass the type check${unnamed}: end it with \`default: ${split.subject} satisfies never; return <the value for unknown>;\` (the form for a server answer; where a value unknown here always remains, \`satisfies\` with the cases left, as literals and enum names), or write ${writeInstead(split)} for a value this repo made or a Schema checked; in code that runs per row, the table first (${GUIDE})`;
};
var unguardedUnionSplit = {
  info: {
    id: ID8,
    rules: ["STY-14"],
    summary: "\uB2EB\uD78C \uD569\uC9D1\uD569\uC744 \uC14B \uC774\uC0C1\uC73C\uB85C \uAC00\uB974\uB294\uB370 \uC0C8 \uACBD\uC6B0\uB97C \uD0C0\uC785\uC774 \uB9C9\uC9C0 \uC54A\uC74C"
  },
  run: async (sources, _config, root) => {
    const { findings, unresolved } = await findingsOf(sources, root);
    if (unresolved.length > 0)
      console.error([
        `pack-effect-ts ${ID8}: ${unresolved.length} compared value(s) have the type any because it did not resolve, or no type at all, and were not judged`,
        ...unresolved.map(({ path, split }) => `  ${path}:${split.line} ${split.subject}`)
      ].join(`
`));
    return findings.map((finding) => ({
      check: ID8,
      path: finding.path,
      line: finding.split.line,
      key: posix17.dirname(finding.path),
      message: message(finding)
    }));
  },
  examined: (_config, root, sources) => judged5(sources, root, new Map).length
};

// packs/effect-ts/checks/src/rules/branded-ids.ts
var ID9 = "branded-ids";
var ID_NAME_RE = /^(?:id|[a-z][A-Za-z0-9]*Id)$/;
var UNBRANDED_COMMENT = /\bunbranded-id:[ \t]+(?!\*\/)\S/;
var RAW_SCHEMA_PRIMITIVES = new Set([
  "String",
  "NonEmptyString",
  "Number",
  "Int",
  "Finite"
]);
var SCHEMA_WRAPPERS = new Set([
  "optional",
  "optionalKey",
  "optionalWith",
  "NullOr",
  "UndefinedOr",
  "NullishOr"
]);
var SCHEMA_OBJECT_BUILDERS = new Set([
  "Struct",
  "TaggedStruct",
  "Class",
  "TaggedClass",
  "ErrorClass",
  "TaggedErrorClass"
]);
function isAstNode2(value) {
  return value !== null && typeof value === "object" && typeof Reflect.get(value, "type") === "string";
}
function astArray(value) {
  return Array.isArray(value) ? value.filter(isAstNode2) : [];
}
function schemaAliases(file) {
  const aliases = new Set(["Schema"]);
  for (const stmt of children(file.program, "body")) {
    if (stmt.type !== "ImportDeclaration")
      continue;
    const source = staticString(child(stmt, "source"));
    if (source !== "effect" && source !== "effect/Schema")
      continue;
    for (const spec of children(stmt, "specifiers")) {
      const local = name(child(spec, "local"));
      if (local === undefined)
        continue;
      if (source === "effect/Schema") {
        if (spec.type === "ImportNamespaceSpecifier" || spec.type === "ImportDefaultSpecifier") {
          aliases.add(local);
        }
      } else if (spec.type === "ImportSpecifier") {
        const importedNode = child(spec, "imported");
        const imported = name(importedNode) ?? staticString(importedNode);
        if (imported === "Schema")
          aliases.add(local);
      }
    }
  }
  return aliases;
}
function hasReason(text, line) {
  const lines = text.split(`
`);
  for (let i = Math.max(0, line - 4);i < line; i++) {
    if (UNBRANDED_COMMENT.test(lines[i] ?? ""))
      return true;
  }
  return false;
}
function exprHasBrand(node) {
  for (const cur of walk(node)) {
    if (cur.type === "CallExpression") {
      const callee = child(cur, "callee");
      if (callee !== undefined && memberKey(callee) === "brand")
        return true;
    }
  }
  return false;
}
function rawPrimitiveSchema(node, aliases) {
  if (exprHasBrand(node))
    return;
  if (node.type === "MemberExpression") {
    const obj = child(node, "object");
    const objName = obj === undefined ? undefined : name(obj);
    const prop = memberKey(node);
    if (objName !== undefined && aliases.has(objName) && prop !== undefined && RAW_SCHEMA_PRIMITIVES.has(prop)) {
      return `${objName}.${prop}`;
    }
  }
  if (node.type === "CallExpression") {
    const callee = child(node, "callee");
    const args = astArray(Reflect.get(node, "arguments"));
    if (callee !== undefined && callee.type === "MemberExpression") {
      const prop = memberKey(callee);
      const obj = child(callee, "object");
      const objName = obj === undefined ? undefined : name(obj);
      if (prop === "pipe" && obj !== undefined) {
        return rawPrimitiveSchema(obj, aliases);
      }
      if (objName !== undefined && aliases.has(objName) && prop !== undefined && SCHEMA_WRAPPERS.has(prop)) {
        const first = args[0];
        return first === undefined ? undefined : rawPrimitiveSchema(first, aliases);
      }
    }
  }
  return;
}
function schemaObjectLiterals(call, aliases) {
  const callee = child(call, "callee");
  if (callee === undefined)
    return [];
  const args = astArray(Reflect.get(call, "arguments"));
  if (callee.type === "MemberExpression") {
    const obj = child(callee, "object");
    const objName = obj === undefined ? undefined : name(obj);
    const prop = memberKey(callee);
    if (objName !== undefined && aliases.has(objName) && prop !== undefined && SCHEMA_OBJECT_BUILDERS.has(prop)) {
      return args.filter((a) => a.type === "ObjectExpression");
    }
  }
  if (callee.type === "CallExpression") {
    const inner = child(callee, "callee");
    const innerTarget = inner?.type === "CallExpression" ? child(inner, "callee") : inner;
    if (innerTarget !== undefined && innerTarget.type === "MemberExpression") {
      const obj = child(innerTarget, "object");
      const objName = obj === undefined ? undefined : name(obj);
      const prop = memberKey(innerTarget);
      if (objName !== undefined && aliases.has(objName) && prop !== undefined && SCHEMA_OBJECT_BUILDERS.has(prop)) {
        return args.filter((a) => a.type === "ObjectExpression");
      }
    }
  }
  return [];
}
function isRawPrimitiveType(typeNode) {
  if (typeNode === undefined)
    return false;
  if (typeNode.type === "TSTypeAnnotation") {
    return isRawPrimitiveType(child(typeNode, "typeAnnotation"));
  }
  if (typeNode.type === "TSStringKeyword" || typeNode.type === "TSNumberKeyword")
    return true;
  if (typeNode.type === "TSUnionType") {
    const types = Reflect.get(typeNode, "types");
    if (!Array.isArray(types) || types.length === 0)
      return false;
    let sawPrim = false;
    for (const t of astArray(types)) {
      if (t.type === "TSStringKeyword" || t.type === "TSNumberKeyword") {
        sawPrim = true;
      } else if (t.type !== "TSUndefinedKeyword" && t.type !== "TSNullKeyword") {
        return false;
      }
    }
    return sawPrim;
  }
  return false;
}
function unbrandedIdParams(fnNode) {
  const paramsRaw = Reflect.get(fnNode, "params");
  if (!Array.isArray(paramsRaw))
    return [];
  const found = [];
  for (const rawParam of astArray(paramsRaw)) {
    let param = rawParam;
    if (param.type === "AssignmentPattern") {
      const left = child(param, "left");
      if (left === undefined)
        continue;
      param = left;
    }
    if (param.type === "TSParameterProperty") {
      const inner = child(param, "parameter");
      if (inner === undefined)
        continue;
      param = inner;
    }
    if (param.type !== "Identifier")
      continue;
    const paramName = name(param);
    if (paramName === undefined || !ID_NAME_RE.test(paramName))
      continue;
    const typeAnnotation = child(param, "typeAnnotation");
    if (isRawPrimitiveType(typeAnnotation))
      found.push(paramName);
  }
  return found;
}
var suggestedBrand = (fieldName) => fieldName === "id" ? "EntityId" : `${fieldName[0]?.toUpperCase() ?? ""}${fieldName.slice(1)}`;
var judged6 = (sources, config) => config.brandedIds === undefined ? [] : sources.filter((file) => !isTestPath(file.path));
var brandedIds = {
  info: {
    id: ID9,
    rules: ["SCH-6", "VAL-7"],
    summary: "id\xB7*Id \uC2A4\uD0A4\uB9C8 \uD544\uB4DC\uC5D0 Schema.brand\uAC00 \uC5C6\uAC70\uB098, \uD568\uC218\uAC00 \uC6D0\uC2DC string\xB7number id \uB9E4\uAC1C\uBCC0\uC218\uB97C \uB458 \uC774\uC0C1 \uBC1B\uC544 \uD638\uCD9C \uC21C\uC11C \uC2E4\uC218\uB97C \uCEF4\uD30C\uC77C\uB7EC\uAC00 \uB9C9\uC9C0 \uBABB\uD568"
  },
  run: (sources, config) => {
    const violations = [];
    for (const file of judged6(sources, config)) {
      const aliases = schemaAliases(file);
      for (const node of walk(file.program)) {
        if (node.type === "CallExpression") {
          for (const obj of schemaObjectLiterals(node, aliases)) {
            const props = Reflect.get(obj, "properties");
            if (!Array.isArray(props))
              continue;
            for (const p of astArray(props)) {
              if (p.type !== "Property")
                continue;
              const keyNode = child(p, "key");
              const valNode = child(p, "value");
              const key = keyNode === undefined ? undefined : name(keyNode) ?? staticString(keyNode);
              if (key === undefined || valNode === undefined || !ID_NAME_RE.test(key))
                continue;
              const raw = rawPrimitiveSchema(valNode, aliases);
              if (raw === undefined)
                continue;
              const line = lineOf(file.text, p.start);
              if (hasReason(file.text, line))
                continue;
              violations.push({
                check: ID9,
                path: file.path,
                line,
                message: `schema field "${key}" uses raw ${raw} without Schema.brand: define a branded ID schema (e.g. ${raw}.pipe(Schema.brand("${suggestedBrand(key)}"))) or explain with // unbranded-id: <reason>`
              });
            }
          }
        }
        if (node.type === "FunctionDeclaration" || node.type === "FunctionExpression" || node.type === "ArrowFunctionExpression") {
          const badParams = unbrandedIdParams(node);
          if (badParams.length >= 2) {
            const line = lineOf(file.text, node.start);
            if (hasReason(file.text, line))
              continue;
            violations.push({
              check: ID9,
              path: file.path,
              line,
              message: `function accepts ${badParams.length} unbranded primitive ID parameters (${badParams.join(", ")}): use distinct Schema.brand ID types so callers cannot swap arguments, or explain with // unbranded-id: <reason>`
            });
          }
        }
      }
    }
    return violations;
  },
  examined: (config, _root, sources) => judged6(sources, config).length,
  perFile: ownFile
};

// packs/effect-ts/checks/src/pack.ts
var RULES = [
  noAmbientTime,
  noEffectPromise,
  noSyncFsOutsideTry,
  noJsonParse,
  noInlineUi,
  effectFnPortMethods,
  noUncheckedCasts,
  unguardedUnionSplit,
  taggedErrorTags,
  runOnlyAtEntry,
  envOnlyAtEntry,
  noIsolatedAtomRegistry,
  noUseSyncExternalStore,
  noManualLiveFlag,
  maxFileLines,
  longFile,
  noSilentSwallow,
  silentDrop,
  loopDefect,
  repeatedElement,
  testGlobalLeft,
  sensitiveLog,
  brandedIds,
  languageServiceGate,
  packageRulesAsRoot,
  layerImports,
  importCycles,
  layerReach,
  requiredImports,
  scopeReadsNothing,
  ...UNTIL_NAMED.map(({ rule }) => rule),
  singleVersion,
  catalogGroups,
  preparePatch,
  patchTrustedDependencies,
  tsconfigBase,
  lintScope,
  ...INTERNAL_LINT_RULES,
  noDirectTsc,
  noParallelTypecheck,
  ciWorkflowRule,
  renovatePresetRule,
  testNamesRule,
  testReadsSourceRule,
  lockfileRule,
  toolchainPinnedRule
];
var CHECKS = [...RULES.map((rule) => rule.info), ...STACK_POLICY_CHECKS];
var blockedBy = (blocker, what) => blocker === undefined ? undefined : `${what}; blocked by ${blocker.text}`;
var folderFor = (file, config, root, fits) => {
  const folders = config.roots.filter((one) => statSync(join36(root, one), { throwIfNoEntry: false })?.isDirectory() === true).flatMap((one) => sourcePaths(root, one, config.exclude)).filter((source) => !isTestPath(source)).map((source) => posix18.dirname(source));
  return [...new Set(folders)].sort().find((folder) => fits(posix18.join(folder, file)));
};
var uncovered = (path, config) => inScope(path, config.scopes.portImplementations) ? undefined : "config.scopes.portImplementations covers no folder the check judges yet";
var importSeed = (specifier, scope, compiler) => ({
  folder: (file, path, config, root) => {
    const fits = (candidate) => inScope(candidate, scope(config)) && !isPlainBrowser(candidate, config) && !(compiler && refusedByCompiler(candidate)) && admitsImport(config.layers, candidate, specifier);
    return fits(path) ? undefined : folderFor(file, config, root, fits);
  },
  excuse: (path) => compiler && refusedByCompiler(path) ? "no folder of the scope is one the check judges: the compiler refuses the import in a src folder outside adapters, and the check leaves such a file to the type check" : undefined
});
var SEED_NEEDS = {
  workspaces: {
    excuse: (_path, _blockers, _config, root) => isWorkspace(manifests(root)) ? undefined : "the root package.json declares no `workspaces`, so the check reads nothing"
  },
  "entry-path": {
    excuse: (path, blockers, config) => inScope(path, config.scopes.entry) ? undefined : blockedBy(blockers.find((one) => one.check.endsWith("-only-at-entry") || one.check === "no-isolated-atom-registry"), "config.scopes.entry does not cover the file")
  },
  "same-unit": {
    excuse: (path, blockers, config) => inOneUnit(config.layers, path, posix18.join(posix18.dirname(path), "main.ts")) ? undefined : blockedBy(blockers.find((one) => one.check === "layer-imports"), "the layers do not put the file and main.ts beside it in one unit")
  },
  "port-folder": {
    folder: (file, path, config, root) => uncovered(path, config) === undefined ? undefined : folderFor(file, config, root, (candidate) => uncovered(candidate, config) === undefined),
    excuse: (path, _blockers, config) => uncovered(path, config)
  },
  "jose-import": importSeed("jose", (config) => config.scopes.backend, false),
  "node-fs-import": importSeed("node:fs/promises", (config) => config.scopes.portImplementations, true),
  "node-crypto-import": importSeed("node:crypto", (config) => config.scopes.portImplementations, true)
};
var TYPE_DEBT_LAST_DAY = "2027-01-31";
function loadFiles(root, config) {
  if (config.roots !== DEFAULT_ROOTS) {
    const missing = config.roots.filter((one) => !existsSync2(join36(root, one)));
    if (missing.length > 0) {
      throw new Unavailable("CONFIG_INVALID", `packs.effect-ts.config.roots: ${missing.map((one) => `\`${one}\``).join(", ")} is not there under ${root}: name the folders and files that hold the sources, or remove the entry`);
    }
  }
  const sources = loadSources(root, config.roots, config.exclude);
  const include = config.layerInclude ?? [];
  if (include.length === 0)
    return { sources, layerSources: sources };
  const cache = new Map(sources.map((file) => [file.path, file]));
  const known = new Set(cache.keys());
  const extra = loadMatchingSources(root, config.roots, include, config.layerExclude ?? [], cache).filter((file) => !known.has(file.path));
  return { sources, layerSources: [...sources, ...extra] };
}
var filesOf = (rule, files) => rule === layerImports ? files.layerSources : files.sources;
function ruleOf(id) {
  const rule = RULES.find((r) => r.info.id === id);
  if (rule === undefined)
    throw new Unavailable("INTERNAL", `unknown check ${id}`);
  return rule;
}
async function runChecks(ids, files, root, config, context) {
  requireReadableManifests(root, config.stackPolicy?.exclude ?? []);
  const today = context.today ?? isoToday();
  const hostRoot = context.hostRoot ?? root;
  const violations = [];
  for (const id of ids) {
    if (isStackPolicyCheck(id))
      continue;
    const rule = ruleOf(id);
    violations.push(...await runRule(rule, filesOf(rule, files), config, root, today, hostRoot));
  }
  const stackIds = ids.filter(isStackPolicyCheck);
  if (stackIds.length === 0)
    return { violations, analysed: 0 };
  const stack = runStackPolicyChecks(root, "effect-ts", config.stackPolicy, {
    checks: stackIds,
    today
  });
  return { ...stack, violations: [...violations, ...stack.violations] };
}
var offChecks = (config) => [
  ...config.layers.length === 0 ? ["layer-imports"] : [],
  ...(config.reach ?? []).length === 0 ? ["layer-reach"] : [],
  ...config.silentDrop === undefined ? ["silent-drop"] : [],
  ...config.sensitiveLog === undefined ? ["sensitive-log"] : [],
  ...config.brandedIds === undefined ? ["branded-ids"] : [],
  ...stdOffChecks(config)
];
function filesRead(files, root, config, measured, today) {
  const off = new Set(offChecks(config));
  return Object.fromEntries(CHECKS.map(({ id }) => {
    if (off.has(id))
      return [id, 0];
    const known = measured[id];
    if (known !== undefined)
      return [id, known];
    const rule = ruleOf(id);
    return [id, rule.examined(config, root, filesOf(rule, files), today)];
  }));
}
var definition = {
  packageJson: package_default,
  packageRoot: join36(import.meta.dir, ".."),
  skill: "effect-dev-guide",
  checks: CHECKS,
  configSchema: CONFIG_SCHEMA,
  nonBaselinableChecks: [
    "language-service-gate",
    "tsconfig-base",
    "prepare-patch",
    "patch-trusted-dependencies",
    "lockfile",
    "toolchain-pinned",
    "lint-scope",
    ...INTERNAL_LINT_NON_BASELINABLE,
    "no-unchecked-casts",
    "no-json-parse",
    "required-imports",
    "sensitive-log",
    "scope-reads-nothing"
  ],
  baselinableUntil: {
    "no-unchecked-casts": TYPE_DEBT_LAST_DAY,
    "no-json-parse": TYPE_DEBT_LAST_DAY
  },
  optInChecks: ["sensitive-log", "branded-ids"],
  negativeControls: EFFECT_NEGATIVE_CONTROLS,
  offChecks,
  seedsHoldTree: true,
  seedsTogether: ["unguarded-union-split"],
  seedNeeds: SEED_NEEDS,
  warningChecks: (config) => UNTIL_NAMED.filter(({ key }) => config[key] === undefined).map(({ rule }) => rule.info.id),
  runCheck: async (checkId, root, config, context) => {
    const today = context.today ?? isoToday();
    const ctx = context.today === today ? context : { ...context, today };
    const files = loadFiles(root, config);
    const result = await runChecks([checkId], files, root, config, ctx);
    if (isStackPolicyCheck(checkId))
      return result;
    const rule = ruleOf(checkId);
    return { ...result, analysed: rule.examined(config, root, filesOf(rule, files), today) };
  },
  run: async (root, config, context) => {
    const today = context.today ?? isoToday();
    const ctx = context.today === today ? context : { ...context, today };
    const problems = [...layerConfigProblems(config.layers)];
    const reachNames = new Set;
    for (const rule of config.reach ?? []) {
      if (reachNames.has(rule.name))
        problems.push(`duplicate reach rule name "${rule.name}"`);
      reachNames.add(rule.name);
    }
    problems.push(...requiredImportProblems(config.requiredImports ?? []));
    if (problems.length > 0)
      throw new Unavailable("CONFIG_INVALID", problems.join("; "));
    const files = loadFiles(root, config);
    const analysed = files.layerSources.length;
    if (config.minFiles !== undefined && analysed < config.minFiles) {
      throw new Unavailable("TOO_FEW_FILES", `pack-effect-ts examined ${analysed} file(s), below configured minFiles ${config.minFiles}: check roots, exclude, and layerInclude`);
    }
    const { only } = ctx;
    if (only !== undefined) {
      const alone = await runChecks([only], files, root, config, ctx);
      return {
        ...alone,
        violations: alone.violations.filter((one) => one.check === only),
        analysed,
        slack: lineSlack(config)
      };
    }
    const result = await runChecks(CHECKS.map((check) => check.id).filter((id) => id !== requiredImports.info.id), files, root, config, ctx);
    const required = judgeRequiredImports(files.sources, config, root);
    if (required.rows.length > 0)
      console.error(`pack-effect-ts required-imports: judged ${required.rows.length} row(s), ${required.rows.reduce((total, row) => total + row.units, 0)} unit(s) (${required.rows.map((row) => `${row.name} ${row.units}`).join(", ")})`);
    const read = filesRead(files, root, config, {
      ...result.analysedBy,
      [requiredImports.info.id]: required.rows.reduce((total, row) => total + row.files, 0)
    }, today);
    const skipped = {};
    const plainBrowserCount = files.sources.filter((file) => isPlainBrowser(file.path, config)).length;
    if (plainBrowserCount > 0) {
      console.error(`pack-effect-ts scopes.browser: skipped ${plainBrowserCount} file(s) for ${BROWSER_SKIPPED_RULES.length} rule(s) (${BROWSER_SKIPPED_RULES.join(", ")})`);
      skipped["browser"] = { files: plainBrowserCount, rules: [...BROWSER_SKIPPED_RULES] };
    }
    const browserEffectFiles = files.sources.filter((file) => isBrowserEffect(file.path, config));
    if (browserEffectFiles.length > 0) {
      let pureTsx = 0;
      let mainThread = 0;
      let mainThreadFn = 0;
      for (const file of browserEffectFiles) {
        if (isDeferredBrowserEffect(file.path, "numeric-duration", config, today))
          continue;
        const kind = numericDurationBrowserEffectDeclSkip(file, config);
        if (kind === "pure-tsx")
          pureTsx += 1;
        else if (kind === "main-thread")
          mainThread += 1;
        else if (kind === "main-thread-fn")
          mainThreadFn += 1;
      }
      const declSkipped = pureTsx + mainThread;
      if (declSkipped > 0 || mainThreadFn > 0) {
        console.error(`pack-effect-ts numeric-duration (scopes.browserEffect): skipped ${declSkipped} file(s) for declaration check (pure-tsx=${pureTsx}, main-thread=${mainThread}, main-thread-fn=${mainThreadFn}; timed calls still checked)`);
        skipped["numericDurationBrowserEffect"] = {
          files: declSkipped,
          pureTsx,
          mainThread,
          mainThreadFn
        };
      }
      const activeDefers = config.browserEffectDefer.filter((entry) => today <= entry.until).map((entry) => ({
        rule: entry.rule,
        until: entry.until,
        ticket: entry.ticket,
        files: browserEffectFiles.filter((file) => inScope(file.path, entry.paths)).length
      }));
      if (activeDefers.length > 0) {
        console.error(`pack-effect-ts browserEffectDefer: ${activeDefers.map((d) => `${d.rule} (${d.files} file(s), until ${d.until}, ${d.ticket})`).join(", ")}`);
        skipped["browserEffectDefer"] = activeDefers;
      }
    }
    const counts = UNTIL_NAMED.map(({ rule, key, looksAt }) => {
      const id = rule.info.id;
      const findings = result.violations.filter((one) => one.check === id).length;
      const looked = read[id] ?? 0;
      const offer = config[key] === undefined && looked > 0 ? `; warns until ${key}: {}` : "";
      return `${id} ${findings} (${looked} of ${analysed} files ${looksAt}${offer})`;
    });
    console.error(`pack-effect-ts habit checks: ${counts.join(", ")}`);
    return {
      ...result,
      violations: [...result.violations, ...required.violations],
      analysed,
      read,
      ...Object.keys(skipped).length > 0 ? { skipped } : {},
      slack: lineSlack(config),
      marked: Object.fromEntries(RULES.flatMap((rule) => rule.marked === undefined ? [] : [[rule.info.id, rule.marked(files.sources)]]))
    };
  }
};

// packs/effect-ts/checks/src/cli.ts
var NOT_CARRIED = [
  "two checks of an internal lint tool (its settings file and the sources it reads) are not in this build",
  "OBS-7: sensitive-log knows only general secret names: it misses names particular to one system, and refuses some names the internal build allows",
  "ENF-13: tsconfig-base compares the root tsconfig's compilerOptions and plugin block with the compiler base, not its `extends`",
  "ENF-16: vite-preset.js is carried beside the program but `check` does not load it: a repository gets its lint rules and its refusal of an unpatched tsrs only when its vite config imports a copy"
];
var argv = process.argv.slice(2);
if (argv[0] === "fix")
  process.exit(runFixCommand(argv.slice(1), package_default.version));
if (argv[0] === "check")
  for (const line of NOT_CARRIED)
    console.error(`pack-effect-ts public build, not carried: ${line}`);
process.exit(await runPack(definition, argv, { env: process.env }));
