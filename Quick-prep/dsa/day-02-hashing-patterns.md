# Day 2: Two Pointers, Sliding Windows, and Prefix Sums

Fast recall notes for master units 6–10. Covers opposing two pointers, in-place fast/slow partitioning, fixed and variable sliding windows, and prefix sums with hash maps.

## Two pointers: Opposing and fast/slow

**1. Opposing pointers (`left = 0`, `right = n - 1`)**

Used on **sorted** arrays (pair sum, 3Sum) or greedy area/height scans (Container With Most Water). Compare the pair against the target to discard an entire row/column of impossible pairs in $O(1)$ per step, finishing in $O(n)$ time and $O(1)$ space.

- **3Sum ($O(n^2)$):** Sort first, fix `i`, run opposing pointers on `[i + 1, n - 1]`, and skip duplicate values at `i`, `left`, and `right`.

**2. Fast/slow pointers and 3-way partitioning**

- **Read/Write pointers (`slow`, `fast`):** `fast` scans every element; when valid, copy `nums[fast]` to `nums[slow++]` (Remove Duplicates, Move Zeroes in $O(n)$ time, $O(1)$ space).
- **Dutch National Flag (3-way partition):** Maintain `low`, `mid`, `high` for `< pivot`, `== pivot`, `> pivot`. When swapping `nums[mid]` with `nums[high]`, decrement `high` **without** incrementing `mid` (the swapped-in element is unexamined!).

```js
// ✅ 3-way partition (0s, 1s, 2s): do NOT advance `mid` when swapping from `high`
let low = 0, mid = 0, high = nums.length - 1;
while (mid <= high) {
  if (nums[mid] === 0) [nums[low++], nums[mid++]] = [nums[mid], nums[low]];
  else if (nums[mid] === 1) mid++;
  else [nums[mid], nums[high--]] = [nums[high], nums[mid]];
}
```

**Full units:** [Opposing two pointers](../../DSA/DSA_V2/day-06-two-pointers-opposing-and-symmetrical.md) | [Fast/slow and partitioning](../../DSA/DSA_V2/day-07-two-pointers-fast-slow-and-partitioning.md)

## Sliding window: Fixed and variable size

**1. Fixed-size window ($K$)**

Add the entering element `nums[i]` and subtract the leaving element `nums[i - k]` once `i >= k` ($O(n)$ instead of $O(n \cdot k)$). Watch float drift on rolling averages—recompute or keep integer sums when exactness matters.

**2. Variable-size window (`left`, `right`)**

Expand `right` to include items; while the window invariant breaks (or stays satisfied when minimizing length), shrink `left++` and update state. Each index enters and leaves at most once $\to$ $O(n)$ amortized ($2N$ steps).

- **Hot loop tip:** For ASCII strings, a `new Int32Array(128)` is much faster than a `Map`.
- **Two-sum trap:** Variable sliding window **only works** for monotonic constraints (non-negative numbers for sum $\ge K$, or counts/distinct chars). With negative numbers, shrinking `left` can *increase* the sum—use Prefix Sum + `Map` instead.

```js
// ✅ Variable window: shrink `left` while duplicate exists
const seen = new Set();
let left = 0, best = 0;
for (let right = 0; right < s.length; right++) {
  while (seen.has(s[right])) seen.delete(s[left++]);
  seen.add(s[right]);
  best = Math.max(best, right - left + 1);
}
```

**Full units:** [Fixed sliding window](../../DSA/DSA_V2/day-08-sliding-window-fixed-size.md) | [Variable sliding window](../../DSA/DSA_V2/day-09-sliding-window-variable-size.md)

## Prefix sum and subarray totals

**1. 1D and 2D prefix sums**

Store `prefix[0] = 0`, `prefix[i + 1] = prefix[i] + nums[i]` so `sum(L..R) = prefix[R + 1] - prefix[L]` in $O(1)$. For 2D matrices, use inclusion-exclusion (`P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]`).

**2. Prefix Sum + HashMap (`Subarray Sum Equals K`)**

Works even with **negative numbers and zeros**. Track `sum += x`; any prior prefix equal to `sum - k` marks a valid subarray ending here (`count += map.get(sum - k) ?? 0`). Always seed `map.set(0, 1)` for subarrays starting at index `0`.

**Full unit:** [Prefix sum and subarray totals](../../DSA/DSA_V2/day-10-prefix-sum-and-subarray-totals.md)

## Quick summary

- **Two Pointers:** Sorted pair/triplet $\to$ opposing pointers; in-place compaction/3-way sort $\to$ `slow`/`fast` or `low`/`mid`/`high`.
- **Sliding Window:** Fixed $K$ $\to$ `+ enter - leave`; dynamic range with non-negative/count constraint $\to$ expand `right`, shrink `left`.
- **Prefix Sum:** Static range sums $\to$ `prefix[R+1] - prefix[L]`; exact subarray sum $K$ with negatives $\to$ `prefixSum` + `Map([[0, 1]])`.

## Tricky points

1. **Two pointers**
   - **1.1 3Sum missing duplicate skips:** Forgetting `while (nums[left] === nums[left - 1]) left++` after finding a match outputs duplicate triplets.
   - **1.2 Dutch flag `mid++` on `2` swap:** Advancing `mid` after swapping with `high` skips checking the unknown value brought from `high`.
2. **Sliding windows**
   - **2.1 Negative numbers break sliding window:** Shrinking `left` is not monotonic if elements can be negative—switch to Prefix Sum + `Map`.
   - **2.2 Off-by-one window length:** Window `[left..right]` has length `right - left + 1`, and fixed window becomes valid at `i >= k - 1`.
3. **Prefix sums**
   - **3.1 Missing `Map([[0, 1]])` seed:** Subarrays starting at index `0` whose total equals `k` are missed without an initial `0` prefix count of `1`.
   - **3.2 Updating map before checking `sum - k`:** Checking after `map.set(sum, ...)` breaks when `k === 0` (counts the current empty subarray).
