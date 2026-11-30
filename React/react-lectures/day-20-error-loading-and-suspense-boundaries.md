# Day 20: Error, Loading, and Suspense Boundaries

<nav aria-label="Lecture navigation">

[Previous: Testing React Applications](day-19-testing-react-applications.md) | [Roadmap](../react-roadmap.md) | [Next: Render Behavior and Performance](day-21-render-behavior-and-performance.md)

</nav>

## 1. How do error and Suspense boundaries work?

An error boundary shows backup UI when a child fails during rendering. Suspense shows backup UI for supported waiting content, not every request error.

- Put error boundaries around UI regions that can recover independently.
- Show request failures clearly unless the chosen framework handles them another way.
- Show a useful loading fallback without hiding the rest of the page.
- Provide retry or navigation when recovery is possible.

## 2. Practice

Design a screen with a route-level fallback and a smaller recoverable panel. Test a failed request and a rendering error separately.

## 3. Tricky Points

- Error boundaries do not catch every error source, such as arbitrary event handler errors.
- Suspense behavior depends on a component or library that integrates with it.
- A blank screen or spinner with no exit path is not a complete error strategy.

## 4. Summary

Failure and loading states are part of the feature contract. Use error boundaries for render failures and Suspense only where the data or code source supports it.

## 5. Catch Render Failures

An error boundary is a component that shows fallback UI when a child throws while rendering. It can keep one broken region from blanking the whole page.

```jsx
import { Component } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <p role="alert">This section could not be shown.</p>;
    }

    return this.props.children;
  }
}
```

Place the boundary around a region that can recover separately. A production boundary can also log error details through a safe reporting service.

### 5.1 Know what boundaries catch

Error boundaries catch errors from rendering and lifecycle work in their child tree. They do not automatically catch errors in event handlers, arbitrary timers, or every async request.

Use `try`/`catch` in an event or async function for those failures, then show an error state the user can understand.

### 5.2 Load code when needed

`lazy` can load a component's code only when React needs to show it. `Suspense` provides fallback UI while a supported child is waiting.

```jsx
import { lazy, Suspense } from "react";

const ReportsPage = lazy(() => import("./ReportsPage.jsx"));

function App() {
  return (
    <Suspense fallback={<p>Loading reports…</p>}>
      <ReportsPage />
    </Suspense>
  );
}
```

The `lazy` import must resolve to a module with a default component export. A Suspense boundary can cover a whole route or a smaller region.

## 6. Tricky Points

- Suspense is not a general error handler and does not catch every fetch started in an Effect.
- Put error boundaries where a user can still navigate or retry.
- A fallback should explain what happened and what the user can do next.
- A request failure needs explicit loading and error state unless the data framework handles it.
- Test render errors and request errors separately.

## 7. 45-Second Interview Answer

An error boundary shows fallback UI when a child fails during rendering. It helps isolate a broken part of the page, but it does not catch errors from every event or request. Suspense shows fallback UI for supported waiting work, such as a lazy-loaded component. I make loading, failure, retry, and navigation behavior explicit.

## 8. Interview Questions

### 8.1 What does an error boundary catch?

It catches rendering errors in its child tree and can show fallback UI. It does not catch errors from event handlers or every asynchronous operation.

### 8.2 What does Suspense do?

It shows fallback UI while a child using supported Suspense behavior is waiting. The child or framework must integrate with Suspense.

### 8.3 Are error boundaries and `try`/`catch` interchangeable?

No. A boundary handles render failures in a subtree. `try`/`catch` handles errors in the code path where it is written, such as an event handler or awaited request.

### 8.4 Where should a boundary go?

Around parts that can fail independently and still leave the rest of the app useful. A route or major panel is often a reasonable boundary.

## 9. Practice

Add a lazy-loaded reports page and a separate error boundary around it.

- Show a loading fallback while its code loads.
- Show a useful message if rendering fails.
- Add an explicit retry or route-away action.
- Trigger a request failure separately and handle it in the request state.
- Explain why Suspense does not catch every request error.

<nav aria-label="Lecture navigation">

[Previous: Testing React Applications](day-19-testing-react-applications.md) | [Roadmap](../react-roadmap.md) | [Next: Render Behavior and Performance](day-21-render-behavior-and-performance.md)

</nav>
