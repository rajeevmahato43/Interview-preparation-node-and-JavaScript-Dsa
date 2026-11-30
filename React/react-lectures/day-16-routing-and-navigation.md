# Day 16: Routing and Navigation

<nav aria-label="Lecture navigation">

[Previous: Accessibility and Semantic UI](day-15-accessibility-and-semantic-ui.md) | [Roadmap](../react-roadmap.md) | [Next: Component Architecture and Data Boundaries](day-17-component-architecture-and-data-boundaries.md)

</nav>

## 1. How does routing work in React?

Routing connects a URL to a screen. React has no built-in router, so apps choose a separate library or framework.

- Use links for navigation that should work with browser history and open-in-new-tab behavior.
- Put shareable screen choices in the URL when it helps users return or share the page.
- Treat route parameters as untrusted strings and validate them.
- Design loading, missing-record, and not-found screens.

## 2. Practice

Build list, detail, and not-found routes. Use a route parameter for the selected record and test refresh, back, and forward navigation.

## 3. Tricky Points

- Imperative navigation is not a replacement for links in ordinary user navigation.
- Route params and query strings are text; parse and validate them before use.
- Client-side access control does not replace server-side authorization.

## 4. Summary

Routing connects URLs to UI. Use the chosen router's current API and keep browser history, accessible links, and server authorization in mind.

## 5. Connect URLs to Screens

A route usually has a path, a screen, and optional data from the URL. The router listens for navigation and shows the matching screen without treating each click as a new full-page app load.

```text
/products       -> product list
/products/42    -> product detail for id 42
/unknown        -> not found
```

### 5.1 A small React Router example

This example uses React Router's declarative API. Import paths and setup differ by major version, so follow the installed router's documentation.

```jsx
import { BrowserRouter, Link, Route, Routes, useParams } from "react-router";

function ProductPage() {
  const { productId } = useParams();
  return <h1>Product {productId}</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav aria-label="Products">
        <Link to="/products/42">View product 42</Link>
      </nav>
      <Routes>
        <Route path="/products/:productId" element={<ProductPage />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Routes>
    </BrowserRouter>
  );
}
```

In this example, `:productId` is a route parameter. Treat it as text until it has been checked and converted for the data source.

### 5.2 Use links for navigation

Links keep browser behaviors users expect, such as opening in a new tab and copying the destination. Use the router's link component for in-app navigation; use an ordinary anchor for external destinations.

### 5.3 Treat URL data as input

Route parameters and query strings are text from the address bar. Parse and validate them before using them as IDs, page numbers, filters, or access decisions.

✅ **Correct:** Show a not-found screen when the ID is invalid or the record does not exist.

❌ **Common bug:** Assume a route parameter is a trusted number because it appears in the URL.

### 5.4 Keep the URL in sync with navigation

Use a URL for information users may want to refresh, bookmark, or share, such as a selected product or search query. Keep temporary UI state, such as whether a tooltip is open, local to the component.

### 5.5 Nest related routes

Nested routes let child screens share a parent layout. A router's outlet component marks where the selected child screen appears; exact syntax depends on the router.

```text
/account
  ├── /account/profile
  └── /account/security
```

The account layout can show the same navigation for both child pages. Add route-level loading, error, and not-found handling where the chosen router supports it.

## 6. Tricky Points

- React does not provide routing by itself; the selected router has its own APIs and version changes.
- A production server must return the app entry for client routes, or refreshing a nested route can return a server 404.
- A client route guard only hides a screen. The server must still authorize protected data.
- Refreshing a nested client route requires the server or framework to serve the app for that path.
- Use a link for navigation and a button for an action.
- Provide loading, error, empty, and not-found states where routes load data.

## 7. 45-Second Interview Answer

Routing connects the URL to the screen the user should see. React does not include a router, so I use a routing library or framework and follow its current APIs. I use links for navigation, validate route and query values, and keep shareable state in the URL. Server-side authorization still protects data because a client route guard is not security.

## 8. Interview Questions

### 8.1 Why should navigation use a link?

A link exposes a destination and preserves browser behavior such as opening in a new tab and copying the URL. A button is for an action on the current page.

### 8.2 Is a hidden route protected?

No. Client code is visible and can be bypassed. The server must check permissions for every protected request.

### 8.3 What should happen to an invalid route ID?

Parse and validate it, then show an appropriate not-found or invalid-input state. Do not trust URL text as a valid database ID.

### 8.4 What belongs in the URL?

State that users may want to share, bookmark, refresh, or navigate back to, such as search filters or a selected record. Temporary display details can remain local.

## 9. Practice

Plan routes for a product list and product details.

- Add a route for an unknown product.
- Keep a shareable search query in the URL.
- Use links for navigation.
- Validate route IDs before requesting data.
- Explain why the server still needs authorization checks.

<nav aria-label="Lecture navigation">

[Previous: Accessibility and Semantic UI](day-15-accessibility-and-semantic-ui.md) | [Roadmap](../react-roadmap.md) | [Next: Component Architecture and Data Boundaries](day-17-component-architecture-and-data-boundaries.md)

</nav>
