# Day 2: Control Flow, Functions, Errors, Closures, and `this`

Fast recall notes for main-course lectures 5–8. Covers loops and iteration, function forms and callbacks, error handling and cause chains, lexical closures, and `this` binding rules.

## Control flow and loops

**1. Branches and `switch`**

- **1.1 `if` / `else`:** Branches on truthiness.
- **1.2 `switch`:** Compares with strict equality (`===`). Missing `break` causes fall-through into the next `case` even if it does not match.

**2. Loop constructs and control transfer**

- **2.1 `for`, `while`, `do...while`:** `while` checks condition first; `do...while` runs at least once.
- **2.2 `break`, `continue`, labels:** `break` exits the loop (or labeled outer block); `continue` skips to the next iteration.
- **2.3 Loop blocking:** Heavy synchronous loops block the single thread and stall Node.js I/O.

**3. `for...of` vs `for...in` vs `forEach`**

| Loop | Iterates over | Supports `break` / `await` | Trap |
| --- | --- | --- | --- |
| `for...of` | Iterable values (`Array`, `String`, `Map`, `Set`) | Yes | Throws on plain `{}` |
| `for...in` | Enumerable string keys (including prototype!) | Yes | Includes inherited keys and non-index array keys |
| `.forEach()` | Array elements (skips sparse holes) | No (`return` only skips one step) | Ignores `async` promises |

**4. Loop variable scope and mutation**

`let` creates a fresh binding per loop iteration, so async callbacks keep their own `i`. `var` shares one binding across all iterations. Mutating an array with `splice` inside a forward loop shifts indices and skips elements.

```js
// ❌ var shares one `i` (prints 3, 3, 3); ✅ let creates one per step (prints 0, 1, 2)
for (var i = 0; i < 3; i++) setTimeout(() => console.log("var:", i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log("let:", j), 0);
```

**Full lecture:** [Control flow and loops](../../Javascript/javascript-lectures/day-05-control-flow-and-loops.md)

## Functions, parameters, and callbacks

**1. Function forms and hoisting**

- **1.1 Declarations (`function f() {}`):** Hoisted with body; also sets `f.name`.
- **1.2 Expressions and arrows (`const f = () => {}`):** Follow variable hoisting/TDZ rules; cannot be called before initialization.

**2. Parameters, defaults, and rest**

- **2.1 Default parameters:** Trigger **only** when the argument is `undefined` (not `null`, `0`, or `""`). Evaluated left-to-right at call time in their own scope (earlier params can feed later ones, but reading a later one throws TDZ `ReferenceError`).
- **2.2 Rest (`...args`) vs `arguments`:** `...args` collects remaining arguments into a real `Array`; legacy `arguments` is array-like and does not exist in arrow functions.

```js
function connect(timeout = 1000, ...tags) {
  return { timeout, tags };
}
connect(null, "api"); // { timeout: null, tags: ["api"] } — null skips default!
```

**3. First-class, higher-order, callbacks, and pure functions**

- **3.1 First-class and higher-order:** Functions are values that can be stored, passed as callbacks, or returned (currying, middleware factories).
- **3.2 Callback contracts:** Keep sync vs async consistent; do not call a callback synchronously on cache hit and asynchronously on cache miss (Zalgo bug).
- **3.3 Pure functions:** Same input always gives same output with no side effects (easy to test and cache).

**Full lecture:** [Functions, parameters, and callbacks](../../Javascript/javascript-lectures/day-06-functions-parameters-and-callbacks.md)

## Errors and exception flow

**1. `Error` objects and built-in types**

- **1.1 Standard properties:** `name`, `message`, `stack`, and `cause` (`new Error("msg", { cause: err })`).
- **1.2 Built-in types:** `TypeError` (wrong type/null deref), `ReferenceError` (undeclared/TDZ), `RangeError` (bad numeric range or stack overflow), `SyntaxError` (invalid code or `JSON.parse`).

**2. `throw`, `try`, `catch`, and `finally`**

- **2.1 `throw`:** Any value can be thrown, even strings, but always throw `Error` instances so `.stack` and `.message` exist.
- **2.2 `finally`:** Always runs whether `try` succeeds, throws, or returns. A `return` or `throw` inside `finally` overrides the `try`/`catch` result or exception!

```js
function trap() {
  try { throw new Error("boom"); }
  finally { return "silent"; } // ❌ Swallows the Error and returns "silent"!
}
```

**3. Error patterns in services**

- **3.1 Rethrowing with context:** Catch low-level errors, wrap with `new Error("User load failed", { cause: err })`, and rethrow rather than swallowing.
- **3.2 Validation vs programmer errors:** Validation/operational errors (bad input, network timeout) are expected and handled; programmer bugs (dereferencing `undefined`) should fail fast or surface cleanly.
- **3.3 Partial failure and sync boundaries:** Sync `try/catch` catches only synchronous throws; callbacks or unawaited promises escape `try/catch`.

**Full lecture:** [Errors and exception flow](../../Javascript/javascript-lectures/day-07-errors-and-exception-flow.md)

## Closures, execution context, and `this`

**1. Execution context and lexical environments**

Each call pushes an execution context (variable environment, lexical scope link, `this` binding) onto the call stack. Lexical scope is fixed by where code is written, not where it is called.

**2. Closures and memory retention**

A closure is a function plus a live link to its outer lexical variables, letting it read and update those variables after the outer function returns (used for private state, factories, memoization).

> **Note:** In V8, inner closures in the same scope share one context object—if one closure stays alive, large variables used by *any* sibling closure in that scope stay in memory too.

**3. The four `this` binding rules**

For regular functions, `this` is set at **call time** (precedence from highest to lowest):

1. **`new` binding:** `new Fn()` creates a new object and binds `this` to it.
2. **Explicit binding:** `fn.call(obj, a)`, `fn.apply(obj, [a])`, or `fn.bind(obj)` forces `this` (`bind` locks it permanently).
3. **Implicit binding:** `obj.fn()` binds `this` to `obj` (the object before the dot).
4. **Default binding:** Plain `fn()` sets `this` to `undefined` in strict mode (`globalThis` in sloppy mode).

**4. Arrow functions and lexical `this`**

Arrow functions have **no** own `this`, `arguments`, `super`, or `new.target`. They capture `this` from the enclosing scope when created, and `.call()` / `.apply()` / `.bind()` cannot change it.

```js
const svc = {
  id: 42,
  getId() { return this.id; },
  arrowId: () => this?.id // ❌ Captures outer/module `this`, not `svc`
};
const detached = svc.getId;
// detached();           // ❌ TypeError in strict mode (this is undefined)
detached.call(svc);      // ✅ 42
```

**Full lecture:** [Closures, execution context, and `this`](../../Javascript/javascript-lectures/day-08-closures-execution-context-and-this.md)

## Quick summary

- **Iteration:** Use `for...of` for values, `Object.keys` / `Object.entries` for own keys, `let` in async loops.
- **Functions & Errors:** Defaults trigger only on `undefined`; `finally` overrides `try`/`catch` returns; preserve root errors with `{ cause }`.
- **Closures:** Functions remember their creation scope; guard against accidental memory retention.
- **`this`:** Regular functions get `this` from how they are called (`new` > `bind`/`call`/`apply` > `obj.fn()` > `undefined`); arrow functions freeze `this` from where they are written.

## Tricky points

1. **Control flow and loops**
   - **1.1 `for...in` prototype leak:** Walks inherited enumerable properties; use `Object.keys()` or check `Object.hasOwn(obj, key)`.
   - **1.2 `forEach` early exit:** `return` inside `.forEach()` acts like `continue`, not `break`, and it never awaits `async` callbacks.
2. **Functions and parameters**
   - **2.1 `null` skips default params:** `fn(val = 10)` keeps `null` when passed `fn(null)`.
   - **2.2 Param TDZ:** `function f(a = b, b = 1) {}` throws `ReferenceError` when `a` uses `b` before `b` is initialized.
3. **Errors and exceptions**
   - **3.1 `finally` swallows throws:** A `return` inside `finally` silently discards any thrown error from `try` or `catch`.
   - **3.2 Sync `try/catch` boundary:** `try { setTimeout(() => { throw e; }); } catch {}` does not catch the async error.
4. **Closures and `this`**
   - **4.1 Detached methods lose `this`:** Passing `obj.method` into `setTimeout` or an array callback drops `obj`; wrap in `() => obj.method()` or `.bind(obj)`.
   - **4.2 Arrow methods on objects:** Defining `{ get: () => this.x }` binds `this` to the outer scope (`undefined` in ESM), not the object.
   - **4.3 Rebinding arrow functions:** `arrowFn.call(obj)` silently ignores `obj`.
