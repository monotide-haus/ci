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
var ZodError = /* @__PURE__ */ $constructor("ZodError", initializer2);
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
import { readFileSync as readFileSync4, statSync } from "fs";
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
function versionFiles(check, pinned, files, label, readText) {
  return files.flatMap(({ file, pattern }) => {
    const text = readText(file);
    const version = (text === undefined ? null : new RegExp(pattern, "m").exec(text))?.[1];
    if (version === undefined)
      return [{ check, path: file, line: 0, message: `no toolchain version matches ${pattern}` }];
    if (version === pinned)
      return [];
    return [{ check, path: file, line: text === undefined ? 0 : lineMatching(text, new RegExp(pattern)), message: `names ${label} ${version}, the toolchain is ${pinned}` }];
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
// tools/kit/src/index.ts
var KIT_CONFIG_PROPERTIES = {
  baseline: string2().optional(),
  seed: SEED_CONFIG_SCHEMA.optional()
};

// packs/rust/checks/src/pack.ts
import { existsSync as existsSync9, readFileSync as readFileSync10 } from "fs";
import { dirname as dirname3, join as join16 } from "path";

// packs/rust/checks/package.json
var name = "pack-rust";
var version2 = "11.0.0";

// packs/rust/checks/src/config.ts
var DEFAULT_MAX_FILE_LINES = 1500;
var DEFAULT_MAX_FILE_LINES_EXEMPT = [
  "**/generated/**",
  "**/*.gen.rs",
  "**/tests/**",
  "**/tests.rs",
  "**/*_test.rs",
  "**/benches/**"
];
var nonEmptyStrings2 = () => array(string2().min(1));
var CONFIG_SCHEMA = strictObject({
  ...KIT_CONFIG_PROPERTIES,
  ...STD_CONFIG_PROPERTIES,
  sources: nonEmptyStrings2().default(["**/*.rs"]),
  exclude: nonEmptyStrings2().default(["target/**", "**/target/**", "**/node_modules/**"]),
  toolchainFiles: array(strictObject({
    file: string2(),
    pattern: string2()
  })).default([]),
  platform: strictObject({
    modules: nonEmptyStrings2().min(1),
    scope: nonEmptyStrings2().default(["**/*.rs"]),
    tests: nonEmptyStrings2().default(["**/tests/**", "**/benches/**"])
  }).optional(),
  clippy: nonEmptyStrings2().min(1).optional(),
  maxFileLines: createMaxFileLinesSchema(DEFAULT_MAX_FILE_LINES, DEFAULT_MAX_FILE_LINES_EXEMPT),
  layers: LAYERS_CONFIG_SCHEMA,
  singleVersion: strictObject({
    exempt: nonEmptyStrings2().default([])
  }).optional(),
  lockfile: strictObject({
    path: string2().min(1).default("Cargo.lock")
  }).optional(),
  stackPolicy: STACK_POLICY_CONFIG_SCHEMA
});

// packs/rust/checks/src/rules/code.ts
var Position = looseObject({ line: number2() });
var Matches = array(looseObject({ file: string2(), text: string2(), range: looseObject({ start: Position, end: Position }) }));
function scan(context, rule, paths) {
  if (paths.length === 0)
    return [];
  const result = Bun.spawnSync([context.astGrep, "scan", "--inline-rules", rule, "--json=compact", ...paths], {
    cwd: context.root,
    stdout: "pipe",
    stderr: "pipe"
  });
  if (result.exitCode !== 0 && result.stdout.length === 0)
    throw new Unavailable("TOOL_UNAVAILABLE", `ast-grep failed: ${result.stderr.toString().trim().split(`
`)[0] ?? ""}`);
  let parsed;
  try {
    parsed = Matches.parse(JSON.parse(result.stdout.toString()));
  } catch (error) {
    if (!(error instanceof SyntaxError || error instanceof ZodError))
      throw error;
    throw new Unavailable("TOOL_UNAVAILABLE", `ast-grep printed no JSON: ${result.stderr.toString().trim().split(`
`)[0] ?? ""}`);
  }
  return parsed.map((m) => ({ ...m, file: m.file.split("\\").join("/") }));
}
var CFG_TEST_ATTR_REGEX = "cfg\\s*\\(\\s*(?:test\\b|all\\s*\\(\\s*(?:(?:[^(),]|\\([^()]*\\))*,\\s*)*test\\b)";
var NOT_IN_TESTS = `
  not:
    inside:
      stopBy: end
      any:
        - kind: mod_item
          follows: { kind: attribute_item, regex: '${CFG_TEST_ATTR_REGEX}', stopBy: { not: { kind: attribute_item } } }
        - kind: function_item
          follows: { kind: attribute_item, regex: '^#\\[(tokio::)?test(\\(.*\\))?\\]$', stopBy: { not: { kind: attribute_item } } }`;
var LINT_LEVELS = `
id: lint-level-in-code
language: Rust
rule:
  any:
    - kind: inner_attribute_item
      regex: '^#!\\[\\s*(deny|forbid|warn)\\s*\\('
    - kind: attribute_item
      regex: '^#\\[\\s*(deny|forbid|warn)\\s*\\('
`;
var TEST_ITEMS = `
id: rust-test-items
language: Rust
rule:
  any:
    - kind: mod_item
      follows: { kind: attribute_item, regex: '${CFG_TEST_ATTR_REGEX}', stopBy: { not: { kind: attribute_item } } }
    - kind: function_item
      follows: { kind: attribute_item, regex: '^#\\[(tokio::)?test(\\(.*\\))?\\]$', stopBy: { not: { kind: attribute_item } } }
`;
function markPrecedingAttributes(lines, startLine, covered) {
  let depth = 0;
  let pending = [];
  for (let attr = startLine - 1;attr >= 0; attr--) {
    const trimmed = lines[attr]?.trim() ?? "";
    if (trimmed.length === 0)
      break;
    if (depth === 0) {
      if (trimmed.startsWith("#[")) {
        covered.add(attr);
        continue;
      }
      if (!trimmed.endsWith("]"))
        break;
    }
    pending.push(attr);
    for (const ch of trimmed) {
      if (ch === "]")
        depth += 1;
      else if (ch === "[")
        depth -= 1;
    }
    if (depth < 0)
      break;
    if (depth === 0) {
      if (!trimmed.startsWith("#["))
        break;
      for (const line of pending)
        covered.add(line);
      pending = [];
    }
  }
}
var maxFileLines = {
  info: { id: "max-file-lines", rowIsSize: true, rules: ["ARCH-2"], summary: "\uBE44\uD14C\uC2A4\uD2B8\xB7\uBE44\uC0DD\uC131 Rust \uC18C\uC2A4 \uD30C\uC77C\uC774 \uC124\uC815\uB41C \uC904 \uC218 \uC0C1\uD55C(\uAE30\uBCF8 1500\uC904)\uC744 \uB118\uAE40" },
  run: (context) => {
    const candidates = [];
    for (const path of context.sources) {
      const limit = resolveFileLineLimit(path, context.config.maxFileLines);
      if (limit === undefined)
        continue;
      const text = context.readText(path);
      if (text === undefined)
        continue;
      const totalLines = countPosixLines(text);
      if (totalLines > limit)
        candidates.push({ path, lines: text.split(`
`), totalLines, limit });
    }
    if (candidates.length === 0)
      return [];
    const byPath = new Map(candidates.map((c) => [c.path, c]));
    const testLinesByFile = new Map;
    for (const match of scan(context, TEST_ITEMS, candidates.map((c) => c.path))) {
      let covered = testLinesByFile.get(match.file);
      if (covered === undefined) {
        covered = new Set;
        testLinesByFile.set(match.file, covered);
      }
      const start = match.range.start.line;
      const end = match.range.end.line;
      for (let line = start;line <= end; line++)
        covered.add(line);
      const candidate = byPath.get(match.file);
      if (candidate !== undefined)
        markPrecedingAttributes(candidate.lines, start, covered);
    }
    return candidates.flatMap(({ path, totalLines, limit }) => {
      const testLines = testLinesByFile.get(path)?.size ?? 0;
      const productionLines = Math.max(0, totalLines - testLines);
      if (productionLines <= limit)
        return [];
      const detail = testLines > 0 ? `${productionLines} non-test lines (${totalLines} total)` : `${productionLines} lines`;
      return [
        {
          check: "max-file-lines",
          path,
          line: limit + 1,
          metric: productionLines,
          message: `${detail}: split the module by responsibility (limit ${limit})`
        }
      ];
    });
  }
};
var noLintLevelsInCode = {
  info: { id: "no-lint-levels-in-code", rules: ["LINT-2"], summary: "\uCF54\uB4DC\uC5D0 \uC801\uC740 #![deny]\xB7#[warn] \uAC19\uC740 lint \uC218\uC900" },
  run: (context) => scan(context, LINT_LEVELS, context.sources).map((match) => ({
    check: "no-lint-levels-in-code",
    path: match.file,
    line: match.range.start.line + 1,
    message: `${match.text.split(`
`)[0] ?? ""}: lint levels live in [workspace.lints]; a local exception is #[expect(lint, reason = "\u2026")]`
  }))
};
var OS_CODE = `
id: os-code
language: Rust
rule:
  any:
    - kind: scoped_identifier
      regex: '^(::)?std::os::(unix|windows)\\b'
      not: { inside: { kind: scoped_identifier } }
    - kind: scoped_use_list
      regex: '^(::)?std::os::(unix|windows)\\b'
    - kind: scoped_identifier
      regex: '^(::)?libc::'
      not: { inside: { kind: scoped_identifier } }
    # a local shell: Command::new("sh"), ("bash"), ("cmd"), ...
    - kind: call_expression
      all:
        - has: { field: function, regex: '(^|::)Command::new$' }
        - has: { field: arguments, regex: '^\\(\\s*"(sh|bash|zsh|/bin/sh|/bin/bash|cmd|cmd\\.exe|powershell|pwsh)"' }
    # the home directory read by hand: env::var("HOME"), var_os("USERPROFILE")
    - kind: call_expression
      all:
        - has: { field: function, regex: '(^|::)var(_os)?$' }
        - has: { field: arguments, regex: '^\\(\\s*"(HOME|USERPROFILE)"' }
${NOT_IN_TESTS}
`;
var osCodeInPlatformModule = {
  info: { id: "os-code-in-platform-module", rules: ["PLAT-1"], summary: "\uD50C\uB7AB\uD3FC \uBAA8\uB4C8 \uBC16\uC758 std::os\xB7libc\xB7sh -c\xB7$HOME" },
  run: (context) => {
    const platform = context.config.platform;
    if (platform === undefined)
      return [];
    const modules = platform.modules;
    const matches = (path, globs) => globs.some((glob) => new Bun.Glob(glob).match(path));
    const outside = context.sources.filter((path) => matches(path, platform.scope) && !matches(path, modules) && !matches(path, platform.tests));
    return scan(context, OS_CODE, outside).map((match) => ({
      check: "os-code-in-platform-module",
      path: match.file,
      line: match.range.start.line + 1,
      message: `${match.text} is OS-specific: it belongs in the platform module (${modules.join(", ")})`
    }));
  }
};
var isDiagnostic = (value) => typeof value === "object" && value !== null && typeof Reflect.get(value, "level") === "string" && typeof Reflect.get(value, "message") === "string" && Array.isArray(Reflect.get(value, "spans"));
var CompilerMessage = looseObject({ reason: literal("compiler-message"), message: unknown().optional() });
var diagnosticOf = (line) => {
  try {
    const read = CompilerMessage.safeParse(JSON.parse(line));
    return read.success && isDiagnostic(read.data.message) ? read.data.message : undefined;
  } catch (error) {
    if (!(error instanceof SyntaxError))
      throw error;
    return;
  }
};
var withJson = (argv) => {
  const split = argv.indexOf("--");
  return split === -1 ? [...argv, "--message-format=json"] : [...argv.slice(0, split), "--message-format=json", ...argv.slice(split)];
};
var clippyClean = {
  info: { id: "clippy-clean", rules: ["LINT-4"], summary: "\uB808\uD3EC\uC758 clippy \uAC8C\uC774\uD2B8(-D warnings)\uAC00 \uB0B4\uB294 \uC9C4\uB2E8" },
  run: (context) => {
    const argv = context.config.clippy;
    if (argv === undefined)
      return [];
    const [program, ...args] = withJson(argv);
    if (program === undefined)
      return [];
    let result;
    try {
      result = Bun.spawnSync([program, ...args], { cwd: context.root, stdout: "pipe", stderr: "pipe" });
    } catch (error) {
      throw new Unavailable("TOOL_UNAVAILABLE", `config.clippy ${argv.join(" ")} cannot be started: ${String(error)}`);
    }
    const seen = new Set;
    const found = result.stdout.toString().split(`
`).flatMap((line) => {
      const diagnostic = diagnosticOf(line);
      if (diagnostic === undefined || diagnostic.level !== "error" && diagnostic.level !== "warning")
        return [];
      if (diagnostic.message.startsWith("aborting due to") || /^\d+ warnings? emitted/.test(diagnostic.message))
        return [];
      const span = diagnostic.spans.find((s) => s.is_primary) ?? diagnostic.spans[0];
      const code = diagnostic.code?.code;
      const violation = {
        check: "clippy-clean",
        path: span?.file_name.split("\\").join("/") ?? "Cargo.toml",
        line: span?.line_start ?? 0,
        message: code === undefined ? diagnostic.message : `${code}: ${diagnostic.message}`
      };
      const key = `${violation.path}:${violation.line}:${violation.message}`;
      if (seen.has(key))
        return [];
      seen.add(key);
      return [violation];
    });
    if (result.exitCode !== 0 && found.length === 0)
      throw new Unavailable("TOOL_UNAVAILABLE", `${argv.join(" ")} exited ${result.exitCode ?? "on a signal"} with no diagnostic: ${result.stderr.toString().trim().split(`
`).at(-1) ?? ""}`);
    return found;
  }
};

// packs/rust/checks/src/workspace.ts
import { existsSync as existsSync7, readFileSync as readFileSync8 } from "fs";
import { dirname as dirname2, join as join14 } from "path";
var isTable = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var table = (value, key) => {
  const inner = isTable(value) ? value[key] : undefined;
  return isTable(inner) ? inner : {};
};
function readToml(root, path) {
  const full = join14(root, path);
  if (!existsSync7(full))
    return;
  const text = readFileSync8(full, "utf8");
  try {
    const data = Bun.TOML.parse(text);
    if (!isTable(data))
      throw new Error("not a table");
    return { path, text, data };
  } catch (error) {
    throw new Unavailable("TOML_INVALID", `${path} is not TOML: ${String(error)}`);
  }
}
var isReason = (text) => text.replace(/[-:\s]/g, "") !== "";
var tableDecisions = (text) => text.split(`
`).flatMap((line) => {
  if (!line.trim().startsWith("|"))
    return [];
  const [first = "", ...rest] = cells(line);
  return rest.some(isReason) ? [first.replaceAll("`", "").trim()] : [];
});
function dataDecisions(text, path) {
  let data;
  try {
    data = Bun.YAML.parse(text);
  } catch (error) {
    throw new Unavailable("DECISIONS_INVALID", `${path} is not JSON: ${String(error)}`);
  }
  const rows = isTable(data) ? data["lints"] : undefined;
  if (!Array.isArray(rows))
    throw new Unavailable("DECISIONS_INVALID", `${path} has no \`lints\` list of { id, reason }`);
  return rows.flatMap((row, at) => {
    if (!isTable(row) || typeof row["id"] !== "string" || typeof row["reason"] !== "string")
      throw new Unavailable("DECISIONS_INVALID", `${path} lints[${at}] is not { "id": "<lint>", "reason": "<why>" }`);
    return isReason(row["reason"]) ? [row["id"]] : [];
  });
}
function readDecisions(root, path) {
  if (path === undefined)
    return new Set;
  const full = join14(root, path);
  if (!existsSync7(full))
    throw new Unavailable("DECISIONS_MISSING", `packs.rust.decisions names ${path}, which does not exist`);
  const text = readFileSync8(full, "utf8");
  return new Set(path.endsWith(".json") ? dataDecisions(text, path) : tableDecisions(text));
}
function readWorkspace(root, decisionsPath) {
  const manifest = readToml(root, "Cargo.toml");
  if (manifest === undefined)
    throw new Unavailable("NOT_A_CARGO_WORKSPACE", `${root} has no Cargo.toml`);
  const workspace = table(manifest.data, "workspace");
  const patterns = Array.isArray(workspace["members"]) ? workspace["members"].filter((m) => typeof m === "string") : [];
  const excluded = Array.isArray(workspace["exclude"]) ? workspace["exclude"].filter((m) => typeof m === "string") : [];
  const dirs = new Set;
  for (const pattern of patterns)
    for (const path of new Bun.Glob(`${pattern.replace(/\/+$/, "")}/Cargo.toml`).scanSync({ cwd: root, onlyFiles: true })) {
      const dir = dirname2(path).split("\\").join("/");
      if (!excluded.some((ex) => new Bun.Glob(ex).match(dir)))
        dirs.add(dir);
    }
  const members = [...dirs].sort().flatMap((dir) => readToml(root, `${dir}/Cargo.toml`) ?? []);
  if (isTable(manifest.data["package"]))
    members.unshift(manifest);
  return { root: manifest, members, decided: readDecisions(root, decisionsPath), decisionsPath };
}
function rustSources(root, config) {
  const out = new Set;
  for (const pattern of config.sources)
    for (const path of new Bun.Glob(pattern).scanSync({ cwd: root, onlyFiles: true })) {
      const normal = path.split("\\").join("/");
      if (normal.endsWith(".rs") && !config.exclude.some((ex) => new Bun.Glob(ex).match(normal)))
        out.add(normal);
    }
  return [...out].sort();
}

// packs/rust/checks/src/rules/config.ts
var LEVELS = { allow: 0, expect: 0, warn: 1, deny: 2, forbid: 3 };
var levelOf = (entry) => {
  if (typeof entry === "string")
    return entry;
  return isTable(entry) && typeof entry["level"] === "string" ? entry["level"] : undefined;
};
var lintEntries = (lints) => new Map(Object.entries(lints).flatMap(([tool, entries]) => isTable(entries) ? Object.entries(entries).flatMap(([name, entry]) => {
  const level = levelOf(entry);
  return level === undefined ? [] : [[`${tool}::${name}`, level]];
}) : []));
var decided = (workspace, qualified) => workspace.decided.has(qualified) || workspace.decided.has(qualified.split("::").at(-1) ?? qualified);
var guideFile = (skillDir, path) => {
  const file = readToml(skillDir, path);
  if (file === undefined)
    throw new Unavailable("GUIDE_FILE_MISSING", `the pinned guide has no ${path}: the floor cannot be read`);
  return file;
};
var notePhrase = (workspace) => workspace.decisionsPath === undefined ? "a decisions note (packs.rust.decisions)" : workspace.decisionsPath;
var workspaceLintsFloor = {
  info: { id: "workspace-lints-floor", rules: ["LINT-1"], summary: "\uAC00\uC774\uB4DC \uCD9C\uBC1C\uC810\uBCF4\uB2E4 \uC57D\uD55C workspace lint, \uC774\uC720 \uC5C6\uB294 \uB808\uD3EC \uC804\uCCB4 allow, lint\uB97C \uC0C1\uC18D\uD558\uC9C0 \uC54A\uB294 crate" },
  run: ({ workspace, skillDir }) => {
    const out = [];
    const at = (pattern, message) => out.push({ check: "workspace-lints-floor", path: workspace.root.path, line: lineMatching(workspace.root.text, pattern), message });
    const guide = guideFile(skillDir, "reference/workspace-lints.toml");
    const floor = lintEntries(table(table(guide.data, "workspace"), "lints"));
    const lints = table(table(workspace.root.data, "workspace"), "lints");
    if (Object.keys(lints).length === 0)
      at(/^\[workspace\]/, "no [workspace.lints]: lint levels are declared once at the workspace root");
    const repo = lintEntries(lints);
    for (const [name, wanted] of floor) {
      const want = LEVELS[wanted] ?? 0;
      if (want === 0)
        continue;
      const have = LEVELS[repo.get(name) ?? ""] ?? -1;
      if (have >= want || decided(workspace, name))
        continue;
      at(new RegExp(`^\\[workspace\\.lints\\.${escape(name.split("::")[0] ?? "")}\\]`), `${name} is ${wanted} in the guide's starting block (reference/workspace-lints.toml)${have === -1 ? " and absent here" : ` and ${repo.get(name)} here`}: set it, or record the decision in ${notePhrase(workspace)}`);
    }
    for (const [name, level] of repo)
      if ((LEVELS[level] ?? 0) === 0 && !decided(workspace, name))
        at(new RegExp(`^${escape(name.split("::").at(-1) ?? "")}\\s*=`), `${name} is allowed repo-wide with no reason: record why in ${notePhrase(workspace)}`);
    for (const member of workspace.members) {
      const inherits = table(member.data, "lints")["workspace"] === true;
      if (!inherits)
        out.push({ check: "workspace-lints-floor", path: member.path, line: lineMatching(member.text, /^\[package\]/), message: "the crate does not inherit the workspace lints: add `[lints] workspace = true`" });
    }
    return out;
  }
};
var TEST_ALLOWANCES = {
  "allow-unwrap-in-tests": "clippy::unwrap_used",
  "allow-expect-in-tests": "clippy::expect_used",
  "allow-panic-in-tests": "clippy::panic",
  "allow-print-in-tests": "clippy::print_stdout"
};
var disallowedPaths = (value) => Array.isArray(value) ? value.flatMap((entry) => typeof entry === "string" ? [entry] : isTable(entry) && typeof entry["path"] === "string" ? [entry["path"]] : []) : [];
var clippyConfigFloor = {
  info: { id: "clippy-config-floor", rules: ["LINT-3", "SIDE-1"], summary: "\uAC00\uC774\uB4DC\uC758 clippy.toml \uD56D\uBAA9(for_each \uAE08\uC9C0, \uCF20 lint\uC758 \uD14C\uC2A4\uD2B8 \uD5C8\uC6A9)\uC774 \uBE60\uC9C4 clippy.toml" },
  run: ({ root, workspace, skillDir, config }) => {
    const guide = guideFile(skillDir, "reference/clippy.toml").data;
    const enabled = lintEntries(table(table(workspace.root.data, "workspace"), "lints"));
    const wantedPaths = disallowedPaths(guide["disallowed-methods"]);
    const configs = [...new Bun.Glob("**/{clippy.toml,.clippy.toml}").scanSync({ cwd: root, onlyFiles: true, dot: true })].map((path) => path.split("\\").join("/")).filter((path) => !config.exclude.some((ex) => new Bun.Glob(ex).match(path))).sort();
    if (configs.length === 0)
      return [{ check: "clippy-config-floor", path: "clippy.toml", line: 0, message: "no clippy.toml: start from the guide's reference/clippy.toml" }];
    return configs.flatMap((path) => {
      const file = readToml(root, path);
      if (file === undefined)
        return [];
      const out = [];
      const have = disallowedPaths(file.data["disallowed-methods"]);
      for (const wanted of wantedPaths)
        if (!have.includes(wanted))
          out.push({ check: "clippy-config-floor", path, line: lineMatching(file.text, /^disallowed-methods/), message: `disallowed-methods lacks ${wanted} (clippy reads only the nearest clippy.toml: a crate-level file repeats every entry)` });
      for (const [key, lint] of Object.entries(TEST_ALLOWANCES))
        if (guide[key] === true && (LEVELS[enabled.get(lint) ?? ""] ?? 0) > 0 && file.data[key] !== true)
          out.push({ check: "clippy-config-floor", path, line: 0, message: `${lint} is enabled, so ${key} = true (tests may ${key.split("-")[1]})` });
      return out;
    });
  }
};
var denyConfigFloor = {
  info: { id: "deny-config-floor", rules: ["DEP-1"], summary: "advisories\xB7licenses\xB7sources\xB7bans \uCD5C\uC18C \uC124\uC815\uC774 \uBE60\uC9C4 deny.toml" },
  run: ({ root }) => {
    const file = readToml(root, "deny.toml");
    if (file === undefined)
      return [{ check: "deny-config-floor", path: "deny.toml", line: 0, message: "no deny.toml: start from the guide's reference/deny.toml" }];
    const out = [];
    const bad = (section, message) => out.push({ check: "deny-config-floor", path: file.path, line: lineMatching(file.text, new RegExp(`^\\[${escape(section)}\\]`)), message });
    const advisories = file.data["advisories"];
    if (!isTable(advisories))
      bad("advisories", "no [advisories]: RustSec advisories must fail the check");
    else if (Array.isArray(advisories["ignore"])) {
      for (const entry of advisories["ignore"])
        if (!isTable(entry) || typeof entry["id"] !== "string" || typeof entry["reason"] !== "string")
          bad("advisories", `ignored advisory ${JSON.stringify(entry)} needs { id, reason }`);
    }
    if (!Array.isArray(table(file.data, "licenses")["allow"]))
      bad("licenses", "[licenses] has no allow list");
    const sources = table(file.data, "sources");
    for (const key of ["unknown-registry", "unknown-git"])
      if (sources[key] !== "deny")
        bad("sources", `[sources] ${key} must be "deny"`);
    if (table(file.data, "bans")["wildcards"] !== "deny")
      bad("bans", '[bans] wildcards must be "deny"');
    return out;
  }
};
var EXACT = /^[0-9]+\.[0-9]+\.[0-9]+$/;
var toolchainPinned = {
  info: { id: "toolchain-pinned", rules: ["LINT-5"], summary: "\uC815\uD655\uD55C \uBC84\uC804\uC774 \uC544\uB2C8\uAC70\uB098 \uC11C\uB85C \uB2E4\uB978 rust-toolchain.toml\xB7rust-version\xB7\uC774\uBBF8\uC9C0 \uBC84\uC804" },
  run: ({ root, workspace, config, readText }) => {
    const out = [];
    const toolchain = readToml(root, "rust-toolchain.toml");
    const channel = table(toolchain?.data, "toolchain")["channel"];
    if (toolchain === undefined)
      return [{ check: "toolchain-pinned", path: "rust-toolchain.toml", line: 0, message: "no rust-toolchain.toml: pin the one toolchain" }];
    if (typeof channel !== "string" || !EXACT.test(channel)) {
      out.push({ check: "toolchain-pinned", path: toolchain.path, line: lineMatching(toolchain.text, /^channel/), message: `channel ${JSON.stringify(channel)} is not an exact release (1.99.1)` });
      return out;
    }
    const rustVersion = table(table(workspace.root.data, "workspace"), "package")["rust-version"] ?? table(workspace.root.data, "package")["rust-version"];
    if (typeof rustVersion !== "string")
      out.push({ check: "toolchain-pinned", path: workspace.root.path, line: 0, message: `no rust-version: set it to ${channel}` });
    else if (channel !== rustVersion && !channel.startsWith(`${rustVersion}.`))
      out.push({ check: "toolchain-pinned", path: workspace.root.path, line: lineMatching(workspace.root.text, /^rust-version/), message: `rust-version ${rustVersion} differs from the toolchain ${channel}` });
    out.push(...versionFiles("toolchain-pinned", channel, config.toolchainFiles, "Rust", readText));
    return out;
  }
};

// packs/rust/checks/src/rules/graph.ts
import { posix as posix4 } from "path";
var isDependency = (value) => typeof value === "object" && value !== null && typeof Reflect.get(value, "name") === "string" && (Reflect.get(value, "kind") === null || typeof Reflect.get(value, "kind") === "string");
var isPackage = (value) => typeof value === "object" && value !== null && typeof Reflect.get(value, "name") === "string" && typeof Reflect.get(value, "manifest_path") === "string" && Array.isArray(Reflect.get(value, "dependencies")) && Reflect.get(value, "dependencies").every(isDependency);
var CargoMetadata = looseObject({ workspace_root: string2(), packages: array(unknown()) });
function parseMetadata(text) {
  let read;
  try {
    read = CargoMetadata.safeParse(JSON.parse(text));
  } catch (error) {
    if (!(error instanceof SyntaxError))
      throw error;
    throw new Unavailable("TOOL_UNAVAILABLE", "cargo metadata printed no JSON");
  }
  const packages = read.data?.packages;
  if (!read.success || !packages?.every(isPackage))
    throw new Unavailable("TOOL_UNAVAILABLE", "cargo metadata printed JSON without workspace_root and packages");
  return { workspace_root: read.data.workspace_root, packages };
}
function cargoMetadata(root) {
  let result;
  try {
    result = Bun.spawnSync(["cargo", "metadata", "--format-version", "1", "--locked", "--no-deps"], { cwd: root, stdout: "pipe", stderr: "pipe" });
  } catch (error) {
    throw new Unavailable("TOOL_UNAVAILABLE", `layer-imports needs cargo (cargo metadata --locked --no-deps) and cannot start it: ${String(error)}`);
  }
  if (result.exitCode !== 0)
    throw new Unavailable("TOOL_UNAVAILABLE", `cargo metadata exited ${result.exitCode ?? "on a signal"}: ${result.stderr.toString().trim().split(`
`).at(-1) ?? ""}`);
  return parseMetadata(result.stdout.toString());
}
var layerOf = (layers, dir) => layers.find((layer) => layer.paths.some((glob) => new Bun.Glob(glob).match(dir)));
function layerViolations(metadata, layers, readText) {
  const check = "layer-imports";
  const root = metadata.workspace_root;
  const dirOf = (absolute) => posix4.relative(root, absolute) || ".";
  const members = new Map(metadata.packages.map((pkg) => [dirOf(posix4.dirname(pkg.manifest_path)), pkg]));
  const violations = [];
  let analysed = 0;
  for (const [dir, pkg] of members) {
    const own = layerOf(layers, dir);
    const path = posix4.join(dir, "Cargo.toml");
    const text = readText(path) ?? "";
    if (own === undefined) {
      violations.push({ check, path, line: lineMatching(text, /^\[package\]/), message: `crate ${pkg.name} (${dir}) belongs to no layer: add it to a layer's paths in .agent-packs.yaml (layers/declared-in-config)` });
      continue;
    }
    analysed++;
    if (own.empty) {
      violations.push({ check, path, line: lineMatching(text, /^\[package\]/), message: `crate ${pkg.name} is in layer ${own.name}, which holds no crate: move it out of ${own.paths.join(", ")}, or take it out of that layer in .agent-packs.yaml` });
      continue;
    }
    const seen = new Set;
    for (const dep of pkg.dependencies) {
      if (dep.kind === "dev" || seen.has(dep.name))
        continue;
      seen.add(dep.name);
      const at = { check, path, line: lineMatching(text, new RegExp(`(^|[\\s.\\[])${escape(dep.name)}(\\s*=|\\s*\\.|\\])`)) };
      const target = dep.path === undefined ? undefined : members.get(dirOf(dep.path));
      if (target !== undefined && dep.path !== undefined) {
        const other = layerOf(layers, dirOf(dep.path));
        if (other === undefined || own.mayImport.includes(other.name))
          continue;
        if (other.name === own.name) {
          if (own.isolated)
            violations.push({ ...at, message: `${own.name} is isolated: crate ${pkg.name} depends on ${dep.name}, another crate of ${own.name}; crates of ${own.name} may not depend on each other; fix the dependency in ${path} or the layers in .agent-packs.yaml` });
          continue;
        }
        const allowed = own.mayImport.length === 0 ? "no other layer" : own.mayImport.join(", ");
        violations.push({ ...at, message: `${own.name} depends on ${dep.name} (${other.name}): ${own.name} may depend on ${allowed}; fix the dependency in ${path} or the layers in .agent-packs.yaml` });
        continue;
      }
      if (own.externals.allow !== undefined && !own.externals.allow.some((glob) => new Bun.Glob(glob).match(dep.name)))
        violations.push({ ...at, message: `${own.name} depends on ${dep.name}: ${own.name} may depend only on ${own.externals.allow.join(", ") || "no crates"} from outside; remove it from ${path}` });
      else if (own.externals.deny.some((glob) => new Bun.Glob(glob).match(dep.name)))
        violations.push({ ...at, message: `${own.name} depends on ${dep.name}: ${own.name} reaches outside only through ports; remove it from ${path}` });
    }
  }
  if (analysed === 0)
    violations.push({ check, path: "Cargo.toml", line: 0, message: "no workspace member crate matches any layer's paths: the layer check analysed 0 crates (layers/zero-analyzed-fails); fix `layers[].paths` in .agent-packs.yaml" });
  return { violations, analysed };
}
var layerImports = {
  info: { id: "layer-imports", rules: ["ARCH-1"], summary: "\uB808\uC774\uC5B4\uAC00 \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC740 \uB808\uC774\uC5B4\xB7\uC678\uBD80 \uD06C\uB808\uC774\uD2B8 \uC758\uC874, isolated \uACC4\uCE35\uC758 \uD06C\uB808\uC774\uD2B8\uB07C\uB9AC \uC758\uC874, \uC5B4\uB290 \uACC4\uCE35\uC5D0\uB3C4 \uC5C6\uB294 \uD06C\uB808\uC774\uD2B8, \uBD84\uC11D\uD55C \uD06C\uB808\uC774\uD2B8 0\uAC1C (layers/declared-in-config, layers/zero-analyzed-fails)" },
  run: ({ root, config, readText }) => {
    if (config.layers.length === 0)
      return [];
    const problems = layerConfigProblems(config.layers);
    if (problems.length > 0)
      throw new Unavailable("CONFIG_INVALID", problems.join("; "));
    return layerViolations(cargoMetadata(root), config.layers, readText).violations;
  }
};

// packs/rust/checks/src/rules/manifests.ts
import { existsSync as existsSync8, readFileSync as readFileSync9 } from "fs";
import { join as join15, posix as posix5 } from "path";
var SECTIONS = ["dependencies", "dev-dependencies", "build-dependencies"];
var dependencyTables = (data) => [
  ...SECTIONS.map((section) => ({ section, entries: table(data, section) })),
  ...Object.entries(table(data, "target")).flatMap(([cfg, value]) => SECTIONS.map((section) => ({ section: `target.${cfg}.${section}`, entries: table(value, section) })))
];
var dirOf = (file) => posix5.dirname(file.path);
var singleVersion = {
  info: { id: "single-version", rules: ["DEP-4"], summary: "workspace.dependencies \uBC16\uC5D0 \uBC84\uC804\uC744 \uC801\uC740 \uBA64\uBC84 \uC758\uC874 (dependencies/single-version-source)" },
  run: ({ config, workspace }) => {
    if (config.singleVersion === undefined)
      return [];
    if (!isTable(workspace.root.data["workspace"]))
      return [];
    const exempt = new Set(config.singleVersion.exempt);
    const shared = table(table(workspace.root.data, "workspace"), "dependencies");
    const memberDirs = new Set(workspace.members.map(dirOf));
    const out = [];
    for (const member of workspace.members) {
      for (const { section, entries } of dependencyTables(member.data))
        for (const [key, entry] of Object.entries(entries)) {
          const name = isTable(entry) && typeof entry["package"] === "string" ? entry["package"] : key;
          if (exempt.has(key) || exempt.has(name))
            continue;
          const at = { check: "single-version", path: member.path, line: lineMatching(member.text, new RegExp(`(^|[\\s.\\[])${escape(key)}(\\s*=|\\s*\\.|\\])`)) };
          if (isTable(entry) && entry["workspace"] === true)
            continue;
          const where = `[${section}]`;
          if (isTable(entry) && typeof entry["path"] === "string") {
            const target = posix5.normalize(posix5.join(dirOf(member), entry["path"]));
            if (!memberDirs.has(target)) {
              out.push({ ...at, message: `${key} in ${where} is a path dependency outside the workspace members: use \`${key}.workspace = true\` with the entry in [workspace.dependencies]` });
            } else if (shared[key] === undefined) {
              out.push({ ...at, message: `${key} in ${where} is a member crate missing from ${workspace.root.path} [workspace.dependencies]: add \`${key} = { path = "${posix5.relative(dirOf(workspace.root), target) || "."}" }\` there` });
            } else if (entry["version"] !== undefined) {
              out.push({ ...at, message: `${key} in ${where} carries its own version: the version lives in ${workspace.root.path} [workspace.dependencies]; remove \`version\` here` });
            }
            continue;
          }
          out.push({ ...at, message: `${key} in ${where} carries its own version: declare it once in ${workspace.root.path} [workspace.dependencies] and write \`${key}.workspace = true\` here` });
        }
    }
    return out;
  }
};
var ignoresLock = (line, name) => {
  const pattern = line.trim().replace(/^\//, "");
  return pattern !== "" && !pattern.startsWith("#") && !pattern.startsWith("!") && new Bun.Glob(pattern).match(name);
};
var lockfile = {
  info: { id: "lockfile", rules: ["DEP-3"], summary: "\uCEE4\uBC0B\uB418\uC9C0 \uC54A\uC558\uAC70\uB098 \uBA64\uBC84 \uD06C\uB808\uC774\uD2B8\uAC00 \uBE60\uC9C4 Cargo.lock" },
  run: ({ root, config, workspace }) => {
    if (config.lockfile === undefined)
      return [];
    const check = "lockfile";
    const path = config.lockfile.path;
    const file = readToml(root, path);
    if (file === undefined)
      return [{ check, path, line: 0, message: `no ${path}: run \`cargo generate-lockfile\` and commit it` }];
    const out = [];
    const gitignore = join15(root, ".gitignore");
    if (existsSync8(gitignore) && readFileSync9(gitignore, "utf8").split(`
`).some((line) => ignoresLock(line, posix5.basename(path))))
      out.push({ check, path: ".gitignore", line: lineMatching(readFileSync9(gitignore, "utf8"), /lock/), message: `.gitignore ignores ${path}: remove the line, the lockfile is committed` });
    const locked = new Set(Array.isArray(file.data["package"]) ? file.data["package"].flatMap((entry) => isTable(entry) && typeof entry["name"] === "string" ? [entry["name"]] : []) : []);
    for (const member of workspace.members) {
      const name = table(member.data, "package")["name"];
      if (typeof name === "string" && !locked.has(name))
        out.push({ check, path, line: 0, message: `${path} lacks the member crate ${name} (${member.path}): it is stale, run \`cargo update --workspace\` and commit it` });
    }
    return out;
  }
};

// packs/rust/checks/src/rules/std.ts
var COMMANDS = ["cargo clippy", "cargo deny", "cargo nextest"];
var ciWorkflowRule = {
  info: stdCheckInfo("ci-workflow", ["CI-1"]),
  run: ({ root, config }) => config.ciWorkflow === undefined ? [] : ciWorkflow(root, { stack: "rust", config: config.ciWorkflow, commands: COMMANDS })
};
var renovatePresetRule = {
  info: stdCheckInfo("renovate-preset", ["DEP-5"]),
  run: ({ root, config }) => config.renovatePreset === undefined ? [] : renovatePreset(root, config.renovatePreset)
};
var testNamesRule = {
  info: stdCheckInfo("test-names", ["TEST-2"]),
  run: ({ root, config }) => config.testNames === undefined ? [] : testNames(root, config.testNames, ["**/tests/**/*.rs", "**/*_test.rs", "**/*_tests.rs"])
};
var STACK_POLICY_CHECKS = [
  {
    id: "stack-banned-crates",
    rules: ["DEP-1"],
    summary: "stack-policy.json\uC5D0 \uAE08\uC9C0\uB41C Rust \uD06C\uB808\uC774\uD2B8(openssl\xB7lazy_static\xB7once_cell)\uC758 Cargo.toml \uC9C1\uC811 \uC758\uC874 \uCC28\uB2E8"
  },
  {
    id: "stack-toolchain-consistency",
    rules: ["LINT-5"],
    summary: "\uC800\uC7A5\uC18C \uB0B4 Rust \uD234\uCCB4\uC778 \uC120\uC5B8 \uD30C\uC77C \uAC04 \uBC84\uC804 \uBD88\uC77C\uCE58 \uBC0F stack-matrix \uD45C\uC900 \uBC84\uC804 \uC774\uD0C8 \uCC28\uB2E8"
  }
];

// packs/rust/checks/src/pack.ts
var RULES = [
  workspaceLintsFloor,
  noLintLevelsInCode,
  maxFileLines,
  clippyConfigFloor,
  clippyClean,
  toolchainPinned,
  denyConfigFloor,
  osCodeInPlatformModule,
  layerImports,
  singleVersion,
  lockfile,
  ciWorkflowRule,
  renovatePresetRule,
  testNamesRule
];
var PLATFORM = {
  "darwin-arm64": "darwin-arm64",
  "darwin-x64": "darwin-x64",
  "linux-x64": "linux-x64-gnu",
  "linux-arm64": "linux-arm64-gnu",
  "win32-x64": "win32-x64-msvc",
  "win32-arm64": "win32-arm64-msvc"
};
function astGrepBinary() {
  const platform = PLATFORM[`${process.platform}-${process.arch}`];
  if (platform === undefined)
    throw new Unavailable("TOOL_UNAVAILABLE", `ast-grep has no build for ${process.platform}-${process.arch}`);
  try {
    const cli = dirname3(Bun.resolveSync("@ast-grep/cli/package.json", import.meta.dir));
    const binary = join16(dirname3(Bun.resolveSync(`@ast-grep/cli-${platform}/package.json`, cli)), process.platform === "win32" ? "ast-grep.exe" : "ast-grep");
    if (!existsSync9(binary))
      throw new Error(`${binary} is missing`);
    return binary;
  } catch (error) {
    throw new Unavailable("TOOL_UNAVAILABLE", `@ast-grep/cli-${platform} is not installed: ${String(error)}`);
  }
}
var RUST_NEGATIVE_CONTROLS = [
  {
    id: "banned-crates-openssl-must-fail",
    check: "stack-banned-crates",
    expectedRule: "DEP-1",
    kind: "must-fail",
    expectedMessage: /banned crate "openssl"/,
    files: {
      "Cargo.toml": `[package]
name = "probe-banned-crates"
version = "0.1.0"

[dependencies]
openssl = "0.10"
`
    }
  },
  {
    id: "banned-crates-rustls-must-pass",
    check: "stack-banned-crates",
    expectedRule: "DEP-1",
    kind: "must-pass",
    files: {
      "Cargo.toml": `[package]
name = "probe-banned-crates-clean"
version = "0.1.0"

[dependencies]
rustls = "0.23"
`
    }
  },
  ...toolchainConsistencyNegativeControls("LINT-5", ["rust"])
];
var CHECKS = [...RULES.map((rule) => rule.info), ...STACK_POLICY_CHECKS];
function runChecks(ids, root, config, { decisions, skillDir, today }) {
  const rules = ids.filter((id) => !isStackPolicyCheck(id)).map((id) => {
    const rule = RULES.find((r) => r.info.id === id);
    if (rule === undefined)
      throw new Unavailable("INTERNAL", `unknown check ${id}`);
    return rule;
  });
  requireReadableManifests(root, config.stackPolicy?.exclude ?? []);
  const violations = [];
  let analysed = 0;
  if (rules.length > 0) {
    const workspace = readWorkspace(root, decisions);
    const sources = rustSources(root, config);
    const readText = (path) => existsSync9(join16(root, path)) ? readFileSync10(join16(root, path), "utf8") : undefined;
    const context = { root, config, workspace, skillDir, sources, readText, astGrep: astGrepBinary() };
    for (const rule of rules)
      violations.push(...rule.run(context));
    analysed = sources.length + workspace.members.length;
  }
  const stackIds = ids.filter(isStackPolicyCheck);
  if (stackIds.length === 0)
    return { violations, analysed };
  const stack = runStackPolicyChecks(root, "rust", config.stackPolicy, { checks: stackIds, today });
  return { ...stack, violations: [...violations, ...stack.violations], analysed: rules.length > 0 ? analysed : stack.analysed };
}
var definition = {
  packageJson: { name, version: version2 },
  packageRoot: join16(import.meta.dir, ".."),
  skill: "rust-dev-guide",
  checks: CHECKS,
  configSchema: CONFIG_SCHEMA,
  negativeControls: RUST_NEGATIVE_CONTROLS,
  offChecks: (config) => [
    ...config.clippy === undefined ? ["clippy-clean"] : [],
    ...config.platform === undefined ? ["os-code-in-platform-module"] : [],
    ...config.layers.length === 0 ? ["layer-imports"] : [],
    ...config.singleVersion === undefined ? ["single-version"] : [],
    ...config.lockfile === undefined ? ["lockfile"] : [],
    ...stdOffChecks(config)
  ],
  runCheck: (checkId, root, config, context) => runChecks([checkId], root, config, context),
  run: (root, config, context) => runChecks(CHECKS.map((check) => check.id), root, config, context)
};

// packs/rust/checks/src/cli.ts
process.exit(await runPack(definition, process.argv.slice(2), { env: process.env }));
