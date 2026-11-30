# Day 7: Security, Boundaries, Concurrency, and Synthesis

Fast recall notes for main-course lectures 25–28. Covers JS security hazards, service boundaries and serialization, bounded async concurrency, and end-to-end senior synthesis.

## Security-relevant JavaScript behavior

**1. Prototype pollution and unsafe property paths**

Writing untrusted nested keys (`target[key] = val`) lets attackers set `__proto__`, `constructor`, or `prototype`, adding properties to `Object.prototype` across the whole process. Defend by checking `Object.hasOwn`, rejecting `__proto__`/`constructor`/`prototype`, or storing dynamic data in `Map` or `Object.create(null)`.

```js
const BLOCKED = new Set(["__proto__", "constructor", "prototype"]);
function safeMerge(target, src) {
  for (const [k, v] of Object.entries(src)) {
    if (BLOCKED.has(k)) continue; // ✅ Blocks prototype pollution
    target[k] = v && typeof v === "object" && !Array.isArray(v)
      ? safeMerge(Object.hasOwn(target, k) ? target[k] : {}, v)
      : v;
  }
  return target;
}
```

**2. Code evaluation, ReDoS, and untrusted input**

- **2.1 Code evaluation:** Never pass user input to `eval()`, `new Function()`, or dynamic `import(userPath)`; `node:vm` is not a security sandbox either.
- **2.2 ReDoS:** Nested greedy quantifiers (`/^(a+)+$/`) stall the single thread on crafted strings. Enforce max string length and avoid nested repetition.
- **2.3 Serialization and error leaks:** Enforce payload size limits before `JSON.parse`. Never expose internal stack traces, SQL, or tokens in external error responses or logs.

**3. Dependency and network boundaries**

Treat third-party packages and user-supplied URLs as untrusted boundaries (SSRF: block private/metadata IPs like `169.254.169.254`; use `crypto.timingSafeEqual` for secret comparison).

**Full lecture:** [Security-relevant JavaScript](../../Javascript/javascript-lectures/day-25-security-relevant-javascript.md)

## Designing JavaScript boundaries in services

**1. Pure core and side-effect edges**

Keep business rules in a **pure core** (takes plain validated data, returns decisions/results) and push database, clock, and network calls to a thin **imperative shell**. Inject dependencies as function arguments (`{ now, repo }`) for clean testing and clear dependency direction.

**2. Input normalization, domain objects, and error contracts**

- **2.1 Normalize once at the edge:** Parse, trim, and validate unknown inputs at the service boundary so inner functions never guess types.
- **2.2 Error contracts:** Return or throw consistent domain errors with error codes and `{ cause }` chains instead of leaking raw driver exceptions.
- **2.3 Ownership of mutable state:** Return defensive copies or frozen snapshots across module boundaries so callers cannot silently mutate internal caches.

**3. Boundary serialization rules**

- **`BigInt`:** Throws `TypeError` in `JSON.stringify`—convert explicitly to string.
- **64-bit IDs (Snowflake/Postgres):** Exceed `Number.MAX_SAFE_INTEGER` and round silently as JSON numbers—transmit as strings.
- **`Date`:** Serializes to ISO-8601 strings; parse back explicitly on the receiving boundary.

**Full lecture:** [Designing JavaScript boundaries](../../Javascript/javascript-lectures/day-26-javascript-boundaries-for-services.md)

## Concurrency and resource-safe async code

**1. Sequential vs concurrent vs bounded concurrency**

`for...of` with `await` runs one by one (slow); unbounded `Promise.all` over 10,000 items spikes memory and sockets. Use **bounded concurrency** (a worker pool of size $K$) to cap parallel load.

```js
// ✅ Bounded worker pool (runs at most `limit` tasks at once)
async function runPool(items, limit, worker) {
  const queue = [...items];
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (queue.length) await worker(queue.shift());
  });
  await Promise.all(workers);
}
```

**2. Shared mutable state and race conditions**

Single-threaded JS still has **lost-update race conditions** whenever state is read before an `await` and written after it. Serialize critical updates through a promise mutex/queue or use atomic store operations.

**3. Idempotency, cancellation, timeouts, and retries**

- **3.1 Cancellation & timeout ownership:** The caller sets the deadline (`AbortSignal.timeout(ms)`) and passes `signal` down; inner steps check `signal.throwIfAborted()` and clean up in `finally`.
- **3.2 Idempotency & retry hazards:** Never blindly retry non-idempotent work (like payments) without an idempotency key; always add exponential backoff + jitter and a max retry cap.
- **3.3 Promise lifecycle:** Never leave fire-and-forget promises floating without `.catch()` or `await`.

**Full lecture:** [Concurrency and resource-safe async](../../Javascript/javascript-lectures/day-27-concurrency-and-resource-safe-async.md)

## Senior interview integration

**1. End-to-end recall checklist**

- **Output tracing:** Check hoisting/TDZ $\to$ sync call stack $\to$ `this` binding (`new` > explicit > implicit > default, arrow lexical) $\to$ microtasks $\to$ host timers/I/O.
- **Language vs host:** Separate ECMAScript guarantees (`Promise` job order, `Map`, `WeakRef`) from Node/browser host behavior (`setTimeout`, `nextTick`, `fs`, `fetch`).
- **Data structures:** `Map`/`Set` for dynamic keys, $O(1)$ lookup, and safety from prototype keys; `Array` for ordered index access; `Object.create(null)` for prototype-free maps.
- **Trade-offs:** State assumptions upfront (input size $N$, memory vs CPU, sync vs async latency, failure/cancellation behavior, and alternatives).

**Full lecture:** [Senior JavaScript interview integration](../../Javascript/javascript-lectures/day-28-senior-javascript-interview-integration.md)

## Quick summary

- **Security:** Block `__proto__`/`constructor`/`prototype`; never `eval` untrusted strings; bound regex/JSON inputs; hide secrets from logs and errors.
- **Boundaries:** Pure core + injected side effects; validate at the edge; pass 64-bit IDs/`BigInt` as strings; protect internal mutable objects.
- **Concurrency:** Cap parallelism with a bounded pool; guard read-`await`-write with a mutex; propagate `AbortSignal` and cleanup in `finally`; retry only idempotent work.
- **Synthesis:** Separate JS spec rules from host behavior, verify data structure complexity, and trace sync $\to$ microtask $\to$ host task order.

## Tricky points

1. **Security**
   - **1.1 Merging JSON into `{}`:** `JSON.parse('{"__proto__":{"admin":true}}')` creates a real own `"__proto__"` data property that pollutes `Object.prototype` when copied via unsafe recursive merge.
   - **1.2 `typeof x === "number"` passes `NaN`:** Checking `typeof price === "number"` accepts `NaN` and `Infinity`; validate with `Number.isFinite(price)`.
2. **Boundaries and serialization**
   - **2.1 Silent 64-bit ID corruption:** Parsing `"178293849182391823"` into a JS `Number` silently rounds low digits to `178293849182391840`.
   - **2.2 Shared boundary object mutation:** Returning an internal config or cache object directly lets callers mutate shared state across requests.
3. **Concurrency and async safety**
   - **3.1 Single-thread race myth:** Reading `balance` before `await` and writing `balance - amount` after `await` causes lost updates when two async calls overlap.
   - **3.2 Retry storms:** Retrying failed requests immediately without backoff, jitter, or idempotency keys multiplies load on a struggling downstream service.
   - **3.3 Orphaned promises:** Launching background async work without tracking or catching rejections can crash the process or leak resources after timeout.
