# Day 02: Arrays, Strings and Primitive Memory

<nav aria-label="Lecture navigation">

[Previous: Big O Complexity and Algorithmic Problem Solving](day-01-big-o-complexity-and-problem-solving.md) | [Roadmap](../javascript-dsa-roadmap.md) | [Next: Searching and Elementary Sorting Algorithms](day-03-searching-and-sorting-algorithms.md)

</nav>

## Prerequisites

- JavaScript variables: `let`, `const`, and function parameters
- Basic loops: `for`, `while`, and `for...of`
- Arrays and strings
- Day 1 Big O concepts

## 1. Arrays

An **array** is an ordered list of values.

Each value has a number position called an **index**. JavaScript indexes begin at `0`.

```text
Value:  [ 10 ] [ 20 ] [ 30 ] [ 40 ]
Index:    0     1     2     3
```

This is like a row of locker doors. The index tells us how many lockers we move from the first locker.

```javascript
// Node.js code
"use strict";

const scores = [85, 92, 78, 90];

console.log(scores[0]); // 85
console.log(scores[2]); // 78

scores[1] = 95;
console.log(scores); // [85, 95, 78, 90]
```

> [!NOTE]
> **Self-Check:** What index is used for the first item?

### 1.1 Array Size and Index

The array **size** is called `length`.

```javascript
// Node.js code
"use strict";

const colors = ["red", "green", "blue"];

console.log(colors.length); // 3
console.log(colors[colors.length - 1]); // "blue"
```

The last valid index is always `length - 1`.

```text
length = 3
valid indexes = 0, 1, 2
last index = 3 - 1 = 2
```

If the index is outside this range, JavaScript returns `undefined`.

```javascript
// Node.js code
"use strict";

const letters = ["a", "b"];

console.log(letters[0]); // "a"
console.log(letters[2]); // undefined
```

> [!NOTE]
> **Self-Check:** What is the last valid index of an array with 7 items?

### 1.2 Reading and Writing

Reading an item by index is usually fast:

```text
arr[index]
```

Writing an item to an existing index is also direct:

```text
arr[index] = value
```

```javascript
// Node.js code
"use strict";

const prices = [10, 20, 30];

const firstPrice = prices[0]; // Read
prices[1] = 25;                 // Write

console.log(firstPrice); // 10
console.log(prices);     // [10, 25, 30]
```

Reading and writing an existing index do not scan all items.

> **Index Lookup**: Reading or writing a known array position in one direct step.

### 1.3 Adding and Removing Items

Where we change the array decides the cost.

```text
At end:    [10] [20] [30] + [40]
At start:  [5] [10] [20] [30]
At middle: [10] [15] [20] [30]
```

- `push()` adds at the end.
- `pop()` removes at the end.
- `unshift()` adds at the start.
- `shift()` removes at the start.
- `splice()` adds or removes at a chosen index.

```javascript
// Node.js code
"use strict";

const items = [10, 20, 30];

items.push(40);
console.log(items); // [10, 20, 30, 40]

items.pop();
console.log(items); // [10, 20, 30]

items.unshift(5);
console.log(items); // [5, 10, 20, 30]

items.shift();
console.log(items); // [10, 20, 30]
```

Adding or removing at the end is normally fast.

Adding or removing at the start or in the middle can move many items. This takes $O(n)$ time in the worst case.

> [!NOTE]
> **Self-Check:** Why can `shift()` be slower than `pop()`?

### 1.4 Dynamic Arrays

JavaScript arrays can grow. The array does not need a fixed size when it is created.

```javascript
// Node.js code
"use strict";

const numbers = [];

numbers.push(10);
numbers.push(20);
numbers.push(30);

console.log(numbers); // [10, 20, 30]
```

The JavaScript engine stores array data inside the engine.

Sometimes the engine may need to reserve more space.

Sometimes it may need to copy existing items into a larger block.

The exact copy and growth policy belongs to the JavaScript engine. It is not guaranteed by the JavaScript language.

> **Amortized Time**: The average cost per operation over a long series of operations.

After the work over many pushes is divided across those pushes, `push()` has amortized $O(1)$ time.

One push can occasionally be slower.

Most pushes are fast.

> [!NOTE]
> **Self-Check:** Why is `push()` amortized $O(1)$ even when growth sometimes copies items?

### 1.5 Value and Reference

JavaScript values are either primitive values or objects.

Common primitive values include:

- Numbers
- Strings
- Booleans
- `null`
- `undefined`
- `bigint`
- `symbol`

Primitive values are copied when assigned to another variable.

```javascript
// Node.js code
"use strict";

let first = 10;
let second = first;

second = 99;

console.log(first);  // 10
console.log(second); // 99
```

Arrays are objects.

Assigning an array gives another variable a reference to the same array.

> **Reference**: A value that points to the same object in memory.

```javascript
// ✅ CORRECT: Copy the array data when independent arrays are needed
// Node.js code
"use strict";

const original = [1, 2, 3];
const shallowCopy = [...original];

shallowCopy.push(4);

console.log(original);   // [1, 2, 3]
console.log(shallowCopy); // [1, 2, 3, 4]

// ❌ COMMON BUG: This variable points to the original array
const otherName = original;
otherName.push(99);

console.log(original); // [1, 2, 3, 99]
```

The spread syntax creates a shallow copy.

It copies the array itself.

It does not deep-copy nested objects.

```javascript
// Node.js code
"use strict";

const nested = [[1, 2]];
const copy = [...nested];

copy[0].push(3);

console.log(nested); // [[1, 2, 3]]
console.log(copy);   // [[1, 2, 3]]
```

Both array items point to the same inner array.

> [!NOTE]
> **Self-Check:** Does `[...array]` copy nested objects deeply?

### 1.6 Packed and Sparse Arrays

A **packed array** has no empty holes in the used part.

```javascript
// Node.js code
"use strict";

const packed = [10, 20, 30];
console.log(packed); // [10, 20, 30]
```

A **sparse array** has one or more empty holes.

```javascript
// Node.js code
"use strict";

const sparse = [10, 20];
sparse[5] = 60;

console.log(sparse.length); // 6
console.log(sparse[3]);     // undefined
console.log(sparse);        // [10, 20, <3 empty items>, 60]
```

The engine may store and read packed and sparse arrays differently.

This is engine behavior. There is no fixed slowdown number.

Sparse arrays can make code harder to reason about.

Do not use `delete arr[index]` if you want the following items to move left.

```javascript
// ✅ CORRECT: Use splice to remove and shift items
// Node.js code
"use strict";

const correct = [10, 20, 30];
correct.splice(1, 1);
console.log(correct); // [10, 30]

// ❌ COMMON BUG: Delete leaves an empty hole
const buggy = [10, 20, 30];
delete buggy[1];
console.log(buggy); // [10, <1 empty item>, 30]
console.log(buggy[1]); // undefined
```

Use `splice()` only when shifting is expected.

For large arrays, repeated `splice()` calls can be slow.

### 1.7 Array Methods

| Method | What it does | Original array? | Time |
|---|---|---|---|
| `push(value)` | Add at end | Yes | Amortized $O(1)$ |
| `pop()` | Remove at end | Yes | $O(1)$ |
| `unshift(value)` | Add at start | Yes | $O(n)$ |
| `shift()` | Remove at start | Yes | $O(n)$ |
| `splice(start, count)` | Remove or add items | Yes | $O(n)$ |
| `slice(start, end)` | Copy part | No | $O(k)$ |
| `concat(other)` | Join arrays | No | $O(n + m)$ |
| `indexOf(value)` | Find first index | No | $O(n)$ |
| `includes(value)` | Check for value | No | $O(n)$ |
| `find(callback)` | Find first match | No | $O(n)$ |
| `findIndex(callback)` | Find first match index | No | $O(n)$ |
| `map(callback)` | Create transformed array | No | $O(n)$ |
| `filter(callback)` | Create matching array | No | $O(n)$ |
| `reduce(callback, start)` | Combine values | No | $O(n)$ |
| `reverse()` | Reverse in place | Yes | $O(n)$ |
| `sort()` | Sort in place | Yes | $O(n \log n)$ in common engines |
| `at(index)` | Read index, allows negative index | No | $O(1)$ |

> [!NOTE]
> **Self-Check:** Which array method copies part of an array instead of changing the original?

## 2. Strings

A **string** is ordered text.

JavaScript strings are immutable.

> **Immutable**: The original value cannot be changed. A new string must be created.

```javascript
// ✅ CORRECT: Build a new string
// Node.js code
"use strict";

const word = "cat";
const changed = "b" + word.slice(1);

console.log(word);    // "cat"
console.log(changed); // "bat"

// ❌ COMMON BUG: This does not change the original string
const buggy = "cat";
buggy[0] = "b";

console.log(buggy); // "cat"
```

The character assignment in strict mode throws an error. If the code is not strict, it is silently ignored.

Always use strict mode.

### 2.1 Reading Characters

Brackets and `charAt()` read a character by index.

```javascript
// Node.js code
"use strict";

const word = "hello";

console.log(word[0]);       // "h"
console.log(word.charAt(1)); // "e"
```

`charCodeAt()` returns a UTF-16 code unit.

`codePointAt()` can return a complete Unicode code point.

> **UTF-16 Code Unit**: One 16-bit unit used inside a JavaScript string.

> **Unicode Code Point**: The number assigned to a character or symbol.

```javascript
// Node.js code
"use strict";

const rocket = "🚀";

console.log(rocket.length);             // 2
console.log(rocket.codePointAt(0));     // 128640
console.log(rocket.charCodeAt(0));      // 55357
console.log([...rocket].length);        // 1
```

For regular English letters, `length` and character count often match.

For many emoji and some international text, they may differ.

Do not count visible characters only with `length`.

### 2.2 Character Math

`charCodeAt()` is useful for ASCII letters and digits.

```text
'0' = 48
'7' = 55
'A' = 65
'a' = 97
```

```javascript
// Node.js code
"use strict";

const digit = "7";
const digitNumber = digit.charCodeAt(0) - "0".charCodeAt(0);

console.log(digitNumber); // 7

const letterIndex =
  "c".charCodeAt(0) - "a".charCodeAt(0);

console.log(letterIndex); // 2
```

Use this for lowercase letters and digits only after checking the range.

Do not assume every character is ASCII.

### 2.3 Unicode

JavaScript strings use UTF-16 encoding.

> **UTF-16 Code Unit**: JavaScript stores text in 16-bit parts. A letter like `"A"` uses one part.

> **Surrogate Pair**: Two UTF-16 code units used together for one Unicode character.

```text
"A"   -> 1 character -> 1 UTF-16 code unit
"🚀"  -> 1 character -> 2 UTF-16 code units
```

An emoji that needs a large Unicode number is stored as a surrogate pair.

```javascript
// Node.js code
"use strict";

const emoji = "🚀";

console.log(emoji.length);        // 2: code units
console.log(emoji.charCodeAt(0)); // 55357: first half
console.log(emoji.charCodeAt(1)); // 56960: second half

// ❌ COMMON BUG: split may break a surrogate pair
console.log(emoji.split("").reverse().join("")); // Broken output

// ✅ CORRECT: Array.from reads Unicode code points
console.log(Array.from(emoji).length);            // 1
console.log(Array.from(emoji).reverse().join("")); // "🚀"
```

One visible emoji can also contain a base character, a skin tone, a join character, or several emoji parts.

For example, `"👩🏽‍💻"` is one visible emoji but contains several Unicode code points.

This means code points are not always the same as a visible human character.

Use `for...of`, `[...text]`, or `Array.from(text)` to read full Unicode code points.

Use a grapheme library only when the task needs visible user characters, such as cursor movement or text selection.

| Method | What it reads | Safe for emoji? | Time |
|---|---|---|---|
| `str[i]` / `str.charAt(i)` | One UTF-16 code unit | ❌ No | $O(1)$ |
| `str.charCodeAt(i)` | One code-unit number | ❌ No | $O(1)$ |
| `str.length` | Number of UTF-16 code units | ❌ No | $O(1)$ |
| `str.codePointAt(i)` | Full Unicode code point | ✅ Yes | $O(1)$ |
| `for (const char of str)` | Unicode code points | ✅ Yes | $O(n)$ |
| `Array.from(str)` | Array of Unicode code points | ✅ Yes | $O(n)$ |

> [!NOTE]
> **Self-Check:** Why does `"🚀".length` equal `2` instead of `1`?

### 2.4 Building Strings

Strings are immutable.

Using `+=` inside a loop can copy the growing string many times.

```javascript
// ❌ ANTI-PATTERN: Repeated string growth
// Node.js code
"use strict";

function buildSlow(items) {
  let result = "";

  for (const item of items) {
    result += item;
  }

  return result;
}

// ✅ CORRECT: Collect parts and join once
function buildFast(items) {
  return items.join("");
}

console.log(buildSlow(["a", "b", "c"])); // "abc"
console.log(buildFast(["a", "b", "c"])); // "abc"
```

The array-plus-join approach is clearer and normally faster.

This is also easier to test.

### 2.5 String Methods

| Method | What it does | Time |
|---|---|---|
| `length` | Count UTF-16 code units | $O(1)$ |
| `charAt(index)` | Read code unit | $O(1)$ |
| `charCodeAt(index)` | Read UTF-16 unit number | $O(1)$ |
| `codePointAt(index)` | Read Unicode code point | $O(1)$ |
| `slice(start, end)` | Copy part | $O(k)$ |
| `substring(start, end)` | Copy part | $O(k)$ |
| `indexOf(text)` | Find first text position | $O(n)$ |
| `includes(text)` | Check if text exists | $O(n)$ |
| `startsWith(text)` | Check start | $O(k)$ |
| `endsWith(text)` | Check end | $O(k)$ |
| `toLowerCase()` | Create lowercase text | $O(n)$ |
| `replace(old, new)` | Replace first match or pattern | $O(n)$ |
| `replaceAll(old, new)` | Replace all matches | $O(n)$ |
| `split(separator)` | Create an array | $O(n)$ |
| `trim()` | Remove edge spaces | $O(n)$ |
| `repeat(count)` | Repeat text | $O(n \times count)$ |
| `padStart(size, text)` | Add text at start | $O(n)$ |
| `padEnd(size, text)` | Add text at end | $O(n)$ |

> [!NOTE]
> **Self-Check:** Why does `length` not always count visible emoji characters?

## 3. Longest Common Prefix

A **common prefix** is text at the beginning of every string.

For `["flower", "flow", "flight"]`, the common prefix is `"fl"`.

The strings share:

```text
"f" in every string
"l" in every string
"o" only in the first two strings
```

The matching part stops before `"o"`.

The result is `"fl"`.

### 3.1 Pattern Recognition

Use a longest-prefix approach when the problem asks for:

- The first characters shared by all strings
- The first part of each word that matches
- A repeated string beginning

### 3.2 Vertical Character Scan

Read one character column at a time.

```text
Column 0: f  f  f  -> match
Column 1: l  l  l  -> match
Column 2: o  o  i  -> stop
Result: "fl"
```

This is the natural first approach.

It is easy to read.

It stops early when a mismatch is found.

```javascript
// ✅ CORRECT: Vertical character scan
// Node.js code
"use strict";

function longestCommonPrefixVertical(strings) {
  if (strings.length === 0) return "";

  for (let column = 0; column < strings[0].length; column++) {
    const character = strings[0][column];

    for (let row = 1; row < strings.length; row++) {
      if (
        column >= strings[row].length ||
        strings[row][column] !== character
      ) {
        return strings[0].slice(0, column);
      }
    }
  }

  return strings[0];
}

console.log(longestCommonPrefixVertical(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefixVertical(["dog", "racecar", "car"])); // ""
console.log(longestCommonPrefixVertical([])); // ""
```

Time: $O(S \times L)$ in the worst case.

Here, $S$ is the number of strings and $L$ is the shortest string length.

Auxiliary space: $O(1)$.

### 3.3 Horizontal Prefix Shrink

Start with the first string.

Shrink it until it is a prefix of every string.

```text
Start:  "flower"
Check:  "flow"       -> prefix becomes "flow"
Check:  "flight"     -> prefix becomes "fl"
```

The prefix is checked against each string.

If the prefix is not at the start of the next string, remove its last character.

```javascript
// ✅ CORRECT: Horizontal prefix shrink
// Node.js code
"use strict";

function longestCommonPrefixHorizontal(strings) {
  if (strings.length === 0) return "";

  let prefix = strings[0];

  for (let index = 1; index < strings.length; index++) {
    while (strings[index].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);

      if (prefix === "") return "";
    }
  }

  return prefix;
}

console.log(longestCommonPrefixHorizontal(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefixHorizontal(["dog", "racecar", "car"])); // ""
```

Time: $O(S \times L)$ in the worst case.

Auxiliary space: $O(1)$.

The vertical scan is usually easier to read and usually needs less repeated work.

### 3.4 Sorting the Strings

Sorting puts similar words close to each other.

The common prefix is also limited by the first and last sorted strings.

```text
Before sorting:
["flower", "flow", "flight"]

After sorting:
["flight", "flow", "flower"]

Compare only:
"flight" and "flower"

Result: "fl"
```

This works because every string between the first and last string shares at least the prefix shared by those two strings.

```javascript
// ✅ CORRECT: Sort first, then compare the first and last strings
// Node.js code
"use strict";

function longestCommonPrefixSorted(strings) {
  if (strings.length === 0) return "";

  const sorted = [...strings].sort();
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  let length = 0;

  while (
    length < first.length &&
    length < last.length &&
    first[length] === last[length]
  ) {
    length++;
  }

  return first.slice(0, length);
}

console.log(longestCommonPrefixSorted(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefixSorted(["dog", "racecar", "car"])); // ""
```

Time: $O(S \times L \times \log S)$ in common JavaScript implementations.

Auxiliary space: $O(S)$ when the sorted array is copied.

Sorting is useful when sorting is needed for another operation.

It is usually slower and more complex than the vertical scan for this problem alone.

### 3.5 Trie

> **Trie**: A tree that stores characters along a path. Strings that start with the same letters share the same path.

Example:

```text
root
└── f
    └── l
        ├── i
        ├── o
        └── (end or more branches)
```

The trie stores `"fl"` once.

It keeps moving down shared branches.

It stops when:

- The prefix branch ends
- A branch splits into two or more children
- A word ends

```javascript
// ✅ CORRECT: Trie overview
// Node.js code
"use strict";

class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEnd = false;
  }
}

function longestCommonPrefixTrie(strings) {
  if (strings.length === 0) return "";

  const root = new TrieNode();

  for (const string of strings) {
    let node = root;

    for (const character of string) {
      if (!node.children.has(character)) {
        node.children.set(character, new TrieNode());
      }

      node = node.children.get(character);
    }

    node.isEnd = true;
  }

  let prefix = "";
  let node = root;

  while (node.children.size === 1 && node.isEnd === false) {
    const [character, child] =
      node.children.entries().next().value;

    prefix += character;
    node = child;
  }

  return prefix;
}

console.log(longestCommonPrefixTrie(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefixTrie(["dog", "racecar", "car"])); // ""
```

Time: $O(T)$ for trie creation and prefix reading.

Here, $T$ is the total number of characters in all strings.

Auxiliary space: $O(T)$ for trie nodes.

Use a trie when many prefix operations share the same words.

For one longest-prefix problem, a trie uses more memory than a vertical scan.

## 4. Problem Walkthrough

### 4.1 Longest Common Prefix

#### 4.1.1 Problem Statement

Given an array of strings, return the longest prefix shared by every string.

If no character is shared, return `""`.

- Input: `["flower", "flow", "flight"]`
- Output: `"fl"`
- Input: `["dog", "racecar", "car"]`
- Output: `""`
- Input: `["interview", "internet", "internal"]`
- Output: `"inte"`

Constraints:

- $1 <= S <= 200$
- $0 <= L <= 200$
- $S$ is the number of strings
- $L$ is the length of the shortest string

#### 4.1.2 How to Think About It

Imagine each string is a row of letters.

```text
flower
flow
flight
```

Look down the first column.

Keep a column only if every row has the same letter.

Stop when one row has a different letter.

Stop also if one row has no letter in that column.

#### 4.1.3 Brute Force and Bottleneck

A person might compare every possible prefix:

```javascript
// ❌ ANTI-PATTERN: Build and test many prefixes
// Node.js code
"use strict";

function longestCommonPrefixSlow(strings) {
  if (strings.length === 0) return "";

  for (let end = strings[0].length; end >= 0; end--) {
    const candidate = strings[0].slice(0, end);
    let matches = true;

    for (let index = 1; index < strings.length; index++) {
      if (!strings[index].startsWith(candidate)) {
        matches = false;
        break;
      }
    }

    if (matches) return candidate;
  }

  return "";
}

console.log(longestCommonPrefixSlow(["flower", "flow", "flight"]));
```

This may build many prefix strings.

It may test the same leading characters several times.

The repeated work is the bottleneck.

#### 4.1.4 Pattern Insight

Use a vertical character scan.

Read column `0`.

Then read column `1`.

Stop at the first mismatch.

Each string is checked only until the answer is found.

#### 4.1.5 Pseudocode

```text
if strings is empty:
    return ""

for column from 0 to length of first string - 1:
    character = first string[column]

    for each other string:
        if column is outside string:
            return first string[0:column]

        if string[column] is different from character:
            return first string[0:column]

return first string
```

#### 4.1.6 Optimal Solution

```javascript
// ✅ CORRECT: Vertical character scan
// Node.js code
"use strict";

function longestCommonPrefix(strings) {
  if (strings.length === 0) return "";

  for (let column = 0; column < strings[0].length; column++) {
    const character = strings[0][column];

    for (let row = 1; row < strings.length; row++) {
      if (
        column >= strings[row].length ||
        strings[row][column] !== character
      ) {
        return strings[0].slice(0, column);
      }
    }
  }

  return strings[0];
}

console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"])); // ""
console.log(longestCommonPrefix([])); // ""
console.log(longestCommonPrefix(["interview", "internet", "internal"])); // "inte"
```

#### 4.1.7 Common Anti-Pattern

```javascript
// ❌ COMMON BUG: Compare only the first and last string after a string sort
// Node.js code
"use strict";

function buggySortedPrefix(strings) {
  if (strings.length === 0) return "";

  strings.sort();

  let answer = "";

  for (let index = 0; index < strings[0].length; index++) {
    if (strings[0][index] === strings[1]?.[index]) {
      answer += strings[0][index];
    } else {
      break;
    }
  }

  return answer;
}

console.log(buggySortedPrefix(["abc", "abx", "aby", "ac"])); // "ab"
```

This compares only the second string after sorting.

It may ignore a mismatch in a later string.

The vertical scan is safer because it checks every string.

#### 4.1.8 Complexity

Time: $O(S \times L)$.

$S$ is the number of strings.

$L$ is the shortest string length.

Auxiliary space: $O(1)$.

## 5. Tricky Edge Cases

- Empty array: return it without reading index `0`.
- Single item: no extra work is needed.
- Duplicate values: compare values, not array positions.
- Zero: do not use truthiness when the problem means the number `0`.
- Sparse array: holes read as `undefined`.
- `delete arr[index]`: creates a hole, not a shifted array.
- Negative indexes: use `arr.at(-1)` only when a negative index is clear.
- Emoji: `length` counts UTF-16 code units.
- Surrogate pair: a single emoji can occupy two code units.
- Combining characters: code points and visible characters are not always the same.
- Empty string list: return `""`.
- One string: its entire text is the longest common prefix.
- Short string: stop before reading past its length.
- Mismatched column: stop and return the matching prefix.
- Sorted strings: compare the first and last strings for this problem.
- Input type: validate arrays and strings where API input may be wrong.

## 6. Summary

- Arrays keep ordered values and support index lookup.
- Reading a known array index is direct.
- `push()` and `pop()` normally affect the end.
- `shift()`, `unshift()`, and `splice()` can shift many values.
- JavaScript arrays can grow. Exact engine growth behavior is not language-guaranteed.
- Primitive values are copied by value.
- Array assignment copies a reference, not the array data.
- Spread syntax makes a shallow array copy.
- Strings are immutable.
- Building strings in repeated `+=` loops can be wasteful.
- `length` counts UTF-16 code units.
- The vertical scan compares one character column at a time.
- The horizontal shrink removes characters until all strings match the prefix.
- Sorting compares the first and last strings.
- A trie stores shared prefixes as connected branches.

## 7. Hands-On Exercise

### 7.1 Scenario

An API receives a string.

It must remove leading and trailing spaces.

It must remove all duplicate letters while keeping the first version of each letter.

Case does not matter.

### 7.2 Buggy Code

```javascript
// Node.js code
"use strict";

function cleanLettersSlow(text) {
  let result = "";

  for (let index = 0; index < text.length; index++) {
    const character = text[index].toLowerCase();

    if (result.includes(character)) continue;

    result += character;
  }

  return result;
}

console.log(cleanLettersSlow("  Banana  "));
// "ban"
```

This code has bugs:

- It keeps spaces.
- It creates a new string during each loop step.
- It is hard to reason about for Unicode.

### 7.3 Acceptance Criteria

1. Return `""` for `null`, `undefined`, or a non-string value.
2. Trim leading and trailing spaces.
3. Remove only duplicates, using lowercase letters.
4. Keep the first letter in its original order.
5. Handle `"  Banana  "` with the output `"ban"`.
6. Handle `""` with the output `""`.

### 7.4 Solution

```javascript
// ✅ CORRECT: Array parts, Set, and join
// Node.js code
"use strict";

function cleanLetters(text) {
  if (typeof text !== "string") return "";

  const seen = new Set();
  const parts = [];

  for (const character of text.trim()) {
    const lower = character.toLowerCase();
    if (!/[a-z]/.test(lower)) continue;

    if (!seen.has(lower)) {
      seen.add(lower);
      parts.push(lower);
    }
  }

  return parts.join("");
}

console.log(cleanLetters("  Banana  ")); // "ban"
console.log(cleanLetters(""));           // ""
console.log(cleanLetters(null));         // ""
```

Time: $O(n)$ average for the set operations.

Auxiliary space: $O(n)$ for the set and output parts.

## 8. Cheat Sheet

| Need | Use |
|---|---|
| Read known item | `arr[index]` |
| Copy array | `[...arr]` or `arr.slice()` |
| Add at end | `push()` |
| Remove at end | `pop()` |
| Remove from middle | `splice(index, 1)` |
| Find longest prefix | Vertical character scan |
| Count characters safely | `for...of` or spread syntax |
| Find shortest string | Compare each `string.length` |
| Store prefix strings | Trie |

### Pitfalls

- Reading past `length`
- Forgetting that indexes start at `0`
- Using `splice()` in a loop
- Using `delete` instead of `splice()`
- Assuming `length` equals visible character count
- Confusing a reference with a shallow copy
- Reversing all the way instead of stopping at the middle
- Using fake fixed time claims for engine behavior

## 9. Interview Q&A

### 9.1 Explain arrays and strings

**Answer:**

An array is an ordered list with indexes. Its items can usually be read or changed by index. End operations such as `push()` and `pop()` are normally fast. Adding or removing near the start can shift many items.

A string is ordered text. JavaScript strings are immutable, so code does not change text characters in place. It creates a new string value.

### 9.2 Predict the result

```javascript
// Node.js code
"use strict";

const original = [1, 2, 3];
const copy = [...original];
copy[0] = 99;

console.log(original);
console.log(copy);
```

**Answer:**

The output is:

```text
[1, 2, 3]
[99, 2, 3]
```

Spread syntax makes an independent top-level array. It does not deep-copy nested objects.

### 9.3 Why can an array algorithm fail when `delete` is used?

**Answer:**

`delete arr[index]` removes the property at that index.

It leaves an empty hole.

Later loops may read `undefined`.

The array length does not change.

Use `splice(index, 1)` when the problem requires a value to be removed and later values to shift left.

For a longest-common-prefix problem, use the vertical character scan when only one query is needed. Use a trie when many prefix queries will run against the same string set.

### 9.4 How should a Node.js service handle large arrays and text?

**Answer:**

Large arrays and strings use memory in the process. Building many temporary arrays or growing a string through repeated concatenation can increase copying and garbage collection.

Build one output array and join it once when the result is text.

Avoid repeated `shift()` and `splice()` calls in large loops.

Use a streaming API when input is too large to hold in memory.

Do not block the event loop with very large synchronous work. Move CPU-heavy processing to a worker or divide it into smaller cooperative steps when the service needs to stay responsive.

## 10. Practice Problems

### 10.1 Remove Element

Easy.

Given `nums` and `val`, remove every copy of `val` in place.

Return the count of remaining items.

- Input: `nums = [3, 2, 2, 3]`, `val = 3`
- Output: `2`
- Remaining start: `[2, 2]`
- Input: `nums = [0, 1, 2, 2, 3, 0, 4, 2]`, `val = 2`
- Output: `5`
- Remaining start: `[0, 1, 3, 0, 4]`

Hints:

1. Use `write = 0`.
2. Use `read` to inspect each item.
3. Copy only items that do not equal `val`.

### 10.2 Longest Common Prefix

Medium.

Return the longest prefix shared by every string.

- Input: `["flower", "flow", "flight"]`
- Output: `"fl"`
- Input: `["dog", "racecar", "car"]`
- Output: `""`
- Input: `["interspecies", "interstellar", "interstate"]`
- Output: `"inter"`

Hints:

1. Start with column `0`.
2. Compare the column across all strings.
3. Stop on the first mismatch or short string.

### 10.3 Rotate Array

Hard.

Rotate an array to the right by `k` steps in place.

- Input: `[1, 2, 3, 4, 5, 6, 7]`, `k = 3`
- Output: `[5, 6, 7, 1, 2, 3, 4]`
- Input: `[-1, -100, 3, 99]`, `k = 2`
- Output: `[3, 99, -1, -100]`

Hints:

1. Use `k = k % arr.length`.
2. Reverse the whole array.
3. Reverse the first `k` items.
4. Reverse the remaining items.

<nav aria-label="Lecture navigation">

[Previous: Big O Complexity and Algorithmic Problem Solving](day-01-big-o-complexity-and-problem-solving.md) | [Roadmap](../javascript-dsa-roadmap.md) | [Next: Searching and Elementary Sorting Algorithms](day-03-searching-and-sorting-algorithms.md)

</nav>
