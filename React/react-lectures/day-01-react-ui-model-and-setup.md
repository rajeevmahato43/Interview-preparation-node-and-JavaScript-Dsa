# Day 01: React's UI Model and Project Setup

<nav aria-label="Lecture navigation">

Previous | [Roadmap](../react-roadmap.md) | [Next: JSX and JavaScript Expressions](day-02-jsx-and-expressions.md)

</nav>

## 1. What is React?

React describes the screen from current data. When data changes, React updates the browser page.

- React is a JavaScript library, not a language or a complete full-stack framework.
- A component describes part of the UI. The DOM is the browser's tree of page elements, which React updates during its commit work.
- Rendering means calling components to calculate UI. It is not the same as writing DOM changes.
- Keep component rendering pure: given the same inputs, it should return the same UI description.

```text
props and state
      |
      v
component render -> UI description -> React commit -> browser DOM
```

> [!NOTE]
> If a user's name changes, which part should describe the new screen: direct DOM edits scattered through handlers, or the component that renders the name?

## 2. Start a Small App

Use a setup tool currently recommended by the React documentation. The tool creates the files that start the app; it is separate from React itself.

For a small client-side learning app, Vite is one common build-tool choice:

```text
npm create vite@latest react-practice -- --template react
cd react-practice
npm install
npm run dev
```

For a production app that needs routing, server rendering, or server-side data, compare the current React framework options before choosing a client-only starter.

1. Find the browser entry point and the root DOM element.
2. Find where the app creates a React root and renders its top component.
3. Change one piece of displayed data and use the browser to inspect the result.
4. Keep framework selection and installation details in the project setup, not inside reusable UI components.

## 3. Practice

Create a page that shows a heading and a status message from component data. Trace the data from the entry component to the visible DOM. Then change the message and state what React needs to recalculate.

## 4. Tricky Points

- React rendering describes UI; it does not mean every render recreates every DOM node.
- React is not the Virtual DOM itself. The component tree and update process are broader than a single data structure.
- Do not perform network requests or mutate external values while rendering.
- Tooling commands vary. Use the current project tool's documentation rather than copying old starter commands.

## 5. Summary

- Components describe the UI from current inputs.
- React render work and browser DOM commit work are different stages.
- Browser APIs and build tools are not React APIs.

## 6. Follow One Render

The React update has three useful steps:

1. **Trigger:** The app starts or a state update requests new UI.
2. **Render:** React calls components to calculate what the screen should show. This step should not change outside data.
3. **Commit:** React updates the browser DOM where the new result differs.

The browser then paints the page. A component function running again does not mean every DOM node was replaced.

```text
button click
    |
setState(next value)
    |
React calls component -> calculates new UI
    |
React commits needed DOM changes -> browser paints
```

> [!NOTE]
> Which step should contain the work that decides whether a heading says “Signed in” or “Signed out”?

## 7. Render from State

```jsx
import { useState } from "react";

function StatusButton() {
  const [signedIn, setSignedIn] = useState(false);

  return (
    <button onClick={() => setSignedIn((current) => !current)}>
      {signedIn ? "Signed in" : "Sign in"}
    </button>
  );
}
```

The click handler requests new state. React calls the component again and commits the changed button text.

❌ **Common bug:** Change `button.textContent` directly in the click handler while React also renders that button. React and the direct edit can disagree about what the page should show.

## 8. 45-Second Interview Answer

React lets me describe the screen from current props and state. When state changes, React calls components to calculate the next UI, then commits the needed changes to the browser DOM. Rendering should stay pure because React may repeat or discard render work. React handles the UI update; the browser provides the DOM, and build tools handle JSX and bundling.

## 9. Interview Questions

### 9.1 What does React do when state changes?

The setter requests another render. React calls the component to calculate the next UI, then commits the DOM changes it needs.

### 9.2 Does every render update the real DOM?

No. Rendering calculates the next UI description. React can keep existing DOM nodes when their output has not changed.

### 9.3 Why keep rendering pure?

React may call a component again or discard a render result. Pure rendering avoids repeating outside changes such as network requests or global mutations.

### 9.4 What is React, and what is not React?

React describes UI and coordinates updates. The browser provides the DOM and browser APIs; build tools transform JSX and bundle modules.

## 10. Practice

Build a status button that switches between “Offline” and “Online.”

- Store the status in state.
- Render the current status from state.
- Do not edit the DOM directly.
- Explain the trigger, render, and commit steps after a click.
- Verify that the component still works when development checks call it more than once.

<nav aria-label="Lecture navigation">

[Roadmap](../react-roadmap.md) | [Next: JSX and JavaScript Expressions](day-02-jsx-and-expressions.md)

</nav>
