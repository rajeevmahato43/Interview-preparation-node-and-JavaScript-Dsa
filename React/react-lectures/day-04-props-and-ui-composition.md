# Day 04: Props and UI Composition

<nav aria-label="Lecture navigation">

[Previous: Components and Composition](day-03-components-and-composition.md) | [Roadmap](../react-roadmap.md) | [Next: Conditional UI and Lists](day-05-conditional-ui-and-lists.md)

</nav>

## 1. What are props?

Props are values a parent gives a child. The child reads them and asks for changes through a callback.

```jsx
function Notice({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

- Use props for values and event callbacks.
- Use `children` when a component wraps caller-provided content.
- Prefer a small, clear interface over many flags that change a component's behavior.
- Data normally flows from parent to child. A callback lets the child ask the parent to update it.

## 2. Practice

Create a reusable notice component with a title and body. Render it twice with different content. Add a button callback owned by the parent.

## 3. Tricky Points

- Do not assign to a prop or mutate an object received through props.
- `children` is a prop, not special DOM behavior.
- Reuse does not require making every visual difference configurable.

## 4. Summary

Props define component inputs. Composition and callbacks keep data ownership clear without giving a child permission to mutate its parent's data.

## 5. Trace a Parent and Child

```text
Parent owns user
   | user prop
   v
Child displays user.name
   |
   | onRename callback
   v
Parent decides how to update the user
```

The child reports what the user did. The parent decides how that action changes its data.

### 5.1 Pass a callback

```jsx
function RenameButton({ onRename }) {
  return <button onClick={onRename}>Rename</button>;
}

function UserCard({ user }) {
  function handleRename() {
    console.log(`Open rename form for ${user.name}`);
  }

  return (
    <article>
      <p>{user.name}</p>
      <RenameButton onRename={handleRename} />
    </article>
  );
}
```

The child does not need to know how renaming works. It only calls the function it received.

### 5.2 Use children for layout

```jsx
function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="card__body">{children}</div>
    </section>
  );
}

function AccountPage() {
  return <Card title="Account"><p>Plan: Standard</p></Card>;
}
```

An optional prop can have a default value in the parameter list:

```jsx
function Badge({ label = "New" }) {
  return <span className="badge">{label}</span>;
}
```

The default is used when `label` is `undefined`, not when it is an empty string or `null`.

### 5.3 Keep props safe and clear

✅ **Correct:** Pass only the values and callbacks the child needs.

❌ **Common bug:** Spread an entire data record onto a native element: `<div {...user} />`. Private fields or unsupported attributes can leak into the DOM. Pick the fields you want to display.

Props are read-only. If a child needs a change, call a callback; do not mutate `props.user.name`.

## 6. 45-Second Interview Answer

Props are values a parent gives a child component. They make the child's data needs clear and keep information flowing down the tree. Props are read-only, so a child asks for changes through a callback supplied by the parent. I use `children` when a wrapper controls layout but the caller should control the content inside.

## 7. Interview Questions

### 7.1 Why should a child not mutate a prop?

The parent owns that value and may share it with other components. A hidden mutation makes it hard to know what changed the data and can leave parts of the screen out of sync.

### 7.2 How does a child ask its parent to change data?

The parent passes a callback prop. The child calls it after an action, and the parent updates the state it owns.

### 7.3 When is `children` a good fit?

Use it when a component owns a frame or layout but callers choose the inner content. A card, panel, or dialog shell can use this pattern.

### 7.4 What can go wrong when spreading props onto a DOM element?

Values meant for application logic may become DOM attributes. Select the attributes the element needs instead of forwarding an entire object without checking it.

## 8. Practice

Build a user card with a name, role, and rename action.

- Keep the user data in the parent.
- Pass display values and an `onRename` callback.
- Let the parent decide what renaming does.
- Wrap the card body in a component that accepts `children`.
- Explain the data flow from parent to child and back through the callback.

<nav aria-label="Lecture navigation">

[Previous: Components and Composition](day-03-components-and-composition.md) | [Roadmap](../react-roadmap.md) | [Next: Conditional UI and Lists](day-05-conditional-ui-and-lists.md)

</nav>
