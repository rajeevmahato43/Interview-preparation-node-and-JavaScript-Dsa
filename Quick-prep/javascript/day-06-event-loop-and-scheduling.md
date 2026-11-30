# Day 6: Memory, Performance, Testing, and Debugging

Fast recall notes for main-course lectures 21–24. Covers reachability and weak references, Big-O and V8 optimization traps, unit testing strategies, and debugging language/async failures.

## Memory, reachability, and garbage collection

**1. Reachability vs scope, and GC mechanics**

- **1.1 Reachability:** An object stays in memory as long as a reference path exists from a **GC root** (global object, active call stack variables, queued microtasks).
- **1.2 Implementation behavior:** Garbage collection timing is engine-specific, not a language contract. V8 uses a generational heap: **New Space** (fast Scavenge copying collector for short-lived objects) and **Old Space** (Mark-Sweep-Compact for survivors).

**2. Common memory leaks**

- **2.1 Closures:** An inner callback retaining one small variable can hold a shared V8 context containing a huge buffer/array from the outer scope.
- **2.2 Unbounded caches and listeners:** Growing `Map` caches without eviction or event listeners never removed keep whole object graphs alive.

**3. Weak collections, `WeakRef`, and `FinalizationRegistry`**

- **3.1 `WeakMap` / `WeakSet`:** Keys must be objects or unregistered symbols. If no strong reference remains to the key, the entry is collected automatically (not iterable, no `.size`).
- **3.2 `WeakRef` and `FinalizationRegistry`:** `new WeakRef(obj).deref()` returns `obj` or `undefined` if collected; `FinalizationRegistry` runs a cleanup callback *after* collection.
- **3.3 Finalization caveat:** Finalizers may run late or never before process exit—never rely on them for correctness or closing files/locks.

**Full lecture:** [Memory, reachability, and garbage collection](../../Javascript/javascript-lectures/day-21-memory-reachability-and-garbage-collection.md)

## Performance and algorithmic JavaScript

**1. Big-O costs of common JS operations**

| Operation | Time | Notes |
| --- | --- | --- |
| Array index read / `push` / `pop` | $O(1)$ (amortized) | End operations avoid shifting |
| Array `shift` / `unshift` / `splice` / `includes` | $O(n)$ | Shifts elements or scans linearly |
| `Map` / `Set` `get`, `set`, `has`, `delete` | $O(1)$ expected | Better than `{}` for dynamic keys |
| `Array.prototype.sort` | $O(n \log n)$ | Allocates/compares; watch comparator cost |
| String `+=` in hot loop vs `arr.push` + `join` | $O(n)$ (V8 ropes) / safe $O(n)$ | Avoid repeated slicing/copying in loops |

**2. Hidden assumptions, laziness, and limits**

- **2.1 Mutation vs copying:** Copying large arrays/objects inside loops (`acc = [...acc, x]`) turns an $O(n)$ loop into $O(n^2)$ time and memory!
- **2.2 Eager vs lazy:** `arr.map().filter().slice(0, 5)` allocates full intermediate arrays; generators or a single loop process lazily in $O(1)$ extra space.
- **2.3 Recursion depth:** Each call uses a stack frame ($O(d)$ space); deep recursion (~10,000+ frames) throws `RangeError: Maximum call stack size exceeded`—convert to an explicit loop/stack when depth is unbounded.

**3. V8 engine optimization realities**

- **3.1 Shapes (Hidden Classes) & Inline Caches (IC):** Initialize all object properties in the **same order** so V8 shares one Shape. Call sites seeing 1 shape (monomorphic) are fastest; 5+ shapes (megamorphic) fall back to slow dictionary lookups.
- **3.2 Deoptimization traps:** Using `delete obj.key` turns an object into dictionary mode (set `obj.key = undefined` or omit instead). Using `delete arr[i]` turns a packed array into a sparse `HOLEY` array.

**Full lecture:** [Performance and algorithmic JavaScript](../../Javascript/javascript-lectures/day-22-performance-and-algorithmic-reasoning.md)

## Testing JavaScript behavior

**1. Unit boundaries and test structure**

- **1.1 Pure vs stateful:** Separate pure business logic from I/O side effects so core rules test directly without heavy mocks.
- **1.2 Table-driven and property-based tests:** Loop over `[input, expected]` tables for edge cases; test invariants (for example, `decode(encode(x)) === x`) across many generated inputs.

**2. Async tests, fake time, and test doubles**

- **2.1 Async tests:** Always `await` or return the Promise; assert rejections explicitly (`await assert.rejects(() => fn())`) so unhandled or skipped assertions do not pass falsely.
- **2.2 Fake time:** Inject a `now()` clock or use fake timers to test retries, TTLs, and timeouts deterministically without real `sleep()`.
- **2.3 Test doubles:** **Stub** returns fixed answers; **Spy** wraps a real method and records calls; **Mock** asserts call expectations. Test observable output rather than internal private calls, and restore spies after each test.

```js
// ✅ Table-driven pure test (self-contained, no brittle mocks)
const cases = [[0, "0"], [null, "default"], [undefined, "default"]];
for (const [input, expected] of cases) {
  const actual = input === null || input === undefined ? "default" : String(input);
  if (actual !== expected) throw new Error(`Failed for ${input}`);
}
```

**Full lecture:** [Testing JavaScript behavior](../../Javascript/javascript-lectures/day-23-testing-javascript-behavior.md)

## Debugging and language failures

**1. Minimal reproduction and root-cause isolation**

Shrink failing code to a **minimal reproducible example (MRE)** with fixed inputs. Separate symptoms (for example, `TypeError` downstream) from the root cause (mutated shared config or missed `await` upstream).

**2. Reading traces, async boundaries, and safe logging**

- **2.1 Stack traces:** Read top-to-bottom from failure frame to entry point; check `err.cause` for wrapped errors; use source maps when transpiled.
- **2.2 Async debugging:** Inspect promise chains for missing `return`/`await` and shared mutable objects across concurrent calls.
- **2.3 Safe logging:** Redact tokens/passwords, truncate huge payloads, and handle circular references (`util.inspect` or safe serializers instead of raw `JSON.stringify`).
- **2.4 Profiling tools:** Use `node --cpu-prof` flamegraphs to find wide blocking sync functions, and compare two heap snapshots by **# Delta** / **Size Delta** to find leaked objects.

**Full lecture:** [Debugging and observability](../../Javascript/javascript-lectures/day-24-debugging-and-language-failures.md)

## Quick summary

- **Memory:** Reachability from GC roots keeps objects alive; use `WeakMap`/`WeakSet` for object-keyed metadata; never rely on `FinalizationRegistry` timing.
- **Performance:** Watch $O(n^2)$ spread-in-loop copying and `shift`/`splice`; keep object property shapes consistent and avoid `delete`.
- **Testing:** Test pure functions with table-driven cases, `await` all async assertions, inject fake clocks, and restore spies.
- **Debugging:** Build an MRE first, trace `err.cause` and async boundaries, log safely without secrets or cycles, and use heap deltas / CPU profiles for production leaks.

## Tricky points

1. **Memory and GC**
   - **1.1 Circular references do not leak alone:** Mark-and-Sweep collects `a.b = b; b.a = a` once unreachable from roots; leaks happen when a reachable `Map`, listener, or closure still points to them.
   - **1.2 Shared closure context:** One tiny retained callback can keep a huge unused variable alive if a sibling closure in the same outer function references it.
2. **Performance**
   - **2.1 Hidden $O(n^2)$ spread:** `arr.reduce((acc, x) => [...acc, x], [])` copies the entire growing array on every step.
   - **2.2 `delete` deoptimization:** `delete obj.prop` and `delete arr[i]` push V8 into slow dictionary / holey representations.
3. **Testing**
   - **3.1 Missing `await` in async test:** A test function that forgets to return or `await` a rejecting promise exits synchronously and passes green.
   - **3.2 Unrestored spies:** Leaving a spy or fake timer active without `afterEach` cleanup breaks unrelated tests.
4. **Debugging**
   - **4.1 Mutated log inspection:** `console.log(obj)` in interactive inspectors can show the *later* mutated state when expanded unless logged as a snapshot.
   - **4.2 Swallowed `err.cause`:** Throwing `new Error("Failed")` inside `catch` without `{ cause: err }` erases the original stack trace.
