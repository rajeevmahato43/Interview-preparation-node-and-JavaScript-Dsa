# Evening Recall & Memory Lock Plan (10:00 PM – 11:00 PM | 84 Days)

> **1-to-2 Minute Quick Start (Read This First Every Night)**
> 1. **Keep Your Laptop CLOSED.** Your brain is tired after a long 10 AM – 7 PM workday. Do NOT start new LeetCode problems or watch videos at night.
> 2. **Put these on your desk:** **1 Blank Loose A4 Sheet**, **2 Pens** (Blue/Black + Red/Green), and **Notebook A & B** (kept **closed** until minute 15).
> 3. **Why This Works:** You do not remember what you read—you remember what you **pull out of your brain onto blank paper** and then correct in **Red Pen**.
> 4. **Work Emergency / Exhausted Night Minimum (10-Minute Rule):** If work ran late or you are drained, just take 1 blank sheet, draw **ONE** diagram from memory, check it in 2 minutes, and go to sleep. Never sacrifice sleep past 11:00 PM.

---

## Standard Weekday Night Script (35–40 Min | Screen-Light)

- **00–15 min | Closed-Book Memory Dump (Blue Pen):** Close Notebook A & B. On the front of a blank A4 sheet, draw/trace **today's** concept or DSA steps from memory. On the back, draw the **Day 3 / Day 7 / Day 21** spaced-review item listed below.
- **15–25 min | Red-Pen Gap Fix:** Open Notebook A & B. Compare your blank sheet with your morning notes. Fill in every missed arrow, formula, or edge case using **Red Pen**—this trains your brain to stop forgetting those exact gaps.
- **25–35 min | 45-Second Pitch & Rapid Trace:** Quietly speak the 45-second explanation out loud in simple everyday words (as if explaining to a teammate), or trace 1 tiny input by hand.
- **35–40 min | Tomorrow's Sticky Note:** Write tomorrow's `Day XX` topic + first 20-min drawing task on a sticky note and place it on Notebook A/B so you start at 7:00 AM with zero thinking friction.

---

## Stage 1 (Month 1: Days 01–30) — Interview-Ready Recall

### Week 1

#### Day 01
- [ ] **Done** | **Morning Link:** [Day 01 Morning](morning-study-plan.md#day-01) | **Reference:** [JS Day 08](Javascript/javascript-lectures/day-08-closures-execution-context-and-this.md)
- **00–15 min (Blank A4 Dump):** Draw the Call Stack + Closure "backpack" diagram from memory. Write the 4 rules of `this` binding (`new`, explicit, implicit, default/arrow).
- **15–25 min (Red-Pen Fix):** Open Notebook A; mark any missed rule (especially arrow `this` lexical capture and closure memory leak) in Red Pen.
- **25–35 min (Trace & Pitch):** Trace 1 lost-receiver callback or loop-closure trap from JS Day 08 on paper, then speak 45s pitch: *"What is a closure and why can it leak memory?"*
- **35–40 min (Sticky Note):** Write `"Day 02: Big O 10^7 Table + Two Sum Map on Paper"`.

#### Day 02
- [ ] **Done** | **Morning Link:** [Day 02 Morning](morning-study-plan.md#day-02) | **Reference:** [DSA Day 01](DSA/DSA_V2/day-01-big-o-complexity-and-problem-solving.md) + [DSA Day 05](DSA/DSA_V2/day-05-hash-patterns-frequency-counting-and-duplicates.md)
- **00–15 min (Blank A4 Dump):** Front: write the $10^7$ Constraint Table ($N \le 15, 10^3, 10^5, 10^6$) and trace *Two Sum* on `[2, 7, 11, 15]` (`target = 9`) using a `Map`. Back: redraw **Day 01** Closure backpack.
- **15–25 min (Red-Pen Fix):** Check against Notebook B & A. Highlight any wrong Big O bound in Red Pen.
- **25–35 min (45s Pitch):** Speak aloud: *"Why does nested-loop Two Sum fail at $N=10^5$, and how does a Map cure the bottleneck?"*
- **35–40 min (Sticky Note):** Write `"Day 03: React Index-Key Bug + State Snapshots"`.

#### Day 03
- [ ] **Done** | **Morning Link:** [Day 03 Morning](morning-study-plan.md#day-03) | **Reference:** [React Day 05](React/react-lectures/day-05-conditional-ui-and-lists.md) + [React Day 06](React/react-lectures/day-06-events-and-state-snapshots.md)
- **00–15 min (Blank A4 Dump):** Front: draw the 3-row list before/after inserting at index `0` showing why `key={index}` breaks input state + draw 2 render snapshots for `setCount(count + 1)`. Back **(Day 3 Check)**: redraw **Day 01** `this` rules + Closure.
- **15–25 min (Red-Pen Fix):** Open Notebook A; fix missed React snapshot or closure details in Red Pen.
- **25–35 min (45s Pitch):** Explain *"State as a render snapshot"* in plain English.
- **35–40 min (Sticky Note):** Write `"Day 04: Node 6-Phase Event Loop + Microtasks"`.

#### Day 04
- [ ] **Done** | **Morning Link:** [Day 04 Morning](morning-study-plan.md#day-04) | **Reference:** [Node Day 02](Node/node-lectures/day-02-event-loop-and-scheduling.md) + [JS Day 20](Javascript/javascript-lectures/day-20-jobs-microtasks-and-scheduling.md)
- **00–15 min (Blank A4 Dump):** Front: draw the circular Node Event Loop (6 phases) + `nextTick` and `Promise` queues between phases. Back **(Day 3 Check)**: trace **Day 02** *Two Sum* & *Group Anagrams* signature from memory.
- **15–25 min (Red-Pen Fix):** Check phase names (`timers`, `pending`, `idle`, `poll`, `check`, `close`) against Node Day 02 & JS Day 20.
- **25–35 min (Rapid Trace):** Predict on paper what runs first inside `fs.readFile`: `setTimeout(0)` vs `setImmediate` vs `process.nextTick`.
- **35–40 min (Sticky Note):** Write `"Day 05: SD 6-Step Interview Method + QPS Math"`.

#### Day 05
- [ ] **Done** | **Morning Link:** [Day 05 Morning](morning-study-plan.md#day-05) | **Reference:** [SD Day 02](SystemDesign/system-design-lectures/day-02-design-interview-method.md) + [SD Day 04](SystemDesign/system-design-lectures/day-04-capacity-estimation.md)
- **00–15 min (Blank A4 Dump):** Front: list the 6 System Design interview steps + math shortcuts ($10^5$ sec/day). Back **(Day 3 Check)**: draw **Day 03** React Keys bug + Snapshot box.
- **15–25 min (Red-Pen Fix):** Open Notebook A; mark skipped interview steps in Red Pen.
- **25–35 min (Rapid Math):** Calculate on paper: 10M DAU, 5 requests/user/day -> avg QPS and 3x peak QPS.
- **35–40 min (Sticky Note):** Write `"Day 06 (Sat): Re-solve Two Sum/Anagrams + Skim JS Days 01–05 traps"`.

#### Day 06
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 06 Morning](morning-study-plan.md#day-06)
- **00–15 min:** Skim ONLY your Red-Pen lines from Week 1 in Notebook A & B. Put sticky note: `"Day 07 (Sun): DSA Days 02–04 Catch-Up + Week 1 Paper Test"`. Sleep early.

#### Day 07
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 07 Morning](morning-study-plan.md#day-07)
- **00–15 min:** Check your Week 1 Paper Test score. Write sticky note: `"Day 08: 3Sum & Move Zeroes on Paper"`. Rest.

---

### Week 2

#### Day 08
- [ ] **Done** | **Morning Link:** [Day 08 Morning](morning-study-plan.md#day-08) | **Reference:** [DSA Day 06](DSA/DSA_V2/day-06-two-pointers-opposing-and-symmetrical.md) + [DSA Day 07](DSA/DSA_V2/day-07-two-pointers-fast-slow-and-partitioning.md)
- **00–15 min (Blank A4 Dump):** Front: trace *3Sum* duplicate-skipping on `[-1, -1, 0, 1, 2]` + *Sort Colors* 3-pointer swaps. Back **(Day 7 Check)**: redraw **Day 01** Closure backpack.
- **15–25 min (Red-Pen Fix):** Check pointer bounds (`left < right`, `mid <= high`). Fix missed swaps in Red Pen.
- **25–35 min (45s Pitch):** Speak aloud: *"Why does moving the shorter wall in Container With Most Water never lose the optimal answer?"*
- **35–40 min (Sticky Note):** Write `"Day 09: React Effect Cleanup + AbortController Race Timeline"`.

#### Day 09
- [ ] **Done** | **Morning Link:** [Day 09 Morning](morning-study-plan.md#day-09) | **Reference:** [React Day 12](React/react-lectures/day-12-effects-and-synchronization.md) + [React Day 13](React/react-lectures/day-13-async-data-and-request-lifecycles.md)
- **00–15 min (Blank A4 Dump):** Front: draw the slow-fetch vs fast-fetch collision timeline + `AbortController` cleanup. Back **(Day 7 Check)**: trace **Day 02** *Two Sum* & $10^7$ table.
- **15–25 min (Red-Pen Fix):** Open Notebook A + check React Day 12/13 summaries. Fix missed cleanup edge cases in Red Pen.
- **25–35 min (45s Pitch):** Name 3 cases where `useEffect` is an anti-pattern.
- **35–40 min (Sticky Note):** Write `"Day 10: Fixed & Variable Sliding Window Boxes"`.

#### Day 10
- [ ] **Done** | **Morning Link:** [Day 10 Morning](morning-study-plan.md#day-10) | **Reference:** [DSA Day 08](DSA/DSA_V2/day-08-sliding-window-fixed-size.md) + [DSA Day 09](DSA/DSA_V2/day-09-sliding-window-variable-size.md)
- **00–15 min (Blank A4 Dump):** Front: draw variable sliding window box on `"abcabcbb"` showing when `left` jumps/shrinks. Back **(Day 3 Check)**: **Day 08** *3Sum* duplicate rules + **(Day 7 Check)**: **Day 03** React Keys & State Snapshots.
- **15–25 min (Red-Pen Fix):** Check `right - left + 1` length formula and `Map` update order in Red Pen.
- **25–35 min (45s Pitch):** Explain why `while (invalid)` inside `for (right...)` is $O(N)$, not $O(N^2)$.
- **35–40 min (Sticky Note):** Write `"Day 11: Node Streams Backpressure + Express 4-Arg Error Handler"`.

#### Day 11
- [ ] **Done** | **Morning Link:** [Day 11 Morning](morning-study-plan.md#day-11) | **Reference:** [Node Day 08](Node/node-lectures/day-08-streams-and-backpressure.md) + [Node Day 17](Node/node-lectures/day-17-async-express-and-centralized-errors.md)
- **00–15 min (Blank A4 Dump):** Front: draw Streams backpressure (`highWaterMark` -> `write() === false` -> pause -> `drain`) + Express error middleware signature. Back **(Day 3 Check)**: **Day 09** React Race Condition timeline + **(Day 7 Check)**: **Day 04** Node 6-Phase Event Loop.
- **15–25 min (Red-Pen Fix):** Compare with Notebook A. Fix missing `pipeline()` cleanup notes in Red Pen.
- **25–35 min (45s Pitch):** *"Why does `pipe()` leak memory/FDs on error while `pipeline()` is safe?"*
- **35–40 min (Sticky Note):** Write `"Day 12: Cache-Aside, Stampede Mutex & Stateless L4/L7 LB"`.

#### Day 12
- [ ] **Done** | **Morning Link:** [Day 12 Morning](morning-study-plan.md#day-12) | **Reference:** [SD Day 11](SystemDesign/system-design-lectures/day-11-caching-fundamentals.md) + [SD Day 12](SystemDesign/system-design-lectures/day-12-load-balancing-and-stateless-services.md)
- **00–15 min (Blank A4 Dump):** Front: draw Cache-Aside read/write + Cache Stampede failure & single-flight/mutex fix. Back **(Day 3 Check)**: **Day 10** Sliding Window shrink invariant + **(Day 7 Check)**: **Day 05** SD 6-Step Interview Method.
- **15–25 min (Red-Pen Fix):** Check SD Day 11/12 summaries; mark missed cache invalidation/TTL or stateless scaling rules in Red Pen.
- **25–35 min (45s Pitch):** Compare Cache-Aside vs Write-Through and explain why in-memory sessions break horizontal scaling.
- **35–40 min (Sticky Note):** Write `"Day 13 (Sat): Re-solve 3Sum/Sliding Window + React Basics Catch-Up"`.

#### Day 13
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 13 Morning](morning-study-plan.md#day-13)
- **00–15 min:** Skim Week 2 Red-Pen notes in Notebook A & B. Sticky note: `"Day 14 (Sun): JS/Node Catch-Up + Week 2 Paper Test"`.

#### Day 14
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 14 Morning](morning-study-plan.md#day-14)
- **00–15 min:** Review Week 2 Paper Test gaps. Sticky note: `"Day 15: Subarray Sum K + 3-Pointer Linked List Reversal"`.

---

### Week 3

#### Day 15
- [ ] **Done** | **Morning Link:** [Day 15 Morning](morning-study-plan.md#day-15) | **Reference:** [DSA Day 10](DSA/DSA_V2/day-10-prefix-sum-and-subarray-totals.md) + [DSA Day 12](DSA/DSA_V2/day-12-linked-list-reversals-and-cycle-detection.md)
- **00–15 min (Blank A4 Dump):** Front: draw *Subarray Sum K* (`prefixSum - k` with `Map { 0: 1 }` seed) + `prev/curr/next` 3-pointer reversal + Floyd's Tortoise/Hare phase-2 reset. Back **(Day 7 Check)**: **Day 08** Two Pointers *3Sum* & *Sort Colors*.
- **15–25 min (Red-Pen Fix):** Verify exact order of pointer reassignment (`next = curr.next; curr.next = prev; prev = curr; curr = next`).
- **25–35 min (45s Pitch):** *"Why does Sliding Window fail on negative numbers where Prefix Sum + Map succeeds?"*
- **35–40 min (Sticky Note):** Write `"Day 16: React Context Over-Render + Colocation Tree"`.

#### Day 16
- [ ] **Done** | **Morning Link:** [Day 16 Morning](morning-study-plan.md#day-16) | **Reference:** [React Day 09](React/react-lectures/day-09-reducers-and-context.md) + [React Day 21](React/react-lectures/day-21-render-behavior-and-performance.md)
- **00–15 min (Blank A4 Dump):** Front: draw the render tree showing state colocation vs `React.memo` vs Context split. Back **(Day 7 Check)**: **Day 09** React Effect Cleanup & `AbortController`.
- **15–25 min (Red-Pen Fix):** Mark missed `useMemo` overhead cases in Red Pen.
- **25–35 min (45s Pitch):** *"Before reaching for `useMemo`, what two structural fixes stop extra React re-renders?"*
- **35–40 min (Sticky Note):** Write `"Day 17: Daily Temperatures Stack + Rotated Binary Search"`.

#### Day 17
- [ ] **Done** | **Morning Link:** [Day 17 Morning](morning-study-plan.md#day-17) | **Reference:** [DSA Day 14](DSA/DSA_V2/day-14-monotonic-stack-patterns.md) + [DSA Day 16](DSA/DSA_V2/day-16-binary-search-bounds-and-rotated-arrays.md)
- **00–15 min (Blank A4 Dump):** Front: trace `[73, 74, 75, 71, 69, 72]` on a Monotonic Stack + trace `[4,5,6,7,0,1,2]` (`target = 0`) binary search. Back **(Day 3 Check)**: **Day 15** Linked List reversal & Prefix Sum + **(Day 7 Check)**: **Day 10** Sliding Window.
- **15–25 min (Red-Pen Fix):** Verify `nums[low] <= nums[mid]` sorted-half check in Red Pen.
- **25–35 min (45s Pitch):** Explain why Monotonic Stack is $O(N)$ (each element pushed once, popped at most once).
- **35–40 min (Sticky Note):** Write `"Day 18: Mongo ESR Rule + pg.Pool MVCC & SKIP LOCKED"`.

#### Day 18
- [ ] **Done** | **Morning Link:** [Day 18 Morning](morning-study-plan.md#day-18) | **Reference:** [Node Day 24](Node/node-lectures/day-24-mongodb-aggregation-and-index-awareness.md) + [Node Day 27](Node/node-lectures/day-27-postgresql-and-pg-pool-lifecycle.md) + [Node Day 31](Node/node-lectures/day-31-postgresql-transactions-mvcc-and-locks.md)
- **00–15 min (Blank A4 Dump):** Front: write ESR order + draw why `pool.query('BEGIN')` fails + write `withTransaction` `try/catch/finally release()`. Back **(Day 3 Check)**: **Day 16** React Render Tree + **(Day 7 Check)**: **Day 11** Streams backpressure.
- **15–25 min (Red-Pen Fix):** Check Postgres isolation anomalies (dirty, non-repeatable, phantom) in Red Pen.
- **25–35 min (45s Pitch):** Explain how `FOR UPDATE SKIP LOCKED` prevents double-processing in a Postgres job queue.
- **35–40 min (Sticky Note):** Write `"Day 19: Queues/DLQ + URL Shortener Architecture"`.

#### Day 19
- [ ] **Done** | **Morning Link:** [Day 19 Morning](morning-study-plan.md#day-19) | **Reference:** [SD Day 13](SystemDesign/system-design-lectures/day-13-queues-and-asynchronous-processing.md) + [SD Day 36](SystemDesign/system-design-lectures/day-36-case-study-url-shortener.md)
- **00–15 min (Blank A4 Dump):** Front: redraw the entire URL Shortener diagram (Base62/counter, cache, async click queue, DB) from memory. Back **(Day 3 Check)**: **Day 17** Rotated Binary Search + **(Day 7 Check)**: **Day 12** Caching/Stampede.
- **15–25 min (Red-Pen Fix):** Check missed hot-key or 301-vs-302 analytics details in Red Pen.
- **25–35 min (45s Pitch):** Defend Base62 counter/range IDs vs random hashes in 45 seconds.
- **35–40 min (Sticky Note):** Write `"Day 20 (Sat): Re-solve DSA Mistakes + Linear DSA/SD Basics Catch-Up"`.

#### Day 20
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 20 Morning](morning-study-plan.md#day-20)
- **00–15 min:** Skim Week 3 Red-Pen notes. Sticky note: `"Day 21 (Sun): JS/Node Catch-Up + Day 21 Deep Recall"`.

#### Day 21
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 21 Morning](morning-study-plan.md#day-21)
- **00–15 min:** Review Day 21 Deep Recall gaps. Sticky note: `"Day 22: Tree DFS Diameter + BFS Level Order & LCA"`.

---

### Week 4 (Days 22–30)

#### Day 22
- [ ] **Done** | **Morning Link:** [Day 22 Morning](morning-study-plan.md#day-22) | **Reference:** [DSA Day 23](DSA/DSA_V2/day-23-binary-trees-dfs-and-properties.md) + [DSA Day 24](DSA/DSA_V2/day-24-binary-trees-bfs-views-and-lca.md)
- **00–15 min (Blank A4 Dump):** Front: draw 6-node tree tracing *Diameter* height returns + write the 3 *LCA* return rules. Back **(Day 21 Check)**: **Day 01** Closures & `this`.
- **15–25 min (Red-Pen Fix):** Check BFS `const size = queue.length` level snapshot bug in Red Pen.
- **25–35 min (45s Pitch):** Compare DFS call-stack space $O(H)$ vs BFS queue width $O(N/2)$.
- **35–40 min (Sticky Note):** Write `"Day 23: Number of Islands + Course Schedule Topo Sort"`.

#### Day 23
- [ ] **Done** | **Morning Link:** [Day 23 Morning](morning-study-plan.md#day-23) | **Reference:** [DSA Day 26](DSA/DSA_V2/day-26-graphs-bfs-shortest-path-and-dfs-components.md) + [DSA Day 27](DSA/DSA_V2/day-27-cycle-detection-and-topological-sort.md)
- **00–15 min (Blank A4 Dump):** Front: trace Kahn's `inDegree[]` queue on a 4-course DAG + multi-source BFS queue init for *Rotting Oranges*. Back **(Day 7 Check)**: **Day 16** React Perf & Context.
- **15–25 min (Red-Pen Fix):** Verify cycle check (`processed !== numCourses`) and `visited` set placement (mark when pushing to queue, NOT when popping!).
- **25–35 min (45s Pitch):** *"Why mark `visited` before pushing to the BFS queue instead of after popping?"*
- **35–40 min (Sticky Note):** Write `"Day 24: MinHeap Formulas + House Robber / Coin Change DP"`.

#### Day 24
- [ ] **Done** | **Morning Link:** [Day 24 Morning](morning-study-plan.md#day-24) | **Reference:** [DSA Day 28](DSA/DSA_V2/day-28-binary-heaps-and-priority-queues.md) + [DSA Day 29](DSA/DSA_V2/day-29-dynamic-programming-1d-and-2d.md)
- **00–15 min (Blank A4 Dump):** Front: write Heap index math (`parent`, `left`, `right`) + fill *Coin Change* `dp[0..11]` for `[1, 2, 5]` by hand. Back **(Day 7 Check)**: **Day 17** Monotonic Stack & Rotated Binary Search.
- **15–25 min (Red-Pen Fix):** Check `bubbleUp` / `sinkDown` termination conditions in Red Pen.
- **25–35 min (45s Pitch):** Explain why bounded MinHeap size $K$ beats sorting for *Top K Frequent*.
- **35–40 min (Sticky Note):** Write `"Day 25: React Hook Order + Error/Suspense + SSR Hydration"`.

#### Day 25
- [ ] **Done** | **Morning Link:** [Day 25 Morning](morning-study-plan.md#day-25) | **Reference:** [React Day 10](React/react-lectures/day-10-hook-rules-and-custom-hooks.md) + [React Day 20](React/react-lectures/day-20-error-loading-and-suspense-boundaries.md) + [React Day 23](React/react-lectures/day-23-server-rendering-and-hydration.md)
- **00–15 min (Blank A4 Dump):** Front: draw Hook call-order array + SSR -> Hydration timeline + list 3 things Error Boundaries don't catch. Back **(Day 3 Check)**: **Day 22** Tree DFS/LCA + **(Day 7 Check)**: **Day 18** `pg.Pool` MVCC & ESR.
- **15–25 min (Red-Pen Fix):** Mark missed hydration mismatch causes (`Date.now()`, `typeof window`) in Red Pen.
- **25–35 min (45s Pitch):** Explain Hydration and React Server Components in simple English.
- **35–40 min (Sticky Note):** Write `"Day 26: CAP Theorem + Distributed Rate Limiter"`.

#### Day 26
- [ ] **Done** | **Morning Link:** [Day 26 Morning](morning-study-plan.md#day-26) | **Reference:** [SD Day 18](SystemDesign/system-design-lectures/day-18-consistency-models-and-cap.md) + [SD Day 37](SystemDesign/system-design-lectures/day-37-case-study-rate-limiter.md)
- **00–15 min (Blank A4 Dump):** Front: redraw Distributed Rate Limiter (Token Bucket vs Sliding Window, Redis Lua script, fail-open vs fail-closed). Back **(Day 3 Check)**: **Day 23** Graphs/Kahn's Topo Sort + **(Day 7 Check)**: **Day 19** URL Shortener.
- **15–25 min (Red-Pen Fix):** Check CAP under partition (CP vs AP) notes in Red Pen.
- **25–35 min (45s Pitch):** *"If Redis goes down, should your API rate limiter fail-open or fail-closed?"*
- **35–40 min (Sticky Note):** Write `"Day 27 (Sat): Node HTTP/Express Catch-Up + Month-1 Mock #1"`.

#### Day 27
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 27 Morning](morning-study-plan.md#day-27)
- **00–15 min:** Skim Mock #1 Red-Pen notes. Sticky note: `"Day 28 (Sun): JS/React Catch-Up + Month-1 Mock #2"`.

#### Day 28
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 28 Morning](morning-study-plan.md#day-28)
- **00–15 min:** Skim Mock #2 Red-Pen notes. Sticky note: `"Day 29: Month-1 Synthesis (DSA Day 30 Capstone + JS Day 28)"`.

#### Day 29
- [ ] **Done** | **Morning Link:** [Day 29 Morning](morning-study-plan.md#day-29) | **Reference:** [DSA Day 30](DSA/DSA_V2/day-30-advanced-patterns-nodejs-dsa-and-interview-capstone.md) + [JS Day 28](Javascript/javascript-lectures/day-28-senior-javascript-interview-integration.md)
- **00–25 min (Blank A4 Dump):** Write your complete **DSA Pattern Trigger Table** (`keyword -> bottleneck -> data structure`) + 3 senior JS integration traps (`this`/microtasks/memory) from memory, then check Notebook A & B and fix gaps in Red Pen.
- **25–35 min:** Sticky note: `"Day 30: Notification Service Mock + 3 Work Stories"`.

#### Day 30
- [ ] **Done** | **Morning Link:** [Day 30 Morning](morning-study-plan.md#day-30) | **Reference:** [SD Day 02](SystemDesign/system-design-lectures/day-02-design-interview-method.md) + [SD Day 38](SystemDesign/system-design-lectures/day-38-case-study-notification-service.md)
- **00–25 min:** Organize your Month-1 1-page Cheat Sheets in Notebook A & B. Practice your 3 work stories out loud once.
- **25–30 min:** Sticky note: `"Day 31 (Stage 2 Begins): Binary Search on Answer (Koko)"`. Rest well!

---

## Stage 2 (Months 2–3: Days 31–84) — Deep Mastery Recall

### Week 5

#### Day 31
- [ ] **Done** | **Morning Link:** [Day 31 Morning](morning-study-plan.md#day-31) | **Reference:** [DSA Day 17](DSA/DSA_V2/day-17-binary-search-on-solution-space.md)
- **00–15 min (Blank A4 Dump):** Front: draw `FFFFTTTT` feasibility bar for *Koko Eating Bananas* + `canFinish(mid)` loop. Back **(Day 7 Check)**: **Day 24** Heap math & *Coin Change*.
- **15–30 min (Red-Pen Fix & Pitch):** Check `[low, high]` boundaries (`1` to `max(piles)`); speak 45s trigger for Binary Search on Answer. Sticky note for Day 32.

#### Day 32
- [ ] **Done** | **Morning Link:** [Day 32 Morning](morning-study-plan.md#day-32) | **Reference:** [DSA Day 18](DSA/DSA_V2/day-18-recursion-fundamentals-and-call-stack.md) + [DSA Day 19](DSA/DSA_V2/day-19-merge-sort-and-quick-sort.md)
- **00–15 min (Blank A4 Dump):** Front: draw QuickSort partition + Merge Sort tree. Back **(Day 7 Check)**: **Day 25** React SSR Hydration & Error Boundaries.
- **15–30 min (Red-Pen Fix & Pitch):** Compare Merge Sort vs QuickSort space & worst-case bounds. Sticky note for Day 33.

#### Day 33
- [ ] **Done** | **Morning Link:** [Day 33 Morning](morning-study-plan.md#day-33) | **Reference:** [SD Day 07](SystemDesign/system-design-lectures/day-07-diagrams-and-architecture-communication.md) + [SD Day 08](SystemDesign/system-design-lectures/day-08-api-and-interface-design.md) + [SD Day 09](SystemDesign/system-design-lectures/day-09-data-modeling-and-storage-choices.md)
- **00–15 min (Blank A4 Dump):** Front: draw C4 diagram levels + API compatibility rules. Back **(Day 7 Check)**: **Day 26** Rate Limiter & CAP.
- **15–30 min (Red-Pen Fix & Pitch):** Defend when to normalize vs denormalize data. Sticky note for Day 34.

#### Day 34
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 34 Morning](morning-study-plan.md#day-34)
- **00–15 min:** Skim Red-Pen notes on Modern JS (generators, ESM live bindings). Sticky note for Day 35.

#### Day 35
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 35 Morning](morning-study-plan.md#day-35)
- **00–15 min:** Review Week 5 Paper Test gaps. Sticky note: `"Day 36: Backtracking Decision Tree (Generate Parentheses)"`.

---

### Week 6

#### Day 36
- [ ] **Done** | **Morning Link:** [Day 36 Morning](morning-study-plan.md#day-36) | **Reference:** [DSA Day 20](DSA/DSA_V2/day-20-recursion-trees-and-backtracking-core.md)
- **00–15 min (Blank A4 Dump):** Front: draw *Generate Parentheses* (`n=2`) decision tree + Choose/Explore/Unchoose skeleton. Back **(Day 7 Check)**: **Day 29** DSA Trigger Table & JS Traps.
- **15–30 min (Red-Pen Fix & Pitch):** Check why `push/pop` rollback beats array cloning. Sticky note for Day 37.

#### Day 37
- [ ] **Done** | **Morning Link:** [Day 37 Morning](morning-study-plan.md#day-37) | **Reference:** [DSA Day 21](DSA/DSA_V2/day-21-subsets-permutations-and-combinations.md)
- **00–15 min (Blank A4 Dump):** Front: trace *Subsets II* on `[1, 2, 2]` highlighting the duplicate-skip condition. Back **(Day 7 Check)**: **Day 30** Notification Service.
- **15–30 min (Red-Pen Fix & Pitch):** Explain `startIndex` vs `used[]` in 30 seconds. Sticky note for Day 38.

#### Day 38
- [ ] **Done** | **Morning Link:** [Day 38 Morning](morning-study-plan.md#day-38) | **Reference:** [React Day 17](React/react-lectures/day-17-component-architecture-and-data-boundaries.md) + [React Day 19](React/react-lectures/day-19-testing-react-applications.md)
- **00–15 min (Blank A4 Dump):** Front: draw UI-vs-API boundary + list accessible query priority. Back **(Day 3 Check)**: **Day 36** *Generate Parentheses* + **(Day 7 Check)**: **Day 31** *Koko Bananas*.
- **15–30 min (Red-Pen Fix & Pitch):** *"Why test user-visible roles instead of internal state?"* Sticky note for Day 39.

#### Day 39
- [ ] **Done** | **Morning Link:** [Day 39 Morning](morning-study-plan.md#day-39) | **Reference:** [DSA Day 22](DSA/DSA_V2/day-22-grid-backtracking-and-n-queens.md)
- **00–15 min (Blank A4 Dump):** Front: write *Word Search* `#` mark/unmark + *N-Queens* diagonal sets (`r-c`, `r+c`). Back **(Day 3 Check)**: **Day 37** *Subsets II* + **(Day 7 Check)**: **Day 32** QuickSelect.
- **15–30 min (Red-Pen Fix):** Verify 4-direction bounds check. Sticky note for Day 40.

#### Day 40
- [ ] **Done** | **Morning Link:** [Day 40 Morning](morning-study-plan.md#day-40) | **Reference:** [SD Day 10](SystemDesign/system-design-lectures/day-10-indexes-and-query-patterns.md) + [SD Day 14](SystemDesign/system-design-lectures/day-14-object-storage-and-content-delivery.md) + [SD Day 15](SystemDesign/system-design-lectures/day-15-replication-and-read-scaling.md)
- **00–15 min (Blank A4 Dump):** Front: draw signed S3 upload + CDN cache-control + Read-After-Write replica routing. Back **(Day 3 Check)**: **Day 38** React Testing + **(Day 7 Check)**: **Day 33** C4 Diagrams & APIs.
- **15–30 min (Red-Pen Fix & Pitch):** Explain index write amplification in 45s. Sticky note for Day 41.

#### Day 41
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 41 Morning](morning-study-plan.md#day-41)
- **00–15 min:** Skim Week 6 Red-Pen notes (ReDoS, Worker Threads vs Cluster, Graceful Shutdown). Sticky note for Day 42.

#### Day 42
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 42 Morning](morning-study-plan.md#day-42)
- **00–15 min:** Review Phase 2 Checkpoint gaps. Sticky note: `"Day 43: Validate BST & Delete Node"`.

---

### Week 7

#### Day 43
- [ ] **Done** | **Morning Link:** [Day 43 Morning](morning-study-plan.md#day-43) | **Reference:** [DSA Day 25](DSA/DSA_V2/day-25-binary-search-trees-crud-and-validation.md)
- **00–15 min (Blank A4 Dump):** Front: draw invalid BST counterexample (`5->6->4`) + `(min, max)` bounds + 2-child delete swap. Back **(Day 7 Check)**: **Day 36** Backtracking Core.
- **15–30 min (Red-Pen Fix & Pitch):** Check inorder-successor swap step. Sticky note for Day 44.

#### Day 44
- [ ] **Done** | **Morning Link:** [Day 44 Morning](morning-study-plan.md#day-44) | **Reference:** [SD Day 16](SystemDesign/system-design-lectures/day-16-partitioning-and-sharding.md) + [SD Day 17](SystemDesign/system-design-lectures/day-17-transactions-and-data-integrity.md) + [SD Day 19](SystemDesign/system-design-lectures/day-19-search-and-read-models.md)
- **00–15 min (Blank A4 Dump):** Front: draw Hash vs Range sharding hot-key skew + DB-to-Search sync lag. Back **(Day 7 Check)**: **Day 37** *Subsets II*.
- **15–30 min (Red-Pen Fix & Pitch):** *"Why can't Elasticsearch replace your primary transactional DB?"* Sticky note for Day 45.

#### Day 45
- [ ] **Done** | **Morning Link:** [Day 45 Morning](morning-study-plan.md#day-45) | **Reference:** [Node Day 21](Node/node-lectures/day-21-mongodb-driver-lifecycle-and-bson.md) + [Node Day 22](Node/node-lectures/day-22-mongodb-crud-from-node.md) + [Node Day 23](Node/node-lectures/day-23-mongodb-access-patterns-and-document-shape.md)
- **00–15 min (Blank A4 Dump):** Front: list 3 MongoDB schema patterns (Embed, Reference, Bucket) + 16MB unbounded-array trap. Back **(Day 3 Check)**: **Day 43** BST bounds + **(Day 7 Check)**: **Day 38** React Testing.
- **15–30 min (Red-Pen Fix & Pitch):** *"When do you embed vs reference in MongoDB?"* Sticky note for Day 46.

#### Day 46
- [ ] **Done** | **Morning Link:** [Day 46 Morning](morning-study-plan.md#day-46) | **Reference:** [Node Day 24](Node/node-lectures/day-24-mongodb-aggregation-and-index-awareness.md) + [Node Day 25](Node/node-lectures/day-25-mongodb-atomicity-transactions-and-retries.md) + [Node Day 26](Node/node-lectures/day-26-mongodb-in-express.md)
- **00–15 min (Blank A4 Dump):** Front: draw ESR compound index rule + Mongo transaction retry loop. Back **(Day 3 Check)**: **Day 44** Sharding + **(Day 7 Check)**: **Day 39** Grid Backtracking.
- **15–30 min (Red-Pen Fix & Pitch):** Explain `COLLSCAN` vs `IXSCAN` and operator-injection defense. Sticky note for Day 47.

#### Day 47
- [ ] **Done** | **Morning Link:** [Day 47 Morning](morning-study-plan.md#day-47) | **Reference:** [SD Day 20](SystemDesign/system-design-lectures/day-20-data-lifecycle-backup-and-recovery.md) + [SD Day 21](SystemDesign/system-design-lectures/day-21-multi-region-design.md)
- **00–15 min (Blank A4 Dump):** Front: draw Active-Passive vs Active-Active multi-region + RPO/RTO definitions. Back **(Day 3 Check)**: **Day 45** MongoDB Modeling + **(Day 7 Check)**: **Day 40** Replication Lag & CDN.
- **15–30 min (Red-Pen Fix & Pitch):** *"Why is a read replica NOT a backup?"* Sticky note for Day 48.

#### Day 48
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 48 Morning](morning-study-plan.md#day-48)
- **00–15 min:** Skim Week 7 Red-Pen notes. Sticky note for Day 49.

#### Day 49
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 49 Morning](morning-study-plan.md#day-49)
- **00–15 min:** Review Week 7 Paper Test gaps. Sticky note: `"Day 50: pg.Pool, Parameterized SQL & Zero-Downtime Migrations"`.

---

### Week 8

#### Day 50
- [ ] **Done** | **Morning Link:** [Day 50 Morning](morning-study-plan.md#day-50) | **Reference:** [Node Day 27](Node/node-lectures/day-27-postgresql-and-pg-pool-lifecycle.md) + [Node Day 28](Node/node-lectures/day-28-parameterized-sql-crud.md) + [Node Day 29](Node/node-lectures/day-29-relational-correctness-for-apis.md)
- **00–15 min (Blank A4 Dump):** Front: draw `pg.Pool` checkout lifecycle + zero-downtime `NOT NULL` migration steps + PG `23505`/`23503` mapping. Back **(Day 7 Check)**: **Day 43** BST Delete.
- **15–30 min (Red-Pen Fix & Pitch):** Note SQLi hazard on dynamic table/column names. Sticky note for Day 51.

#### Day 51
- [ ] **Done** | **Morning Link:** [Day 51 Morning](morning-study-plan.md#day-51) | **Reference:** [Node Day 30](Node/node-lectures/day-30-sql-composition-and-performance-awareness.md) + [Node Day 32](Node/node-lectures/day-32-postgresql-in-express.md)
- **00–15 min (Blank A4 Dump):** Front: draw N+1 query waterfall vs JOIN + write `withTransaction` skeleton. Back **(Day 7 Check)**: **Day 44** Sharding & Search.
- **15–30 min (Red-Pen Fix & Pitch):** *"How do you spot and fix N+1 queries using EXPLAIN ANALYZE?"* Sticky note for Day 52.

#### Day 52
- [ ] **Done** | **Morning Link:** [Day 52 Morning](morning-study-plan.md#day-52) | **Reference:** [SD Day 22](SystemDesign/system-design-lectures/day-22-timeouts-retries-and-deadlines.md) + [SD Day 23](SystemDesign/system-design-lectures/day-23-idempotency-and-message-delivery.md) + [SD Day 24](SystemDesign/system-design-lectures/day-24-ordering-and-coordination.md)
- **00–15 min (Blank A4 Dump):** Front: draw retry storm without jitter + fencing token preventing split-brain + payment idempotency record. Back **(Day 3 Check)**: **Day 50** `pg.Pool` & Constraints + **(Day 7 Check)**: **Day 45** MongoDB Modeling.
- **15–30 min (Red-Pen Fix & Pitch):** *"Why is a distributed lock not a local mutex?"* Sticky note for Day 53.

#### Day 53
- [ ] **Done** | **Morning Link:** [Day 53 Morning](morning-study-plan.md#day-53) | **Reference:** [SD Day 25](SystemDesign/system-design-lectures/day-25-resilience-patterns.md) + [SD Day 26](SystemDesign/system-design-lectures/day-26-sagas-and-workflows.md) + [SD Day 39](SystemDesign/system-design-lectures/day-39-case-study-social-feed.md)
- **00–15 min (Blank A4 Dump):** Front: draw Circuit Breaker states + Saga compensation + Social Feed Hybrid Fan-out. Back **(Day 3 Check)**: **Day 51** `withTransaction` + **(Day 7 Check)**: **Day 46** MongoDB ESR.
- **15–30 min (Red-Pen Fix & Pitch):** Defend Hybrid Fan-out for celebrities + explain why compensation ≠ rollback. Sticky note for Day 54.

#### Day 54
- [ ] **Done** | **Morning Link:** [Day 54 Morning](morning-study-plan.md#day-54) | **Reference:** [SD Day 40](SystemDesign/system-design-lectures/day-40-case-study-messaging.md)
- **00–15 min (Blank A4 Dump):** Front: redraw Chat/Messaging architecture (WS Gateway, Redis Pub/Sub, Presence, Offline queue, Reconnect dedup). Back **(Day 3 Check)**: **Day 52** Fencing Token & Idempotency + **(Day 7 Check)**: **Day 47** Multi-Region RPO/RTO.
- **15–30 min (Red-Pen Fix):** Check per-conversation ordering strategy. Sticky note for Day 55.

#### Day 55
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 55 Morning](morning-study-plan.md#day-55)
- **00–15 min:** Skim Week 8 Red-Pen notes (Prototype pollution, Pure Core/Side-effect edges). Sticky note for Day 56.

#### Day 56
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 56 Morning](morning-study-plan.md#day-56)
- **00–15 min:** Review Week 8 Paper Test gaps. Sticky note: `"Day 57: 2D DP Grids & 0/1 Knapsack"`.

---

### Week 9

#### Day 57
- [ ] **Done** | **Morning Link:** [Day 57 Morning](morning-study-plan.md#day-57) | **Reference:** [DSA Day 29](DSA/DSA_V2/day-29-dynamic-programming-1d-and-2d.md) *(2D DP & LIS section)*
- **00–15 min (Blank A4 Dump):** Front: fill a small *0/1 Knapsack* 2D table + write 1D backward-loop rule. Back **(Day 7 Check)**: **Day 50** Postgres `pg.Pool`.
- **15–30 min (Red-Pen Fix & Pitch):** Explain why capacity loops backward in 1D Knapsack. Sticky note for Day 58.

#### Day 58
- [ ] **Done** | **Morning Link:** [Day 58 Morning](morning-study-plan.md#day-58) | **Reference:** [DSA Day 30](DSA/DSA_V2/day-30-advanced-patterns-nodejs-dsa-and-interview-capstone.md)
- **00–15 min (Blank A4 Dump):** Front: draw Trie node class + Union-Find `find`/`union` with path compression + *Merge Intervals* condition. Back **(Day 7 Check)**: **Day 51** SQL Composition & EXPLAIN.
- **15–30 min (Red-Pen Fix & Pitch):** Explain `setImmediate()` cooperative chunking in Node. Sticky note for Day 59.

#### Day 59
- [ ] **Done** | **Morning Link:** [Day 59 Morning](morning-study-plan.md#day-59) | **Reference:** [Node Day 33](Node/node-lectures/day-33-layered-backend-architecture.md) + [Node Day 34](Node/node-lectures/day-34-deadlines-retries-and-idempotency.md)
- **00–15 min (Blank A4 Dump):** Front: draw Controller -> Service -> Repository DI + deadline propagation. Back **(Day 3 Check)**: **Day 57** 2D DP & 0/1 Knapsack + **(Day 7 Check)**: **Day 52** Fencing Token & Idempotency.
- **15–30 min (Red-Pen Fix & Pitch):** *"Why must services never import Express `req` or `res`?"* Sticky note for Day 60.

#### Day 60
- [ ] **Done** | **Morning Link:** [Day 60 Morning](morning-study-plan.md#day-60) | **Reference:** [Node Day 35](Node/node-lectures/day-35-caching-and-rate-limiting.md) + [Node Day 36](Node/node-lectures/day-36-queues-and-background-work.md)
- **00–15 min (Blank A4 Dump):** Front: draw Stampede Mutex + BullMQ job lifecycle (`waiting -> active -> retry -> DLQ`). Back **(Day 3 Check)**: **Day 58** Trie/Union-Find + **(Day 7 Check)**: **Day 53** Sagas & Social Feed.
- **15–30 min (Red-Pen Fix & Pitch):** Explain poison-pill isolation. Sticky note for Day 61.

#### Day 61
- [ ] **Done** | **Morning Link:** [Day 61 Morning](morning-study-plan.md#day-61) | **Reference:** [SD Day 41](SystemDesign/system-design-lectures/day-41-case-study-file-storage.md)
- **00–15 min (Blank A4 Dump):** Front: redraw File Storage/Sharing flow (Pre-signed S3 upload, scan, publish, delete orphan cleanup). Back **(Day 3 Check)**: **Day 59** Layered Architecture + **(Day 7 Check)**: **Day 54** Chat/Messaging.
- **15–30 min (Red-Pen Fix):** Check metadata-vs-object consistency step. Sticky note for Day 62.

#### Day 62
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 62 Morning](morning-study-plan.md#day-62)
- **00–15 min:** Skim Week 9 Red-Pen notes (RED/USE signals, Monolith-first). Sticky note for Day 63.

#### Day 63
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 63 Morning](morning-study-plan.md#day-63)
- **00–15 min:** Review Phase 3 Checkpoint gaps. Sticky note: `"Day 64: Node Performance & Debugging RCAs"`.

---

### Week 10

#### Day 64
- [ ] **Done** | **Morning Link:** [Day 64 Morning](morning-study-plan.md#day-64) | **Reference:** [Node Day 40](Node/node-lectures/day-40-performance-and-debugging-case-studies.md)
- **00–15 min (Blank A4 Dump):** Front: draw the Incident Triage Tree (CPU event-loop block vs microtask starvation vs slow DB I/O vs pool starvation). Back **(Day 7 Check)**: **Day 57** 2D DP.
- **15–30 min (Red-Pen Fix & Pitch):** *"How do you isolate a closure memory leak using heap snapshots?"* Sticky note for Day 65.

#### Day 65
- [ ] **Done** | **Morning Link:** [Day 65 Morning](morning-study-plan.md#day-65) | **Reference:** [Node Day 41](Node/node-lectures/day-41-designing-a-reliable-backend-system.md) + [Node Day 42](Node/node-lectures/day-42-senior-integration-review-and-capstone.md)
- **00–15 min (Blank A4 Dump):** Front: list the 10-point Backend Audit Checklist from memory. Back **(Day 7 Check)**: **Day 58** Trie/Intervals.
- **15–30 min (Red-Pen Fix):** Compare against morning list; fix gaps in Red Pen. Sticky note for Day 66.

#### Day 66
- [ ] **Done** | **Morning Link:** [Day 66 Morning](morning-study-plan.md#day-66) | **Reference:** [SD Day 31](SystemDesign/system-design-lectures/day-31-configuration-and-evolution.md) + [SD Day 32](SystemDesign/system-design-lectures/day-32-deployment-and-orchestration.md) + [SD Day 33](SystemDesign/system-design-lectures/day-33-slos-and-error-budgets.md)
- **00–15 min (Blank A4 Dump):** Front: draw the 4-step Expand-and-Contract DB migration + write Error Budget release rule. Back **(Day 3 Check)**: **Day 64** Debugging Triage + **(Day 7 Check)**: **Day 59** Layered Architecture.
- **15–30 min (Red-Pen Fix & Pitch):** *"How is an SLO different from an uptime claim?"* Sticky note for Day 67.

#### Day 67
- [ ] **Done** | **Morning Link:** [Day 67 Morning](morning-study-plan.md#day-67) | **Reference:** [SD Day 34](SystemDesign/system-design-lectures/day-34-capacity-cost-and-autoscaling.md) + [SD Day 35](SystemDesign/system-design-lectures/day-35-disaster-recovery-and-readiness.md)
- **00–15 min (Blank A4 Dump):** Front: draw autoscaling warm-up trap + DR readiness checklist. Back **(Day 3 Check)**: **Day 65** Backend Audit + **(Day 7 Check)**: **Day 60** Node Caching & DLQ.
- **15–30 min (Red-Pen Fix & Pitch):** *"When can CPU % mislead autoscaling?"* Sticky note for Day 68.

#### Day 68
- [ ] **Done** | **Morning Link:** [Day 68 Morning](morning-study-plan.md#day-68) | **Reference:** [JS Day 28](Javascript/javascript-lectures/day-28-senior-javascript-interview-integration.md)
- **00–15 min (Blank A4 Dump):** List 5 senior JS integration traps (async ordering, memory reachability, prototype safety, `sort`, `NaN`/precision). Back **(Day 3 Check)**: **Day 66** Expand-Contract & SLOs + **(Day 7 Check)**: **Day 61** File Storage.
- **15–30 min (Red-Pen Fix):** Speak 3 JS trade-offs aloud. Sticky note for Day 69.

#### Day 69
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 69 Morning](morning-study-plan.md#day-69)
- **00–15 min:** Skim Week 10 Red-Pen notes. Sticky note: `"Day 70 (Sun): SD Day 42 Full Capstone"`.

#### Day 70
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 70 Morning](morning-study-plan.md#day-70)
- **00–15 min:** Review Capstone Red-Pen gaps. Sticky note: `"Day 71: Timed DSA Drill #1"`.

---

### Week 11

#### Day 71
- [ ] **Done** | **Morning Link:** [Day 71 Morning](morning-study-plan.md#day-71) | **Reference:** [DSA Day 12](DSA/DSA_V2/day-12-linked-list-reversals-and-cycle-detection.md) + [DSA Day 14](DSA/DSA_V2/day-14-monotonic-stack-patterns.md)
- **00–25 min (Blank A4 Dump):** Write every Linear DSA pattern (`Map`, Two Pointers, Fixed/Variable Window, Prefix Sum, Monotonic Stack, Linked List) with its trigger & time/space bounds.
- **25–35 min (Red-Pen Fix):** Fix gaps from Notebook B; write Day 72 sticky note.

#### Day 72
- [ ] **Done** | **Morning Link:** [Day 72 Morning](morning-study-plan.md#day-72) | **Reference:** [React Day 06](React/react-lectures/day-06-events-and-state-snapshots.md) + [React Day 12](React/react-lectures/day-12-effects-and-synchronization.md) + [React Day 13](React/react-lectures/day-13-async-data-and-request-lifecycles.md) + [React Day 21](React/react-lectures/day-21-render-behavior-and-performance.md) + [React Day 27](React/react-lectures/day-27-production-readiness-and-diagnostics.md)
- **00–25 min (Blank A4 Dump):** Draw React's state snapshot rules, Effect cleanup, async `AbortController` race fixes, render colocation/`memo` rules, and 10k-row virtualization / diagnostics on blank A4.
- **25–35 min (Red-Pen Fix):** Check missed performance/virtualization or stale-closure notes; write Day 73 sticky note.

#### Day 73
- [ ] **Done** | **Morning Link:** [Day 73 Morning](morning-study-plan.md#day-73) | **Reference:** [DSA Day 17](DSA/DSA_V2/day-17-binary-search-on-solution-space.md) + [DSA Day 24](DSA/DSA_V2/day-24-binary-trees-bfs-views-and-lca.md) + [DSA Day 27](DSA/DSA_V2/day-27-cycle-detection-and-topological-sort.md)
- **00–25 min (Blank A4 Dump):** Write templates/rules for Binary Search (standard + Answer Space), Tree DFS/BFS/LCA, Graph BFS/Topo Sort, and MinHeap math.
- **25–35 min (Red-Pen Fix):** Fix off-by-one or `visited` set traps; write Day 74 sticky note.

#### Day 74
- [ ] **Done** | **Morning Link:** [Day 74 Morning](morning-study-plan.md#day-74) | **Reference:** [JS Day 20](Javascript/javascript-lectures/day-20-jobs-microtasks-and-scheduling.md) + [JS Day 28](Javascript/javascript-lectures/day-28-senior-javascript-interview-integration.md) + [Node Day 02](Node/node-lectures/day-02-event-loop-and-scheduling.md) + [Node Day 08](Node/node-lectures/day-08-streams-and-backpressure.md) + [Node Day 17](Node/node-lectures/day-17-async-express-and-centralized-errors.md) + [Node Day 38](Node/node-lectures/day-38-security-review-of-a-node-backend.md)
- **00–25 min (45s Rapid-Fire Out Loud):** Speak 45-second answers for: JS Microtasks & Integration Traps, Node Event Loop, Streams Backpressure, Async Express Centralized Errors, and Security (IDOR/SSRF).
- **25–35 min (Sticky Note):** Write Day 75 sticky note.

#### Day 75
- [ ] **Done** | **Morning Link:** [Day 75 Morning](morning-study-plan.md#day-75) | **Reference:** [SD Day 16](SystemDesign/system-design-lectures/day-16-partitioning-and-sharding.md) + [SD Day 22](SystemDesign/system-design-lectures/day-22-timeouts-retries-and-deadlines.md) + [SD Day 25](SystemDesign/system-design-lectures/day-25-resilience-patterns.md)
- **00–25 min (Blank A4 Dump):** Write 1-line trade-off defenses for Sharding & Hot Partitions, Timeouts/Retries with Jitter, Circuit Breakers/Bulkheads, Caching, CAP, and Sagas.
- **25–35 min (Sticky Note):** Prep for Weekend Full Senior Mocks (#1 & #2).

#### Day 76
- [ ] **Done** | *(Saturday Light Evening — 15 min max)* | **Morning Link:** [Day 76 Morning](morning-study-plan.md#day-76)
- **00–15 min:** Read Mock #1 Red-Pen post-mortem only. Sleep early.

#### Day 77
- [ ] **Done** | *(Sunday Light Evening — 15 min max)* | **Morning Link:** [Day 77 Morning](morning-study-plan.md#day-77)
- **00–15 min:** Read Mock #2 Red-Pen post-mortem only. Sticky note: `"Day 78: Mistake Log Sweep #1"`.

---

### Week 12

#### Day 78
- [ ] **Done** | **Morning Link:** [Day 78 Morning](morning-study-plan.md#day-78)
- **00–25 min (Blank A4 Dump):** Redraw your **Linear & Weeks 1–6 DSA Pattern Trigger Table** (`keyword -> bottleneck -> pattern -> Big O`) without looking at Notebook B.
- **25–30 min:** Red-pen fix + sticky note for Day 79.

#### Day 79
- [ ] **Done** | **Morning Link:** [Day 79 Morning](morning-study-plan.md#day-79)
- **00–25 min (Blank A4 Dump):** Write your 1-page **Weeks 7–10 Non-Linear & Advanced DSA Cheat Sheet** (BST bounds, Graph BFS/Topo Sort, MinHeap math, 1D/2D DP transitions, Trie, Union-Find).
- **25–30 min:** Red-pen fix + sticky note for Day 80.

#### Day 80
- [ ] **Done** | **Morning Link:** [Day 80 Morning](morning-study-plan.md#day-80) | **Reference:** [SD Day 36](SystemDesign/system-design-lectures/day-36-case-study-url-shortener.md) + [SD Day 37](SystemDesign/system-design-lectures/day-37-case-study-rate-limiter.md) + [SD Day 38](SystemDesign/system-design-lectures/day-38-case-study-notification-service.md) + [SD Day 39](SystemDesign/system-design-lectures/day-39-case-study-social-feed.md) + [SD Day 40](SystemDesign/system-design-lectures/day-40-case-study-messaging.md)
- **00–25 min (Blank A4 Dump):** List the top 1 bottleneck + top 1 failure mode for each of the 5 System Design cases from this morning (URL Shortener, Rate Limiter, Notification, Social Feed, Chat).
- **25–30 min:** Red-pen fix + sticky note for Day 81.

#### Day 81
- [ ] **Done** | **Morning Link:** [Day 81 Morning](morning-study-plan.md#day-81) | **Reference:** [Node Day 37](Node/node-lectures/day-37-observability-and-production-operations.md) + [Node Day 42](Node/node-lectures/day-42-senior-integration-review-and-capstone.md)
- **00–25 min (Out Loud Practice):** Review your Node reliability checklist from memory, then rehearse your 4 senior project stories (Context -> Bottleneck/Problem -> Action/Trade-off -> Measurable Result) in 90 seconds each.
- **25–30 min:** Sticky note for Day 82.

#### Day 82
- [ ] **Done** | **Morning Link:** [Day 82 Morning](morning-study-plan.md#day-82)
- **00–20 min (Light Skim ONLY):** Skim your Red-Pen Mistake Log lines one last time. Close all books. Sleep early!

#### Day 83
- [ ] **Done** | *(Saturday — Rest)* | **Morning Link:** [Day 83 Morning](morning-study-plan.md#day-83)
- **Rest — Zero Cramming.** Your brain needs sleep to perform sharply.

#### Day 84
- [ ] **Done** | *(Sunday — Launch)* | **Morning Link:** [Day 84 Morning](morning-study-plan.md#day-84)
- **Rest — You completed all 84 days and all 170 workspace lectures.** Trust your preparation and interview calmly!
