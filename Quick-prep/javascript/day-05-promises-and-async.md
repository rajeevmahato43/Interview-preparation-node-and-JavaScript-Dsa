# Day 5: Modules, Promises, `async`/`await`, and Scheduling

Fast recall notes for main-course lectures 17–20. Covers ESM/CJS modules, Promise states and combinators, `async`/`await` error and cancellation flows, and microtask scheduling.

## Modules and interoperability

**1. Module scope, named vs default exports, and live bindings**

- **1.1 Module scope:** Every ES module has file-local scope, runs in strict mode, and has top-level `this === undefined`.
- **1.2 Static `import`:** Hoisted and linked before any module body executes. Named exports (`export { a }`) enforce exact names; default exports (`export default x`) can be imported under any name.
- **1.3 Live bindings:** ESM imports are **read-only live links** to the exporter's variable—when the exporter updates `export let count`, importers immediately see the new value (unlike CommonJS, which copies a snapshot at `require()` time).

**2. Evaluation order, cyclic dependencies, and dynamic `import()`**

- **2.1 Evaluation order:** Static graphs evaluate depth-first, post-order (dependencies run before dependents).
- **2.2 Cyclic dependencies:** If A imports B and B imports A, one module runs while the other's exports may still be uninitialized (reading `const`/`let` early throws TDZ `ReferenceError`; hoisted `function` declarations or reading inside later callbacks work).
- **2.3 Dynamic `import(path)`:** Loads modules lazily/conditionally at runtime and returns a Promise.

**3. Top-level `await` and CommonJS interop**

- **3.1 Top-level `await`:** Allowed in ESM; pauses that module and any module importing it until settled (can delay startup or deadlock cycles).
- **3.2 CJS interoperability:** ESM can `import` CommonJS (CJS `module.exports` becomes the ESM `default` export). CJS uses `import()` or (in Node 20.19+/22+ without top-level `await`) synchronous `require(esm)`.

**Full lecture:** [Modules and interoperability](../../Javascript/javascript-lectures/day-17-modules-and-interoperability.md)

## Promises and composition

**1. States, settlement, and thenables**

- **1.1 Lifecycle:** A Promise starts `pending` and settles once as `fulfilled` or `rejected`; later `resolve()`/`reject()` calls are ignored.
- **1.2 Thenables:** Any object or function with a `.then` method is a thenable; `Promise.resolve(x)` unwraps nested promises and thenables (flattening).

**2. Chaining: `.then`, `.catch`, `.finally`**

- **2.1 `.then(onOk, onErr)`:** Returns a new Promise. Always `return` a value or Promise inside `.then()` so the next step does not receive `undefined` or lose wait order.
- **2.2 Rejection propagation:** Rejections skip subsequent `.then` success handlers until the nearest `.catch()` or `onErr`.
- **2.3 `.finally(fn)`:** Receives **no arguments** and forwards the original value or rejection, unless `fn` throws or returns a rejected Promise.

**3. Combinators and `Promise.withResolvers`**

| Combinator | Settles when | Rejects when | Best use |
| --- | --- | --- | --- |
| `Promise.all` | All fulfill | Any rejects (fail-fast) | Parallel dependent tasks |
| `Promise.allSettled` | All finish | Never (returns `{ status, value/reason }`) | Batch jobs / audit results |
| `Promise.race` | First settles (ok or fail) | First to settle rejects | Timeouts vs work |
| `Promise.any` | First fulfills | All reject (`AggregateError`) | Redundant fallbacks |

> **Note:** `const { promise, resolve, reject } = Promise.withResolvers()` (ES2024) exposes `resolve`/`reject` cleanly without wrapping code in `new Promise(...)`. Subclassing `Promise` preserves constructor identity via `Symbol.species`.

**Full lecture:** [Promises and composition](../../Javascript/javascript-lectures/day-18-promises-and-composition.md)

## `async`/`await` and error propagation

**1. Contract, suspension, and error flow**

- **1.1 Always returns a Promise:** Even a synchronous `throw` before the first `await` inside an `async` function returns a rejected Promise.
- **1.2 `await` behavior:** Non-promises are wrapped via `Promise.resolve(val)`. `await` pauses only that `async` function and resumes the rest as a microtask.
- **1.3 `return await` inside `try`:** `return asyncFn()` inside `try/catch` bypasses `catch` (it returns the raw promise directly); use `return await asyncFn()` when `catch` or `finally` must handle its rejection.

**2. Sequential vs parallel awaits**

`await` inside a loop runs tasks one after another ($N \times \text{latency}$). Start independent promises first, then await with `Promise.all`. Never use `async` callbacks inside `array.forEach`—it does not await them.

```js
// ❌ Sequential (slow) vs ✅ Parallel (starts both before awaiting)
const p1 = fetchUser(id);
const p2 = fetchPrefs(id);
const [user, prefs] = await Promise.all([p1, p2]);
```

**3. Cooperative cancellation, timeouts, and cleanup**

Pass an `AbortSignal` (`const ac = new AbortController()`) into async APIs and check `signal.aborted` / `signal.throwIfAborted()`. Combine with `AbortSignal.timeout(ms)` for deadlines and `try ... finally` to release locks/timers.

**Full lecture:** [Async/await and error propagation](../../Javascript/javascript-lectures/day-19-async-await-errors-and-cleanup.md)

## Jobs, microtasks, and scheduling

**1. Call stack, jobs, and microtask priority**

- **1.1 Language guarantee:** ECMAScript defines the **Job Queue (Microtask Queue)** for Promise reactions (`.then`/`.catch`/`.finally`, `await` resumptions) and `queueMicrotask`.
- **1.2 Draining rule:** Once the call stack becomes empty, the engine drains **all** queued microtasks (including new ones added during draining) before handing control back to the host.

**2. Language guarantees vs host behavior**

Timers (`setTimeout`), network I/O, and Node's `process.nextTick` / `setImmediate` are **host features**, not ECMAScript spec rules. Browser and Node event loops differ, though both drain microtasks between tasks/callbacks.

**3. Ordering trace and starvation**

```js
console.log("1. sync");
setTimeout(() => console.log("4. host timer"), 0);
Promise.resolve().then(() => console.log("2. promise microtask"));
queueMicrotask(() => console.log("3. queueMicrotask"));
// Order: 1. sync -> 2. promise microtask -> 3. queueMicrotask -> 4. host timer
```

Recursive microtask scheduling (`function loop() { queueMicrotask(loop); }`) **starves** the host event loop so timers and I/O never run.

**Full lecture:** [Jobs, microtasks, and observable scheduling](../../Javascript/javascript-lectures/day-20-jobs-microtasks-and-scheduling.md)

## Quick summary

- **Modules:** Static ESM links live read-only bindings before running; cyclic imports can hit TDZ; dynamic `import()` returns a Promise.
- **Promises:** Settle once; always `return` in `.then()`; pick `all` (fail-fast), `allSettled` (all outcomes), `race` (first settle), or `any` (first win).
- **`async`/`await`:** Sync throws become rejections; use `return await` inside `try/catch`; fire independent promises concurrently; propagate `AbortSignal`.
- **Scheduling:** Sync code $\to$ entire microtask queue $\to$ next host task (timers/I/O).

## Tricky points

1. **Modules**
   - **1.1 Circular TDZ crash:** Accessing an imported `const`/`let` at top level during a cycle throws `ReferenceError` because the exporting module has not reached that line yet.
   - **1.2 Read-only imports:** Reassigning an imported binding (`count = 5`) throws `TypeError` even if exported with `let`.
2. **Promises**
   - **2.1 `Promise.all` does not cancel siblings:** When one promise rejects, `Promise.all` rejects immediately, but the remaining in-flight tasks still keep running unless aborted with `AbortSignal`.
   - **2.2 `.catch()` recovery:** Returning normally (or nothing) from `.catch()` turns a rejected chain back into a fulfilled `undefined` promise.
   - **2.3 `.finally()` value override:** `.finally(() => 99)` ignores `99` and keeps the prior value, **unless** it throws or returns a rejected promise.
3. **`async`/`await`**
   - **3.1 Missing `await` in `if`:** `if (isValidAsync())` always runs the `if` branch because a pending Promise object is truthy.
   - **3.2 Missing `return await` in `try`:** `try { return badAsync(); } catch (e) {}` skips `catch` and leaks the unhandled rejection to the caller.
   - **3.3 `forEach(async ...)`:** Fires all iterations concurrently, ignores rejections, and finishes the loop before promises settle.
4. **Scheduling**
   - **4.1 Microtask starvation:** Infinite `Promise.resolve().then(...)` chains freeze timers and I/O forever without throwing.
   - **4.2 Host vs language:** Do not assume browser timer clamping (`>=4ms`) or Node `nextTick` priority is part of the ECMAScript spec.
