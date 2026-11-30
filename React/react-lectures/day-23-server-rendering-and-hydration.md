# Day 23: Server Rendering and Hydration

<nav aria-label="Lecture navigation">

[Previous: Concurrent Rendering Concepts](day-22-concurrent-rendering-concepts.md) | [Roadmap](../react-roadmap.md) | [Next: React Frameworks and Data Loading](day-24-react-frameworks-and-data-loading.md)

</nav>

## 1. What are server rendering and hydration?

Server rendering creates HTML before the browser runs app JavaScript. Hydration connects React to that HTML, so the first screen must match.

- Server output and the first client render must describe matching UI.
- Browser-only values such as viewport size may not exist during server rendering.
- Streaming can send ready parts of a page before the rest is finished, when the server setup supports it.
- Consider time to content, interactivity, SEO needs, caching, and operational complexity.

## 2. Practice

Trace a request from server-generated HTML to hydration. Find and fix a deliberate mismatch caused by generating different initial text in server and browser environments.

## 3. Tricky Points

- Hydration expects compatible initial output; mismatches can cause warnings or extra work.
- Server rendering does not automatically secure data or remove the need for client validation.
- `window` and `document` are not available in a server runtime unless a browser-like environment is explicitly provided.

## 4. Summary

Server rendering can deliver HTML early. Hydration attaches client behavior and depends on matching output and a deliberate server/client boundary.

## 5. Trace the First Page

1. The server runs React code and creates HTML for the route.
2. The browser receives and displays that HTML.
3. The browser loads the client JavaScript.
4. `hydrateRoot` connects React to the existing HTML and enables interactions.
5. Later updates use normal client rendering and commits.

```text
server React -> HTML response -> browser displays HTML
                                  |
                                  v
                         client JavaScript loads
                                  |
                                  v
                       React hydrates the page
```

### 5.1 Hydrate matching output

```jsx
// Browser entry for HTML that was already rendered on the server.
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Missing the HTML element with id "root".');
}

hydrateRoot(rootElement, <App />);
```

Use `createRoot` for an empty client-rendered root. Use `hydrateRoot` when the HTML already contains the server-rendered React output.

### 5.2 Avoid mismatches

The first browser render must agree with the server HTML. Values that differ by environment, such as current time, random numbers, or browser-only state, can create a mismatch.

✅ **Correct:** Render the same initial value on the server and browser, then read browser-only information after the app starts.

❌ **Common bug:** Read `window.innerWidth` during the initial render. The server has no `window`, and the first browser result may differ.

### 5.3 Server Components are different

Server rendering creates HTML for a request. A React Server Component is a component that runs on the server and can keep server-only work out of the browser bundle. Frameworks provide the server/client boundary and decide how those components are delivered; this is not the same thing as static HTML generation.

### 5.4 Read a Promise with React 19 `use`

React 19's `use` API can read a Promise or Context while rendering. When the Promise is still waiting, a nearby Suspense boundary can show its fallback.

```jsx
import { Suspense, use } from "react";

function WelcomeMessage({ messagePromise }) {
  const message = use(messagePromise);
  return <p>{message}</p>;
}

function Welcome({ messagePromise }) {
  return (
    <Suspense fallback={<p>Loading message…</p>}>
      <WelcomeMessage messagePromise={messagePromise} />
    </Suspense>
  );
}
```

Pass a stable Promise from a supported server or data layer. Do not create a new Promise inside `WelcomeMessage` on every render. Unlike other Hooks, `use` can be called in a condition or loop, but it cannot be wrapped in `try`/`catch`; use an Error Boundary for rejected Promises.

## 6. Tricky Points

- `window` and `document` do not exist in a normal server runtime.
- Hydration expects the same initial output; do not hide mismatch warnings without finding the cause.
- Server rendering does not automatically make a page faster; measure time to content and time to interaction.
- Server-rendered HTML does not replace server authorization.
- Server Component support depends on the framework and its current integration.

## 7. 45-Second Interview Answer

Server rendering creates the page's HTML before sending it to the browser. The browser can show that HTML before loading the app code, then hydration attaches React behavior to it. The first client render must match the server output. Server Components are a separate feature that runs components on the server, usually through a framework that manages the boundary.

## 8. Interview Questions

### 8.1 What is hydration?

Hydration connects React to HTML already rendered on the server. React expects the first client result to match that HTML.

### 8.2 When do you use `hydrateRoot` instead of `createRoot`?

Use `hydrateRoot` when the root element already contains server-rendered React HTML. Use `createRoot` for a client-rendered empty root.

### 8.3 What causes a hydration mismatch?

The server and first client render produce different output, often because they use browser-only values, random values, or the current time.

### 8.4 Are Server Components the same as server-side rendering?

No. Server-side rendering creates HTML for the browser. Server Components run component code on the server and let a framework manage how the result and client components are sent.

## 9. Practice

Trace a server-rendered page from request to first interactive control.

- Identify which code runs on the server and in the browser.
- Find a possible mismatch from a random or browser-only value.
- Explain when the app needs `hydrateRoot`.
- Decide which data must never be sent to the browser.
- Compare first visible content with when the page becomes interactive.

<nav aria-label="Lecture navigation">

[Previous: Concurrent Rendering Concepts](day-22-concurrent-rendering-concepts.md) | [Roadmap](../react-roadmap.md) | [Next: React Frameworks and Data Loading](day-24-react-frameworks-and-data-loading.md)

</nav>
