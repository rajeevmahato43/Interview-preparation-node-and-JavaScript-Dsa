# Day 24: React Frameworks and Data Loading

<nav aria-label="Lecture navigation">

[Previous: Server Rendering and Hydration](day-23-server-rendering-and-hydration.md) | [Roadmap](../react-roadmap.md) | [Next: Security and Trust Boundaries](day-25-security-and-trust-boundaries.md)

</nav>

## 1. What does a React framework provide?

React builds user interfaces. A framework can add routing, server pages, data loading, and deployment tools.

- Use a client-only setup when it fits the product and team needs.
- Use a framework when server rendering, route data, or integrated server/client behavior is valuable.
- Learn which work runs on the server and which runs in the browser before adding another data layer.
- Compare operational needs as well as developer experience.

## 2. Practice

Design one route in a client-rendered app and in a framework. Compare initial response, data ownership, caching, deployment, and testing responsibilities.

## 3. Tricky Points

- Framework APIs differ and change over time; use the current framework documentation.
- A framework does not remove the need for HTTP contracts or server-side authorization.
- Avoid fetching the same resource in both a route loader and a component Effect without a clear reason.

## 4. Summary

React is the UI foundation. Frameworks provide application-level choices and should be selected based on route, data, rendering, and operations needs.

## 5. Understand the Framework Job

A React app needs more than components: it needs URLs, data, builds, and a way to run in production. A framework connects those pieces and gives the team a set of defaults.

### 5.1 Compare the common choices

| Choice | What the app team owns | What it can provide |
| --- | --- | --- |
| Client-only React setup | Routes, data loading, and hosting decisions | A browser app that starts from a client entry |
| React framework | Framework conventions and server setup | Routing, server rendering, data loading, and deployment integration |

Neither choice is always best. Choose from product needs, team skills, hosting, and the amount of server rendering or route-level data the app needs.

### 5.2 Keep data loading close to the route

A route-level loader can fetch the data needed by a screen before or as the route is shown. This can make loading, errors, and navigation easier to coordinate than starting separate requests in many child components.

```text
URL changes
   |
router selects route
   |
route loads and checks data
   |
screen receives data and renders
```

The exact APIs depend on the chosen framework. Do not copy a loader example from one router into another without checking its current documentation.

### 5.3 Understand server and client boundaries

Code that runs on the server can access server resources, but must not expose secrets in the response. Code that runs in the browser can handle interaction, but users can inspect it and change its requests.

Keep authorization and input checks on the server. Send only the data the browser needs.

## 6. Tricky Points

- A framework adds its own routing and data APIs; React core does not supply them.
- Do not fetch the same resource in a route loader and a component Effect without a clear reason.
- Framework behavior changes by version; use the official documentation for the installed version.
- Server components and client components have different available APIs and execution environments.
- A framework does not remove the need for HTTP contracts, tests, and server-side authorization.

## 7. 45-Second Interview Answer

React is the UI layer, while a framework connects UI to routing, data loading, server rendering, and deployment. I choose a client-only setup when it meets the product's needs and a framework when route data or server rendering helps. I keep server-only data and authorization on the server and follow the chosen framework's current boundaries.

## 8. Interview Questions

### 8.1 What does a React framework add?

It can add routing, data loading, server rendering, build rules, and deployment integration. The exact features depend on the framework.

### 8.2 When might client-only React be enough?

When the app does not need server-rendered routes or framework-managed data loading and the team is comfortable owning routing and deployment choices.

### 8.3 Why use a route loader?

It keeps data loading close to the route that needs the data. The router can coordinate navigation, pending state, and errors.

### 8.4 What must stay on the server?

Secrets, authorization decisions, and trusted validation must stay server-side. Browser code is visible and requests can be changed by users.

## 9. Practice

Choose a framework approach for an app with public content and signed-in dashboards.

- State which routes need server-rendered content.
- Decide where data loads and where mutations are handled.
- Mark which code runs on the server and which runs in the browser.
- List what data must never enter the client bundle.
- Defend the choice in a short spoken explanation.

<nav aria-label="Lecture navigation">

[Previous: Server Rendering and Hydration](day-23-server-rendering-and-hydration.md) | [Roadmap](../react-roadmap.md) | [Next: Security and Trust Boundaries](day-25-security-and-trust-boundaries.md)

</nav>
