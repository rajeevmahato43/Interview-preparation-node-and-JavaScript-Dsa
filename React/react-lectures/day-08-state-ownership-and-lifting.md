# Day 08: State Ownership and Lifting

<nav aria-label="Lecture navigation">

[Previous: Immutable State and Derived Values](day-07-immutable-state-and-derived-values.md) | [Roadmap](../react-roadmap.md) | [Next: Reducers and Context](day-09-reducers-and-context.md)

</nav>

## 1. Where should state live?

State ownership means choosing which component holds a value. Siblings that share state can get it from their nearest common parent.

```text
Parent owns selected item
     |               |
Input receives     Detail receives
value + callback   selected value
```

- One owner keeps sibling views in sync.
- Child components can remain controlled by receiving a value and an update callback.
- State placement is a design choice; lifting everything to the app root adds needless coupling.
- A component key can intentionally reset its state when its identity changes.

## 2. Practice

Build two sibling panels that share a selection. Move state only as high as needed and explain why each state variable lives where it does.

## 3. Tricky Points

- Passing props through a few layers is often clearer than introducing global state.
- Duplicating the same state in sibling components creates synchronization bugs.
- Changing a key resets a subtree's state; use this only when reset behavior is intended.

## 4. Summary

Choose a single owner for shared state. Lift it to the nearest common parent, then pass the minimum data and callbacks needed by each child.

## 5. Decide Where State Lives

Ask who needs to read a value and who can change it. Keep state in the closest component that can serve all its users.

```text
SearchBox ---- sends query update ----> Page owns query
                                         |          |
                                         v          v
                                    SearchBox    ResultList
                                    gets value   gets value
```

If one component uses a value, keep it there. If siblings need it, move it to their common parent. Do not move all state to the app root by default.

### 5.1 Controlled components

A controlled child gets its current value through props and reports edits through a callback. The parent can then coordinate the value with other parts of the screen.

```jsx
import { useState } from "react";

function SearchBox({ query, onQueryChange }) {
  return (
    <label>
      Search
      <input value={query} onChange={(event) => onQueryChange(event.target.value)} />
    </label>
  );
}

function SearchPage() {
  const [query, setQuery] = useState("");
  return (
    <>
      <SearchBox query={query} onQueryChange={setQuery} />
      <p>Searching for: {query || "anything"}</p>
    </>
  );
}
```

Import `useState` from `"react"` in the app file. `SearchBox` does not own another copy of `query`.

### 5.2 Avoid duplicated state

❌ **Common bug:** Keep one `query` state in `SearchBox` and another `query` state in `SearchPage`. The two can disagree.

✅ **Correct:** Store the shared query once in `SearchPage`, then pass it to both consumers.

## 6. Practice

Build an accordion with two panels. Only one panel should be open at a time.

- Decide which component owns the open panel ID.
- Pass the current ID and a change callback to each panel.
- Keep local state inside a panel only for values used by that panel alone.
- Add a reset when the accordion's item set changes, only if product behavior calls for it.

## 7. Tricky Points

- “Lift state up” means move it only as high as necessary.
- Props passing through a few components is often clearer than global state.
- A `key` can reset state by making React treat a component as a new item.
- State should be grouped when values must change together and separated when they have different owners.

## 8. 45-Second Interview Answer

State ownership is the decision about which component stores and updates a value. I keep local state close to its user. When sibling components need the same value, I move it to their nearest common parent and pass a value and callback down. This gives one source of truth without making every state value global.

## 9. Interview Questions

### 9.1 What does lifting state up solve?

It gives sibling components one shared owner for data they must coordinate. The parent passes the value and update callback to each child.

### 9.2 When should state stay local?

When only one component needs the value, local state keeps unrelated components independent and avoids unnecessary data flow.

### 9.3 Is prop drilling always a problem?

No. Passing props through a few layers is explicit and easy to follow. Context may help when many distant components need the same value.

### 9.4 How can a key reset a form?

Changing the key tells React that the form is a different component identity. React removes the old state and creates fresh state for the new identity.

## 10. Summary Cheat Sheet

- Keep state with the component that owns the behavior.
- Share state from the nearest common parent.
- Pass controlled values down and callbacks up.
- Avoid duplicate copies of the same state.

<nav aria-label="Lecture navigation">

[Previous: Immutable State and Derived Values](day-07-immutable-state-and-derived-values.md) | [Roadmap](../react-roadmap.md) | [Next: Reducers and Context](day-09-reducers-and-context.md)

</nav>
