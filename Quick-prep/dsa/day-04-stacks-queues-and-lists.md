# Day 4: Binary Search, Recursion, and Divide-and-Conquer Sorting

Fast recall notes for master units 16–19. Covers binary search bounds, rotated arrays and peaks, binary search on solution space, recursion/call stack limits, Merge Sort, QuickSort, and QuickSelect.

## Binary search: Bounds, rotated arrays, and solution space

**1. Classic bounds (`low <= high`) and lower/upper bound**

Use `const mid = low + Math.floor((high - low) / 2)`.
- **Exact match:** `while (low <= high)` $\to$ move `low = mid + 1` or `high = mid - 1`.
- **Lower bound (first index $\ge target$, e.g. Search Insert):** `while (low < high)` $\to$ if `nums[mid] >= target`, `high = mid`; else `low = mid + 1`.

**2. Rotated sorted arrays and peaks**

- **Rotated array (distinct values):** One half (`[low..mid]` or `[mid..high]`) is **always** sorted. Check which half is sorted (`nums[low] <= nums[mid]`), see if `target` lies inside it, and discard the other half.
- **Peak element (`nums[i] > neighbors`):** Compare `nums[mid]` with `nums[mid + 1]`; move toward the rising slope (`if (nums[mid] < nums[mid + 1]) low = mid + 1; else high = mid;`).

**3. Binary search on solution space (monotonic feasibility)**

When asked for the **minimum speed/capacity** (or **maximum minimum distance**) to finish within $D$ days, binary search the answer range `[minAns, maxAns]` using a greedy `canFinish(mid)` helper.

```js
// ✅ Pattern: minimum feasible value in [low, high]
while (low < high) {
  const mid = low + Math.floor((high - low) / 2);
  if (canFinish(mid)) high = mid; // valid -> try smaller
  else low = mid + 1;             // too small -> raise lower bound
}
return low;
```

**Full units:** [Binary search bounds and rotated arrays](../../DSA/DSA_V2/day-16-binary-search-bounds-and-rotated-arrays.md) | [Binary search on solution space](../../DSA/DSA_V2/day-17-binary-search-on-solution-space.md)

## Recursion, call stack, and divide-and-conquer sorting

**1. Recursion anatomy and V8 call stack limits**

Every recursive function needs a **base case** and a **progress step** toward it. Execution descends (winding) pushing stack frames, then returns (unwinding). In V8/Node.js, Tail Call Optimization (TCO) is **not** active and the call stack overflows around ~10,000 frames (`RangeError: Maximum call stack size exceeded`)—use an explicit loop/stack when depth can reach $10^4+$.

**2. Merge Sort vs QuickSort vs QuickSelect**

| Algorithm | Time (Avg / Worst) | Extra Space | Stable? | Key note |
| --- | --- | --- | --- | --- |
| Merge Sort | $O(n \log n)$ / $O(n \log n)$ | $O(n)$ buffer | Yes | Best for guaranteed bounds and linked lists |
| QuickSort | $O(n \log n)$ / $O(n^2)$ | $O(\log n)$ stack | No | Fast in-place; randomize pivot to avoid $O(n^2)$ |
| QuickSelect | $O(n)$ / $O(n^2)$ | $O(1)$ / $O(\log n)$ | No | Finds $K$-th smallest/largest without full sort |

- **Partitioning:** Lomuto places pivot at end and scans once; Hoare moves two opposing pointers inward (fewer swaps). Randomize the pivot so already-sorted inputs do not trigger $O(n^2)$.

**Full units:** [Recursion and call stack](../../DSA/DSA_V2/day-18-recursion-fundamentals-and-call-stack.md) | [Merge Sort and QuickSort](../../DSA/DSA_V2/day-19-merge-sort-and-quick-sort.md)

## Quick summary

- **Binary Search:** Use `low + Math.floor((high - low) / 2)`; in rotated arrays check which half is sorted; for "minimize max / min capacity" search the answer space `[low, high]`.
- **Recursion:** Every frame takes stack memory; Node has no TCO and caps around ~10k frames.
- **Sorting:** Merge Sort guarantees $O(n \log n)$ stability using $O(n)$ extra space; randomized QuickSort/QuickSelect run in-place with $O(n \log n)$ / $O(n)$ average time.

## Tricky points

1. **Binary search**
   - **1.1 Missing `Math.floor` in JS:** `(low + high) / 2` gives `2.5`, and `arr[2.5]` evaluates to `undefined`!
   - **1.2 Infinite loop with `low < high`:** Writing `low = mid` when rounding down (`Math.floor`) loops forever when `low + 1 === high`—use `high = mid` and `low = mid + 1` (or `Math.ceil` if updating `low = mid`).
   - **1.3 Rotated array duplicates:** `nums[low] === nums[mid] === nums[high]` hides which side is sorted—shrink `low++; high--` (worst-case $O(n)$).
2. **Recursion and sorting**
   - **2.1 Unrandomized QuickSort on sorted input:** Always picking `arr[high]` as pivot degrades QuickSort and QuickSelect to $O(n^2)$ and risks stack overflow.
   - **2.2 `arr.slice()` inside recursion:** Slicing arrays inside recursive binary search/Merge Sort adds hidden $O(n)$ copy work—pass index bounds `(left, right)` instead.
