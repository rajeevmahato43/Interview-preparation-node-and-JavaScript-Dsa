# Day 06: Events and State Snapshots

<nav aria-label="Lecture navigation">

[Previous: Conditional UI and Lists](day-05-conditional-ui-and-lists.md) | [Roadmap](../react-roadmap.md) | [Next: Immutable State and Derived Values](day-07-immutable-state-and-derived-values.md)

</nav>

## 1. How do events update state?

An event handler runs after a user action. State keeps data between renders; a setter asks React to render with a new snapshot.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount((current) => current + 1)}>{count}</button>;
}
```

- Pass a function as a handler; do not call it while building JSX.
- Use an updater function when the next value depends on the latest queued update.
- Treat the value in the currently running handler as that render's snapshot.
- React may group updates; don't use render counts as a correctness guarantee.

## 2. Practice

Build a counter and a toggle. Trace two setter calls in one handler and compare direct-value updates with updater functions.

## 3. Tricky Points

- `onClick={save()}` calls `save` during render; pass `onClick={save}` instead.
- Logging state immediately after a setter shows the current snapshot.
- State setters schedule updates; they are not assignments to local variables.

## 4. Summary

Events request state changes. A setter schedules a future render, while the handler continues to see its existing snapshot.

## 5. Trace State Updates

Calling a setter does not change the local variable in the current handler. React queues the requested update and uses it to create a later render.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function addOne() {
    setCount((current) => current + 1);
    console.log(count); // This handler still sees its render's count.
  }

  return <button onClick={addOne}>Count: {count}</button>;
}
```

If `count` is `0`, the log is `0`; the next rendered button shows `1`.

### 5.1 Queue multiple updates

```jsx
import { useState } from "react";

function UpdateButtons() {
  const [count, setCount] = useState(0);

  function addThreeCorrectly() {
    setCount((current) => current + 1);
    setCount((current) => current + 1);
    setCount((current) => current + 1);
  }

  function addThreeIncorrectly() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={addThreeCorrectly}>Add three correctly</button>
      <button onClick={addThreeIncorrectly}>Add three incorrectly</button>
    </>
  );
}
```

✅ **Correct:** The first button adds three because each updater receives the latest queued value.

❌ **Common bug:** The second button adds only one because all three calls read the same `count` snapshot.

The updater form is the safe choice when a new state depends on the previous state. If the next value is independent, a direct value is fine.

### 5.2 Handle event values

```jsx
function SearchBox() {
  const [query, setQuery] = useState("");

  return (
    <label>
      Search
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
    </label>
  );
}
```

The event handler reads the new input value and asks React to store it. The next render uses that value.

### 5.3 Understand event propagation

Browser events such as clicks usually travel from the target element up through its parents. This is called bubbling.

```jsx
function Card() {
  return (
    <div onClick={() => console.log("Card clicked")}>
      <button
        onClick={(event) => {
          event.stopPropagation();
          console.log("Button clicked");
        }}
      >
        Open
      </button>
    </div>
  );
}
```

The button handler runs first, then the click normally bubbles to the card. `stopPropagation()` prevents that parent handler from receiving this event. Use it only when the nested action should not trigger the parent action.

Call `event.preventDefault()` to stop a browser default such as form navigation. It does not stop the event from bubbling.

## 6. Tricky Points

- `onClick={save}` passes a function. `onClick={save()}` calls it during render.
- An async handler still closes over the state snapshot from the render that created it.
- If an update depends on earlier state, use a functional updater to avoid reading an outdated value.
- Batching groups updates to reduce extra rendering, but correctness should not depend on a specific render count.
- `stopPropagation()` and `preventDefault()` solve different problems: one stops bubbling; the other stops the browser's default action.

## 7. 45-Second Interview Answer

An event handler runs after an interaction, and state stores values that must survive between renders. A state variable is a snapshot for that render, so calling its setter does not change the variable immediately. React queues the update and renders again. When a new value depends on old state, I use an updater function so queued updates build on one another.

## 8. Interview Questions

### 8.1 Why does state log the old value after a setter?

The handler is still running with values from its current render. The setter asks React for another render; it does not rewrite the local variable.

### 8.2 When should you use a functional updater?

Use it when the next value depends on the previous value, especially when several updates may be queued together.

### 8.3 Why does three calls to `setCount(count + 1)` often add only one?

Each call reads the same `count` snapshot. They all request the same next value; updater functions instead receive the latest queued value.

### 8.4 What is the difference between passing and calling a handler?

`onClick={save}` gives React a function to call after a click. `onClick={save()}` runs `save` while rendering and passes its return value instead.

## 9. Practice

Build a counter with buttons for `+1`, `+3`, and reset.

- Use updater functions for increments.
- Explain the value logged inside the click handler.
- Add a text input and keep it controlled by state.
- Verify that rendering does not call the event handler.

<nav aria-label="Lecture navigation">

[Previous: Conditional UI and Lists](day-05-conditional-ui-and-lists.md) | [Roadmap](../react-roadmap.md) | [Next: Immutable State and Derived Values](day-07-immutable-state-and-derived-values.md)

</nav>
