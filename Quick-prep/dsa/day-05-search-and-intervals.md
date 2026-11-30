# Day 5: Backtracking and Binary Trees

Fast recall notes for master units 20–24. Covers recursion trees, Choose–Explore–Unchoose backtracking, subsets/permutations/combinations, 2D grids/N-Queens, and Binary Tree DFS, BFS, and LCA.

## Recursion trees and backtracking

**1. Core blueprint: Choose $\to$ Explore $\to$ Unchoose**

Used when exploring all valid states ($N \le 15$). Mutate one shared `path` array (`push`, recurse, `pop`) instead of cloning `[...path, x]` at every branch, and push `[...path]` **only** when saving a finished result.

**2. Combinatorial patterns**

| Problem | Index / State rule | Complexity |
| --- | --- | --- |
| Subsets (`LC 78`) | Pass `start`, loop `i = start..n-1`, recurse `i + 1` | $O(n \cdot 2^n)$ |
| Subsets II / Combination Sum II (duplicates) | Sort first; skip `if (i > start && nums[i] === nums[i - 1]) continue` | $O(n \cdot 2^n)$ |
| Combination Sum (reuse allowed) | Recurse with `i` (not `i + 1`); prune when `remain < 0` | Exponential |
| Permutations (`LC 46`) | Track `used[i]` boolean array across `0..n-1` | $O(n \cdot n!)$ |

```js
// ✅ Subsets with duplicate skipping (sort nums first)
function backtrack(start, path) {
  res.push([...path]);
  for (let i = start; i < nums.length; i++) {
    if (i > start && nums[i] === nums[i - 1]) continue;
    path.push(nums[i]);
    backtrack(i + 1, path);
    path.pop();
  }
}
```

**3. 2D grid backtracking and N-Queens**

- **Grid search (Word Search):** Check bounds, `board[r][c] === word[idx]`; temporarily mark `board[r][c] = "#"`, explore 4 directions `[±1, 0], [0, ±1]`, then restore original char.
- **N-Queens:** Place 1 queen per row; track conflicts in $O(1)$ using 3 Sets: `cols` (`c`), `diag1` (`r - c`), and `diag2` (`r + c`).

**Full units:** [Recursion trees and backtracking](../../DSA/DSA_V2/day-20-recursion-trees-and-backtracking-core.md) | [Subsets, permutations, combinations](../../DSA/DSA_V2/day-21-subsets-permutations-and-combinations.md) | [Grid backtracking and N-Queens](../../DSA/DSA_V2/day-22-grid-backtracking-and-n-queens.md)

## Binary trees: DFS, BFS, and LCA

**1. Recursive DFS traversals and properties**

- **Orders:** Pre-order (`root, L, R` — copy/serialize), In-order (`L, root, R` — sorted order in BST), Post-order (`L, R, root` — compute height, diameter, bottom-up delete).
- **Height vs Depth:** Depth is distance from root down; Height is distance from node down to deepest leaf (`1 + Math.max(leftH, rightH)`).
- **Diameter / Max Path Sum:** Return single-branch height/gain upward while updating a global `best = Math.max(best, left + right)` at each node in $O(n)$ time and $O(H)$ stack space.

**2. Level-order BFS, views, and LCA**

- **Level-order BFS:** Snapshot `const levelSize = queue.length - head` at the start of each level so nodes process strictly batch-by-batch (use a `head` index instead of `shift()`). **Right-Side View** collects the last node of each level (`i === levelSize - 1`).
- **Lowest Common Ancestor (LCA):** If `root === null || root === p || root === q`, return `root`. Recurse left & right: if **both** return non-null, `root` is the LCA; otherwise return whichever side is non-null.
- **Serialization:** Pre-order with `"#"` null markers rebuilds the exact tree cleanly.

**Full units:** [Binary trees DFS](../../DSA/DSA_V2/day-23-binary-trees-dfs-and-properties.md) | [Binary trees BFS and LCA](../../DSA/DSA_V2/day-24-binary-trees-bfs-views-and-lca.md)

## Quick summary

- **Backtracking:** Choose, recurse, undo; sort + `i > start` skips duplicate combos; mark 2D grid cells in-place and restore.
- **Tree DFS:** Post-order computes bottom-up heights/diameters in one $O(n)$ pass ($O(H)$ stack).
- **Tree BFS & LCA:** Freeze `levelSize` per BFS wave; LCA splits on left/right non-null returns.

## Tricky points

1. **Backtracking**
   - **1.1 Pushing `path` reference instead of `[...path]`:** Pushing `path` directly stores empty arrays after `path.pop()` finishes unwinding.
   - **1.2 Wrong duplicate skip check:** Skipping `nums[i] === nums[i - 1]` *without* `i > start` blocks valid deeper repeats like `[1, 1]` from two distinct indices.
   - **1.3 Forgetting to restore grid cell:** Returning `true` early is fine if finished, but failing branches must restore `board[r][c]` before backtracking.
2. **Binary trees**
   - **2.1 Reading `queue.length` inside level loop:** Without saving `const size = queue.length - head` before the inner `for` loop, newly pushed children mix into the current level.
   - **2.2 Skewed tree $O(n)$ space:** Calling DFS $O(H)$ space "always $O(\log n)$" is wrong—an unbalanced chain has height $H = N$.
