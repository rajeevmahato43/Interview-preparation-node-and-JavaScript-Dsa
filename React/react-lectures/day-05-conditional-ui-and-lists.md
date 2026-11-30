# Day 05: Conditional UI and Lists

<nav aria-label="Lecture navigation">

[Previous: Props and UI Composition](day-04-props-and-ui-composition.md) | [Roadmap](../react-roadmap.md) | [Next: Events and State Snapshots](day-06-events-and-state-snapshots.md)

</nav>

## 1. How does React render conditions and lists?

Conditional rendering picks what the screen shows. A key helps React track each list item when data changes.

- Use a condition that clearly returns the intended UI.
- Give each sibling in a mapped list a stable key from the record's identity.
- Handle empty data as an intentional screen state.
- React uses keys to match items between renders; a key is not passed to the child as a normal prop.

```jsx
function TaskList({ tasks }) {
  if (tasks.length === 0) return <p>No tasks yet.</p>;

  return (
    <ul>
      {tasks.map((task) => <li key={task.id}>{task.title}</li>)}
    </ul>
  );
}
```

## 2. Practice

Render a list with empty and non-empty states. Add a filter and verify that each row keeps the correct identity when items are removed or reordered.

## 3. Tricky Points

- `{count && <Panel />}` renders `0` when `count` is zero. Compare explicitly, such as `count > 0`.
- Array indexes are unsafe keys when list order or membership can change.
- A key is required among siblings, not globally across the whole application.

## 4. Summary

Conditional UI represents different data states. Stable keys preserve the relationship between list records and rendered children.

## 5. Render Every Data State

A useful list usually has more than one screen:

1. **Loading:** The request is still in progress.
2. **Error:** The request failed, with a way to retry when possible.
3. **Empty:** The request worked, but there are no matching items.
4. **Results:** There are items to display.

Do not treat an empty list as an error. Empty is a valid result that needs its own message.

### 5.1 Keys keep rows matched

When a list changes, React uses keys to match new rows with old rows. A stable key should identify the data item, such as a database ID.

```jsx
function TaskList({ tasks, onToggle }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <button onClick={() => onToggle(task.id)}>
            {task.done ? "Done" : "Mark done"}: {task.title}
          </button>
        </li>
      ))}
    </ul>
  );
}
```

Keys are only used by React. If the child needs the ID, pass it as a separate prop.

### 5.2 Avoid unstable keys

✅ **Correct:** Use a stable key such as `task.id`.

❌ **Common bug:** Use the array index when rows can move, be inserted, or be removed. React may attach a row's old local state or input value to the wrong record.

Changing a key also tells React to treat the item as new and reset its state. This is useful only when a reset is intended.

## 6. 45-Second Interview Answer

Conditional rendering picks the UI for the current state, such as loading, empty, error, or results. Lists map data to repeated elements. I give each row a stable key from the record so React can match it after an insertion, deletion, or reorder. A key is for React; I pass the data ID separately when the child needs it.

## 7. Interview Questions

### 7.1 Why does React need keys?

Keys help React match items between two renders. Stable keys keep state and DOM behavior attached to the same data item when the list changes.

### 7.2 Why can an index key break a form?

After an item is inserted or removed, indexes can point to different records. React may reuse an input or child state for a different item.

### 7.3 Why is `0 && <List />` surprising?

JavaScript returns the left value when it is falsy. That expression returns `0`, and React displays it as text.

### 7.4 Is an empty list an error?

No. The request can succeed and return zero records. Show a helpful empty state instead of reporting a failure.

## 8. Practice

Render a list of tasks with loading, error, empty, and results states.

- Use a stable ID for each key.
- Add a filter and remove an item.
- Confirm each row keeps the right identity after filtering.
- Add a child button that receives the item ID as a normal prop.

<nav aria-label="Lecture navigation">

[Previous: Props and UI Composition](day-04-props-and-ui-composition.md) | [Roadmap](../react-roadmap.md) | [Next: Events and State Snapshots](day-06-events-and-state-snapshots.md)

</nav>
