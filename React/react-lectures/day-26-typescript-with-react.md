# Day 26: TypeScript with React

<nav aria-label="Lecture navigation">

[Previous: Security and Trust Boundaries](day-25-security-and-trust-boundaries.md) | [Roadmap](../react-roadmap.md) | [Next: Production Readiness and Diagnostics](day-27-production-readiness-and-diagnostics.md)

</nav>

## 1. How does TypeScript describe React components?

TypeScript checks component data shapes while you write code. It does not check server data at runtime.

- Type required and optional props.
- Use the framework's JSX types and infer common event types where practical.
- Give loading, success, and failure clear separate shapes so the UI cannot mix them by mistake.
- Parse external data at runtime before trusting it as a TypeScript type.

## 2. Practice

Type a form and a results component. Use a union type to list the allowed request states, and check the response before treating it as trusted data.

## 3. Tricky Points

- Type assertions do not check data at runtime.
- Avoid broad `any`; it removes useful checks at the boundary.
- Do not add manual types where inference already gives a clear and correct result.

## 4. Summary

Types clarify component contracts and state shapes. Runtime validation is still needed for data coming from outside the application.

## 5. Type Component Contracts

TypeScript describes the values a component expects. Good prop types help the editor catch missing or wrongly shaped values before the app runs.

```tsx
type User = {
  id: string;
  name: string;
};

type UserCardProps = {
  user: User;
  onSelect: (userId: string) => void;
};

function UserCard({ user, onSelect }: UserCardProps) {
  return (
    <button onClick={() => onSelect(user.id)}>
      {user.name}
    </button>
  );
}
```

The event type can often be inferred from the JSX element. Add an explicit event type when it makes a function boundary clearer.

### 5.1 Model allowed UI states

A group of unrelated booleans can accidentally describe impossible screens, such as loading and error at the same time. A union can list the allowed states directly.

```tsx
type LoadState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function UserResult({ state }: { state: LoadState<User[]> }) {
  if (state.status === "loading") return <p>Loading…</p>;
  if (state.status === "error") return <p role="alert">{state.message}</p>;

  return <ul>{state.data.map((user) => <li key={user.id}>{user.name}</li>)}</ul>;
}
```

After checking the status, TypeScript knows which fields are available.

### 5.2 Types do not check network data

This is not validation:

```tsx
const user = (await response.json()) as User;
```

The assertion only tells TypeScript to trust the value. Check the incoming data at runtime before treating it as `User`.

## 6. Tricky Points

- Prefer inferred types when they are already clear.
- Use `ReactNode` for flexible renderable content only when the component accepts many kinds of children.
- Avoid `any`; it turns off checks at that point.
- Keep generic components simple enough for callers to understand.
- Types disappear when the code runs, so validate data from the server, URL, and storage.

## 7. 45-Second Interview Answer

TypeScript helps me describe component props and the valid shapes of UI state. A union type can make loading, success, and error states distinct, so the component cannot accidentally read a missing field. But TypeScript types disappear at runtime. I still validate API data before trusting it.

## 8. Interview Questions

### 8.1 Do TypeScript types validate API responses?

No. They help check code while developing, but they are removed from the running JavaScript. Data from a network response needs runtime validation.

### 8.2 Why use a union for request state?

It lists the valid states and the fields each state has. This prevents combinations such as “loading and successful data” unless the model explicitly allows them.

### 8.3 Should every prop have an explicit type?

Use explicit types at useful component and API boundaries. Let TypeScript infer simple local values when the inferred type is clear.

### 8.4 When is `ReactNode` useful?

When a prop accepts any content React can render, such as text, an element, or a group of elements. Use a narrower type when the component needs a specific element shape.

## 9. Practice

Type a search results page with loading, success, empty, and error states.

- Define the record type and component props.
- Use a union for the request state.
- Make TypeScript prevent reading `data` while loading.
- Validate the JSON before using it as a record.
- Explain what is checked during development and what is checked at runtime.

<nav aria-label="Lecture navigation">

[Previous: Security and Trust Boundaries](day-25-security-and-trust-boundaries.md) | [Roadmap](../react-roadmap.md) | [Next: Production Readiness and Diagnostics](day-27-production-readiness-and-diagnostics.md)

</nav>
