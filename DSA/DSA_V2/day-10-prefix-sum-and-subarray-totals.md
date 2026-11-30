# Day 10: Prefix Sum and Subarray Totals

<nav aria-label="Lecture navigation">

[Previous: Variable Sliding Window](day-09-sliding-window-variable-size.md) | [Roadmap](../javascript-dsa-roadmap.md) | [Next: Singly and Doubly Linked Lists](day-11-singly-and-doubly-linked-lists.md)

</nav>

## 1. Prefix Sum

An array holds prices, scores, or distances.

A prefix sum saves the total before each position.

```text
Total of all values before index 0 = 0
Total of all values before index 1 = 2
Total of all values before index 2 = 2 + 1
```

Example:

```text
Array:  [2, 1, 5, 3]

Prefix: [0, 2, 3, 8, 11]
Index:   0  1  2  3  4
```

> **Prefix Sum**: A number that shows the sum of values from the start up to a position.

The prefix list has one extra slot.

The extra `0` makes the first range easy to calculate.

### 1.1 The Odometer Idea

Imagine an odometer:

```text
Reading 1: 2 km
Reading 2: 3 km
Reading 3: 8 km
Reading 4: 11 km
```

To find the distance between reading `1` and reading `4`:

```text
11 - 2 = 9
```

Prefix sums work the same way.

For a range from `left` to `right`:

```text
sum = prefix[right + 1] - prefix[left]
```

Both ends are included.

Example:

```text
[2, 1, 5, 3]

left = 1
right = 3

prefix[4] - prefix[1]
11 - 2
9
```

The answer is `1 + 5 + 3 = 9`.

```javascript
// Node.js code
"use strict";

// ✅ CORRECT: Build the totals once
function buildPrefixSum(nums) {
  const prefix = new Array(nums.length + 1).fill(0);

  for (let i = 0; i < nums.length; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }

  return prefix;
}

function rangeSum(prefix, left, right) {
  return prefix[right + 1] - prefix[left];
}

const nums = [2, 1, 5, 3];
const prefix = buildPrefixSum(nums);

console.log(rangeSum(prefix, 1, 3)); // 9
console.log(rangeSum(prefix, 0, 2)); // 8
console.log(rangeSum(prefix, 3, 3)); // 3
```

```javascript
// Node.js code
"use strict";

// ❌ COMMON BUG: Add the range again for every question
function slowRangeSum(nums, left, right) {
  let sum = 0;

  for (let i = left; i <= right; i++) {
    sum += nums[i];
  }

  return sum;
}

console.log(slowRangeSum([2, 1, 5, 3], 1, 3)); // 9
```

The slow version is fine for one question.

It repeats work when many questions use the same array.

> [!NOTE]
> **Self-Check:** Why does `prefix[0]` start at `0`?

### 1.2 Prefix List Table

| Position | Formula | Meaning |
|---|---|---|
| `prefix[0]` | `0` | Sum before the first value |
| `prefix[1]` | `nums[0]` | Sum through index `0` |
| `prefix[2]` | `nums[0] + nums[1]` | Sum through index `1` |
| `prefix[i]` | Sum of values before index `i` | Earlier total |
| `prefix[i + 1]` | `prefix[i] + nums[i]` | New running total |

### 1.3 Subarray

> **Subarray**: A group of values next to each other in the original array.

Example:

```text
Array: [1, 2, 3, 4]

Subarrays:
[1]
[1, 2]
[2, 3]
[3, 4]
[2, 3, 4]
```

The values must keep their original order.

The group cannot jump over another value.

> [!NOTE]
> **Self-Check:** Is `[1, 3]` a subarray of `[1, 2, 3]`?

### 1.4 Why Sliding Window Is Not Always Used

Sliding window works well when values are non-negative.

It becomes harder when values can be negative.

```text
Current sum = 10
Add -20
Current sum = -10
```

The sum can go down.

It can go up again later.

A sliding window may remove the wrong values.

Prefix totals and a Map do not have this problem.

## 2. Running Totals and a Map

When the task is to count subarrays with a target sum, save every running total seen before.

The formula is:

```text
needed = currentTotal - target
```

Suppose:

```text
target = 7
currentTotal = 15
needed = 15 - 7
needed = 8
```

If `8` was seen earlier, the values after that earlier position sum to `7`.

### 2.1 Physical Example

Read these values one at a time:

```text
[1, 2, 1, 3]
target = 3
```

Start with total `0`.

| Read | Running total | Needed total | Group |
|---|---:|---:|---|
| `1` | `1` | `-2` | Not seen |
| `2` | `3` | `0` | `[1, 2]` |
| `1` | `4` | `1` | `[2, 1]` |
| `3` | `7` | `4` | No group |

Start the Map with `0` before reading values.

This count lets a subarray that starts at index `0` be found.

> [!NOTE]
> **Self-Check:** If the running total is `10` and the target is `3`, what earlier total should be found?

### 2.2 Count Earlier Totals

```text
Current total = prefix
Earlier total = prefix - target
```

For every current value:

1. Add the value to the running total.
2. Calculate `needed`.
3. Count how many times `needed` was seen.
4. Save the running total.

### 2.3 Repeated Totals

If the same total is seen more than once, a subarray may end at the current position.

Example:

```text
nums = [1, 1, 1]
target = 2
```

The running totals are:

```text
0
1
2
3
```

At total `2`, the needed total is `0`.

At total `3`, the needed total is `1`.

The answer is `2`.

> [!NOTE]
> **Self-Check:** Why must repeated running totals be counted, not replaced?

### 2.4 Remainders

> **Remainder**: The amount left after division.

Example:

```text
7 divided by 5 leaves 2
12 divided by 5 leaves 2
```

If two prefix sums leave the same remainder, the values between them have a sum divisible by `k`.

JavaScript gives negative remainders.

Move a negative remainder into the `0` to `k - 1` range:

```javascript
const remainder = ((sum % k) + k) % k;
```

### 2.5 2D Prefix Sum

> **2D Prefix Sum**: A grid of running totals used to find the sum inside a rectangle.

For a 2-row grid:

```text
[1, 2, 3]
[4, 5, 6]
```

Use totals built from the top and left.

To find a rectangle:

```text
answer = bottomRight
       - topArea
       - leftArea
       + topLeftArea
```

This formula removes the extra areas counted twice.

It is usually covered after the 1D prefix pattern is clear.

## 3. Pattern Overview

### 3.1 Pattern Families

- Range sum: Save totals once for many questions.
- Subarray sum: Compare a running total with earlier totals.
- Pivot index: Compare left and right sums with one total.
- Remainder count: Count matching remainders for divisibility.
- 2D prefix: Find a rectangle sum in a grid.

### 3.2 Pattern Recognition

| Problem words | What it asks | Use |
|---|---|---|
| "Range sum" | Sum between two indexes | Prefix array |
| "No updates" | The array will not change | Build one prefix array |
| "Subarray sum equals k" | Count neighboring groups | Running total and Map |
| "Negative values" | Group sum can go down | Map, not one sliding window |
| "Pivot index" | Find equal left and right sums | Total sum and left sum |
| "Divisible by k" | Count sums that are multiples of k | Remainder Map |
| "Longest equal 0 and 1" | Find a zero-sum balance | Map and running balance |

### 3.3 When to Use

- Use prefix sums when the array is static.
- Use prefix sums for many range questions.
- Use running totals and a Map for subarrays with negative values.
- Use pivot totals when a balance is needed.
- Use remainders when a sum is divided by `k`.

### 3.4 When Not to Use

- Do not build a prefix array for one small range.
- Do not build one when each array item changes often.
- Do not use a sliding window after adding negative values without checking the window rule.
- Do not use prefix sums for groups that may skip array items.

### 3.5 Operation Table

| Operation | Time | Extra space |
|---|---:|---:|
| Build prefix array | $O(n)$ | $O(n)$ |
| Get one range sum | $O(1)$ | $O(1)$ |
| Count subarrays with target sum | $O(n)$ average | $O(n)$ |
| Find pivot index | $O(n)$ | $O(1)$ |
| Count divisible subarrays | $O(n)$ average | $O(k)$ |
| Get one 2D rectangle sum | $O(1)$ | $O(rows \times cols)$ |

## 4. Problem 1: Range Sum

### 4.1 Problem Statement

Create a class that stores a static array.

Answer range sum questions.

Both the left and right indexes are included.

```text
nums = [-2, 0, 3, -5, 2, -1]

sumRange(0, 2) = 1
sumRange(2, 5) = -1
sumRange(0, 5) = -3
```

### 4.2 How to Think About It

Imagine each index has a book total:

```text
Before index 0: 0
Before index 1: -2
Before index 2: -2
After index 5: -3
```

To find values from index `2` through `5`:

```text
Total after index 5 - Total before index 2
-3 - (-2)
-1
```

No values are added again.

### 4.3 Brute Force and Bottleneck

```javascript
// ✅ CORRECT for one small call
// Node.js code
"use strict";

function slowRange(nums, left, right) {
  let sum = 0;

  for (let i = left; i <= right; i++) {
    sum += nums[i];
  }

  return sum;
}

console.log(slowRange([-2, 0, 3, -5, 2, -1], 2, 5)); // -1
```

```javascript
// ❌ COMMON BUG: Add ranges again for every call
// Node.js code
"use strict";

class SlowNumArray {
  constructor(nums) {
    this.nums = nums;
  }

  sumRange(left, right) {
    return slowRange(this.nums, left, right);
  }
}

console.log(new SlowNumArray([1, 2, 3]).sumRange(0, 2)); // 6
```

The bottleneck is repeated addition.

Every question reads many original values again.

### 4.4 Pattern Insight

Build one prefix array.

Use one subtraction for every later question.

### 4.5 Pseudocode

```text
build:
    prefix[0] = 0

    for i from 0 to n - 1:
        prefix[i + 1] = prefix[i] + nums[i]

sumRange(left, right):
    return prefix[right + 1] - prefix[left]
```

### 4.6 Optimal Solution

```javascript
// ✅ CORRECT: Range sum with prefix values
// Node.js code
"use strict";

class NumArray {
  constructor(nums) {
    this.prefix = new Array(nums.length + 1).fill(0);

    for (let i = 0; i < nums.length; i++) {
      this.prefix[i + 1] =
        this.prefix[i] + nums[i];
    }
  }

  sumRange(left, right) {
    return this.prefix[right + 1] - this.prefix[left];
  }
}

const numArray = new NumArray([-2, 0, 3, -5, 2, -1]);

console.log(numArray.sumRange(0, 2)); // 1
console.log(numArray.sumRange(2, 5)); // -1
console.log(numArray.sumRange(0, 5)); // -3
```

### 4.7 Common Anti-Pattern

```javascript
// ❌ COMMON BUG: Wrong prefix index
// Node.js code
"use strict";

class BuggyNumArray {
  constructor(nums) {
    this.prefix = new Array(nums.length).fill(0);
    let sum = 0;

    for (let i = 0; i < nums.length; i++) {
      sum += nums[i];
      this.prefix[i] = sum;
    }
  }

  sumRange(left, right) {
    // BUG: Wrong formula for indexes and missing the extra zero slot.
    return this.prefix[right] - this.prefix[left];
  }
}

console.log(new BuggyNumArray([-2, 0, 3]).sumRange(0, 2)); // 3
// The answer should be 1.
```

The size and indexes are not aligned.

Use `n + 1` prefix slots.

### 4.8 Complexity

Time:

- Build: $O(n)$
- One range: $O(1)$

Extra space:

- $O(n)$ for the prefix array

## 5. Problem 2: Subarray Sum Equals K

### 5.1 Problem Statement

Given an array and a number `k`, count subarrays whose sum is `k`.

Values may be negative.

```text
nums = [1, 1, 1]
k = 2
answer = 2

nums = [1, 2, 3]
k = 3
answer = 2
```

### 5.2 How to Think About It

Read `[1, 1, 1]` and use `k = 2`.

```text
Start total: 0

Read 1: total = 1
Read 1: total = 2
Needed earlier total: 0
Group: [1, 1]

Read 1: total = 3
Needed earlier total: 1
Group: [1, 1]
```

The answer is `2`.

### 5.3 Brute Force and Bottleneck

```javascript
// Node.js code
"use strict";

function slowSubarraySum(nums, k) {
  let count = 0;

  for (let start = 0; start < nums.length; start++) {
    let sum = 0;

    for (let end = start; end < nums.length; end++) {
      sum += nums[end];

      if (sum === k) count++;
    }
  }

  return count;
}

console.log(slowSubarraySum([1, 1, 1], 2)); // 2
```

The nested loops repeat sums.

The time is $O(n^2)$.

Negative values also make a normal sliding window unsafe.

### 5.4 Pattern Insight

For the current total:

```text
needed = currentTotal - k
```

If `needed` was seen before, the new group sums to `k`.

Save `0` before reading the first value.

That lets a subarray starting at index `0` be counted.

### 5.5 Pseudocode

```text
countSeen[0] = 1
currentTotal = 0
answer = 0

for each value:
    currentTotal = currentTotal + value
    needed = currentTotal - k

    if needed was seen:
        answer = answer + countSeen[needed]

    countSeen[currentTotal] += 1

return answer
```

### 5.6 Optimal Solution

```javascript
// ✅ CORRECT: Running total and earlier-total Map
// Node.js code
"use strict";

function subarraySum(nums, k) {
  const countSeen = new Map();
  countSeen.set(0, 1);

  let currentTotal = 0;
  let answer = 0;

  for (const value of nums) {
    currentTotal += value;
    const needed = currentTotal - k;

    if (countSeen.has(needed)) {
      answer += countSeen.get(needed);
    }

    const oldCount = countSeen.get(currentTotal) || 0;
    countSeen.set(currentTotal, oldCount + 1);
  }

  return answer;
}

console.log(subarraySum([1, 1, 1], 2)); // 2
console.log(subarraySum([1, 2, 3], 3)); // 2
console.log(subarraySum([1, -1, 0], 0)); // 3
```

### 5.7 Common Anti-Pattern

```javascript
// ❌ COMMON BUG: Missing the starting total
// Node.js code
"use strict";

function buggySubarraySum(nums, k) {
  const countSeen = new Map();
  let currentTotal = 0;
  let answer = 0;

  for (const value of nums) {
    currentTotal += value;
    const needed = currentTotal - k;

    if (countSeen.has(needed)) {
      answer += countSeen.get(needed);
    }

    countSeen.set(
      currentTotal,
      (countSeen.get(currentTotal) || 0) + 1
    );
  }

  return answer;
}

console.log(buggySubarraySum([2], 2)); // 0
```

The group `[2]` starts at index `0`.

It needs an earlier total of `0`.

Save `countSeen.set(0, 1)` first.

### 5.8 Complexity

Time: $O(n)$ on average.

- Read each value once.
- Check and update the Map in average $O(1)$ time.

Extra space: $O(n)$ in the worst case.

## 6. Problem 3: Pivot Index

### 6.1 Problem Statement

Find the leftmost index where the left sum equals the right sum.

Do not include the value at the pivot.

An empty side has sum `0`.

```text
nums = [1, 7, 3, 6, 5, 6]
answer = 3

nums = [1, 2, 3]
answer = -1

nums = [2, 1, -1]
answer = 0
```

### 6.2 How to Think About It

Imagine a scale:

```text
Left side: 1 + 7 + 3 = 11
Pivot: 6
Right side: 5 + 6 = 11
```

The two sides match.

The pivot index is `3`.

### 6.3 Brute Force and Bottleneck

```javascript
// Node.js code
"use strict";

function slowPivotIndex(nums) {
  for (let pivot = 0; pivot < nums.length; pivot++) {
    let left = 0;
    let right = 0;

    for (let i = 0; i < pivot; i++) {
      left += nums[i];
    }

    for (let i = pivot + 1; i < nums.length; i++) {
      right += nums[i];
    }

    if (left === right) return pivot;
  }

  return -1;
}

console.log(slowPivotIndex([1, 7, 3, 6, 5, 6])); // 3
```

Every pivot can add many values again.

The time is $O(n^2)$.

### 6.4 Pattern Insight

Find the total sum once.

For each pivot:

```text
rightSum =
totalSum - leftSum - nums[pivot]
```

If `leftSum === rightSum`, return the index.

Otherwise, add the current value to `leftSum`.

### 6.5 Pseudocode

```text
totalSum = sum of all values
leftSum = 0

for pivot from 0 to n - 1:
    rightSum =
        totalSum - leftSum - nums[pivot]

    if leftSum == rightSum:
        return pivot

    leftSum = leftSum + nums[pivot]

return -1
```

### 6.6 Optimal Solution

```javascript
// ✅ CORRECT: One total pass and one left-sum pass
// Node.js code
"use strict";

function pivotIndex(nums) {
  let totalSum = 0;

  for (const value of nums) {
    totalSum += value;
  }

  let leftSum = 0;

  for (let pivot = 0; pivot < nums.length; pivot++) {
    const rightSum =
      totalSum - leftSum - nums[pivot];

    if (leftSum === rightSum) {
      return pivot;
    }

    leftSum += nums[pivot];
  }

  return -1;
}

console.log(pivotIndex([1, 7, 3, 6, 5, 6])); // 3
console.log(pivotIndex([1, 2, 3])); // -1
console.log(pivotIndex([2, 1, -1])); // 0
```

### 6.7 Common Anti-Pattern

```javascript
// ❌ COMMON BUG: Check with a suffix array that is not needed
// Node.js code
"use strict";

function buggyPivotIndex(nums) {
  const suffix = new Array(nums.length).fill(0);

  for (let i = nums.length - 2; i >= 0; i--) {
    suffix[i] =
      suffix[i + 1] + nums[i + 1];
  }

  let leftSum = 0;

  for (let i = 0; i < nums.length; i++) {
    if (leftSum === suffix[i]) return i;
    leftSum += nums[i];
  }

  return -1;
}
```

This is correct but builds extra memory.

The `totalSum` method needs only one running left sum.

### 6.8 Complexity

Time: $O(n)$.

One pass gets the total.

One pass checks the pivot positions.

Extra space: $O(1)$.

## 7. Tricky Edge Cases

- Start a subarray Map with `0`.
- Check the target before adding the current total count.
- Empty side sum: use `0`.
- Negative values: do not use the normal sliding window.
- Negative remainder: normalize with `((sum % k) + k) % k`.
- Static range array: build once.
- Changing array: rebuild or use another structure.
- Multiple pivots: return the first pivot.
- Duplicate running totals: count each earlier total.
- `k = 0`: repeated running totals count matching subarrays.
- Integer overflow: use a larger numeric type when the language or platform requires it.

## 8. Summary

- Prefix sum saves every running total.
- A prefix range uses `prefix[right + 1] - prefix[left]`.
- `prefix[0]` represents the sum before the first value.
- Subarray means neighboring values.
- Use `currentTotal - k` to find an earlier target total.
- Start subarray Map at `0`.
- Count, do not replace, repeated totals.
- Negative values need prefix sums or a Map.
- Pivot index uses `totalSum - leftSum - nums[pivot]`.
- Matching remainders show sums divisible by `k`.
- A 2D prefix grid uses one rectangle formula.

## 9. Cheat Sheet

| Need | Formula or tool |
|---|---|
| Build prefix | `prefix[i + 1] = prefix[i] + nums[i]` |
| Range sum | `prefix[right + 1] - prefix[left]` |
| Count target sum | `needed = currentTotal - k` |
| Start subarray | `Map.set(0, 1)` |
| Pivot right sum | `total - left - nums[pivot]` |
| Normalize remainder | `((sum % k) + k) % k` |
| 2D rectangle | `bottomRight - top - left + topLeft` |

### Pitfalls

- Forgetting `n + 1` prefix slots
- Returning `prefix[right] - prefix[left]` when the formula is wrong
- Forgetting `prefix[0] = 0`
- Forgetting `Map.set(0, 1)`
- Using sliding window with negative values
- Counting a running total after checking it
- Using one `-1` for no pivot result
- Adding the pivot value to the left or right sum
- Treating negative remainders as normal positive remainders

## 10. Practice Problems

### 10.1 Running Sum

Easy.

Return the running sum of every value.

```text
nums = [1, 2, 3, 4]
answer = [1, 3, 6, 10]

nums = [1, 1, 1]
answer = [1, 2, 3]
```

Hint 1:

Change `nums[i]` after reading `nums[i - 1]`.

Hint 2:

The value at index `0` stays unchanged.

### 10.2 Equal Zeroes and Ones

Medium.

Find the longest subarray with the same number of `0` and `1` values.

```text
nums = [0, 1]
answer = 2

nums = [0, 1, 0]
answer = 2

nums = [0, 0, 1, 0]
answer = 4
```

Hint 1:

Count `0` as `-1`.

Hint 2:

Start `Map.set(0, -1)`.

Hint 3:

When the same running total appears again, the subarray between the two positions has sum `0`.

### 10.3 Subarrays Divisible by K

Medium.

Count subarrays whose sum is divisible by `k`.

```text
nums = [4, 5, 0, -2, -3, 1]
k = 5
answer = 7

nums = [5]
k = 9
answer = 0
```

Hint 1:

Two running totals with the same remainder have a divisible difference.

Hint 2:

Normalize negative remainders.

Hint 3:

Start with remainder `0` seen once.

<nav aria-label="Lecture navigation">

[Previous: Variable Sliding Window](day-09-sliding-window-variable-size.md) | [Roadmap](../javascript-dsa-roadmap.md) | [Next: Singly and Doubly Linked Lists](day-11-singly-and-doubly-linked-lists.md)

</nav>
