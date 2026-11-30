# Day 12: Effects and External Systems

<nav aria-label="Lecture navigation">

[Previous: Refs and DOM Interaction](day-11-refs-and-dom-interaction.md) | [Roadmap](../react-roadmap.md) | [Next: Async Data and Request Lifecycles](day-13-async-data-and-request-lifecycles.md)

</nav>

## 1. What are Effects?

An Effect keeps a component in sync with something outside React. Cleanup stops the old connection when inputs change or the component leaves.

- List every value from the component that the Effect uses.
- Cleanup old subscriptions or resources before starting replacements and when the component leaves.
- Event-specific work usually belongs in the event handler.
- Derived values usually belong in render, not in an Effect that sets more state.
- Development Strict Mode may run extra setup and cleanup checks to reveal unsafe behavior.

## 2. Practice

Subscribe to a browser event in an Effect. Change a dependency and verify that the old listener is removed before the new one is attached.

## 3. Tricky Points

- Omitting dependencies can leave the Effect reading an old render's values.
- Adding state updates carelessly can create a render-Effect loop.
- An empty dependency list is not a guarantee that an Effect runs exactly once in every development setup.

## 4. Summary

Effects connect React to systems outside rendering. Correct dependencies and cleanup keep that connection synchronized as inputs change.

## 5. Understand the Effect Cycle

An Effect has setup work and may return cleanup work. React runs setup after a commit, then cleans up the old setup before starting a replacement when its dependencies change.

```text
render -> commit -> setup
                 |
dependency change
                 v
          cleanup old setup -> setup with new values
                 |
component removed
                 v
              cleanup
```

The dependency list describes values the Effect reads from the component. It is not a switch for choosing behavior; make the code match the values it uses.

### 5.1 Subscribe and clean up

```jsx
import { useEffect, useState } from "react";

function OnlineStatus() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    function updateStatus() {
      setOnline(navigator.onLine);
    }

    updateStatus();
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  return <p>{online ? "Online" : "Offline"}</p>;
}
```

For server-rendered apps, browser globals such as `navigator` are not available during server rendering; initialize them only in the browser-safe part of the app.

### 5.2 Avoid Effects for calculations

✅ **Correct:** `const fullName = firstName + " " + lastName;` Calculate it during render.

❌ **Common bug:** Put `fullName` in state, update it in an Effect, and cause an extra render for a value already known from props.

Use an Effect when syncing with something outside React. For user-triggered work, such as saving a form, start it in the event handler.

### 5.3 Choose `useEffect` or `useLayoutEffect`

`useEffect` is the normal choice for subscriptions and external synchronization. `useLayoutEffect` runs before the browser paints and is for cases such as measuring layout before showing the result; overuse can delay painting.

## 6. Tricky Points

- Missing dependencies can leave the Effect using old values from a past render.
- An object created on every render can retrigger an Effect each time.
- Cleanup must undo the exact subscription, timer, or connection setup created by that Effect.
- Strict Mode may run an extra setup-cleanup cycle in development to reveal missing cleanup.
- Effects run after rendering; do not use them to calculate the JSX for the same render.

## 7. 45-Second Interview Answer

An Effect connects a committed component to something outside React, such as a browser event or subscription. React runs the setup after commit and runs cleanup before replacing that setup or removing the component. Dependencies list the component values the Effect reads. I avoid Effects for calculations or click-triggered work, because those belong in render or the event handler.

## 8. Interview Questions

### 8.1 What problem does an Effect solve?

It keeps a component synchronized with an external system after rendering, such as a browser event listener, timer, or connection.

### 8.2 When does cleanup run?

React runs cleanup before the Effect sets up again with changed dependencies and when the component is removed.

### 8.3 Why should an Effect list dependencies?

The dependencies tell React which component values the Effect uses. When one changes, React can clean up the old setup and start a new one with current values.

### 8.4 How can you prevent an infinite Effect loop?

Check whether the Effect updates state that is also a dependency, and whether it is doing work that belongs in render or an event handler. Keep dependencies accurate rather than hiding them.

## 9. Practice

Subscribe to window resize and show the current width.

- Add the event listener in an Effect.
- Remove it in cleanup.
- Confirm setup and cleanup both work when the component is removed.
- Explain why a derived label should not be copied into state through another Effect.

<nav aria-label="Lecture navigation">

[Previous: Refs and DOM Interaction](day-11-refs-and-dom-interaction.md) | [Roadmap](../react-roadmap.md) | [Next: Async Data and Request Lifecycles](day-13-async-data-and-request-lifecycles.md)

</nav>
