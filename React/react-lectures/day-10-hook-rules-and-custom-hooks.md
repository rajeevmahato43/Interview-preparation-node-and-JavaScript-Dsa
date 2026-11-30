# Day 10: Hook Rules and Custom Hooks

<nav aria-label="Lecture navigation">

[Previous: Reducers and Context](day-09-reducers-and-context.md) | [Roadmap](../react-roadmap.md) | [Next: Refs and DOM Interaction](day-11-refs-and-dom-interaction.md)

</nav>

## 1. What are Hooks and custom Hooks?

Hooks let components use React features such as state. A custom Hook shares logic, while each component keeps its own state.

- Call hooks at the top level of a component or custom hook.
- Call the same hooks in the same order on every render.
- Name custom hooks with the `use` prefix.
- Extract a Hook when the same useful behavior appears in more than one place.

## 2. Practice

Find two components with the same browser behavior. Extract a custom hook and verify each component still has its own independent state.

## 3. Tricky Points

- Do not call hooks inside conditions, loops, event handlers, or regular helper functions.
- A custom hook shares logic, not state between callers.
- Hook lint rules help find violations; do not silence them without understanding the dependency or call-order issue.

## 4. Summary

Hooks compose component behavior through stable call order. Custom hooks package reusable stateful logic while preserving each caller's ownership.

## 5. Follow the Hook Rules

React matches hook state by the order hooks are called in a component. Keep hook calls at the top level so that order stays the same on every render.

```jsx
function Profile({ user }) {
  const [expanded, setExpanded] = useState(false);

  if (!user) {
    return <p>No profile selected.</p>;
  }

  return (
    <button onClick={() => setExpanded((open) => !open)}>
      {expanded ? user.email : user.name}
    </button>
  );
}
```

The hook runs before the conditional return. If the hook were placed inside `if (!user)`, React would see a different hook order when `user` changed.

## 6. Build a Custom Hook

A custom Hook is an ordinary JavaScript function that calls other Hooks. It shares a behavior pattern, not a single state value between callers.

```jsx
import { useEffect, useState } from "react";

function useWindowWidth() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    function updateWidth() {
      setWidth(window.innerWidth);
    }

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return width;
}

function WindowSize() {
  const width = useWindowWidth();
  return <p>Window width: {width}px</p>;
}
```

The initial value is safe on the server. The Effect reads `window` only after the component is running in the browser.

### 6.1 Custom hook or helper?

- Use a normal helper for a pure calculation such as formatting a date.
- Use a custom Hook when the behavior needs React state, an Effect, a ref, or another Hook.
- Each call to `useWindowWidth()` creates state for that component; it does not share one width state across all callers.

## 7. Tricky Points

- Never call Hooks in loops, conditions, event handlers, or nested functions.
- A custom Hook must start with `use` so the Rules of Hooks can be checked.
- Do not create a Hook just to rename a built-in Hook with no extra behavior.
- Keep hook dependencies accurate; suppressing a warning can hide stale values.
- Use the React Hooks lint rules in the project's linter.

## 8. 45-Second Interview Answer

Hooks let function components use React features such as state and Effects. React relies on Hooks being called in the same order on every render, so I call them at the top level. A custom Hook extracts reusable behavior that uses Hooks, but each component call still owns separate state. I use a plain function for simple calculations and a custom Hook for stateful behavior.

## 9. Interview Questions

### 9.1 Why can Hooks not be called conditionally?

React matches Hook state by call order. If a render skips one Hook, later Hook calls can line up with the wrong state.

### 9.2 Does a custom Hook share state between components?

No. It shares logic. Each component calling the custom Hook gets its own Hook state unless both connect to a shared source such as context.

### 9.3 When should logic become a custom Hook?

When multiple components need the same stateful behavior or when extracting it gives one component a clearer job. A pure calculation can stay a normal function.

### 9.4 How do you find a Rules of Hooks problem?

Check whether a Hook is inside a condition, loop, callback, or nested function. Use the React Hooks linter and move Hook calls to the component or custom Hook's top level.

## 10. Practice

Create a `useOnlineStatus` Hook that listens for browser online and offline events.

- Initialize state from a safe default.
- Subscribe inside an Effect.
- Remove both listeners in cleanup.
- Use the Hook from two components.
- Explain why the two calls do not automatically share Hook state.

<nav aria-label="Lecture navigation">

[Previous: Reducers and Context](day-09-reducers-and-context.md) | [Roadmap](../react-roadmap.md) | [Next: Refs and DOM Interaction](day-11-refs-and-dom-interaction.md)

</nav>
