# Day 21: Render Behavior and Performance

<nav aria-label="Lecture navigation">

[Previous: Error, Loading, and Suspense Boundaries](day-20-error-loading-and-suspense-boundaries.md) | [Roadmap](../react-roadmap.md) | [Next: Concurrent Rendering Concepts](day-22-concurrent-rendering-concepts.md)

</nav>

## 1. How does React rendering affect performance?

A render recalculates the screen from current props and state. A commit applies needed changes to the browser page.

- Measure a real slow interaction before adding memoization.
- Place state near the components that need it.
- Use `memo`, `useMemo`, or `useCallback` only when a measurement or clear need shows they help.
- Consider list size, expensive calculations, and network delay separately.

## 2. Practice

Profile a slow list update. Identify whether the bottleneck is repeated computation, broad state ownership, DOM work, or network delay. Change one cause and measure again.

## 3. Tricky Points

- Memoization is a performance optimization, not a correctness requirement.
- New object and function values can defeat shallow memo checks.
- Do not rely on an exact number of renders for application correctness.

## 4. Summary

Understand render and commit separately. Measure the bottleneck, then make the smallest change that improves the actual interaction.

## 5. Find the Real Cost

Slow UI can come from different work:

- **React work:** Too many components recalculate.
- **JavaScript work:** A calculation or event handler takes too long.
- **DOM and layout work:** The browser updates or measures too much page content.
- **Network work:** The screen waits for a slow request.

Use the React Developer Tools Profiler and browser performance tools to find which work is slow before changing code.

### 5.1 Understand the memo tools

- `memo(Component)` can skip a child render when its props are unchanged by a shallow comparison.
- `useMemo` can reuse a calculated value while its dependencies stay the same.
- `useCallback` can reuse a function value while its dependencies stay the same.
- React Compiler can add some memoization automatically when the project enables and supports it.

These are performance tools, not ways to make incorrect logic correct. A new object or function prop can make a memoized child render again.

```jsx
import { memo, useMemo, useState } from "react";

const ResultList = memo(function ResultList({ items }) {
  return <ul>{items.map((item) => <li key={item.id}>{item.name}</li>)}</ul>;
});

function Search({ allItems }) {
  const [query, setQuery] = useState("");
  const visibleItems = useMemo(
    () => allItems.filter((item) => item.name.includes(query)),
    [allItems, query]
  );

  return (
    <>
      <label>
        Search
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <ResultList items={visibleItems} />
    </>
  );
}
```

Use this only if profiling shows the calculation or child render is costly. For a small list, direct calculation is simpler.

### 5.2 Fix causes before adding memoization

1. Reproduce the slow interaction.
2. Record a profile.
3. Find the long render, calculation, layout, or request.
4. Fix state placement, algorithm cost, list size, or data loading as needed.
5. Profile again and keep the change only if it helps.

For very large lists, windowing libraries render only visible rows. That solves a different cost from memoizing a small component.

## 6. Tricky Points

- A component render does not prove that the DOM changed.
- `memo` uses a shallow prop comparison by default; object identity matters.
- `useMemo` and `useCallback` have a cost and can make code harder to read.
- Avoid setting state just to force a render or caching every value.
- The React Compiler can automate some memoization in supported setups, but apps must follow that compiler's current guidance.
- Automatic memoization does not replace measuring the real user interaction.

## 7. 45-Second Interview Answer

I separate React render work from browser DOM work and from network delay. I reproduce and profile a slow interaction first. Then I fix the measured cause, such as state placed too high, an expensive calculation, or too many list rows. `memo`, `useMemo`, and `useCallback` can skip work when inputs stay the same, but I use them only when they help in a measured case.

## 8. Interview Questions

### 8.1 Does a render mean the DOM changed?

No. React can call a component and calculate a new description while keeping the existing DOM because the output is unchanged.

### 8.2 When does `memo` help?

When a component is expensive to render and often receives the same props. If props change identity on every parent render, the default comparison will not skip it.

### 8.3 How are `useMemo` and `useCallback` different?

`useMemo` reuses a calculated value. `useCallback` reuses a function value. Both depend on their dependency lists and should be used for a clear performance reason.

### 8.4 What should you measure before optimizing?

Capture the slow interaction and find whether time is spent in React rendering, JavaScript calculation, browser layout/paint, or network work. Each cause needs a different fix.

## 9. Practice

Profile a searchable list with several thousand records.

- Record how the interaction feels before changing code.
- Find the slowest work in the profile.
- Try one change, such as deriving data efficiently or rendering fewer rows.
- Measure again.
- Explain why `memo` alone may not solve the bottleneck.

<nav aria-label="Lecture navigation">

[Previous: Error, Loading, and Suspense Boundaries](day-20-error-loading-and-suspense-boundaries.md) | [Roadmap](../react-roadmap.md) | [Next: Concurrent Rendering Concepts](day-22-concurrent-rendering-concepts.md)

</nav>
