# Day 17: Component Architecture and Data Boundaries

<nav aria-label="Lecture navigation">

[Previous: Routing and Navigation](day-16-routing-and-navigation.md) | [Roadmap](../react-roadmap.md) | [Next: Styling and Design Systems](day-18-styling-and-design-systems.md)

</nav>

## 1. How should a React app be organized?

Application structure shows where UI, state, and server work belong. Split code when it makes changes and tests easier.

- Group related components, tests, and feature logic.
- Keep server requests and response cleanup out of simple display components.
- Pass explicit data and callbacks across component boundaries.
- Avoid both one huge component and abstractions with no current user.

## 2. Practice

Refactor a single-file screen into route, feature, and shared UI pieces. Keep the data path from request to displayed result easy to follow.

## 3. Tricky Points

- A component is not reusable just because it has many configuration props.
- Avoid storing the same server data in several unrelated state containers.
- Keep error conversion and input validation at clear boundaries.

## 4. Summary

Good structure makes ownership and data flow visible. Extract boundaries to reduce real coupling, not to follow a folder template blindly.

## 5. Separate the Main Jobs

A screen often has three different jobs:

1. **Show UI:** Turn props and state into visible elements.
2. **Handle interaction:** Read user actions and request state changes.
3. **Talk to services:** Send requests and convert results into data the UI can use.

These jobs can live in one small component at first. Separate them when the feature grows or when the split makes testing and changes easier.

### 5.1 Keep the data path clear

```text
Route or feature owner
     | data + callbacks
     v
Screen component
     | values
     v
Reusable display component
```

Keep network details away from a small display component. It should not need to know URL formats or response codes just to show a title.

```jsx
function UserName({ user }) {
  return <h2>{user.name}</h2>;
}
```

### 5.2 Avoid two opposite problems

❌ **Too much in one place:** One component owns routing, requests, validation, form state, and every UI element. A small change becomes hard to review.

❌ **Too many layers:** A one-line component is wrapped in several files and abstractions with no reuse or test need. Reading the feature takes longer than changing it.

✅ **Better:** Split along meaningful jobs such as route, feature state, shared control, and service boundary.

### 5.3 Normalize external data

Server data can be missing fields or use a different naming shape than the UI needs. Convert and validate it at the API boundary, then pass the UI a stable shape.

## 6. Practice

Refactor a screen that fetches users and displays them.

- Keep request logic in a route or feature boundary.
- Pass the resulting records to a list component.
- Keep each row focused on display and user actions.
- Add an error state without embedding API details in every row.

## 7. Tricky Points

- “Presentational” and “container” are useful descriptions, not mandatory React component types.
- Avoid keeping the same server data in multiple state systems without a clear sync rule.
- Validate external data where it enters the app.
- A component API with many flags can be harder to reuse than two focused components.

## 8. 45-Second Interview Answer

I organize a React feature so the data path and state owner are easy to find. Route or feature code handles data loading, screen components connect state and actions, and small display components show values. I do not force every app into a folder pattern; I split code when it makes a real change easier to test or review.

## 9. Interview Questions

### 9.1 What belongs in a display component?

The UI for the data it receives and the user actions it reports. It should not need to know how the server request was made.

### 9.2 Where should API data be validated?

At the boundary where external data enters the app. Convert it into the shape the UI expects before passing it deep into components.

### 9.3 When should a component be extracted?

When it has a clear job, repeated use, its own state or behavior, or a boundary that helps testing. Avoid extracting code only to make a file shorter.

### 9.4 How do you avoid duplicate server state?

Choose one owner or cache for each server resource. Define how it refreshes and invalidates rather than copying the same result into multiple local states.

## 10. Practice

Sketch a feature folder for a searchable user directory.

- Name where route params are read.
- Name where server data is loaded and checked.
- Name which component owns search state.
- Identify one shared component and one feature-only component.
- Explain how a failed request reaches the user.

<nav aria-label="Lecture navigation">

[Previous: Routing and Navigation](day-16-routing-and-navigation.md) | [Roadmap](../react-roadmap.md) | [Next: Styling and Design Systems](day-18-styling-and-design-systems.md)

</nav>
