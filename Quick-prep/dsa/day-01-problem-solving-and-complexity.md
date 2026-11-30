# Day 1: Complexity, Arrays, Strings, Sorting, and Hash Patterns

Fast recall notes for master units 1–5. Covers Big-O and constraint decoding, array/string memory in V8, elementary sorts + Kadane/Boyer-Moore, `Map`/`Set`, and the 4 core hash patterns.

## Complexity, constraints, and V8 memory

**1. Big-O and the $10^7$ constraint rule**

Drop constants and lower terms; track **Time** and **Auxiliary Space** (including recursion stack) separately. A single thread handles ~$10^7$–$10^8$ simple steps per second:

| Input size $N$ | Target complexity | Typical patterns |
| --- | --- | --- |
| $N \le 15$ | $O(2^n)$ or $O(n!)$ | Backtracking, subsets, permutations |
| $N \le 2{,}000$ | $O(n^2)$ | Nested pairs, 2D DP |
| $N \le 10^5$ | $O(n \log n)$ or $O(n)$ | Sort, heap, two pointers, sliding window, hash map |
| $N \ge 10^9$ | $O(\log n)$ or $O(1)$ | Binary search, math, bit ops |

> **Node rule:** Synchronous $O(n^2)$ loops on $N = 10^5$ freeze the single Node.js event loop for seconds.

**2. Arrays, strings, and V8 internals**

- **2.1 Arrays:** `arr[i]` and `push`/`pop` are $O(1)$ (amortized); `shift`/`unshift`/`splice` shift elements in $O(n)$. Keep arrays `PACKED` (`SMI` ints or `DOUBLE` floats)—avoid `delete arr[i]` or sparse holes (`HOLEY_ELEMENTS`).
- **2.2 Strings:** Immutable UTF-16 code units. Building with `+=` in tricky loops can allocate extra substrings—accumulate parts in an array and `.join("")`. Emoji surrogate pairs have `.length === 2`; use `for...of` or `codePointAt` for full code points.

**Full units:** [Big-O and complexity](../../DSA/DSA_V2/day-01-big-o-complexity-and-problem-solving.md) | [Arrays, strings, and memory](../../DSA/DSA_V2/day-02-arrays-strings-and-primitive-memory.md)

## Elementary sorting and core array algorithms

**1. Elementary sorts vs JS `.sort()`**

- **Bubble / Selection:** $O(n^2)$ scans (Bubble exits early if no swaps occur).
- **Insertion Sort:** $O(n)$ on nearly sorted data, $O(n^2)$ worst case; used for tiny subarrays inside hybrid sorts.
- **JS `Array.prototype.sort()`:** Runs stable **TimSort** ($O(n \log n)$). Without a comparator, it sorts as UTF-16 strings (`[10, 2].sort()` $\to$ `[10, 2]`). Always pass `(a, b) => a - b` for numbers, or use `arr.toSorted(...)` (ES2023) to avoid mutating input.

**2. Two classic $O(n)$, $O(1)$-space array invariants**

- **Kadane's Algorithm (Max Subarray):** At each `x`, keep `curr = Math.max(x, curr + x)` (drop a negative prefix, start fresh at `x`).
- **Boyer-Moore Voting (Majority > $N/2$):** Track `candidate` and `count`; increment on match, decrement on mismatch, switch candidate when `count === 0`.

**Full unit:** [Searching and sorting algorithms](../../DSA/DSA_V2/day-03-searching-and-sorting-algorithms.md)

## Hash tables, `Map`, `Set`, and the 4 hash patterns

**1. `Map` and `Set` vs `{}`**

`Map` and `Set` give expected $O(1)$ lookup/insert/delete, keep insertion order, allow any key type, and avoid `{}` prototype collisions (`obj["toString"]` exists unless using `Object.create(null)`). ES2025 `Set` also adds `.intersection()`, `.union()`, `.difference()`.

**2. The 4 hash patterns**

- **2.1 Whiteboard Tally (Frequency Counter):** Count items in a `Map` (or `Int32Array(26)` for lowercase ASCII letters) for anagrams and top counts. Group anagrams using a delimited count key (e.g., `"1#0#2..."`) in $O(n \cdot k)$ instead of sorting each word in $O(n \cdot k \log k)$.
- **2.2 Rearview Mirror (Complements / Two Sum):** Probe `seen.has(target - x)` **before** calling `seen.set(x, i)` so an element never pairs with itself.
- **2.3 Bouncer's Clipboard (Deduplication):** Check `seen.has(x)` to exit early on duplicates in $O(n)$.
- **2.4 Sliding Clipboard (Duplicates within distance $K$):** Keep a `Set` of the last $K$ elements; delete `nums[i - k]` once `i >= k`.
- **2.5 Intersections:** Use `Set` for unique intersection, or a frequency `Map` (decrementing counts) for multiset intersection.

```js
// ✅ Single-pass Two Sum: probe complement BEFORE inserting current index
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
    seen.set(nums[i], i);
  }
  return [];
}
```

**Full units:** [Objects, Maps, Sets, and hash tables](../../DSA/DSA_V2/day-04-objects-maps-sets-and-hash-tables.md) | [Hash patterns](../../DSA/DSA_V2/day-05-hash-patterns-frequency-counting-and-duplicates.md)

## Quick summary

- **Bounds:** $N \le 10^5$ rules out $O(n^2)$; target $O(n)$ or $O(n \log n)$.
- **JS Collections:** Pass `(a, b) => a - b` to `.sort()`; prefer `Map`/`Set` over `{}`; avoid `arr.shift()`.
- **Single-pass tricks:** Kadane drops negative running sums; Boyer-Moore cancels pairs; Two Sum checks `target - x` before inserting `x`.

## Tricky points

1. **Complexity and memory**
   - **1.1 Ignoring recursion space:** An $O(n)$ loop-free recursive function still uses $O(n)$ auxiliary stack space.
   - **1.2 `array.includes()` inside a loop:** Looks like 1 line, but runs $O(n)$ per iteration ($O(n^2)$ total)—swap to a `Set`.
2. **Sorting and strings**
   - **2.1 Missing numeric comparator:** `[10, 2, -5].sort()` returns `[-5, 10, 2]` because strings compare character-by-character.
   - **2.2 Ambiguous frequency keys:** Joining counts without a delimiter (`[1, 11]` vs `[11, 1]`) both form `"111"`—always add `"#"`.
3. **Hashing**
   - **3.1 Two-pass self-pairing bug:** Inserting all numbers into a `Map` first and forgetting `map.get(target - x) !== i` lets `3 + 3 = 6` match the same index twice.
   - **3.2 Plain `{}` prototype keys:** Counting word `"constructor"` on `{}` hits `Object.prototype.constructor` (a function) instead of `undefined`.
