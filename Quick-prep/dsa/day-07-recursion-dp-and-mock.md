# Day 7: Dynamic Programming, Advanced Patterns, and Interview Execution

Fast recall notes for master units 29–30. Covers 1D/2D Dynamic Programming, greedy intervals, Tries, Union-Find, cooperative Node.js chunking, and the 4-step pattern-selection protocol.

## Dynamic programming (1D and 2D)

**1. When DP applies and Memoization vs Tabulation**

Look for **overlapping subproblems** + **optimal substructure** ("count ways", "min/max cost", "can reach").
- **Top-down (Memoization):** Recursion + cache (`Map`/`Array`). Easy to write; pays call-stack cost.
- **Bottom-up (Tabulation):** Iterative table fill from base cases; avoids stack overflow and allows **space compression** (e.g., Fibonacci / House Robber need only `prev1, prev2` in $O(1)$ space).

**2. Core DP templates**

| Problem | State & Transition | Space optimization |
| --- | --- | --- |
| House Robber (`LC 198`) | `dp[i] = Math.max(dp[i-1], dp[i-2] + nums[i])` | Two vars $O(1)$ |
| Coin Change (`LC 322`) | `dp[a] = Math.min(dp[a], 1 + dp[a - coin])` | 1D array $O(\text{amount})$ |
| LIS (`LC 300`) | `dp[i] = max(dp[j] + 1)` for `j < i, nums[j] < nums[i]` | $O(n^2)$ DP or $O(n \log n)$ patience+binary search |
| 0/1 Knapsack | `dp[w] = Math.max(dp[w], val + dp[w - wt])` (**loop `w` backwards!**) | 1D array $O(W)$ |
| Grid Paths / LCS (`2D`) | `dp[r][c]` from `(r-1, c)` and `(r, c-1)` (or `r-1, c-1`) | Single rolling row $O(C)$ |

**Full unit:** [Dynamic programming 1D and 2D](../../DSA/DSA_V2/day-29-dynamic-programming-1d-and-2d.md)

## Greedy intervals, Tries, Union-Find, and Node.js DSA

**1. Greedy & Merge Intervals**

Greedy makes the locally best step when proven safe (Jump Game tracks `maxReach`; Gas Station resets start whenever tank `< 0` if total gas $\ge$ total cost). For **Merge Intervals**, sort by start time `[0]`, then merge whenever `curr[0] <= last[1]`; for **max non-overlapping intervals**, sort by **end time** `[1]`.

**2. Trie (Prefix Tree)**

Each node holds `{ children: Map/Object, isEnd: false }`. Insert and prefix search (`startsWith`) take $O(L)$ where $L$ is word length—ideal for autocomplete and word dictionaries.

**3. Union-Find (Disjoint Set Union)**

Tracks dynamic connected components and undirected cycle detection (e.g., Redundant Connection) in ~$O(\alpha(n)) \approx O(1)$ amortized using **path compression** (`parent[x] = find(parent[x])`) + **union by rank/size**.

```js
// ✅ Path-compressed find
function find(parent, x) {
  if (parent[x] !== x) parent[x] = find(parent, parent[x]);
  return parent[x];
}
```

**4. Production Node.js DSA: Cooperative chunking**

Running a multi-million-step sync loop blocks HTTP health checks and all sockets on Node's single thread. Break heavy CPU batches into small slices and yield to the event loop with `setImmediate` (or offload to `worker_threads`).

**Full unit:** [Advanced patterns, Node.js DSA, and capstone](../../DSA/DSA_V2/day-30-advanced-patterns-nodejs-dsa-and-interview-capstone.md)

## Pattern selection and 4-step interview execution

1. **Clarify:** Check empty/single inputs, duplicates, negatives, sorted order, and $N$ ($N \le 10^5 \implies O(n)$ or $O(n \log n)$).
2. **Brute force first:** Name the naive $O(n^2)$/$O(2^n)$ baseline and point out the repeated work.
3. **Pattern + invariant:** Pick the cure (Two Pointers, Sliding Window, Hash Map, Monotonic Stack, Binary Search, BFS/DFS, Heap, DP) and state why it stays correct.
4. **Code & dry run:** Write clean JS with descriptive names and trace edge cases (`[]`, `[x]`, duplicates, negatives).

## Quick summary

- **DP:** Write the recurrence first, then tabulate; loop weight **backwards** in 1D 0/1 Knapsack so items are not reused.
- **Greedy & Intervals:** Merge intervals by sorting start; schedule non-overlapping by sorting end.
- **Tries & DSU:** Trie searches prefixes in $O(L)$; Union-Find merges/checks components in ~$O(1)$ with path compression.
- **Node Reality:** Yield large sync loops via `setImmediate` or Worker Threads so the event loop stays responsive.

## Tricky points

1. **Dynamic programming**
   - **1.1 Forward loop in 1D 0/1 Knapsack:** Looping `w` forward reuses the same item multiple times (Unbounded Knapsack); loop **backwards** from `W` down to `wt` for 0/1 Knapsack.
   - **1.2 Wrong DP initialization:** Initializing Coin Change with `0` instead of `Infinity` makes `Math.min` pick `0` everywhere.
2. **Intervals, Tries, and Union-Find**
   - **2.1 Unsorted intervals:** Merging intervals without sorting by start time first misses overlaps.
   - **2.2 Union-Find missing path compression:** Without `parent[x] = find(parent[x])` and rank/size, trees skew to $O(n)$ per query.
   - **2.3 Trie `search` vs `startsWith`:** Returning `true` at node end without checking `node.isEnd` falsely matches prefixes as full words.
3. **Execution and Node.js**
   - **3.1 Sync CPU starvation:** Never run massive DP/graph jobs synchronously on a Node request thread without chunking or worker offloading.
