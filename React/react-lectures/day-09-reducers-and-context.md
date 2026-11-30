# Day 09: Reducers and Context

<nav aria-label="Lecture navigation">

[Previous: State Ownership and Lifting](day-08-state-ownership-and-lifting.md) | [Roadmap](../react-roadmap.md) | [Next: Hook Rules and Custom Hooks](day-10-hook-rules-and-custom-hooks.md)

</nav>

## 1. When should you use reducers and context?

A reducer takes current state and an action, then returns new state. Context shares a value across a component tree without passing it at each step.

- Keep reducers free of outside changes, and make each action describe what happened.
- Use context for values many components need, such as locale or a stable service interface.
- Context does not replace deciding who owns the data, and it does not make updates cost-free.

## 2. Practice

Model a task list with actions to add, complete, and remove items. Add context only if several distant components truly need access.

## 3. Tricky Points

- Mutating reducer state and returning the same reference breaks the immutable update model.
- A reducer is useful when transitions are related or complex, not just because an app has state.
- Context consumers update when the provider value changes; avoid creating unnecessary changing provider values.

## 4. Summary

Reducers organize state transitions. Context carries values across a subtree. Use both when they solve a real complexity problem.

## 5. Move Complex Updates into a Reducer

Use a reducer when several actions update related state. Each action says what happened; the reducer decides the next state in one place.

```jsx
import { useReducer } from "react";

function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, { id: action.id, title: action.title, done: false }];
    case "toggled":
      return tasks.map((task) =>
        task.id === action.id ? { ...task, done: !task.done } : task
      );
    case "removed":
      return tasks.filter((task) => task.id !== action.id);
    default:
      throw new Error(`Unknown task action: ${action.type}`);
  }
}

function TaskList() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

  function addExampleTask() {
    dispatch({
      type: "added",
      id: crypto.randomUUID(),
      title: "Read the roadmap"
    });
  }

  return (
    <>
      <button onClick={addExampleTask}>Add task</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <button onClick={() => dispatch({ type: "toggled", id: task.id })}>
              {task.done ? "Done" : "Open"}: {task.title}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
```

The reducer is a plain function. It must not make requests, read the clock, or mutate the current state; those actions make the same input produce different results.

### 5.1 Add context only for reach

Context makes a value available to components deeper in a tree without passing it through every layer. It does not replace state; a provider can pass state and a dispatch function to a subtree.

```text
TaskProvider
   | state and dispatch
   +-- TaskToolbar
   +-- TaskList
       +-- TaskRow
```

Use props when only a few nearby components need the value. Use context when many distant components need the same value.

```jsx
import { createContext, useContext, useMemo, useReducer } from "react";

const TaskContext = createContext(null);

function contextTaskReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, action.task];
    default:
      throw new Error(`Unknown task action: ${action.type}`);
  }
}

function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(contextTaskReducer, []);
  const value = useMemo(() => ({ tasks, dispatch }), [tasks]);

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

function useTasks() {
  const context = useContext(TaskContext);
  if (context === null) {
    throw new Error("useTasks must be used inside TaskProvider.");
  }
  return context;
}
```

Keep the provider close to the components that need these tasks. The memoized value avoids changing the context object when the task list has not changed.

### 5.2 Connect to an external store

If a library or browser store owns data outside React, `useSyncExternalStore` lets a component subscribe to it safely.

```jsx
import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getSnapshot() {
  return navigator.onLine;
}

function OnlineStatus() {
  const online = useSyncExternalStore(subscribe, getSnapshot, () => true);
  return <p>{online ? "Online" : "Offline"}</p>;
}
```

The third function provides a server snapshot for rendering. Use this Hook for an actual external store, not as a replacement for ordinary component state.

### 5.3 Choose the smallest state tool

| Need | First tool to consider |
| --- | --- |
| One component owns a simple value | `useState` |
| Several related actions update one state shape | `useReducer` |
| Distant descendants need a shared value | Context |
| Large cross-app state with special needs | Evaluate a state library and its costs |

This is a starting point, not a rule that requires a new tool for every app.

## 6. Tricky Points

- A reducer must return a new object or array when state changes.
- Keep generated IDs and other outside work out of the reducer; create them before dispatch.
- Context can cause many consumers to render when its value changes.
- Unknown actions should fail clearly during development instead of silently returning misleading state.

## 7. 45-Second Interview Answer

I use a reducer when several related actions change one state shape. Each action describes what happened, and the reducer returns the next state without side effects. Context solves a different problem: it lets distant descendants read a shared value without passing props through every layer. I choose local state first and add a reducer or context only when the data flow becomes harder to follow.

## 8. Interview Questions

### 8.1 What does a reducer receive and return?

It receives the current state and an action. It returns the next state and should not change outside data.

### 8.2 When is `useReducer` clearer than `useState`?

When multiple related actions update the same state or when the update rules are easier to read in one function.

### 8.3 Does context store state?

Context carries a value through a component tree. That value may be state, but context itself does not decide how the value changes.

### 8.4 What is a cost of context?

Consumers can render again when the provider value changes. Keep provider values focused and avoid putting unrelated, fast-changing data into one broad context.

## 9. Practice

Implement a shopping cart with add, quantity change, and remove actions.

- Use `useReducer` for related cart updates.
- Keep the reducer pure.
- Put ID creation outside the reducer.
- Add context only if distant components need the cart.
- Explain what should happen for an unknown action.

<nav aria-label="Lecture navigation">

[Previous: State Ownership and Lifting](day-08-state-ownership-and-lifting.md) | [Roadmap](../react-roadmap.md) | [Next: Hook Rules and Custom Hooks](day-10-hook-rules-and-custom-hooks.md)

</nav>
