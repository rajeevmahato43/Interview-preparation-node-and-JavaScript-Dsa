# Day 02: JSX and JavaScript Expressions

<nav aria-label="Lecture navigation">

[Previous: React's UI Model and Project Setup](day-01-react-ui-model-and-setup.md) | [Roadmap](../react-roadmap.md) | [Next: Components and Composition](day-03-components-and-composition.md)

</nav>

## 1. What is JSX?

JSX lets you write UI markup inside JavaScript. A build tool turns it into code React can use; browsers do not read JSX directly.

- Put JavaScript expressions inside `{}`.
- Use `className` for the HTML class attribute in JSX.
- Return one parent node or group siblings with a Fragment.
- Use quoted strings for text attributes and braces for JavaScript values.

```jsx
function Greeting({ name }) {
  return (
    <>
      <h1 className="title">Hello, {name}</h1>
      <p>Welcome back.</p>
    </>
  );
}
```

## 2. Keep Markup Clear

Keep JSX easy to scan, especially when it spans several lines. Make a component when a part of the screen has a clear job, not just to shorten a file.

## 3. Practice

Convert a static profile card into JSX. Include a name from a JavaScript variable, a class, and two sibling elements grouped without an extra DOM wrapper.

## 4. Tricky Points

- JSX attributes use JavaScript naming conventions in many places; `className` is not `class`.
- `{}` expects an expression, not a statement such as `if`.
- A Fragment groups elements without adding a DOM element.
- JSX is not a template string and is not interpreted by the browser as HTML source.

## 5. Summary

JSX is transformed syntax for describing UI. Braces insert expressions, and fragments group sibling output without adding a wrapper element.

## 6. Trace JSX to the Page

Use this example and name what each part does:

```jsx
function Notice({ message, isUrgent }) {
  return (
    <section className={isUrgent ? "notice notice--urgent" : "notice"}>
      <h2>Update</h2>
      <p>{message}</p>
    </section>
  );
}
```

1. `Notice` is a component function.
2. `message` and `isUrgent` are values from props.
3. The ternary expression chooses a class string.
4. `{message}` inserts a JavaScript value as text.
5. JSX describes elements; React handles the DOM update after rendering.

## 7. Correct and Incorrect Conditions

✅ **Correct:** Make the condition return a clear UI value.

```jsx
function ResultCount({ count }) {
  return <p>{count > 0 ? `${count} results` : "No results"}</p>;
}
```

❌ **Common bug:** `count && <p>Results</p>` returns `0` when count is zero, so React displays the number.

Do not put side effects inside JSX expressions. Event handlers belong on events; external synchronization belongs in an Effect.

## 8. 45-Second Interview Answer

JSX is syntax for describing UI inside JavaScript. A build tool transforms it into JavaScript that React can use; the browser does not read JSX directly. I use braces to place JavaScript expressions in the markup, and I keep the result clear and safe. JSX describes elements, while React handles rendering and updates.

## 9. Interview Questions

### 9.1 How does JSX reach the browser?

The project's build tool transforms JSX into JavaScript before the browser runs the app. The browser does not understand JSX source by itself.

### 9.2 What is the difference between `className` and `class`?

JSX uses `className` to set the element's HTML class attribute. It is an attribute name used in JSX, not a second CSS feature.

### 9.3 Why use a Fragment?

A component may need to return multiple sibling elements as one value. A Fragment groups them without adding another element to the browser DOM.

### 9.4 Why is raw HTML insertion risky?

Untrusted text can become executable markup if it is inserted as HTML. Render ordinary text normally, and use raw HTML only with content cleaned for that exact context.

## 10. Practice

Create a notification component with a title, message, and urgent style.

- Use props for its data.
- Use a ternary to choose the class.
- Use a Fragment only if the component returns sibling elements.
- Show an empty state without accidentally displaying `0`.
- Explain which expressions run while React renders the component.

<nav aria-label="Lecture navigation">

[Previous: React's UI Model and Project Setup](day-01-react-ui-model-and-setup.md) | [Roadmap](../react-roadmap.md) | [Next: Components and Composition](day-03-components-and-composition.md)

</nav>
