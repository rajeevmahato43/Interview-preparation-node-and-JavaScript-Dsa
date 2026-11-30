# Day 22: Concurrent Rendering Concepts

<nav aria-label="Lecture navigation">

[Previous: Render Behavior and Performance](day-21-render-behavior-and-performance.md) | [Roadmap](../react-roadmap.md) | [Next: Server Rendering and Hydration](day-23-server-rendering-and-hydration.md)

</nav>

## 1. What is concurrent rendering?

Concurrent rendering lets React pause screen work for urgent updates. It does not run JavaScript in parallel.

- Keep text input responsive by treating expensive result updates as non-urgent when appropriate.
- Use `useTransition` or `useDeferredValue` to keep screen updates responsive, not to store server data.
- Components must remain pure because React may start, pause, or repeat render work.
- Measure perceived responsiveness, not internal scheduling details.

## 2. Practice

Build a filter over a large local list. Compare typing response with a deferred results view and confirm the input remains immediate.

## 3. Tricky Points

- A transition does not move CPU-heavy synchronous work to another thread.
- Render work may be repeated; side effects do not belong in render.
- Do not promise users an exact scheduling order based on development traces.

## 4. Summary

Concurrent rendering lets React manage UI work more flexibly. Transitions mark non-urgent updates; they do not replace workers, caching, or efficient algorithms.

## 5. Keep Urgent Input Responsive

Typing into an input should feel immediate. A large result view can update at lower priority so React can keep urgent screen work responsive.

```jsx
import { useMemo, useState, useTransition } from "react";

function Search({ items }) {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  const results = useMemo(
    () => items.filter((item) => item.name.includes(filter)),
    [items, filter]
  );

  function handleChange(event) {
    const nextText = event.target.value;
    setText(nextText); // Urgent: keep the input in step with typing.
    startTransition(() => {
      setFilter(nextText); // Non-urgent: update the results view.
    });
  }

  return (
    <>
      <input value={text} onChange={handleChange} aria-label="Search items" />
      {isPending && <p>Updating results…</p>}
      <ul>{results.map((item) => <li key={item.id}>{item.name}</li>)}</ul>
    </>
  );
}
```

The transition marks a state update as non-urgent. It does not move the filtering code to another thread; the filtering still needs an efficient algorithm.

### 5.1 Use deferred values carefully

`useDeferredValue` lets a part of the screen use an older value while React prepares an update for the newer value. It is useful when a slow child should not block an input, but it does not debounce or cache a network request.

```jsx
import { useDeferredValue, useMemo, useState } from "react";

function ResultList({ items }) {
  return <ul>{items.map((item) => <li key={item.id}>{item.name}</li>)}</ul>;
}

function DeferredSearch({ items }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(
    () => items.filter((item) => item.name.includes(deferredQuery)),
    [items, deferredQuery]
  );

  return (
    <>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search"
      />
      <ResultList items={results} />
    </>
  );
}
```

The input uses the newest query. The results can briefly use the older deferred query while React prepares the update.

### 5.2 Keep render work safe to repeat

React may pause or restart some render work. That flexibility is why rendering must stay pure: do not send requests, mutate shared values, or perform one-time actions in the component body.

## 6. Tricky Points

- A transition does not make CPU-heavy JavaScript run in parallel.
- Keep the input's controlled state urgent; transition the expensive result view.
- `useDeferredValue` is not a request debounce. Add a debounce only when the product needs fewer requests.
- Do not rely on exact render counts or a fixed scheduling order.
- If computation itself blocks the main thread, improve the algorithm or use a Worker for suitable work.

## 7. 45-Second Interview Answer

Concurrent rendering lets React manage some rendering work so urgent updates can stay responsive. I use a transition for a result view that can lag behind typing, while the input value updates immediately. This does not run JavaScript in parallel or make a slow algorithm fast. I still profile and optimize expensive work or move suitable CPU-heavy work to a Worker.

## 8. Interview Questions

### 8.1 What does `startTransition` do?

It marks state updates inside its callback as non-urgent. React can prioritize other updates, such as typing, while preparing that UI.

### 8.2 Does a transition use another thread?

No. It changes how React prioritizes rendering work. CPU-heavy JavaScript still runs on the browser's main thread unless moved to a Worker.

### 8.3 What is the difference between a transition and debounce?

A transition changes rendering priority. Debounce waits before starting work, often to reduce requests or repeated calculations.

### 8.4 Why must a component be pure?

React may start, pause, or repeat render work. Pure rendering makes it safe to calculate UI without repeating outside actions.

## 9. Practice

Make a large local list searchable while keeping the input responsive.

- Keep the typed text update urgent.
- Put only the result update in a transition or defer its value.
- Show a pending hint if it improves the experience.
- Profile the interaction.
- Explain why the transition does not reduce the algorithm's time complexity.

<nav aria-label="Lecture navigation">

[Previous: Render Behavior and Performance](day-21-render-behavior-and-performance.md) | [Roadmap](../react-roadmap.md) | [Next: Server Rendering and Hydration](day-23-server-rendering-and-hydration.md)

</nav>
