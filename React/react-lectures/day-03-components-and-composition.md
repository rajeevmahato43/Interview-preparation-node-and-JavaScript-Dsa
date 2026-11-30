# Day 03: Components and Composition

<nav aria-label="Lecture navigation">

[Previous: JSX and JavaScript Expressions](day-02-jsx-and-expressions.md) | [Roadmap](../react-roadmap.md) | [Next: Props and UI Composition](day-04-props-and-ui-composition.md)

</nav>

## 1. What is a React component?

A component is a function that describes part of a screen. Composition combines components into a complete screen.

```jsx
function Page() {
  return (
    <main>
      <PageHeader />
      <AccountSummary />
    </main>
  );
}
```

- Component names start with a capital letter.
- Function components are the normal choice for new code. Class components still exist, and error boundaries are a common reason to encounter them.
- Define components outside other component functions. Defining one inside another creates a new component type each render and can reset its state.
- Rendering should not change external state or perform side effects.
- Split by responsibility and useful reuse; avoid tiny components with no clear purpose.

## 2. Practice

Sketch a page tree before coding. Implement a page, header, and summary component. Move one component to another file and import it.

## 3. Tricky Points

- Calling `PageHeader()` yourself is not the same as rendering `<PageHeader />`.
- Component functions should return UI, not manually manipulate DOM nodes.
- Nested component definitions can reset child state because React sees a different component type.

## 4. Summary

Components are the named building blocks of a React UI. Composition creates a tree while keeping rendering predictable.

## 5. Component Boundaries

Before splitting a page, ask:

1. Does this region have a clear name?
2. Does it own state or a user interaction?
3. Does it repeat with different data?
4. Would a separate file make its job easier to understand?

A “yes” can suggest a component, but it does not force one. Too many tiny components make it harder to follow the screen.

### 5.1 Compose with children

`children` is content placed between a component's opening and closing tags. It lets a wrapper own the frame while its caller chooses what goes inside.

```jsx
function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function AccountPage() {
  return <Panel title="Account"><p>Plan: Standard</p></Panel>;
}
```

### 5.2 Keep render pure

React can call a component again to calculate its UI. Do not write to global variables, start requests, or change the DOM in the component body.

✅ **Correct:** Return UI based on props and state.

❌ **Common bug:** Add an item to a module-level array during render. Every extra render adds another item even though the user did nothing.

### 5.3 Preserve component identity

React uses a component's type and place in the tree to decide which state to keep. Defining a component inside another component creates a new component type on each parent render and can reset child state or focus.

```jsx
import { useState } from "react";

// ✅ Keep this component outside Page.
function NameField() {
  const [name, setName] = useState("");
  return <input value={name} onChange={(event) => setName(event.target.value)} />;
}

function Page() {
  return <NameField />;
}
```

The example shows a component boundary; it is intended to run in a React project.

## 6. 45-Second Interview Answer

A component is a function that describes part of a screen. I build a page by composing smaller components and passing each one the data it needs. I keep render code free of outside changes because React can call it more than once. I choose component boundaries when they make a clear job, state owner, or repeated UI easier to understand.

## 7. Interview Questions

### 7.1 What makes a useful component boundary?

A useful boundary has a clear job, state, interaction, or repeated use. It should make the page easier to understand, not just move a few lines into another file.

### 7.2 Why should rendering be pure?

React can call a component more than once or discard a render result. Pure rendering avoids repeating outside work such as requests, logging, or global mutations.

### 7.3 What does `children` help you do?

It lets a component control a wrapper while the caller controls the inner content. This keeps layouts flexible without adding a separate prop for every possible child.

### 7.4 Why can a nested component reset its state?

Its function gets recreated when the parent renders. React can see a new component type and rebuild that part of the tree, which resets local state.

## 8. Practice

Create a page with a header, an account panel, and a list of three items.

- Draw the component tree before coding.
- Keep each component at module scope.
- Pass item data through props.
- Use a wrapper component with `children`.
- Explain which state belongs to the page and which state belongs to one item.

<nav aria-label="Lecture navigation">

[Previous: JSX and JavaScript Expressions](day-02-jsx-and-expressions.md) | [Roadmap](../react-roadmap.md) | [Next: Props and UI Composition](day-04-props-and-ui-composition.md)

</nav>
