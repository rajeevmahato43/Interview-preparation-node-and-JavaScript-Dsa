# Day 08: Fixed Sliding Window

<nav aria-label="Lecture navigation">

[Previous: Fast & Slow Pointers](day-07-two-pointers-fast-slow-and-partitioning.md) | [Roadmap](../javascript-dsa-roadmap.md) | [Next: Variable Sliding Window](day-09-sliding-window-variable-size.md)

</nav>

---

## 1. Fixed Sliding Window

A **fixed window** is a group of `k` neighboring values or letters. The group always stays the exact same size as it moves across the array.

Instead of recalculating all `k` values from scratch after each move, keep the running total. Subtract the value that leaves on the left, and add the value that enters on the right:

$$\text{New Total} = \text{Old Total} - \text{Value Leaving} + \text{Value Entering}$$

Imagine looking through a rectangular frame that shows three train cars at a time. As the train moves forward by one car, exactly one car leaves your view on the left, and one new car enters on the right. The middle two cars never leave your view. You only need to adjust your count for the one car that left and the one car that entered.

```text
Array: [ 2, 1, 5, 1, 3, 2 ], Window Size k = 3

Window 0: [ 2,  1,  5 ]  1,   3,   2   -> Sum = 2 + 1 + 5 = 8
           -2       +1
Window 1:   2  [ 1,  5,  1 ]  3,   2   -> New sum = 8 - 2 + 1 = 7
               -1       +3
Window 2:   2,  1  [ 5,  1,  3 ]  2   -> New sum = 7 - 1 + 3 = 9  (maximum sum)
                   -5       +2
Window 3:   2,  1,  5  [ 1,  3,  2 ]   -> New sum = 9 - 5 + 2 = 6
```

```javascript
// Node.js code
"use strict";

// ✅ CORRECT: Fixed sliding window (O(n) time, O(1) extra space)
function maxSubarraySum(arr, k) {
  if (!Array.isArray(arr) || arr.length < k || k <= 0) return 0;

  // Step 1: Sum the first window of size k
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }

  let maxSum = windowSum;

  // Step 2: Slide the window across the rest of the array
  for (let i = k; i < arr.length; i++) {
    // Subtract the element leaving, add the element entering
    windowSum += arr[i] - arr[i - k];
    if (windowSum > maxSum) {
      maxSum = windowSum;
    }
  }

  return maxSum;
}

// ❌ ANTI-PATTERN: Slicing and summing every window from scratch (O(n * k) time)
function naiveMaxSubarraySum(arr, k) {
  if (!Array.isArray(arr) || arr.length < k || k <= 0) return 0;
  let maxSum = -Infinity;

  for (let i = 0; i <= arr.length - k; i++) {
    // Slices k items and adds them all on every single move
    const currentSum = arr.slice(i, i + k).reduce((sum, val) => sum + val, 0);
    if (currentSum > maxSum) {
      maxSum = currentSum;
    }
  }

  return maxSum;
}

console.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 3));      // 9
console.log(naiveMaxSubarraySum([2, 1, 5, 1, 3, 2], 3)); // 9
```

---

### 1.1 How the Window Moves

Every fixed sliding window operates in two distinct phases:

1. **Build Phase (indexes `0` to `k - 1`):** Fill the initial window. No elements leave yet.
2. **Slide Phase (indexes `k` to `n - 1`):** On every step, exactly one element leaves at index `i - k`, and exactly one element enters at index `i`.

```text
┌────────────────────────────────────────────────────────────────────────┐
│                      FIXED WINDOW LIFECYCLE PHASES                     │
├─────────────────────┬──────────────────┬─────────────────┬─────────────┤
│ Index Range         │ Leaves           │ Enters          │ Action      │
├─────────────────────┼──────────────────┼─────────────────┼─────────────┤
│ 0 to k - 1          │ None             │ arr[i]          │ Build       │
│ k to n - 1          │ arr[i - k]       │ arr[i]          │ Slide & sum │
└─────────────────────┴──────────────────┴─────────────────┴─────────────┘
```

---

### 1.2 The Index Math Behind i - k

Why is the leaving item always at `arr[i - k]`?

When your loop index `i` points to the new entering item:
- The current window has length `k` and ends at index `i`.
- The items currently inside the window span from index `i - k + 1` up to `i`.
- The element that was *just kicked out* sat immediately before the new window start:
  $$\text{leaving index} = (i - k + 1) - 1 = i - k$$

Walk through an example with `arr = [2, 1, 5, 1, 3, 2]` and `k = 3`:

- At $i = 3$ (value `1` enters): Leaving index is $3 - 3 = 0$ (value `2` leaves). Window is `[1, 5, 1]`.
- At $i = 4$ (value `3` enters): Leaving index is $4 - 3 = 1$ (value `1` leaves). Window is `[5, 1, 3]`.
- At $i = 5$ (value `2` enters): Leaving index is $5 - 3 = 2$ (value `5` leaves). Window is `[1, 3, 2]`.

> [!NOTE]
> If window size is `k = 4` and your loop pointer reaches index `i = 7`, which array index just left the window?
>
> *Answer:* Index $7 - 4 = 3$. The window now covers indices $4, 5, 6, 7$.

---

### 1.3 Reuse the Previous Total

| Strategy | Work per window | Total time | Extra space |
| :--- | :---: | :---: | :---: |
| Add every window again | `O(k)` | `O(n * k)` | `O(1)` if no copy is made |
| Copy and add every window | `O(k)` | `O(n * k)` | `O(k)` temporary space |
| Fixed sliding window | `O(1)` after first window | `O(n)` | `O(1)` |

For averages, keep the running window sum and divide by `k` only when returning the final result. This avoids repeated division on every slide.

---

### 1.4 Operations Reference Table

| Operation | What it does | Time | Extra space | Example |
| :--- | :--- | :---: | :---: | :--- |
| Build first window | Sum the first `k` values | `O(k)` | `O(1)` | `sum += arr[i]` |
| Slide the window | Remove one value and add one | `O(1)` | `O(1)` | `sum += arr[i] - arr[i - k]` |
| Save best result | Keep largest or smallest total | `O(1)` | `O(1)` | `maxSum = Math.max(maxSum, sum)` |
| Update letter counts | Increment or decrement a count | `O(1)` | `O(1)` | `counts[code - 97]++` |
| Compare letter counts | Check all 26 lowercase counts | `O(1)` | `O(1)` | `arraysEqual(pCount, sCount)` |

---

## 2. Pattern Overview

### 2.1 Pattern Family

Fixed sliding window problems fall into four distinct variations:

1. **Rolling Total or Average:**
   - Keep a numeric sum for the current window.
   - Subtract the leaving item and add the entering item.
   - *Example:* Finding the highest average temperature over any consecutive 7 days.

2. **Letter Frequency Matching (Anagrams & Permutations):**
   - Keep character counts for a target word of length `k`.
   - Slide a window of length `k` over the text, updating entering and leaving counts.
   - *Example:* Checking if any 3-letter chunk has the same letters as `"cat"` (`"act"`, `"tac"`).

3. **Unique Character Constraints:**
   - Validate whether all `k` elements in the current window satisfy a uniqueness rule.
   - *Example:* Counting substrings of size 3 where all three characters are distinct.

4. **Window Extremes (Monotonic Deque):**
   - Track the rolling maximum or minimum inside a window of size `k`.
   - Maintain indices in decreasing value order so the front of the deque always holds the current maximum.
   - *Example:* Finding the peak memory usage during any rolling 10-minute window.

### 2.2 Character Frequency Arrays

When working with string windows, beginners often reach for `new Map()` or an object `{}`. In a tight loop, creating and deleting map keys generates extra memory allocation and hash overhead.

Instead, use a fixed 26-slot integer array (`new Int32Array(26)`):

- Every lowercase English letter (`'a'` to `'z'`) has a numeric character code from 97 to 122.
- Subtracting `97` (`'a'.charCodeAt(0)`) maps each letter directly to an array index from `0` to `25`:
  - `'a'.charCodeAt(0) - 97 = 0` (slot 0)
  - `'b'.charCodeAt(0) - 97 = 1` (slot 1)
  - `'c'.charCodeAt(0) - 97 = 2` (slot 2)
  - `...`
  - `'z'.charCodeAt(0) - 97 = 25` (slot 25)

```text
Letter:    'a'  'b'  'c'  'd' ...  'z'
Index:      0    1    2    3  ...  25
Count:   [  0,   0,   0,   0, ...   0 ]
```

- When a character **enters**: `counts[char.charCodeAt(0) - 97]++`
- When a character **leaves**: `counts[char.charCodeAt(0) - 97]--`
- Comparing two 26-slot arrays takes exactly 26 checks ($O(1)$ constant time).

### 2.3 Pattern Recognition Table

| Problem Keywords | What It Asks | Recommended Approach |
| :--- | :--- | :--- |
| **"Subarray of size `k`" + "maximum/minimum sum or average"** | Find the best sum or average across all groups of size `k`. | Rolling sum: subtract leaving, add entering. |
| **"Find all anagrams" / "Find permutations of pattern"** | Find chunks of length `k` matching target letter counts. | 26-slot frequency arrays with rolling updates. |
| **"Substrings of size `k` with unique characters"** | Validate character counts within each window of size `k`. | Rolling frequency counts or 3-pointer checks. |
| **"Maximum of every sliding window of size `k`"** | Find the largest value in each moving window. | Monotonic decreasing deque storing candidate indices. |

### 2.4 When to Use vs When NOT to Use

* **Use it when:**
  * The problem specifies a **fixed size `k`** (or a pattern string with fixed length).
  * The question asks about contiguous (neighboring) elements.
  * The state of the new window can be derived in $O(1)$ from the previous window by accounting for the leaving and entering items.

* **Do NOT use it when:**
  * The window must grow or shrink dynamically based on a condition (use **Variable Sliding Window**, Day 9).
  * You need a target sum with arbitrary subarray lengths and the array contains negative numbers (use **Prefix Sums with Hash Map**, Day 10).
  * The selected elements do not need to be contiguous.

### 2.5 The 10^7 Operations Rule

Consider an array of $n = 100{,}000$ elements with window size $k = 50{,}000$:

* **Naive recalculation:** Each of the $\approx 50{,}000$ windows re-sums $50{,}000$ items $\to 50{,}000 \times 50{,}000 = \mathbf{2.5 \times 10^9}$ operations. This will exceed the $10^7$ limit and trigger Time Limit Exceeded (TLE).
* **Fixed sliding window:** Computes the first window in $50{,}000$ steps, then performs 1 subtraction and 1 addition for each remaining step $\to \approx \mathbf{10^5}$ operations. It completes in milliseconds.

---

## 3. Problem Walkthroughs

---

### 3.1 Maximum Average Subarray I

#### 3.1.1 Problem Statement
Given an integer array `nums` and a number `k`, find the largest average among all groups of `k` neighboring values.

* **Input:** `nums = [1, 12, -5, -6, 50, 3]`, `k = 4` -> **Output:** `12.75` (The group `[12, -5, -6, 50]` has sum 51 and average 12.75.)
* **Input:** `nums = [5]`, `k = 1` -> **Output:** `5`
* **Input:** `nums = [-1]`, `k = 1` -> **Output:** `-1`
* **Input limits:** 1 to 100,000 values. `k` is between 1 and the array length. Each value is between -10,000 and 10,000.

#### 3.1.2 How to Think About It
Start with the first four values: `[1, 12, -5, -6]`. Their sum is `2`.

- Move one spot right. Remove `1` and add `50`. The new sum is `51`.
- Move again. Remove `12` and add `3`. The new sum is `42`.
- The largest sum is `51`. Divide it by `4` to get the largest average: `12.75`.

#### 3.1.3 Brute Force Approach & Bottleneck

The naive way recalculates every window from scratch using nested loops:

```javascript
// Node.js code
"use strict";

function findMaxAverageBrute(nums, k) {
  let maxAvg = -Infinity;
  for (let i = 0; i <= nums.length - k; i++) {
    let windowSum = 0;
    for (let j = i; j < i + k; j++) {
      windowSum += nums[j];
    }
    maxAvg = Math.max(maxAvg, windowSum / k);
  }
  return maxAvg;
}

console.log(findMaxAverageBrute([1, 12, -5, -6, 50, 3], 4)); // 12.75
```

* **The slow part:** Neighboring groups share `k - 1` values. The naive method re-sums those same overlapping values for every window. This takes $O(n \times k)$ time.

#### 3.1.4 The Pattern Insight

Reuse the sum from the previous group:
* Subtract the value leaving the group: `nums[i - k]`.
* Add the value entering the group: `nums[i]`.
* Compare sums. Divide the largest sum by `k` at the very end to save computation.

#### 3.1.5 Pseudocode

```text
FUNCTION FindMaxAverage(nums, k):
  currentSum = 0
  FOR i FROM 0 TO k - 1:
    currentSum = currentSum + nums[i]

  maxSum = currentSum

  FOR i FROM k TO length(nums) - 1:
    currentSum = currentSum + nums[i] - nums[i - k]
    maxSum = MAX(maxSum, currentSum)

  RETURN maxSum / k
```

#### 3.1.6 Optimal Solution

```javascript
// Node.js code
"use strict";

// ✅ CORRECT: Reuses the previous window sum in O(n) time and O(1) space.
function findMaxAverage(nums, k) {
  if (!Array.isArray(nums) || nums.length < k || k <= 0) return 0;

  // Step 1: Sum the first group.
  let currentSum = 0;
  for (let i = 0; i < k; i++) {
    currentSum += nums[i];
  }

  let maxSum = currentSum;

  // Step 2: Slide the window across the remaining values.
  for (let i = k; i < nums.length; i++) {
    currentSum += nums[i] - nums[i - k];
    if (currentSum > maxSum) {
      maxSum = currentSum;
    }
  }

  // Divide only after finding the largest sum.
  return maxSum / k;
}

// Example runs
console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4)); // 12.75
console.log(findMaxAverage([5], 1));                   // 5
console.log(findMaxAverage([-1], 1));                  // -1
```

#### 3.1.7 Common Anti-Pattern

```javascript
// Node.js code
"use strict";

// ❌ ANTI-PATTERN: Initializing the maximum at 0.
function buggyFindMaxAverage(nums, k) {
  let avg = 0;
  for (let i = 0; i < k; i++) avg += nums[i] / k;

  // BUG: 0 is larger than any negative number!
  let maxAvg = 0;

  for (let i = k; i < nums.length; i++) {
    avg += (nums[i] - nums[i - k]) / k;
    maxAvg = Math.max(maxAvg, avg);
  }
  return maxAvg;
}

console.log(buggyFindMaxAverage([-5, -2], 2)); // 0 (Wrong! Expected: -3.5)
```

* **Why it fails:** If all values are negative, `0` will always be larger than every real average. For `nums = [-5, -2]` and `k = 2`, it outputs `0` instead of `-3.5`. Always initialize with the first window's sum or `-Infinity`.

#### 3.1.8 Complexity Derivation
* **Time:** `O(n)`. The first loop sums `k` values. The second loop slides across the remaining `n - k` values.
* **Extra space:** `O(1)`. The function stores only a few scalar numbers.

---

### 3.2 Find All Anagrams in a String

#### 3.2.1 Problem Statement
Given strings `s` and `p`, return all starting indices of substrings in `s` that are anagrams of `p`.

An **anagram** is a word formed by rearranging the letters of another word, using all original letters exactly once.

* **Input:** `s = "cbaebabacd"`, `p = "abc"` $\to$ **Output:** `[0, 6]` (Substrings `"cba"` at index 0 and `"bac"` at index 6 use the exact same letters as `"abc"`.)
* **Input:** `s = "abab"`, `p = "ab"` $\to$ **Output:** `[0, 1, 2]`
* **Input:** `s = "hello"`, `p = "world"` $\to$ **Output:** `[]`
* **Input limits:** 1 to 30,000 lowercase English letters in each string.

#### 3.2.2 How to Think About It
For `p = "abc"`, picture sliding a 3-character cardboard cutout across `s`.
- First window (`"cba"`): Has one `a`, one `b`, one `c`. It matches! Record index `0`.
- Slide right by 1 character: Drop `'c'`, pull in `'e'`. The counts no longer match.
- Keep sliding. Whenever the counts match `p`'s counts, record the window's starting index `i - k + 1`.

#### 3.2.3 Brute Force Approach & Bottleneck

The slow method extracts every substring of length `k`, sorts its letters, and compares it with sorted `p`:

```javascript
// Node.js code
"use strict";

function findAnagramsBrute(s, p) {
  const result = [];
  const k = p.length;
  const sortedP = p.split("").sort().join("");

  for (let i = 0; i <= s.length - k; i++) {
    // Slices and sorts every substring (O(k log k))
    if (s.slice(i, i + k).split("").sort().join("") === sortedP) {
      result.push(i);
    }
  }
  return result;
}

console.log(findAnagramsBrute("cbaebabacd", "abc")); // [ 0, 6 ]
```

* **The slow part:** Slicing and sorting every substring takes $O(k \log k)$ time per window. For $n$ windows, this explodes to $O(n \times k \log k)$ and creates countless short-lived temporary strings.

#### 3.2.4 The Pattern Insight
Instead of sorting strings, track character frequencies:
* The window size is fixed at `k = p.length`.
* Allocate two 26-slot frequency arrays (`pCount` and `sCount`).
* Fill the counts for the first window.
* As the window slides: subtract the count of the character that left (`s[i - k]`) and increment the count of the character that entered (`s[i]`).
* Compare the two arrays. Comparing 26 numbers takes constant $O(1)$ time.

#### 3.2.5 Pseudocode

```text
FUNCTION FindAnagrams(s, p):
  IF length(s) < length(p) RETURN []

  k = length(p)
  pCount = Array of 26 zeroes
  sCount = Array of 26 zeroes
  result = []

  FOR i FROM 0 TO k - 1:
    pCount[p[i] - 'a']++
    sCount[s[i] - 'a']++

  IF pCount == sCount THEN result.append(0)

  FOR i FROM k TO length(s) - 1:
    sCount[s[i] - 'a']++
    sCount[s[i - k] - 'a']--

    IF pCount == sCount THEN result.append(i - k + 1)

  RETURN result
```

#### 3.2.6 Optimal Solution

```javascript
// Node.js code
"use strict";

// ✅ CORRECT: Keeps letter counts and updates them as the window moves (O(n) time, O(1) space).
function findAnagrams(s, p) {
  const result = [];
  if (typeof s !== "string" || typeof p !== "string" || s.length < p.length) {
    return result;
  }

  const k = p.length;
  const pCount = new Int32Array(26);
  const sCount = new Int32Array(26);
  const aCode = 97; // 'a'.charCodeAt(0)

  // Step 1: Count letters in p and in the first window of s.
  for (let i = 0; i < k; i++) {
    pCount[p.charCodeAt(i) - aCode]++;
    sCount[s.charCodeAt(i) - aCode]++;
  }

  if (arraysEqual(pCount, sCount)) {
    result.push(0);
  }

  // Step 2: Slide the window across the rest of s.
  for (let i = k; i < s.length; i++) {
    sCount[s.charCodeAt(i) - aCode]++;       // Add entering character
    sCount[s.charCodeAt(i - k) - aCode]--;   // Remove leaving character

    if (arraysEqual(pCount, sCount)) {
      result.push(i - k + 1);
    }
  }

  return result;
}

// Check the counts for all 26 lowercase English letters.
function arraysEqual(a, b) {
  for (let i = 0; i < 26; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

// Example runs
console.log(findAnagrams("cbaebabacd", "abc")); // [ 0, 6 ]
console.log(findAnagrams("abab", "ab"));         // [ 0, 1, 2 ]
console.log(findAnagrams("hello", "world"));     // []
```

#### 3.2.7 Common Anti-Pattern

```javascript
// Node.js code
"use strict";

// ❌ ANTI-PATTERN: Allocates a new Map for every window position.
function buggyFindAnagramsMap(s, p) {
  const result = [];
  const k = p.length;

  for (let i = 0; i <= s.length - k; i++) {
    const map = new Map();
    for (let j = i; j < i + k; j++) {
      map.set(s[j], (map.get(s[j]) || 0) + 1);
    }
    // Re-scanning and allocating new Map objects on every slide wastes O(n * k) work.
  }
  return result;
}
```
* **Why it fails under pressure:** Creating a new `Map` inside the loop re-counts all $k$ items and produces high memory churn. Reuse a single fixed-size 26-slot frequency array with rolling updates.

#### 3.2.8 Complexity Derivation
* **Time:** `O(n)`, where $n$ is `s.length`. Initializing takes $O(k)$ time. Each of the $n - k$ window slides performs $O(1)$ count updates and 26 comparisons ($O(26) = O(1)$).
* **Extra space:** `O(1)`. The two 26-slot arrays use a fixed 52 slots of memory regardless of string length.

---

### 3.3 Permutation in String

#### 3.3.1 Problem Statement
Given two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1`. Otherwise, return `false`.

In other words, return `true` if any substring of length `s1.length` in `s2` has the exact same character counts as `s1`.

* **Input:** `s1 = "ab"`, `s2 = "eidbaooo"` $\to$ **Output:** `true` (Substring `"ba"` at index 3 is a permutation of `"ab"`.)
* **Input:** `s1 = "ab"`, `s2 = "eidboaoo"` $\to$ **Output:** `false`
* **Input:** `s1 = "adc"`, `s2 = "dcda"` $\to$ **Output:** `true`
* **Input limits:** 1 to 10,000 lowercase English letters in each string.

#### 3.3.2 How to Think About It
This is the **early-exit boolean counterpart** of Problem 3.2:
- Problem 3.2 collects **every** matching index into an array.
- Problem 3.3 stops and returns `true` the very moment the first match is found.

#### 3.3.3 Brute Force Approach & Bottleneck

Generating all possible permutations of `s1` takes $O(k!)$ factorial time. For a 10-letter string, $10! = 3{,}628{,}800$ strings. Even sorting every substring of `s2` takes $O(n \times k \log k)$:

```javascript
// Node.js code
"use strict";

function checkInclusionBrute(s1, s2) {
  if (s1.length > s2.length) return false;
  const k = s1.length;
  const sortedTarget = s1.split("").sort().join("");

  for (let i = 0; i <= s2.length - k; i++) {
    if (s2.slice(i, i + k).split("").sort().join("") === sortedTarget) {
      return true;
    }
  }
  return false;
}

console.log(checkInclusionBrute("ab", "eidbaooo")); // true
console.log(checkInclusionBrute("ab", "eidboaoo")); // false
```

* **The slow part:** Slicing and sorting each substring repeats work that only changes by one entering and one leaving character.

#### 3.3.4 The Pattern Insight
Use a fixed window of size `k = s1.length`:
* Count letters in `s1` and in the first window of `s2`.
* If they match, return `true` immediately.
* Slide the window across `s2`. If at any point the counts match, exit early with `true`.
* If the loop finishes without a match, return `false`.

#### 3.3.5 Pseudocode

```text
FUNCTION CheckInclusion(s1, s2):
  IF length(s1) > length(s2) RETURN false

  k = length(s1)
  count1 = Array of 26 zeroes
  count2 = Array of 26 zeroes

  FOR i FROM 0 TO k - 1:
    count1[s1[i] - 'a']++
    count2[s2[i] - 'a']++

  IF count1 == count2 THEN RETURN true

  FOR i FROM k TO length(s2) - 1:
    count2[s2[i] - 'a']++
    count2[s2[i - k] - 'a']--

    IF count1 == count2 THEN RETURN true

  RETURN false
```

#### 3.3.6 Optimal Solution

```javascript
// Node.js code
"use strict";

// ✅ CORRECT: Fixed sliding window with early-exit validation (O(n) time, O(1) space).
function checkInclusion(s1, s2) {
  if (typeof s1 !== "string" || typeof s2 !== "string" || s1.length > s2.length) {
    return false;
  }

  const k = s1.length;
  const count1 = new Int32Array(26);
  const count2 = new Int32Array(26);
  const aCode = 97;

  // Step 1: Count letters in s1 and in the first window of s2.
  for (let i = 0; i < k; i++) {
    count1[s1.charCodeAt(i) - aCode]++;
    count2[s2.charCodeAt(i) - aCode]++;
  }

  if (matches26(count1, count2)) return true;

  // Step 2: Slide the window across s2 with early-exit.
  for (let i = k; i < s2.length; i++) {
    count2[s2.charCodeAt(i) - aCode]++;       // Add entering character
    count2[s2.charCodeAt(i - k) - aCode]--;   // Remove leaving character

    if (matches26(count1, count2)) return true; // Early exit on match!
  }

  return false;
}

function matches26(arr1, arr2) {
  for (let i = 0; i < 26; i++) {
    if (arr1[i] !== arr2[i]) return false;
  }
  return true;
}

// Example runs
console.log(checkInclusion("ab", "eidbaooo")); // true
console.log(checkInclusion("ab", "eidboaoo")); // false
console.log(checkInclusion("adc", "dcda"));     // true
```

#### 3.3.7 Common Anti-Pattern

```javascript
// Node.js code
"use strict";

// ❌ ANTI-PATTERN: Inefficient sorting and heavy substring allocations.
function buggyCheckInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const k = s1.length;
  const targetSorted = s1.split("").sort().join("");

  for (let i = 0; i <= s2.length - k; i++) {
    // Allocates new strings and sorts them on every step
    if (s2.slice(i, i + k).split("").sort().join("") === targetSorted) {
      return true;
    }
  }
  return false;
}

console.log(buggyCheckInclusion("ab", "eidbaooo")); // true, but slow on large inputs
```
* **Why it fails under pressure:** Sorting each substring incurs $O(n \times k \log k)$ runtime and heavy heap churn. The sliding frequency array avoids all substring allocations.

#### 3.3.8 Complexity Derivation
* **Time:** `O(n)`, where $n$ is `s2.length`. Setting up the counts takes $O(k)$ time. Sliding the window takes $(n - k) \times 26$ steps in the worst case, completing in linear time with potential immediate early exit.
* **Extra space:** `O(1)`. Uses two fixed 26-slot typed arrays.

---

## 4. Tricky Edge Cases

* **Window too large:** If `k` is bigger than the array or string, there is no full window. Check this before reading its values.
* **All values are negative:** Start the best sum from the first window, not from `0`.
* **Average:** Keep a sum while the window moves. Divide by `k` at the end.
* **One-item window:** When `k = 1`, each item is its own window.

---

## 5. Summary Cheat Sheet

* The window always has `k` items.
* On each move, subtract the value that leaves and add the value that enters.
* Reusing the total takes `O(n)` time instead of adding every group again in `O(n * k)` time.
* For lowercase letter counts, use two 26-slot arrays.
* Avoid copying and sorting each group when a running total or counts are enough.

---

## 6. Practice Problems

### 6.1 Substrings of Size Three with Distinct Characters

Given a string `s`, return the number of good substrings of length three. A string is good if there are no repeated characters.

* **Difficulty:** Easy | **Focus:** Fixed Window Validation
* **Input:** `s = "xyzzaz"` -> **Output:** `1` (Only `"xyz"` has three different letters.)
* **Input:** `s = "aababcabc"` -> **Output:** `4`
* **Input:** `s = "aa"` -> **Output:** `0`
* **Input limits:** 1 to 100 lowercase letters.
* **Hint 1:** Check each group of three using its three indexes.
* **Hint 2:** Add to the count only when all three letters are different.

---

### 6.2 Maximum Number of Vowels in a Substring of Given Length

Given a string `s` and an integer `k`, return the maximum number of vowel letters (`'a'`, `'e'`, `'i'`, `'o'`, `'u'`) in any substring of `s` with length `k`.

* **Difficulty:** Medium | **Focus:** Rolling Count State Transition
* **Input:** `s = "abciiidef"`, `k = 3` -> **Output:** `3` (The group `"iii"` has three vowels.)
* **Input:** `s = "aeiou"`, `k = 2` -> **Output:** `2`
* **Input:** `s = "leetcode"`, `k = 3` -> **Output:** `2`
* **Input limits:** 1 to 100,000 lowercase letters. `k` is between 1 and the string length.
* **Hint 1:** Count the vowels in the first group.
* **Hint 2:** When the group moves, add 1 if the new letter is a vowel and subtract 1 if the leaving letter is a vowel.
* **Hint 3:** Save the largest vowel count.

---

### 6.3 Sliding Window Maximum

Given an array `nums` and a window size `k`, return the largest value in each window as it moves from left to right.

* **Difficulty:** Hard | **Focus:** Monotonic Deque Optimization
* **Input:** `nums = [1, 3, -1, -3, 5, 3, 6, 7]`, `k = 3` -> **Output:** `[3, 3, 5, 5, 6, 7]`
* **Input:** `nums = [1]`, `k = 1` -> **Output:** `[1]`
* **Input:** `nums = [1, -1]`, `k = 1` -> **Output:** `[1, -1]`
* **Input limits:** 1 to 100,000 values. `k` is between 1 and the array length.
* **Hint 1:** A smaller value before a new, larger value cannot be the maximum while both are in the window.
* **Hint 2:** Keep indexes in a deque. The values at those indexes stay in largest-to-smallest order.
* **Hint 3:** Remove indexes that leave the window. The first index in the deque points to the current maximum.

---

<nav aria-label="Lecture navigation">

[Previous: Fast & Slow Pointers](day-07-two-pointers-fast-slow-and-partitioning.md) | [Roadmap](../javascript-dsa-roadmap.md) | [Next: Variable Sliding Window](day-09-sliding-window-variable-size.md)

</nav>
