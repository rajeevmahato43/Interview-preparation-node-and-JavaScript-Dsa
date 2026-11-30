# Day 11: Refs and DOM Interaction

<nav aria-label="Lecture navigation">

[Previous: Hook Rules and Custom Hooks](day-10-hook-rules-and-custom-hooks.md) | [Roadmap](../react-roadmap.md) | [Next: Effects and External Systems](day-12-effects-and-synchronization.md)

</nav>

## 1. What are refs?

A ref holds a value that does not trigger a render when changed. A DOM ref gives access to a browser element, such as an input.

- Use state for values that change visible UI.
- Use refs for values such as timer IDs that do not decide what the screen shows.
- Read DOM refs in event handlers or Effects after the element exists.
- Prefer normal React props and state over manual DOM changes.

## 2. Practice

Make a button focus an input through a DOM ref. Store a timer ID in a ref and clear the timer when the user stops it.

## 3. Tricky Points

- Changing `ref.current` does not trigger a render.
- A ref may be `null` before the DOM node is attached or after it is removed.
- Do not use refs as a hidden replacement for state that the user should see.

## 4. Summary

Refs hold mutable values that do not drive rendering. DOM refs are for narrow browser interactions such as focus and measurement.

## 5. Choose State or a Ref

Ask whether a value should change what the user sees.

| Value | Use | Why |
| --- | --- | --- |
| Search text | State | The input and result list must update |
| Timer ID | Ref | Changing the ID does not need a render |
| Input element | DOM ref | An event handler may need to focus it |
| Selected tab | State | The visible panel changes |

### 5.1 Focus an input

```jsx
import { useRef } from "react";

function SearchForm() {
  const inputRef = useRef(null);

  function focusSearch() {
    inputRef.current?.focus();
  }

  return (
    <>
      <label>
        Search
        <input ref={inputRef} />
      </label>
      <button onClick={focusSearch}>Focus search</button>
    </>
  );
}
```

React assigns the DOM element to `inputRef.current` after it is placed on the page. It can be `null` before that or after the element is removed.

### 5.2 Avoid using a ref to hide UI state

✅ **Correct:** Put a visible open/closed state in `useState`.

❌ **Common bug:** Set `isOpenRef.current = true` and expect the screen to update. Ref changes do not trigger renders.

### 5.3 Expose a narrow imperative action

Sometimes a parent needs a child to perform a focused action, such as focusing its input. Prefer a prop callback or a normal DOM ref when possible. Use `useImperativeHandle` only when a child must expose a small, deliberate set of actions instead of its full DOM implementation.

React 19 lets a function component receive `ref` as a prop. Older React versions use `forwardRef` to pass it through. Check the version used by the app before choosing the API.

### 5.4 Place UI elsewhere with a portal

A portal puts an element in a different place in the browser DOM while keeping it in the same React tree. Portals are often used for dialogs and menus that must escape a parent's clipping or stacking rules.

```jsx
import { createPortal } from "react-dom";

function DialogContent({ children }) {
  return createPortal(
    <div className="dialog-layer">{children}</div>,
    document.body
  );
}
```

This snippet runs in the browser, where `document.body` exists. A portal does not make a dialog accessible by itself; focus, keyboard behavior, and an accessible name still need to be handled.

## 6. Tricky Points

- Do not read or write refs during render to decide the UI.
- Ref updates do not cause React to render.
- Guard a DOM ref that may still be `null`.
- Prefer state for values used to calculate JSX.
- `useLayoutEffect` is for work that must happen before the browser paints; use `useEffect` for most synchronization.

## 7. 45-Second Interview Answer

A ref is a stable object for holding a value that does not need to update the screen. I use state for visible data and refs for things like a timer ID or a DOM element I need to focus. React updates a DOM ref after the element is committed. I avoid using refs as hidden state because changing `.current` does not request a render.

## 8. Interview Questions

### 8.1 What is the difference between state and a ref?

Updating state requests a render, while changing `ref.current` does not. Use state for values shown in the UI and refs for values that do not control it.

### 8.2 When is direct DOM access appropriate?

For narrow tasks such as focusing, measuring, or integrating with a browser API that needs an element. Use React state and props for normal UI updates.

### 8.3 Why can a ref be null?

The DOM element may not be mounted yet or may have been removed. Check for the element before calling methods on it.

### 8.4 When would `useLayoutEffect` be needed?

When code must read or adjust layout before the browser paints, such as measuring an element to avoid a visible jump. It can delay painting, so ordinary synchronization should use `useEffect`.

## 9. Practice

Build a search box with a clear button and a “Focus search” button.

- Store the query in state.
- Store the input DOM element in a ref.
- Focus it from the button's event handler.
- Clear the query through state.
- Explain why changing the ref alone does not change the displayed text.

<nav aria-label="Lecture navigation">

[Previous: Hook Rules and Custom Hooks](day-10-hook-rules-and-custom-hooks.md) | [Roadmap](../react-roadmap.md) | [Next: Effects and External Systems](day-12-effects-and-synchronization.md)

</nav>
