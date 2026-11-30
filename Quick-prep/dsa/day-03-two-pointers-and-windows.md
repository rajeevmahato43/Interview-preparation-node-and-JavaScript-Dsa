# Day 3: Linked Lists, Stacks, Monotonic Stacks, and Queues

Fast recall notes for master units 11–15. Covers singly/doubly linked lists, sentinel dummy heads, reversals, Floyd cycle detection, stacks/RPN/MinStack, monotonic stacks, and circular queues.

## Linked lists, reversals, and cycle detection

**1. Singly/doubly linked lists and the Dummy Head**

Nodes store `{ val, next }` (and `prev` in doubly linked lists, used for $O(1)$ removal in LRU caches). Create `const dummy = { next: head }` whenever the head node itself might be deleted or merged—return `dummy.next` cleanly without special `if (!head)` branches.

**2. 3-pointer reversal and Remove Nth From End**

- **In-place reversal ($O(n)$ time, $O(1)$ space):** Track `prev = null, curr = head`; save `next = curr.next`, point `curr.next = prev`, advance `prev = curr; curr = next`.
- **Remove Nth from end:** Use a dummy head, advance `fast` by `n + 1` steps, then move `slow` and `fast` together until `fast === null`; unlink `slow.next = slow.next.next`.

**3. Fast/slow midpoint and Floyd's cycle detection**

- **Midpoint:** `slow` moves 1, `fast` moves 2; when `fast` reaches end, `slow` is at the middle (useful for Palindrome List: find mid $\to$ reverse second half $\to$ compare).
- **Cycle start (Floyd):** After `slow === fast`, reset `slow = head` and advance **both** by 1 step; they meet at the cycle entry node ($2k - k = k$ modulo cycle length).

```js
// ✅ Iterative 3-pointer reversal (O(1) space)
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}
```

**Full units:** [Singly and doubly linked lists](../../DSA/DSA_V2/day-11-singly-and-doubly-linked-lists.md) | [Reversals and cycle detection](../../DSA/DSA_V2/day-12-linked-list-reversals-and-cycle-detection.md)

## Stacks and monotonic stacks

**1. LIFO stacks, RPN, and Min Stack**

Use an array with `push()` / `pop()` ($O(1)$).
- **Valid Parentheses:** Push opening brackets; on closing bracket, check `stack.pop() === map[ch]`; verify `stack.length === 0` at the end.
- **RPN:** Push numbers; on operator, pop `b = stack.pop()`, then `a = stack.pop()` (order matters for `-` and `/`), push `a op b`.
- **Min Stack ($O(1)$ `getMin`):** Store `[val, currentMin]` pairs (or a second min stack) on each push.

**2. Monotonic stacks (`Next Greater` / `Histogram`)**

Keep stack **indices** in strictly increasing or decreasing value order. When a new element breaks the monotonic order, pop smaller/larger indices and record the current element/index as their answer. Each index is pushed and popped at most once $\to$ $O(n)$ time.

```js
// ✅ Next Greater Element: monotonic decreasing stack of indices
function nextGreater(nums) {
  const res = new Array(nums.length).fill(-1), stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      res[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return res;
}
```

- **Circular array:** Loop `i` from `0` to `2 * n - 1` using `i % n`, only pushing indices during the first pass (`i < n`).

**Full units:** [Stacks and expression parsing](../../DSA/DSA_V2/day-13-stacks-and-expression-parsing.md) | [Monotonic stack patterns](../../DSA/DSA_V2/day-14-monotonic-stack-patterns.md)

## Queues, circular buffers, and deques

**1. Why `arr.shift()` fails in JS**

`arr.shift()` moves every remaining item left in $O(n)$ time—an $O(n)$ BFS using `shift()` degrades to **$O(n^2)$**!

**2. $O(1)$ Queue designs**

- **Head-index / Two-stack queue:** Advance a `head` pointer (`const item = q[head++]`, compact occasionally), or use an `inStack` + `outStack` (amortized $O(1)$ per op).
- **Circular Buffer (Ring Buffer):** Fixed array of size `k` with `(tail + 1) % k` wrap-around and `count` tracking (`O(1)` enqueue/dequeue, zero GC churn).
- **Deque:** Double-ended queue supporting $O(1)$ push/pop at both ends (needed for Sliding Window Maximum).

**Full unit:** [Queues, circular buffers, and design](../../DSA/DSA_V2/day-15-queues-circular-buffers-and-design.md)

## Quick summary

- **Linked Lists:** Use a `dummy` node before `head` when deleting/merging; 3-pointer reversal is $O(1)$ space; Floyd finds cycles and entry nodes.
- **Stacks:** `push`/`pop` only; store `[val, min]` for $O(1)$ `MinStack`; use a monotonic stack of indices for next-greater / span / histogram problems in $O(n)$.
- **Queues:** Never use `arr.shift()` in big loops or BFS; use a head pointer, two stacks, or a modular ring buffer (`(idx + 1) % cap`).

## Tricky points

1. **Linked lists**
   - **1.1 Forgetting `fast && fast.next` check:** Checking only `fast.next` throws `TypeError` when `fast` is `null` on even-length lists.
   - **1.2 Circular memory leak:** Leaving a cycle intact or keeping references to old nodes keeps the whole chain from GC.
2. **Stacks**
   - **2.1 RPN operand order:** Popping `a` then `b` computes `b - a` instead of `a - b`—always pop right operand `b` first.
   - **2.2 Storing values instead of indices in monotonic stack:** Values cannot compute distance (`i - prevIdx`) for Daily Temperatures or Histogram widths.
3. **Queues**
   - **3.1 `arr.shift()` in BFS:** Turns a linear $O(V + E)$ graph BFS into $O(V^2)$ and stalls Node.
   - **3.2 Ring buffer full vs empty:** Without a `count` variable or 1 reserved slot, `head === tail` looks identical for empty and full buffers.
