# Day 07: Immutable State and Derived Values

<nav aria-label="Lecture navigation">

[Previous: Events and State Snapshots](day-06-events-and-state-snapshots.md) | [Roadmap](../react-roadmap.md) | [Next: State Ownership and Lifting](day-08-state-ownership-and-lifting.md)

</nav>

## 1. What is immutable state?

State updates make new objects or arrays instead of changing old ones. Calculate values from existing data instead of storing them twice.

- Copy each changed level of a nested object.
- Use `map` to replace an item and `filter` to remove one.
- Do not store a second copy of a value you can calculate from existing data.
- Use updater functions if an update depends on the previous state.

## 2. Practice

Build an editable list with add, rename, remove, and filtered views. Keep one source of truth for the records and derive the visible list.

## 3. Tricky Points

- A shallow copy does not copy nested objects.
- Mutating an object and setting the same reference may not trigger the update you expect.
- Derived state can drift out of sync when multiple values need separate updates.

## 4. Summary

Treat state as read-only input for a render. Make replacement values for updates and calculate simple derived data instead of storing duplicates.

## 5. Update Objects and Arrays

React state can hold objects and arrays, but those values should be treated as read-only. Make a new value when something changes so React can see that the state has changed.

```jsx
import { useState } from "react";

function Cart() {
  const [items, setItems] = useState([{ id: 1, name: "Book", quantity: 1 }]);

  function addOne(id) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  return (
    <button onClick={() => addOne(1)}>
      {items[0].name}: {items[0].quantity}
    </button>
  );
}
```

`map` creates a new array. The spread creates a new object for the item being changed; unchanged items can keep their old references.

### 5.1 Common update shapes

```javascript
function addItem(items, newItem) {
  return [...items, newItem];
}

function removeItem(items, removedId) {
  return items.filter((item) => item.id !== removedId);
}

function markDone(items, changedId) {
  return items.map((item) =>
    item.id === changedId ? { ...item, done: true } : item
  );
}

const items = [{ id: 1, title: "Read", done: false }];
console.log(addItem(items, { id: 2, title: "Practice", done: false }));
console.log(removeItem(items, 1));
console.log(markDone(items, 1));
```

These helpers return new arrays and do not change the input. In a component, pass the same transformations to a state setter.

### 5.2 Derive instead of duplicating

```jsx
const visibleItems = items.filter((item) => item.name.includes(query));
const itemCount = visibleItems.length;
```

These values can be calculated during render. Storing both the full list and a second filtered list in state creates two values that must be kept in sync.

❌ **Common bug:** `items.push(newItem); setItems(items);` mutates the old array and keeps the same reference. React may skip the update because the new state is identical to the old state by reference.

## 6. Practice

Create a shopping list with add, edit, remove, and search.

- Do not use `push`, `splice`, or direct property assignment on state values.
- Use a stable ID to update one item.
- Calculate the visible list from the source list and search text.
- Test editing one item without changing the others.

## 7. Tricky Points

- Spread copies only one level. Copy each nested level that changes.
- `Object.freeze` is not needed to make React state read-only by convention.
- An expensive derived calculation may need measurement; do not add `useMemo` without a reason.
- Keep state as small as possible while still representing the screen.

## 8. 45-Second Interview Answer

I treat React state as a snapshot and do not mutate objects or arrays inside it. For updates, I create a new array or object, often with `map`, `filter`, and spread. Values that can be calculated from state, like a filtered list, usually stay derived instead of being stored a second time. This keeps the data consistent and makes the change visible to React.

## 9. Interview Questions

### 9.1 Why should state objects be treated as immutable?

React uses changed values to decide what needs another render. Mutating an existing object can hide the change and can also affect other code that holds the same reference.

### 9.2 Does spread make a deep copy?

No. Spread copies only the outer object or array. If a nested value changes, copy each level along the path to that value.

### 9.3 Why avoid storing a filtered list in state?

It duplicates information already in the source list and filter. The two values can disagree after an update, while deriving the list keeps one source of truth.

### 9.4 When might `useMemo` help?

It can skip recalculating an expensive value when its inputs have not changed. Measure first; memoization adds complexity and is not needed for every calculation.

## 10. Summary Cheat Sheet

- Never mutate an object or array held in state.
- Use `map` to replace, `filter` to remove, and spread to copy.
- Derive simple values during render.
- Copy each nested level that changes.

<nav aria-label="Lecture navigation">

[Previous: Events and State Snapshots](day-06-events-and-state-snapshots.md) | [Roadmap](../react-roadmap.md) | [Next: State Ownership and Lifting](day-08-state-ownership-and-lifting.md)

</nav>
