# Morning Peak Study Plan (7:00 AM – 9:00 AM | 84 Days)

> **1-to-2 Minute Quick Start (Read This First Every Morning)**
> 1. **Put these on your desk:** **Notebook A** (Concepts & System Diagrams), **Notebook B** (DSA Logic & Mistake Log), **2 pens** (Blue + Red), and a **20-minute timer**. Keep your laptop closed for the first 20 minutes.
> 2. **Check today's Day below** (or check yesterday's sticky note). Follow the exact minute blocks.
> 3. **20-Minute Stuck Rule:** If stuck on a concept or DSA bug for 20 minutes, STOP. Read the core intuition/hint, draw it in **Red Pen**, write `"Clue I missed: ..."` at the top of the page, and move on.
> 4. **Work Emergency Rule:** If you missed last night's [Evening Recall](evening-recall-plan.md), spend your first **15 minutes** doing it now. If a whole day was wiped out by late work or unexpected emergencies, shift forward by 1 day or absorb it on **Saturday**—never cram 2 days into 1.

---

## How This 2-Stage Plan Works

- **Stage 1 (Days 01–30) — 1-Month Interview-Ready Sprint:** Covers the high-yield 80/20 core across **all 5 subjects** (`JS`, `Node.js`, `React`, `DSA`, `System Design`) starting Week 1. By **Day 30**, you are ready to start giving interviews. Weekends catch up foundational lectures so nothing is skipped.
- **Stage 2 (Days 31–84) — Deep Mastery & Continuation:** Runs while you interview. Completes **100% of all 170 workspace lectures** (Backtracking, BST, 2D DP, MongoDB, PostgreSQL, React Testing/TS, Distributed Reliability, and Mock Rounds).
- **Weekend Time:** Designed for **1.5–2 hours per day on Saturday & Sunday** (3–4 hours total). If you get more time, solve 1 extra DSA problem from your Red-Pen Mistake Log—do not add new theory.

---

## Standard Weekday Morning Template (65–75 Min Net Focus + Work Buffer)

- **00–05 min | Warm-Up:** Read yesterday's 3-line summary in Notebook A/B.
- **05–25 min | Pen & Paper First (Laptop Closed):** Read the core idea in the linked lecture. Draw the memory box, render tree, architecture diagram, or small DSA example by hand. Write the slow naive way and circle the wasted work (bottleneck).
- **25–60 min | Build & Verify (Laptop Open):** Code the solution, run the Node/React check, or complete the architecture/math exercise.
- **60–70 min | 3-Line Lock-In (Laptop Closed):** Write 3 simple-English bullets in Notebook A/B: *(1) What it does, (2) Why it is fast/safe, (3) 1 trap to avoid.*

---

## Stage 1 (Month 1: Days 01–30) — Interview-Ready Sprint

### Week 1: High-Yield Core Across All 5 Subjects + JS/DSA Basics Catch-Up

#### Day 01
- [ ] **Done** | **Topic:** JS Execution Context, Closures & `this` | **Evening Link:** [Day 01 Recall](evening-recall-plan.md#day-01)
- **Lectures:** [JS Day 08](Javascript/javascript-lectures/day-08-closures-execution-context-and-this.md)
- **What to Study:** How JS stores outer variables after a function returns (closures), why closures leak memory, and the 4 rules of `this` binding (`call`, `apply`, `bind`, arrow `this`).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw Call Stack frames + outer Lexical Environment "backpack" boxes in Notebook A. Write the 4 `this` rules in simple English.
  - **20–55 min (Trace & Verify):** Trace the lost-receiver callback & loop-closure snippets on paper first, then run them in Node to check your prediction.
  - **55–65 min (Lock-In):** Write 1 trap in Red Pen: *"Arrow functions have no own `this`; they borrow it from where they are written."*

#### Day 02
- [ ] **Done** | **Topic:** Big O ($10^7$ Rule) + Hashing & Complements | **Evening Link:** [Day 02 Recall](evening-recall-plan.md#day-02)
- **Lectures:** [DSA Day 01](DSA/DSA_V2/day-01-big-o-complexity-and-problem-solving.md) + [DSA Day 05](DSA/DSA_V2/day-05-hash-patterns-frequency-counting-and-duplicates.md)
- **What to Study:** Turning input size $N$ into target Big O ($N \le 10^5 \to O(N)$ or $O(N \log N)$), and replacing $O(N^2)$ nested scans with `Map`/`Set` (*Two Sum*, *Valid Anagram*, *Group Anagrams*).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the $10^7$ Constraint Table in Notebook B. For *Two Sum*, draw a 4-item array, write the slow nested loop, circle the repeated scan, and draw a `Map` storing seen values.
  - **20–55 min (Code & Test):** Write clean Node functions for *Two Sum*, *Valid Anagram*, and *Group Anagrams* (with delimiter signature). Test empty/duplicate cases.
  - **55–65 min (Lock-In):** Write the 4 Hash Pattern triggers (Frequency, Complement, Dedupe, Windowed Duplicate) in Notebook B.

#### Day 03
- [ ] **Done** | **Topic:** React UI Model, List Keys & State Snapshots | **Evening Link:** [Day 03 Recall](evening-recall-plan.md#day-03)
- **Lectures:** [React Day 05](React/react-lectures/day-05-conditional-ui-and-lists.md) + [React Day 06](React/react-lectures/day-06-events-and-state-snapshots.md)
- **What to Study:** Why unstable/index `key` props scramble child state, why state acts as a frozen snapshot during a render, and functional updaters (`setCount(c => c + 1)`).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a 3-row input list on paper before and after inserting at index `0` to visualize why `key={index}` breaks state. Draw 2 render snapshot boxes showing why calling `setCount(count + 1)` 3 times only adds `1`.
  - **20–55 min (Trace & Verify):** Work through the searchable list & batched counter exercises. Verify state reset vs preservation when position/key changes.
  - **55–65 min (Lock-In):** Write 3 bullets in Notebook A covering stable keys, render snapshots, and updater functions.

#### Day 04
- [ ] **Done** | **Topic:** Node.js Event Loop Phases & Microtask Scheduling | **Evening Link:** [Day 04 Recall](evening-recall-plan.md#day-04)
- **Lectures:** [Node Day 02](Node/node-lectures/day-02-event-loop-and-scheduling.md) + [JS Day 20](Javascript/javascript-lectures/day-20-jobs-microtasks-and-scheduling.md)
- **What to Study:** Libuv's 6 phases (`timers`, `pending`, `idle`, `poll`, `check`, `close`), why `process.nextTick` runs before Promises, and how microtask loops starve I/O.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the circular Node Event Loop diagram in Notebook A with the `nextTick` + `Promise` microtask boxes sitting between every phase.
  - **20–55 min (Trace & Verify):** Predict execution order on paper for 4 interleavings (`setTimeout(0)`, `setImmediate`, `Promise.then`, `nextTick` inside `fs.readFile`), then run in Node.
  - **55–65 min (Lock-In):** Note the difference between ECMAScript jobs (Promises) and host scheduling (Node timers/I/O).

#### Day 05
- [ ] **Done** | **Topic:** System Design Interview Method & Capacity Math | **Evening Link:** [Day 05 Recall](evening-recall-plan.md#day-05)
- **Lectures:** [SD Day 02](SystemDesign/system-design-lectures/day-02-design-interview-method.md) + [SD Day 04](SystemDesign/system-design-lectures/day-04-capacity-estimation.md)
- **What to Study:** The repeatable 45-minute design interview sequence (Clarify -> Estimate -> API/Data -> High-Level -> Deep Dive/Failures -> Trade-offs) and rough QPS/storage math.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Write the 6-step time-boxed interview checklist on Page 1 of Notebook A. Write down the math shortcuts ($86,400 \approx 10^5$ sec/day, $10^6$ = 1M).
  - **20–55 min (Calculate by Hand):** Complete the Day 04 capacity estimation exercise (daily storage + average/peak QPS for a messaging workload) purely on paper.
  - **55–65 min (Lock-In):** Underline which single assumption changes the architecture most (read-heavy vs write-heavy).

#### Day 06
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 06 Recall](evening-recall-plan.md#day-06)
- **00–40 min | Mistake Log Re-Solve:** Without looking at code, re-derive and code *Two Sum* and *Group Anagrams* in Node. Fix missed edge cases in Red Pen.
- **40–105 min | Weekend Catch-Up (JS Foundations):** Skim [JS Day 01](Javascript/javascript-lectures/day-01-execution-model-and-syntax.md), [JS Day 02](Javascript/javascript-lectures/day-02-variables-scope-and-hoisting.md), [JS Day 03](Javascript/javascript-lectures/day-03-values-types-and-literals.md), [JS Day 04](Javascript/javascript-lectures/day-04-coercion-equality-and-operators.md), [JS Day 05](Javascript/javascript-lectures/day-05-control-flow-and-loops.md).
  - **Action:** Do NOT read line-by-line basics you already know. Hunt ONLY for tricky traps: ASI hazards, TDZ, `typeof null`, `==` coercion, `||` vs `??`, and `for...in` vs `for...of`. Write a 1-page "JS Traps" sheet in Notebook A.

#### Day 07
> **Sunday — Catch-Up & Week 1 Test (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 07 Recall](evening-recall-plan.md#day-07)
- **00–55 min | Weekend Catch-Up (DSA Arrays, Sorting & Hash Internals):** Study [DSA Day 02](DSA/DSA_V2/day-02-arrays-strings-and-primitive-memory.md), [DSA Day 03](DSA/DSA_V2/day-03-searching-and-sorting-algorithms.md), [DSA Day 04](DSA/DSA_V2/day-04-objects-maps-sets-and-hash-tables.md).
  - **Action:** Draw V8 Packed vs Holey arrays, trace Insertion Sort + Kadane's $O(N)$ Max Subarray on paper, and note why `[10, 2].sort()` fails without `(a, b) => a - b` and why `Map` beats `{}` (prototype collision).
- **55–95 min | Week 1 Closed-Book Paper Test:** On blank A4 sheets, draw from memory: (1) Closure backpack, (2) Node 6-phase Event Loop, (3) $10^7$ table, (4) Kadane's algorithm, (5) QPS math formula. Fix missing parts in Red Pen.

---

### Week 2: Two Pointers, Sliding Window, React Hooks/Async, Streams & Caching

#### Day 08
- [ ] **Done** | **Topic:** Two Pointers (Opposing & In-Place Partitioning) | **Evening Link:** [Day 08 Recall](evening-recall-plan.md#day-08)
- **Lectures:** [DSA Day 06](DSA/DSA_V2/day-06-two-pointers-opposing-and-symmetrical.md) + [DSA Day 07](DSA/DSA_V2/day-07-two-pointers-fast-slow-and-partitioning.md)
- **What to Study:** Moving `left`/`right` inward on sorted arrays (*Container With Most Water*, *3Sum*) and `slow`/`fast` in-place array compaction (*Move Zeroes*, *Sort Colors*).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw `[-4, -1, -1, 0, 1, 2]` on paper; trace *3Sum* pointer convergence and circle where duplicate skipping happens. Draw 3-color pointers (`low`, `mid`, `high`).
  - **20–55 min (Code & Test):** Code *3Sum*, *Container With Most Water*, and *Move Zeroes* (20-min stuck cap!).
  - **55–65 min (Lock-In):** Write the greedy proof for why moving the shorter wall in *Container* never misses the max area.

#### Day 09
- [ ] **Done** | **Topic:** React Effects Cleanup & Async Race Conditions | **Evening Link:** [Day 09 Recall](evening-recall-plan.md#day-09)
- **Lectures:** [React Day 12](React/react-lectures/day-12-effects-and-synchronization.md) + [React Day 13](React/react-lectures/day-13-async-data-and-request-lifecycles.md)
- **What to Study:** Effects as synchronization (not lifecycle), cleanup on dependency change/unmount, Strict Mode double-run checks, and stopping stale async fetches with `AbortController`.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a timeline where Request 1 (slow, 800ms) finishes AFTER Request 2 (fast, 100ms) and overwrites newer screen data. Draw `AbortController` canceling Request 1.
  - **20–55 min (Build & Verify):** Write a custom fetch component/hook handling loading, empty, error, and stale-request cancellation.
  - **55–65 min (Lock-In):** List 3 cases where you do **NOT** need `useEffect` (derived state, event handlers, resetting via `key`).

#### Day 10
- [ ] **Done** | **Topic:** Sliding Window (Fixed & Variable Size) | **Evening Link:** [Day 10 Recall](evening-recall-plan.md#day-10)
- **Lectures:** [DSA Day 08](DSA/DSA_V2/day-08-sliding-window-fixed-size.md) + [DSA Day 09](DSA/DSA_V2/day-09-sliding-window-variable-size.md)
- **What to Study:** Reusing overlap (`+ enter - leave`) for fixed $K$, and `expand right -> shrink left` for variable conditions (*Longest Substring Without Repeating Chars*, *Min Window Substring*).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw `"abcabcbb"` with a hand-drawn `[left..right]` box sliding step-by-step and updating a `Map`.
  - **20–55 min (Code & Test):** Code *Max Sum Subarray K* and *Longest Substring Without Repeating Chars* (and *Min Size Subarray Sum*).
  - **55–65 min (Lock-In):** Write why variable sliding window is $O(2N) = O(N)$ despite having a `while` loop inside a `for` loop.

#### Day 11
- [ ] **Done** | **Topic:** Node.js Streams, Backpressure & Express Async Errors | **Evening Link:** [Day 11 Recall](evening-recall-plan.md#day-11)
- **Lectures:** [Node Day 08](Node/node-lectures/day-08-streams-and-backpressure.md) + [Node Day 17](Node/node-lectures/day-17-async-express-and-centralized-errors.md)
- **What to Study:** Constant-memory streaming (`highWaterMark`, `write() === false`, `drain`, `pipeline()` vs `pipe()`), and centralized 4-arg Express error handling.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a fast producer pouring water into a small bucket (`highWaterMark`) and pausing until `drain`. Draw Express `(req, res, next)` jumping to `(err, req, res, next)`.
  - **20–55 min (Code & Test):** Write a small `Transform` stream using `stream/promises` `pipeline()`, and write an `asyncHandler` wrapper + centralized error middleware.
  - **55–65 min (Lock-In):** Note why `pipe()` leaks streams on error while `pipeline()` cleans up automatically.

#### Day 12
- [ ] **Done** | **Topic:** System Design Caching & Stateless Load Balancing | **Evening Link:** [Day 12 Recall](evening-recall-plan.md#day-12)
- **Lectures:** [SD Day 11](SystemDesign/system-design-lectures/day-11-caching-fundamentals.md) + [SD Day 12](SystemDesign/system-design-lectures/day-12-load-balancing-and-stateless-services.md)
- **What to Study:** Cache-aside, write-through, TTL, cache stampede mitigation, L4 vs L7 load balancers, health checks, and why local memory state breaks horizontal scaling.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw Cache-Aside read/write paths + a "Thundering Herd / Cache Stampede" when a hot key expires, plus a mutex/single-flight fix.
  - **20–55 min (Design Exercise):** Add a Redis cache to a product catalog API: define key format, TTL, invalidation trigger, and fallback when Redis goes down.
  - **55–65 min (Lock-In):** Write 3 bullets comparing Cache-Aside vs Write-Through.

#### Day 13
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 13 Recall](evening-recall-plan.md#day-13)
- **00–40 min | Mistake Log Re-Solve:** Re-solve *3Sum*, *Longest Substring*, and attempt *Minimum Window Substring* (strict 20-min stuck cap).
- **40–105 min | Weekend Catch-Up (React Foundations):** Skim [React Day 01](React/react-lectures/day-01-react-ui-model-and-setup.md), [Day 02](React/react-lectures/day-02-jsx-and-expressions.md), [Day 03](React/react-lectures/day-03-components-and-composition.md), [Day 04](React/react-lectures/day-04-props-and-ui-composition.md), [Day 07](React/react-lectures/day-07-immutable-state-and-derived-values.md), [Day 08](React/react-lectures/day-08-state-ownership-and-lifting.md).
  - **Action:** Draw a component tree showing pure rendering, avoiding defining components inside components, immutable nested updates, and lifting state to the nearest common parent.

#### Day 14
> **Sunday — Catch-Up & Week 2 Test (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 14 Recall](evening-recall-plan.md#day-14)
- **00–55 min | Weekend Catch-Up (JS Functions/Errors & Node Runtime/Modules/Lifecycle):** Study [JS Day 06](Javascript/javascript-lectures/day-06-functions-parameters-and-callbacks.md), [JS Day 07](Javascript/javascript-lectures/day-07-errors-and-exception-flow.md), [Node Day 01](Node/node-lectures/day-01-node-runtime-and-architecture.md), [Node Day 03](Node/node-lectures/day-03-modules-packages-and-resolution.md), [Node Day 04](Node/node-lectures/day-04-process-configuration-and-lifecycle.md).
  - **Action:** Note `finally` return traps, CJS sync vs ESM async graph, circular dependency behavior, and `SIGTERM` graceful shutdown vs `uncaughtException`.
- **55–95 min | Week 2 Closed-Book Paper Test:** Draw Two Pointers vs Sliding Window triggers, React stale-fetch fix, Stream backpressure, and Cache Stampede on blank A4.

---

### Week 3: Prefix Sum, Lists, Stacks, Binary Search, React Perf, DBs & URL Shortener

#### Day 15
- [ ] **Done** | **Topic:** Prefix Sum + Linked List Reversals & Cycle Detection | **Evening Link:** [Day 15 Recall](evening-recall-plan.md#day-15)
- **Lectures:** [DSA Day 10](DSA/DSA_V2/day-10-prefix-sum-and-subarray-totals.md) + [DSA Day 12](DSA/DSA_V2/day-12-linked-list-reversals-and-cycle-detection.md)
- **What to Study:** `prefixSum - k` with a Map (*Subarray Sum Equals K*), 3-pointer in-place reversal (`prev`, `curr`, `next`), and Floyd's cycle detection + entry node.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw running sum array `[1, 2, 3]` with `Map { 0: 1 }` seed. Draw 4 linked list nodes and trace `prev/curr/next` arrow flips one by one.
  - **20–55 min (Code & Test):** Code *Subarray Sum Equals K*, *Reverse Linked List*, and *Linked List Cycle II*.
  - **55–65 min (Lock-In):** Note why negative numbers break Sliding Window and require Prefix Sum + Map.

#### Day 16
- [ ] **Done** | **Topic:** React Reducers, Context & Render Performance | **Evening Link:** [Day 16 Recall](evening-recall-plan.md#day-16)
- **Lectures:** [React Day 09](React/react-lectures/day-09-reducers-and-context.md) + [React Day 21](React/react-lectures/day-21-render-behavior-and-performance.md)
- **What to Study:** When `useReducer` beats multiple `useState`, why Context re-renders every consumer, state colocation, `children` prop composition, and `memo`/`useMemo`/`useCallback`.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a component tree showing how putting fast-changing state at the top re-renders the whole tree, and how moving it down (colocation) fixes it without `React.memo`.
  - **20–55 min (Refactor & Verify):** Split a Context into `StateContext` and `DispatchContext`, and fix an unstable object/callback prop breaking `React.memo`.
  - **55–65 min (Lock-In):** Write 3 bullets on *"When `useMemo` actually hurts performance"*.

#### Day 17
- [ ] **Done** | **Topic:** Monotonic Stack & Binary Search on Rotated Arrays | **Evening Link:** [Day 17 Recall](evening-recall-plan.md#day-17)
- **Lectures:** [DSA Day 14](DSA/DSA_V2/day-14-monotonic-stack-patterns.md) + [DSA Day 16](DSA/DSA_V2/day-16-binary-search-bounds-and-rotated-arrays.md)
- **What to Study:** Popping obsolete elements in $O(N)$ (*Daily Temperatures*, *Next Greater*), and binary search loop invariants (`low <= high`, sorted-half check in *Rotated Sorted Array*).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Trace `[73, 74, 75, 71, 69, 72, 76, 73]` pushing/popping indices on a paper stack. Trace `[4,5,6,7,0,1,2]` checking which half is sorted.
  - **20–55 min (Code & Test):** Code *Daily Temperatures* and *Search in Rotated Sorted Array*.
  - **55–65 min (Lock-In):** Write the exact `Math.floor(low + (high - low) / 2)` and `<=` vs `<` rules in Notebook B.

#### Day 18
- [ ] **Done** | **Topic:** MongoDB & PostgreSQL High-Yield Internals (MVCC & Locks) | **Evening Link:** [Day 18 Recall](evening-recall-plan.md#day-18)
- **Lectures:** [Node Day 24](Node/node-lectures/day-24-mongodb-aggregation-and-index-awareness.md) + [Node Day 27](Node/node-lectures/day-27-postgresql-and-pg-pool-lifecycle.md) + [Node Day 31](Node/node-lectures/day-31-postgresql-transactions-mvcc-and-locks.md)
- **What to Study:** MongoDB ESR index rule, Postgres `pg.Pool` client checkout (`pool.connect()`), MVCC snapshots, isolation anomalies, and `FOR UPDATE SKIP LOCKED`.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw why `pool.query('BEGIN')` corrupts pooled connections (queries hit different DB sockets!). Draw the ESR (Equality -> Sort -> Range) index order.
  - **20–55 min (Code/Trace):** Write a safe `withTransaction` checkout/commit/rollback/`release()` pattern and trace `FOR UPDATE SKIP LOCKED` for concurrent job workers.
  - **55–65 min (Lock-In):** Write the 3 isolation anomalies (dirty, non-repeatable, phantom) in simple English.

#### Day 19
- [ ] **Done** | **Topic:** Async Queues & Case Study: URL Shortener | **Evening Link:** [Day 19 Recall](evening-recall-plan.md#day-19)
- **Lectures:** [SD Day 13](SystemDesign/system-design-lectures/day-13-queues-and-asynchronous-processing.md) + [SD Day 36](SystemDesign/system-design-lectures/day-36-case-study-url-shortener.md)
- **What to Study:** Message queues vs logs, consumer groups, DLQs, and full URL Shortener design (Base62/counter IDs, read-heavy cache, hot keys, async click analytics).
- **Action Timeline:**
  - **00–25 min (Draw First — Closed Lecture):** On blank paper, run the 6-step interview method to design a URL Shortener from scratch (estimate QPS, schema, API, redirect cache).
  - **25–55 min (Compare & Refine):** Read SD Day 36 + SD Day 13. Add async analytics queue + hot-key handling in Red Pen.
  - **55–65 min (Lock-In):** Write 3 key trade-offs (random hash collision check vs counter/range IDs, 301 vs 302 redirect).

#### Day 20
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 20 Recall](evening-recall-plan.md#day-20)
- **00–40 min | Mistake Log Re-Solve:** Re-solve *Subarray Sum K*, *Daily Temperatures*, and *Rotated Sorted Array* cold.
- **40–105 min | Weekend Catch-Up (Linear DSA & SD Basics):**
  - Skim [DSA Day 11](DSA/DSA_V2/day-11-singly-and-doubly-linked-lists.md) (Dummy Head sentinel), [DSA Day 13](DSA/DSA_V2/day-13-stacks-and-expression-parsing.md) (*Valid Parentheses*, *Min Stack*), [DSA Day 15](DSA/DSA_V2/day-15-queues-circular-buffers-and-design.md) (`arr.shift()` $O(N)$ trap + Ring Buffer).
  - Skim [SD Day 01](SystemDesign/system-design-lectures/day-01-system-design-foundations.md), [SD Day 03](SystemDesign/system-design-lectures/day-03-requirements-and-quality-attributes.md), [SD Day 05](SystemDesign/system-design-lectures/day-05-latency-throughput-and-queues.md), [SD Day 06](SystemDesign/system-design-lectures/day-06-networking-and-request-lifecycle.md) (p99 tail latency, DNS/TCP/TLS hops, timeout ambiguity).

#### Day 21
> **Sunday — Catch-Up & Phase 1 Checkpoint (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 21 Recall](evening-recall-plan.md#day-21)
- **00–50 min | Weekend Catch-Up (JS Objects/Prototypes & Node Files/Buffers/Events):** Skim [JS Day 09](Javascript/javascript-lectures/day-09-objects-and-property-access.md), [JS Day 10](Javascript/javascript-lectures/day-10-prototypes-classes-and-inheritance.md), [JS Day 12](Javascript/javascript-lectures/day-12-built-in-data-structures-and-serialization.md), [Node Day 05](Node/node-lectures/day-05-files-paths-urls-and-safe-io.md), [Node Day 06](Node/node-lectures/day-06-buffers-encodings-and-serialization.md), [Node Day 07](Node/node-lectures/day-07-events-timers-and-resource-ownership.md) (prototype lookup, `structuredClone` vs JSON, path traversal, `Buffer.allocUnsafe`, `EventEmitter` synchronous dispatch + `error` event).
- **50–95 min | Day 21 Deep Recall Test:** Closed-book recall across all 5 subjects (Closures, Node Loop, React Perf, Linked List Reversal, Monotonic Stack, `pg.Pool`, URL Shortener).

---

### Week 4 (Days 22–30): Trees, Graphs, Heaps, 1D DP, SSR/Rate Limiter & Interview-Ready Launch

#### Day 22
- [ ] **Done** | **Topic:** Binary Trees DFS & BFS / LCA | **Evening Link:** [Day 22 Recall](evening-recall-plan.md#day-22)
- **Lectures:** [DSA Day 23](DSA/DSA_V2/day-23-binary-trees-dfs-and-properties.md) + [DSA Day 24](DSA/DSA_V2/day-24-binary-trees-bfs-views-and-lca.md)
- **What to Study:** Recursive DFS (*Invert Tree*, *Max Depth*, *Diameter*), Queue BFS (*Level Order*, *Right Side View*), and *Lowest Common Ancestor (LCA)*.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a 7-node tree. Write the bottom-up height returned at every node for *Diameter*, and trace Queue level-batching (`size = queue.length`) on paper.
  - **20–55 min (Code & Test):** Code *Diameter of Binary Tree*, *Right Side View*, and *LCA of Binary Tree*.
  - **55–65 min (Lock-In):** Note the difference between DFS call-stack space $O(H)$ and BFS queue width $O(N/2)$.

#### Day 23
- [ ] **Done** | **Topic:** Graphs (BFS/DFS Components & Topological Sort) | **Evening Link:** [Day 23 Recall](evening-recall-plan.md#day-23)
- **Lectures:** [DSA Day 26](DSA/DSA_V2/day-26-graphs-bfs-shortest-path-and-dfs-components.md) + [DSA Day 27](DSA/DSA_V2/day-27-cycle-detection-and-topological-sort.md)
- **What to Study:** Adjacency List, 2D grid DFS (*Number of Islands*), Multi-source BFS (*Rotting Oranges*), and Kahn's in-degree Topological Sort (*Course Schedule*).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a 4-course DAG with arrows + `inDegree[]` array and trace Kahn's queue step-by-step on paper.
  - **20–55 min (Code & Test):** Code *Number of Islands*, *Rotting Oranges*, and *Course Schedule I*.
  - **55–65 min (Lock-In):** Write the rule: *"Unweighted shortest path = BFS; cycle in directed graph = `processed !== V` or 3-color DFS."*

#### Day 24
- [ ] **Done** | **Topic:** Binary Heaps & 1D Dynamic Programming Core | **Evening Link:** [Day 24 Recall](evening-recall-plan.md#day-24)
- **Lectures:** [DSA Day 28](DSA/DSA_V2/day-28-binary-heaps-and-priority-queues.md) + [DSA Day 29](DSA/DSA_V2/day-29-dynamic-programming-1d-and-2d.md) *(1D DP section)*
- **What to Study:** Array-backed MinHeap (`2i+1`, `2i+2`), *Top K Frequent*, and 1D DP from recursion tree to table (*House Robber*, *Coin Change*).
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw Heap tree + flat array side-by-side. Draw *House Robber* recursion tree, circle duplicate subproblems in Red Pen, and convert to `dp[i]`.
  - **20–55 min (Code & Test):** Code `MinHeap` + *Top K Frequent* and *House Robber* + *Coin Change*.
  - **55–65 min (Lock-In):** Note why bounded MinHeap of size $K$ gives $O(N \log K)$ instead of $O(N \log N)$ sorting.

#### Day 25
- [ ] **Done** | **Topic:** React Custom Hooks, Error/Suspense & SSR/Hydration | **Evening Link:** [Day 25 Recall](evening-recall-plan.md#day-25)
- **Lectures:** [React Day 10](React/react-lectures/day-10-hook-rules-and-custom-hooks.md) + [React Day 20](React/react-lectures/day-20-error-loading-and-suspense-boundaries.md) + [React Day 23](React/react-lectures/day-23-server-rendering-and-hydration.md)
- **What to Study:** Hook call-order array, Error Boundaries vs `Suspense`, SSR HTML -> Hydration matching, Server Components vs Client Components.
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the SSR timeline (Server HTML -> Browser paints non-interactive UI -> JS bundle hydrates events). Mark where hydration mismatches happen (`Date.now()`, `window`).
  - **20–55 min (Trace & Audit):** Trace an async screen with Error Boundary + `Suspense` fallback and fix a simulated hydration mismatch.
  - **55–65 min (Lock-In):** Note 3 things Error Boundaries do NOT catch (event handlers, async `setTimeout`/Promises, SSR).

#### Day 26
- [ ] **Done** | **Topic:** CAP Consistency & Case Study: Distributed Rate Limiter | **Evening Link:** [Day 26 Recall](evening-recall-plan.md#day-26)
- **Lectures:** [SD Day 18](SystemDesign/system-design-lectures/day-18-consistency-models-and-cap.md) + [SD Day 37](SystemDesign/system-design-lectures/day-37-case-study-rate-limiter.md)
- **What to Study:** Linearizability vs eventual consistency, CAP under partitions, Token Bucket vs Sliding Window Log/Counter, Redis atomic enforcement, fail-open vs fail-closed.
- **Action Timeline:**
  - **00–25 min (Draw First — Closed Lecture):** Design a distributed Rate Limiter on blank paper (API gateway placement, Redis keys, algorithm choice, what happens if Redis crashes).
  - **25–55 min (Compare & Refine):** Read SD Day 37 + SD Day 18. Fix race-condition gaps (Redis Lua script) in Red Pen.
  - **55–65 min (Lock-In):** Write the Token Bucket vs Sliding Window trade-off table.

#### Day 27
> **Saturday — Catch-Up & Month-1 Mock #1 (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 27 Recall](evening-recall-plan.md#day-27)
- **00–45 min | Weekend Catch-Up (Node HTTP & Express APIs):** Skim [Node Day 09](Node/node-lectures/day-09-node-http-fundamentals.md), [Day 10](Node/node-lectures/day-10-networking-dns-tls-and-timeouts.md), [Day 13](Node/node-lectures/day-13-express-application-structure.md), [Day 14](Node/node-lectures/day-14-express-middleware-and-request-flow.md), [Day 18](Node/node-lectures/day-18-api-contracts-pagination-and-idempotency.md), [Day 19](Node/node-lectures/day-19-authentication-and-authorization-boundaries.md) (keep-alive, DNS thread-pool blocking, app factory, cursor pagination, idempotency keys, IDOR).
- **45–100 min | Month-1 Mock #1:** Solve 1 unseen Tree/Graph DSA problem (25 min, pen & paper first) + 1 Rate Limiter or URL Shortener design (25 min) speaking aloud. Log mistakes in Red Pen.

#### Day 28
> **Sunday — Catch-Up & Month-1 Mock #2 (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 28 Recall](evening-recall-plan.md#day-28)
- **00–45 min | Weekend Catch-Up (JS Async/GC & React Refs/Forms/Concurrency):** Skim [JS Day 18](Javascript/javascript-lectures/day-18-promises-and-composition.md), [Day 19](Javascript/javascript-lectures/day-19-async-await-errors-and-cleanup.md), [Day 21](Javascript/javascript-lectures/day-21-memory-reachability-and-garbage-collection.md), [React Day 11](React/react-lectures/day-11-refs-and-dom-interaction.md), [Day 14](React/react-lectures/day-14-forms-and-validation.md), [Day 22](React/react-lectures/day-22-concurrent-rendering-concepts.md) (`WeakMap`, `useRef`, `useTransition`).
- **45–95 min | Month-1 Mock #2:** Run a 45-min mixed mock using the interview questions in [React Day 21](React/react-lectures/day-21-render-behavior-and-performance.md) + [Node Day 40](Node/node-lectures/day-40-performance-and-debugging-case-studies.md) (1 React perf/bug scenario + 1 Node incident/DB question, speaking aloud).

#### Day 29
- [ ] **Done** | **Topic:** Month-1 Synthesis: DSA & JavaScript Integration | **Evening Link:** [Day 29 Recall](evening-recall-plan.md#day-29)
- **Lectures:** [DSA Day 30](DSA/DSA_V2/day-30-advanced-patterns-nodejs-dsa-and-interview-capstone.md) *(Interview Capstone section)* + [JS Day 28](Javascript/javascript-lectures/day-28-senior-javascript-interview-integration.md)
- **Action Timeline:**
  - **00–20 min (Review):** Scan your Notebook B Pattern Trigger Table and Mistake Log red-pen lines.
  - **20–65 min (Timed Drill):** Complete 2 timed DSA problems + JS senior synthesis output traps.

#### Day 30
> **DAY 30 INTERVIEW-READY MILESTONE**
- [ ] **Done** | **Topic:** Notification Service Case + Senior Work Stories | **Evening Link:** [Day 30 Recall](evening-recall-plan.md#day-30)
- **Lectures:** [SD Day 02](SystemDesign/system-design-lectures/day-02-design-interview-method.md) + [SD Day 38](SystemDesign/system-design-lectures/day-38-case-study-notification-service.md)
- **Action Timeline:**
  - **00–45 min (Timed System Design):** Design a Notification Service on blank paper in 40 mins (preferences, fan-out, provider retries, deduplication), then verify against SD Day 38.
  - **45–65 min (Career Prep):** Write 3 crisp 45-second stories from your 5+ years of work (hardest production bug, scaling fix, key architectural trade-off). **You are ready for interviews while continuing Stage 2.**

---

## Stage 2 (Months 2–3: Days 31–84) — Deep Mastery & 100% Workspace Completion

### Week 5: Binary Search Space, Recursion/Sort & System Diagrams/APIs

#### Day 31
- [ ] **Done** | **Topic:** Binary Search on Solution Space | **Evening Link:** [Day 31 Recall](evening-recall-plan.md#day-31)
- **Lecture:** [DSA Day 17](DSA/DSA_V2/day-17-binary-search-on-solution-space.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the `FFFFTTTT` feasibility bar for *Koko Eating Bananas* and write the `canFinish(mid)` math by hand.
  - **20–55 min (Code & Test):** Code *Koko Eating Bananas* and *Capacity To Ship Packages Within D Days*.
  - **55–65 min (Lock-In):** Log trigger: *"Minimize the maximum / minimum capacity within D days -> Binary Search on Answer."*

#### Day 32
- [ ] **Done** | **Topic:** Recursion Call Stack, Merge Sort, QuickSort & QuickSelect | **Evening Link:** [Day 32 Recall](evening-recall-plan.md#day-32)
- **Lectures:** [DSA Day 18](DSA/DSA_V2/day-18-recursion-fundamentals-and-call-stack.md) + [DSA Day 19](DSA/DSA_V2/day-19-merge-sort-and-quick-sort.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw recursion winding/unwinding stack + Merge Sort split tree + QuickSort partition swap.
  - **20–55 min (Code & Test):** Code *Merge Sort*, *QuickSelect* ($O(N)$ avg *Kth Largest*), and deep JSON tree flattening.
  - **55–65 min (Lock-In):** Note V8 ~10k stack limit, lack of TCO in Node, and `Array.sort()` TimSort.

#### Day 33
- [ ] **Done** | **Topic:** Architecture Diagrams, API Contracts & Data Modeling | **Evening Link:** [Day 33 Recall](evening-recall-plan.md#day-33)
- **Lectures:** [SD Day 07](SystemDesign/system-design-lectures/day-07-diagrams-and-architecture-communication.md), [SD Day 08](SystemDesign/system-design-lectures/day-08-api-and-interface-design.md) & [SD Day 09](SystemDesign/system-design-lectures/day-09-data-modeling-and-storage-choices.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw C4 context/container diagrams marking sync vs async edges and trust boundaries.
  - **20–55 min (Design Exercise):** Define REST endpoints, pagination, versioning, and relational vs document schema for a link/order service.
  - **55–65 min (Lock-In):** Note when to normalize vs denormalize.

#### Day 34
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 34 Recall](evening-recall-plan.md#day-34)
- **00–40 min | Mistake Log Re-Solve:** Re-solve *Koko Bananas* and *QuickSelect* cold.
- **40–105 min | Weekend Catch-Up (Modern JS):** Study [JS Day 11](Javascript/javascript-lectures/day-11-property-descriptors-and-immutability.md), [JS Day 13](Javascript/javascript-lectures/day-13-destructuring-spread-and-modern-operators.md), [JS Day 14](Javascript/javascript-lectures/day-14-iterables-iterators-generators-and-symbols.md), [JS Day 17](Javascript/javascript-lectures/day-17-modules-and-interoperability.md) (shallow freeze, spread sharing traps, lazy generators, ESM live bindings & circular imports).

#### Day 35
> **Sunday — Catch-Up & Week 5 Test (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 35 Recall](evening-recall-plan.md#day-35)
- **00–50 min | Weekend Catch-Up (React UI Features):** Study [React Day 15](React/react-lectures/day-15-accessibility-and-semantic-ui.md), [React Day 16](React/react-lectures/day-16-routing-and-navigation.md), [React Day 18](React/react-lectures/day-18-styling-and-design-systems.md) (keyboard focus/ARIA contracts, URL as state, design tokens).
- **50–90 min | Week 5 Paper Test:** Closed-book recall of `canFinish()`, QuickSelect, ESM live bindings, and C4 trust boundaries.

---

### Week 6: Backtracking Mastery, React Testing & System Storage/Replication

#### Day 36
- [ ] **Done** | **Topic:** Recursion Trees & Backtracking Core | **Evening Link:** [Day 36 Recall](evening-recall-plan.md#day-36)
- **Lecture:** [DSA Day 20](DSA/DSA_V2/day-20-recursion-trees-and-backtracking-core.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the full decision tree for *Generate Parentheses* (`n=2`) and circle pruned invalid branches (`close > open`).
  - **20–55 min (Code & Test):** Code *Generate Parentheses* and *Letter Combinations of a Phone Number* using Choose -> Explore -> Unchoose.
  - **55–65 min (Lock-In):** Note why mutating + popping (`push/pop`) beats copying arrays on every branch.

#### Day 37
- [ ] **Done** | **Topic:** Subsets, Permutations & Combinations | **Evening Link:** [Day 37 Recall](evening-recall-plan.md#day-37)
- **Lecture:** [DSA Day 21](DSA/DSA_V2/day-21-subsets-permutations-and-combinations.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the `Subsets II` tree on `[1, 2, 2]` and trace the duplicate-skip condition (`i > start && nums[i] === nums[i-1]`).
  - **20–55 min (Code & Test):** Code *Subsets II*, *Permutations*, and *Combination Sum*.
  - **55–65 min (Lock-In):** Write the difference between `startIndex` (Subsets/Combos) and `used[]` (Permutations).

#### Day 38
- [ ] **Done** | **Topic:** React Component Boundaries & User-Centric Testing | **Evening Link:** [Day 38 Recall](evening-recall-plan.md#day-38)
- **Lectures:** [React Day 17](React/react-lectures/day-17-component-architecture-and-data-boundaries.md) + [React Day 19](React/react-lectures/day-19-testing-react-applications.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw feature folder boundaries keeping API clients separate from UI components.
  - **20–55 min (Practice):** Write an async form-submit test plan using accessible queries (`getByRole`, `findByText`) rather than internal component state.
  - **55–65 min (Lock-In):** Note why testing implementation details breaks on refactors.

#### Day 39
- [ ] **Done** | **Topic:** 2D Grid Backtracking & N-Queens | **Evening Link:** [Day 39 Recall](evening-recall-plan.md#day-39)
- **Lecture:** [DSA Day 22](DSA/DSA_V2/day-22-grid-backtracking-and-n-queens.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a 4x4 grid for *Word Search* showing `#` mark/unmark, and a 4x4 chess board proving diagonal keys (`r - c` and `r + c`).
  - **20–55 min (Code & Test):** Code *Word Search* and *N-Queens*.
  - **55–65 min (Lock-In):** Note why forgetting to restore `board[r][c]` breaks sibling search paths.

#### Day 40
- [ ] **Done** | **Topic:** Indexes, Object Storage/CDN & Read Replication | **Evening Link:** [Day 40 Recall](evening-recall-plan.md#day-40)
- **Lectures:** [SD Day 10](SystemDesign/system-design-lectures/day-10-indexes-and-query-patterns.md), [SD Day 14](SystemDesign/system-design-lectures/day-14-object-storage-and-content-delivery.md) & [SD Day 15](SystemDesign/system-design-lectures/day-15-replication-and-read-scaling.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw signed S3 upload + CDN cache-control + Primary/Replica lag timeline.
  - **20–55 min (Design Exercise):** Propose compound indexes for 3 queries and mark which reads tolerate replica lag vs must hit Primary.
  - **55–65 min (Lock-In):** Note index write amplification and CDN invalidation bounds.

#### Day 41
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 41 Recall](evening-recall-plan.md#day-41)
- **00–40 min | Mistake Log Re-Solve:** Re-solve *Subsets II*, *Combination Sum*, and *Word Search* cold.
- **40–105 min | Weekend Catch-Up (JS Meta/Regex & Node Workers/Shutdown):** Study [JS Day 15](Javascript/javascript-lectures/day-15-regular-expressions-and-text-processing.md) (ReDoS), [JS Day 16](Javascript/javascript-lectures/day-16-symbols-reflection-and-proxies.md), [Node Day 11](Node/node-lectures/day-11-worker-threads-and-child-processes.md) (Worker pool vs Cluster), [Node Day 12](Node/node-lectures/day-12-testing-diagnostics-observability-and-shutdown.md) (`monitorEventLoopDelay`, graceful drain).

#### Day 42
> **Sunday — Catch-Up & Phase 2 Checkpoint (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 42 Recall](evening-recall-plan.md#day-42)
- **00–50 min | Weekend Catch-Up (Express Validation & Security):** Study [Node Day 15](Node/node-lectures/day-15-express-routing-and-route-parameters.md), [Node Day 16](Node/node-lectures/day-16-express-input-validation-and-serialization.md) (mass assignment, body limits), [Node Day 20](Node/node-lectures/day-20-express-security-and-http-testing.md) (CORS `OPTIONS` + `*` credential trap, `supertest`).
- **50–90 min | Phase 2 Checkpoint:** Closed-book paper test on Backtracking, React Testing, Replication Lag, CDN, Worker Threads, and Express Security.

---

### Week 7: Binary Search Trees, Sharding/DR & Complete MongoDB Mastery

#### Day 43
- [ ] **Done** | **Topic:** Binary Search Trees (Validation, CRUD & Kth Smallest) | **Evening Link:** [Day 43 Recall](evening-recall-plan.md#day-43)
- **Lecture:** [DSA Day 25](DSA/DSA_V2/day-25-binary-search-trees-crud-and-validation.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw a deceptive invalid BST (`5 -> right: 6 -> left: 4`) proving why `(min, max)` range bounds are mandatory. Draw 2-child node deletion.
  - **20–55 min (Code & Test):** Code *Validate BST*, *Delete Node in BST*, and *Kth Smallest in BST*.
  - **55–65 min (Lock-In):** Note skewed BST $O(N)$ risk vs balanced $O(\log N)$.

#### Day 44
- [ ] **Done** | **Topic:** Sharding, Distributed Data Integrity & Search Models | **Evening Link:** [Day 44 Recall](evening-recall-plan.md#day-44)
- **Lectures:** [SD Day 16](SystemDesign/system-design-lectures/day-16-partitioning-and-sharding.md), [SD Day 17](SystemDesign/system-design-lectures/day-17-transactions-and-data-integrity.md) & [SD Day 19](SystemDesign/system-design-lectures/day-19-search-and-read-models.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw hash vs range shard key skew + DB-to-Search-Index sync lag.
  - **20–55 min (Design Exercise):** Pick & defend a partition key for an event store; define transaction boundary for money transfer.
  - **55–65 min (Lock-In):** Note why search indexes cannot act as primary ACID storage.

#### Day 45
- [ ] **Done** | **Topic:** MongoDB Driver Lifecycle, CRUD & Document Modeling | **Evening Link:** [Day 45 Recall](evening-recall-plan.md#day-45)
- **Lectures:** [Node Day 21](Node/node-lectures/day-21-mongodb-driver-lifecycle-and-bson.md), [Node Day 22](Node/node-lectures/day-22-mongodb-crud-from-node.md) & [Node Day 23](Node/node-lectures/day-23-mongodb-access-patterns-and-document-shape.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw Order/Product schema comparing Embedding vs Referencing vs Bucket pattern (avoiding the 16MB unbounded-array trap).
  - **20–55 min (Code/Trace):** Build singleton `MongoClient` module + atomic `$set`/`$inc` updates with `w: "majority"`.
  - **55–65 min (Lock-In):** Note why per-request `MongoClient` exhausts connections.

#### Day 46
- [ ] **Done** | **Topic:** MongoDB Aggregation, ESR Indexes, Transactions & Express | **Evening Link:** [Day 46 Recall](evening-recall-plan.md#day-46)
- **Lectures:** [Node Day 24](Node/node-lectures/day-24-mongodb-aggregation-and-index-awareness.md), [Node Day 25](Node/node-lectures/day-25-mongodb-atomicity-transactions-and-retries.md) & [Node Day 26](Node/node-lectures/day-26-mongodb-in-express.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw ESR (Equality -> Sort -> Range) compound index alignment + `$match` early-filtering pipeline.
  - **20–55 min (Code/Trace):** Optimize slow aggregation + write transient-transaction retry wrapper + sanitize Express filter inputs against `$where`/operator injection.
  - **55–65 min (Lock-In):** Note 100MB in-memory sort limit & `COLLSCAN` vs `IXSCAN`.

#### Day 47
- [ ] **Done** | **Topic:** Data Lifecycle, Backups & Multi-Region Systems | **Evening Link:** [Day 47 Recall](evening-recall-plan.md#day-47)
- **Lectures:** [SD Day 20](SystemDesign/system-design-lectures/day-20-data-lifecycle-backup-and-recovery.md) & [SD Day 21](SystemDesign/system-design-lectures/day-21-multi-region-design.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw Active-Passive vs Active-Active multi-region failover + write-conflict hazard.
  - **20–55 min (Design Exercise):** Set RPO/RTO targets and outline a restore-verification drill.
  - **55–65 min (Lock-In):** Note why replication is NOT a backup.

#### Day 48
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 48 Recall](evening-recall-plan.md#day-48)
- **00–40 min | Mistake Log Re-Solve:** Re-solve *Validate BST*, *Delete BST*, and 2 Tree/Graph red-pen problems cold.
- **40–105 min | Weekend Catch-Up (JS Perf, Testing & Debugging):** Study [JS Day 22](Javascript/javascript-lectures/day-22-performance-and-algorithmic-reasoning.md), [JS Day 23](Javascript/javascript-lectures/day-23-testing-javascript-behavior.md), [JS Day 24](Javascript/javascript-lectures/day-24-debugging-and-language-failures.md) (fake time, async trace minimization, memory amplification).

#### Day 49
> **Sunday — Catch-Up & Week 7 Test (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 49 Recall](evening-recall-plan.md#day-49)
- **00–55 min | Weekend Catch-Up (React Frameworks, Security & TypeScript):** Study [React Day 24](React/react-lectures/day-24-react-frameworks-and-data-loading.md), [React Day 25](React/react-lectures/day-25-security-and-trust-boundaries.md), [React Day 26](React/react-lectures/day-26-typescript-with-react.md) (discriminated UI state unions, XSS/unsafe URLs, server authorization).
- **55–90 min | Week 7 Paper Test:** Closed-book recall of BST bounds, Sharding skew, MongoDB ESR, RPO/RTO, and React TS state unions.

---

### Week 8: Complete PostgreSQL Mastery + Distributed Reliability & Chat/Feed Cases

#### Day 50
- [ ] **Done** | **Topic:** PostgreSQL Pool, Parameterized CRUD & Constraints | **Evening Link:** [Day 50 Recall](evening-recall-plan.md#day-50)
- **Lectures:** [Node Day 27](Node/node-lectures/day-27-postgresql-and-pg-pool-lifecycle.md), [Node Day 28](Node/node-lectures/day-28-parameterized-sql-crud.md) & [Node Day 29](Node/node-lectures/day-29-relational-correctness-for-apis.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw `pg.Pool` tuning (`max`, `idleTimeoutMillis`, `connectionTimeoutMillis`) and zero-downtime `NOT NULL` column migration steps.
  - **20–55 min (Code/Trace):** Write parameterized `$1` CRUD with `RETURNING` and map PG error codes `23505`/`23503` to HTTP `409`/`400`.
  - **55–65 min (Lock-In):** Note SQLi risk on dynamic table/column identifiers.

#### Day 51
- [ ] **Done** | **Topic:** SQL Composition, EXPLAIN & PostgreSQL in Express | **Evening Link:** [Day 51 Recall](evening-recall-plan.md#day-51)
- **Lectures:** [Node Day 30](Node/node-lectures/day-30-sql-composition-and-performance-awareness.md) + [Node Day 32](Node/node-lectures/day-32-postgresql-in-express.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw N+1 loop queries vs a single JOIN/CTE + `EXPLAIN (ANALYZE, BUFFERS)`.
  - **20–55 min (Code/Trace):** Build reusable `withTransaction` helper with `statement_timeout` & guaranteed `client.release()`.
  - **55–65 min (Lock-In):** Note `Seq Scan` vs `Index Scan` selectivity threshold.

#### Day 52
- [ ] **Done** | **Topic:** Timeouts, Idempotency & Distributed Coordination/Locks | **Evening Link:** [Day 52 Recall](evening-recall-plan.md#day-52)
- **Lectures:** [SD Day 22](SystemDesign/system-design-lectures/day-22-timeouts-retries-and-deadlines.md), [SD Day 23](SystemDesign/system-design-lectures/day-23-idempotency-and-message-delivery.md) & [SD Day 24](SystemDesign/system-design-lectures/day-24-ordering-and-coordination.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw retry storm without jitter + transactional outbox + fencing token protecting against GC-pause split-brain.
  - **20–55 min (Design Exercise):** Design payment idempotency key record (scope, concurrency lock, replay response).
  - **55–65 min (Lock-In):** Note why a distributed lock is not a simple local mutex.

#### Day 53
- [ ] **Done** | **Topic:** Resilience Patterns, Sagas & Case Study: Social Feed | **Evening Link:** [Day 53 Recall](evening-recall-plan.md#day-53)
- **Lectures:** [SD Day 25](SystemDesign/system-design-lectures/day-25-resilience-patterns.md), [SD Day 26](SystemDesign/system-design-lectures/day-26-sagas-and-workflows.md) & [SD Day 39](SystemDesign/system-design-lectures/day-39-case-study-social-feed.md)
- **Action Timeline:**
  - **00–20 min (Draw First):** Draw Circuit Breaker states + Saga compensation flow + Social Feed hybrid fan-out on paper.
  - **20–55 min (Compare & Refine):** Trace celebrity fan-out-on-read vs regular fan-out-on-write + cursor pagination.
  - **55–65 min (Lock-In):** Note why Saga compensation is a forward action, not a true rollback.

#### Day 54
- [ ] **Done** | **Topic:** Case Study: Real-Time Chat / Messaging | **Evening Link:** [Day 54 Recall](evening-recall-plan.md#day-54)
- **Lecture:** [SD Day 40](SystemDesign/system-design-lectures/day-40-case-study-messaging.md)
- **Action Timeline:**
  - **00–25 min (Draw First — Closed Lecture):** Design a 1:1 and group chat system on blank paper (WebSocket gateway, Redis Pub/Sub, DB schema, presence, offline queue).
  - **25–55 min (Compare & Refine):** Read SD Day 40. Add per-conversation ordering + client-side dedup ID on reconnect in Red Pen.
  - **55–65 min (Lock-In):** Write 3 key messaging trade-offs in Notebook A.

#### Day 55
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 55 Recall](evening-recall-plan.md#day-55)
- **00–40 min | Mistake Log Re-Solve:** Re-solve red-pen items from `DSA Days 26–28` (Graphs, Topo Sort, Heaps).
- **40–105 min | Weekend Catch-Up (JS Security, Service Boundaries & Concurrency):** Study [JS Day 25](Javascript/javascript-lectures/day-25-security-relevant-javascript.md), [JS Day 26](Javascript/javascript-lectures/day-26-javascript-boundaries-for-services.md), [JS Day 27](Javascript/javascript-lectures/day-27-concurrency-and-resource-safe-async.md) (prototype pollution, pure core/side-effect edges, bounded concurrency).

#### Day 56
> **Sunday — Catch-Up & Week 8 Test (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 56 Recall](evening-recall-plan.md#day-56)
- **00–50 min | Weekend Catch-Up (React Production & Capstone):** Study [React Day 27](React/react-lectures/day-27-production-readiness-and-diagnostics.md) & [React Day 28](React/react-lectures/day-28-react-capstone-and-mastery-review.md) (bundle size, release/rollback checklist, full feature architecture).
- **50–90 min | Week 8 Paper Test:** Redraw Social Feed + Chat + Saga compensation + `withTransaction` from memory.

---

### Week 9: 2D DP, Advanced DSA + Node Service Reliability & File Storage Case

#### Day 57
- [ ] **Done** | **Topic:** Full 2D Dynamic Programming & Space Compression | **Evening Link:** [Day 57 Recall](evening-recall-plan.md#day-57)
- **Lecture:** [DSA Day 29](DSA/DSA_V2/day-29-dynamic-programming-1d-and-2d.md) *(2D DP & LIS section)*
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the 2D grid for *Unique Paths* and the `items x capacity` table for *0/1 Knapsack*; fill cells by hand.
  - **20–55 min (Code & Test):** Code *Longest Increasing Subsequence*, *Unique Paths*, and *0/1 Knapsack* (including 1D rolling-array compression).
  - **55–65 min (Lock-In):** Note why 1D Knapsack loops capacity backward (`w` from `W` down to `weight`).

#### Day 58
- [ ] **Done** | **Topic:** Merge Intervals, Trie, Union-Find & Node Cooperative Yielding | **Evening Link:** [Day 58 Recall](evening-recall-plan.md#day-58)
- **Lecture:** [DSA Day 30](DSA/DSA_V2/day-30-advanced-patterns-nodejs-dsa-and-interview-capstone.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw Trie prefix nodes + Disjoint Set `parent[]` with path compression + interval timeline bars.
  - **20–55 min (Code & Test):** Code *Merge Intervals*, *Implement Trie*, *Redundant Connection* (Union-Find), and cooperative `setImmediate()` chunking.
  - **55–65 min (Lock-In):** Write the complete Complexity Cheat Matrix in Notebook B.

#### Day 59
- [ ] **Done** | **Topic:** Layered Backend Architecture & Resilient Retries | **Evening Link:** [Day 59 Recall](evening-recall-plan.md#day-59)
- **Lectures:** [Node Day 33](Node/node-lectures/day-33-layered-backend-architecture.md) + [Node Day 34](Node/node-lectures/day-34-deadlines-retries-and-idempotency.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw Controller -> Service -> Repository dependency boundaries + deadline propagation across HTTP hops.
  - **20–55 min (Code/Refactor):** Refactor a fat route into 3 layers + build a jittered retry fetch wrapper with `AbortController`.
  - **55–65 min (Lock-In):** Note why business logic must never import Express `req`/`res`.

#### Day 60
- [ ] **Done** | **Topic:** Node.js Distributed Caching, Rate Limiting & Background Queues | **Evening Link:** [Day 60 Recall](evening-recall-plan.md#day-60)
- **Lectures:** [Node Day 35](Node/node-lectures/day-35-caching-and-rate-limiting.md) + [Node Day 36](Node/node-lectures/day-36-queues-and-background-work.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw cache-aside mutex lock + BullMQ job states (`waiting -> active -> backoff -> DLQ`).
  - **20–55 min (Code/Trace):** Trace stampede mutex + idempotent job consumer with graceful `SIGTERM` drain.
  - **55–65 min (Lock-In):** Note how poison-pill jobs are isolated to the DLQ.

#### Day 61
- [ ] **Done** | **Topic:** Case Study: File Storage & Sharing Service | **Evening Link:** [Day 61 Recall](evening-recall-plan.md#day-61)
- **Lecture:** [SD Day 41](SystemDesign/system-design-lectures/day-41-case-study-file-storage.md)
- **Action Timeline:**
  - **00–25 min (Draw First — Closed Lecture):** Design a secure upload/scan/share/delete service on blank paper (multipart pre-signed URLs, chunking, metadata DB, CDN).
  - **25–55 min (Compare & Refine):** Read SD Day 41. Fix metadata-vs-object divergence on failed uploads/deletes in Red Pen.
  - **55–65 min (Lock-In):** Note why Node APIs never proxy multi-GB uploads through Express memory.

#### Day 62
> **Saturday — Catch-Up & Re-Solve (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 62 Recall](evening-recall-plan.md#day-62)
- **00–40 min | Mistake Log Re-Solve:** Re-solve *0/1 Knapsack*, *Trie*, and *Redundant Connection* cold.
- **40–105 min | Weekend Catch-Up (Distributed Ops & Service Boundaries):** Study [SD Day 27](SystemDesign/system-design-lectures/day-27-observability-and-diagnosis.md), [SD Day 28](SystemDesign/system-design-lectures/day-28-security-and-threat-modeling.md), [SD Day 29](SystemDesign/system-design-lectures/day-29-monoliths-and-service-boundaries.md), [SD Day 30](SystemDesign/system-design-lectures/day-30-service-communication-and-discovery.md) (RED/USE metrics, threat modeling, monolith-first vs microservices, sync vs async events).

#### Day 63
> **Sunday — Catch-Up & Phase 3 Checkpoint (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 63 Recall](evening-recall-plan.md#day-63)
- **00–55 min | Weekend Catch-Up (Node Observability, Security & Testing):** Study [Node Day 37](Node/node-lectures/day-37-observability-and-production-operations.md), [Node Day 38](Node/node-lectures/day-38-security-review-of-a-node-backend.md), [Node Day 39](Node/node-lectures/day-39-testing-strategy-across-boundaries.md) (Pino vs `console.log`, liveness vs readiness, SSRF/ReDoS, test pyramid).
- **55–90 min | Phase 3 Checkpoint:** Closed-book paper test on 2D DP, Trie, Union-Find, Queues/DLQ, File Storage, Observability, and SSRF.

---

### Week 10: Senior Production Debugging, SLOs/DR & Backend/System Capstones

#### Day 64
- [ ] **Done** | **Topic:** Node.js Performance & Production Debugging Case Studies | **Evening Link:** [Day 64 Recall](evening-recall-plan.md#day-64)
- **Lecture:** [Node Day 40](Node/node-lectures/day-40-performance-and-debugging-case-studies.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the incident triage tree separating CPU event-loop blocking, microtask starvation, slow DB I/O, and pool starvation.
  - **20–55 min (Diagnose):** Work through the heap-snapshot closure leak & timeout storm RCAs.
  - **55–65 min (Lock-In):** Write a 4-line production RCA template.

#### Day 65
- [ ] **Done** | **Topic:** Designing a Reliable Node Backend & Senior Integration | **Evening Link:** [Day 65 Recall](evening-recall-plan.md#day-65)
- **Lectures:** [Node Day 41](Node/node-lectures/day-41-designing-a-reliable-backend-system.md) + [Node Day 42](Node/node-lectures/day-42-senior-integration-review-and-capstone.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Build a 10-point Backend Audit Checklist on paper (pools, shutdown, idempotency, security, observability).
  - **20–55 min (Audit & Design):** Run an architectural risk audit on a full-stack Node service and propose fixes with trade-offs.
  - **55–65 min (Lock-In):** Note 3 non-dogmatic trade-off answers.

#### Day 66
- [ ] **Done** | **Topic:** Schema Evolution, Deployment/Canaries & SLOs/Error Budgets | **Evening Link:** [Day 66 Recall](evening-recall-plan.md#day-66)
- **Lectures:** [SD Day 31](SystemDesign/system-design-lectures/day-31-configuration-and-evolution.md), [SD Day 32](SystemDesign/system-design-lectures/day-32-deployment-and-orchestration.md) & [SD Day 33](SystemDesign/system-design-lectures/day-33-slos-and-error-budgets.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw the Expand-and-Contract DB migration timeline while v1 and v2 code both run.
  - **20–55 min (Design Exercise):** Define SLIs/SLOs and an error-budget release rule for a read API.
  - **55–65 min (Lock-In):** Note why persistent data makes instant rollbacks risky.

#### Day 67
- [ ] **Done** | **Topic:** Capacity/Cost Autoscaling & Disaster Recovery Readiness | **Evening Link:** [Day 67 Recall](evening-recall-plan.md#day-67)
- **Lectures:** [SD Day 34](SystemDesign/system-design-lectures/day-34-capacity-cost-and-autoscaling.md) + [SD Day 35](SystemDesign/system-design-lectures/day-35-disaster-recovery-and-readiness.md)
- **Action Timeline:**
  - **00–20 min (Note & Draw):** Draw scaling signal -> instance warm-up delay -> overload trap.
  - **20–55 min (Design Exercise):** Write a short DR runbook & restore drill for API + DB + Cache + Queue.
  - **55–65 min (Lock-In):** Note why CPU utilization alone can mislead autoscalers during I/O saturation.

#### Day 68
- [ ] **Done** | **Topic:** Senior JavaScript Interview Integration | **Evening Link:** [Day 68 Recall](evening-recall-plan.md#day-68)
- **Lecture:** [JS Day 28](Javascript/javascript-lectures/day-28-senior-javascript-interview-integration.md)
- **Action Timeline:**
  - **00–20 min (Audit on Paper):** Read the integration service module; mark async, memory, security, and performance bugs in Red Pen.
  - **20–55 min (Fix & Defend):** Write fixes with explicit trade-offs.
  - **55–65 min (Lock-In):** Add any missed JS language-vs-host edge case to Notebook A.

#### Day 69
> **Saturday — Linear DSA & Pattern Review + Mistake Sweep (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 69 Recall](evening-recall-plan.md#day-69)
- **00–45 min:** Review the Cheat Sheets & Interview Q&A sections of [DSA Day 04](DSA/DSA_V2/day-04-objects-maps-sets-and-hash-tables.md), [DSA Day 06](DSA/DSA_V2/day-06-two-pointers-opposing-and-symmetrical.md), and [DSA Day 09](DSA/DSA_V2/day-09-sliding-window-variable-size.md).
- **45–105 min (Mistake Sweep):** Re-solve your 3 hardest red-pen problems from `DSA Days 01–15` cold on paper + code.

#### Day 70
> **Sunday — Full System Design Capstone (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 70 Recall](evening-recall-plan.md#day-70)
- **00–60 min:** Complete [SD Day 42](SystemDesign/system-design-lectures/day-42-capstone-and-interview-review.md) — 45-min timed Ticket Booking or Order Processing design on blank paper + 15-min risk & bottleneck review.
- **60–90 min (Week 10 Paper Test):** Closed-book recall of Node Debugging, Expand-Contract migrations, SLOs, and DR.

---

### Week 11: Timed Mixed Drills & Full Senior Mock Interviews

#### Day 71
- [ ] **Done** | **Topic:** Timed DSA Drill #1 (Stacks, Queues, Lists, Windows) | **Evening Link:** [Day 71 Recall](evening-recall-plan.md#day-71)
- **Lectures:** [DSA Day 12](DSA/DSA_V2/day-12-linked-list-reversals-and-cycle-detection.md) + [DSA Day 14](DSA/DSA_V2/day-14-monotonic-stack-patterns.md) *(Practice Problems)*
- **Action Timeline:**
  - **00–15 min:** Pick 2 unseen mediums; complete pen-and-paper Steps 1–4 ONLY (example, naive, bottleneck, pattern).
  - **15–60 min:** Code both cleanly under strict timer.
  - **60–65 min:** Log any missed clue in Red Pen in Notebook B.

#### Day 72
- [ ] **Done** | **Topic:** React Deep Sprint & Debugging | **Evening Link:** [Day 72 Recall](evening-recall-plan.md#day-72)
- **Lectures:** [React Day 06](React/react-lectures/day-06-events-and-state-snapshots.md), [React Day 12](React/react-lectures/day-12-effects-and-synchronization.md), [React Day 13](React/react-lectures/day-13-async-data-and-request-lifecycles.md), [React Day 21](React/react-lectures/day-21-render-behavior-and-performance.md), [React Day 27](React/react-lectures/day-27-production-readiness-and-diagnostics.md)
- **Action Timeline:**
  - **00–25 min:** Skim the summary & tricky edge cases across these 5 main React lectures.
  - **25–65 min:** Solve 3 senior React debugging scenarios on paper (fetch waterfalls, stale WebSocket closures, 10k-row lag -> virtualization).

#### Day 73
- [ ] **Done** | **Topic:** Timed DSA Drill #2 (Binary Search, Trees, Graphs, Heaps) | **Evening Link:** [Day 73 Recall](evening-recall-plan.md#day-73)
- **Lectures:** [DSA Day 17](DSA/DSA_V2/day-17-binary-search-on-solution-space.md), [DSA Day 24](DSA/DSA_V2/day-24-binary-trees-bfs-views-and-lca.md) + [DSA Day 27](DSA/DSA_V2/day-27-cycle-detection-and-topological-sort.md) *(Practice Problems)*
- **Action Timeline:**
  - **00–15 min:** Pen-and-paper Steps 1–4 for 1 Binary Search/Interval + 1 Tree/Graph problem.
  - **15–60 min:** Code both under timer, speaking decisions aloud.
  - **60–65 min:** Red-pen Mistake Log update.

#### Day 74
- [ ] **Done** | **Topic:** JS & Node.js Senior Synthesis Sprint | **Evening Link:** [Day 74 Recall](evening-recall-plan.md#day-74)
- **Lectures:** [JS Day 20](Javascript/javascript-lectures/day-20-jobs-microtasks-and-scheduling.md), [JS Day 28](Javascript/javascript-lectures/day-28-senior-javascript-interview-integration.md) + [Node Day 02](Node/node-lectures/day-02-event-loop-and-scheduling.md), [Node Day 08](Node/node-lectures/day-08-streams-and-backpressure.md), [Node Day 17](Node/node-lectures/day-17-async-express-and-centralized-errors.md), [Node Day 38](Node/node-lectures/day-38-security-review-of-a-node-backend.md)
- **Action Timeline:**
  - **00–65 min:** Rapid output traces + API security/idempotency/event-loop verbal checks.

#### Day 75
- [ ] **Done** | **Topic:** System Design Failure & Scaling Sprint | **Evening Link:** [Day 75 Recall](evening-recall-plan.md#day-75)
- **Lectures:** [SD Day 16](SystemDesign/system-design-lectures/day-16-partitioning-and-sharding.md), [SD Day 22](SystemDesign/system-design-lectures/day-22-timeouts-retries-and-deadlines.md), [SD Day 25](SystemDesign/system-design-lectures/day-25-resilience-patterns.md)
- **Action Timeline:**
  - **00–65 min:** Trace 3 failure scenarios on paper (hot shard partition, retry storm, stale cache + replica lag).

#### Day 76
> **Saturday — Full Senior Mock #1 (2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 76 Recall](evening-recall-plan.md#day-76)
- **00–50 min:** 1 unseen DSA medium/hard (pen & paper first, speak every thought out loud).
- **50–100 min:** 1 timed System Design (e.g., E-Commerce Flash-Sale Checkout or Distributed Job Scheduler).
- **100–120 min:** Red-pen post-mortem in Notebook B & A.

#### Day 77
> **Sunday — Full Senior Mock #2 (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 77 Recall](evening-recall-plan.md#day-77)
- **00–50 min:** React UI Architecture / Machine Coding + Render Optimization walkthrough.
- **50–100 min:** Node.js + Postgres + MongoDB Production Debugging & Security Q&A.

---

### Week 12: Mistake-Log Zeroing & Final Polish

#### Day 78
- [ ] **Done** | **Topic:** Mistake Log Sweep #1 (Weeks 1–6 DSA) | **Evening Link:** [Day 78 Recall](evening-recall-plan.md#day-78)
- **Action Timeline:**
  - **00–65 min:** Re-solve your 3 hardest red-pen DSA problems from Weeks 1–6 cold on paper + code. Zero hints allowed.

#### Day 79
- [ ] **Done** | **Topic:** Mistake Log Sweep #2 (Weeks 7–10 DSA) | **Evening Link:** [Day 79 Recall](evening-recall-plan.md#day-79)
- **Action Timeline:**
  - **00–65 min:** Re-solve your 3 hardest red-pen DSA problems from Weeks 7–10 cold on paper + code.

#### Day 80
- [ ] **Done** | **Topic:** System Design Rapid-Fire | **Evening Link:** [Day 80 Recall](evening-recall-plan.md#day-80)
- **Lectures:** [SD Day 36](SystemDesign/system-design-lectures/day-36-case-study-url-shortener.md), [SD Day 37](SystemDesign/system-design-lectures/day-37-case-study-rate-limiter.md), [SD Day 38](SystemDesign/system-design-lectures/day-38-case-study-notification-service.md), [SD Day 39](SystemDesign/system-design-lectures/day-39-case-study-social-feed.md), [SD Day 40](SystemDesign/system-design-lectures/day-40-case-study-messaging.md)
- **Action Timeline:**
  - **00–65 min:** 12–15 minutes each on blank A4: draw URL Shortener, Rate Limiter, Notification, Social Feed, and Chat — focus only on bottlenecks & trade-offs.

#### Day 81
- [ ] **Done** | **Topic:** Senior Reliability & Behavioral Stories | **Evening Link:** [Day 81 Recall](evening-recall-plan.md#day-81)
- **Lectures:** [Node Day 37](Node/node-lectures/day-37-observability-and-production-operations.md) + [Node Day 42](Node/node-lectures/day-42-senior-integration-review-and-capstone.md)
- **Action Timeline:**
  - **00–65 min:** Review reliability checklist + polish 4 behavioral/architecture stories from your 5+ years of work.

#### Day 82
- [ ] **Done** | **Topic:** Final Timed DSA Simulation | **Evening Link:** [Day 82 Recall](evening-recall-plan.md#day-82)
- **Action Timeline:**
  - **00–60 min:** Solve 2 unseen medium DSA problems back-to-back under strict interview timer (pen & paper first).

#### Day 83
> **Saturday — Final End-to-End Mock (1.5–2 hrs)**
- [ ] **Done** | **Evening Link:** [Day 83 Recall](evening-recall-plan.md#day-83)
- **Action:** 1 DSA + 1 System Design + 1 React/Node production scenario under real timer, speaking every trade-off aloud.

#### Day 84
> **Sunday — Final Polish & Rest (1 hr)**
- [ ] **Done** | **Evening Link:** [Day 84 Recall](evening-recall-plan.md#day-84)
- **Action:** Organize your 1-page Cheat Sheets in Notebook A & B, review your 3–4 project stories once, and stop early.
