# Day 6: BSTs, Graphs, Topological Sort, and Binary Heaps

Fast recall notes for master units 25–28. Covers BST invariants and CRUD, graph BFS/DFS and grids, directed cycle detection and Kahn's topological sort, and binary heaps / Top-$K$ / Two Heaps.

## Binary Search Trees (BST)

**1. Invariant and validation**

Every node must keep `left subtree < node.val < right subtree` across **all** descendants—not just immediate children! Validate by passing `(min, max)` bounds downward (`node.val > min && node.val < max`), or verify strictly increasing values via **In-Order DFS** (also gives $K$-th smallest in $O(H + K)$).

**2. BST CRUD and deletion**

Average $O(\log n)$ when balanced, degrades to $O(n)$ if skewed (real systems use AVL/Red-Black trees). When deleting a node with **2 children**, replace `node.val` with its **in-order successor** (smallest node in `node.right`), then recursively delete that successor.

**Full unit:** [BST CRUD and validation](../../DSA/DSA_V2/day-25-binary-search-trees-crud-and-validation.md)

## Graphs: BFS, DFS, cycles, and topological sort

**1. Representation and undirected BFS / DFS**

Prefer an **Adjacency List** (`Map` or `Array` of neighbor arrays, $O(V + E)$ space) over an Adjacency Matrix ($O(V^2)$) for sparse graphs. Always track a `visited` `Set` (mark **when enqueuing** in BFS so the same node is not pushed repeatedly).
- **BFS:** Guarantees shortest path in **unweighted** graphs and supports multi-source starts (e.g., Rotting Oranges: enqueue all initial rotten cells at minute 0).
- **DFS:** Finds connected components (Number of Islands on 2D grids) and clones graphs with an `oldToNew` `Map`.

**2. Directed cycles and Topological Sort (DAGs)**

- **DFS 3-color cycle check:** `0` = unvisited, `1` = visiting (on active recursion path), `2` = visited (done). Seeing a neighbor in state `1` proves a **directed cycle**.
- **Kahn's Algorithm (BFS Topological Sort):** Compute `inDegree` for every node, enqueue all nodes with `inDegree === 0`, pop node $\to$ append to order $\to$ decrement neighbors' `inDegree`, enqueue when `0`. If `order.length < numNodes`, a cycle exists (used in build/package dependency ordering).

```js
// ✅ Kahn's topological sort skeleton
const q = [];
for (let i = 0; i < n; i++) if (inDegree[i] === 0) q.push(i);
let head = 0;
while (head < q.length) {
  const u = q[head++];
  order.push(u);
  for (const v of adj[u]) if (--inDegree[v] === 0) q.push(v);
}
```

**Full units:** [Graphs BFS and DFS](../../DSA/DSA_V2/day-26-graphs-bfs-shortest-path-and-dfs-components.md) | [Cycle detection and topological sort](../../DSA/DSA_V2/day-27-cycle-detection-and-topological-sort.md)

## Binary heaps and priority queues

**1. Array-backed heap mechanics**

JavaScript has no built-in Priority Queue. Store a complete binary tree in an array:
- `parent(i) = Math.floor((i - 1) / 2)`
- `left(i) = 2 * i + 1`, `right(i) = 2 * i + 2`
- `push`: append + **bubble up** ($O(\log n)$); `pop`: move last element to root + **sink down** ($O(\log n)$); `peek`: `heap[0]` ($O(1)$).
- **Floyd `buildHeap`:** Heapifying an array bottom-up from `Math.floor(n / 2) - 1` down to `0` takes **$O(n)$**, faster than $n$ inserts ($O(n \log n)$).

**2. Top-$K$ and Two Heaps**

- **Top $K$ largest elements:** Maintain a **Min-Heap of size $K$**; if `heap.size > K`, pop the smallest ($O(n \log k)$ time, $O(k)$ space).
- **Streaming Median:** Keep a **Max-Heap** for the smaller half and a **Min-Heap** for the larger half; keep `|low.size - high.size| <= 1`. Median is `low.peek()` or average of both tops ($O(\log n)$ insert, $O(1)$ query).

**Full unit:** [Binary heaps and priority queues](../../DSA/DSA_V2/day-28-binary-heaps-and-priority-queues.md)

## Quick summary

- **BST:** Validate with `(min, max)` bounds, not local child checks; in-order traversal visits sorted keys.
- **Graphs:** Mark `visited` on enqueue in BFS; use 3 states (`0/1/2`) for directed cycles and Kahn's `inDegree` BFS for dependency ordering.
- **Heaps:** Min-Heap of size $K$ solves Top-$K$ largest in $O(n \log k)$; Two Heaps track streaming medians in $O(\log n)$.

## Tricky points

1. **BSTs and graphs**
   - **1.1 Local BST check bug:** Checking only `node.left.val < node.val < node.right.val` misses invalid deep nodes (like `6` inside the right subtree of `5`).
   - **1.2 Undirected vs directed cycle check:** In undirected graphs, ignore the immediate `parent` neighbor; in directed graphs, a visited-and-finished node (`state === 2`) reached by another path is a diamond DAG, **not** a cycle.
   - **1.3 Late `visited` marking in BFS:** Marking `visited` when *dequeuing* instead of *enqueuing* pushes the same cell many times in grids and causes exponential blowups.
2. **Heaps**
   - **2.1 Using Max-Heap for Top-$K$ largest:** A Max-Heap of all items costs $O(n \log n)$ time and $O(n)$ space; a **Min-Heap capped at size $K$** evicts small values and costs only $O(n \log k)$ time and $O(k)$ space.
   - **2.2 Pop without re-attaching last element:** Replacing root directly with a child breaks the complete-tree shape; always move `heap.pop()` to `heap[0]` and sink down.
