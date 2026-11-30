# Day 15: Accessibility and Semantic UI

<nav aria-label="Lecture navigation">

[Previous: Forms and Validation](day-14-forms-and-validation.md) | [Roadmap](../react-roadmap.md) | [Next: Routing and Navigation](day-16-routing-and-navigation.md)

</nav>

## 1. What is accessible UI?

Accessible UI works with different devices and assistive tools. Semantic HTML, keyboard support, and clear focus make controls easier to use.

- Choose the correct HTML element before adding ARIA.
- Give controls accessible names and visible focus.
- Make every interaction usable by keyboard.
- Announce changing status and validation feedback when needed.
- Test with a keyboard and browser accessibility tools.

## 2. Practice

Review a form and dialog. Verify labels, focus entry and return, keyboard operation, and error announcements. Replace generic clickable containers with suitable elements.

## 3. Tricky Points

- ARIA does not add keyboard behavior to a plain `div`.
- A placeholder is not a replacement for a label.
- Removing the focus outline without providing a clear alternative hides the user's position.

## 4. Summary

Semantic HTML gives assistive tools useful meaning. Accessible React components must include correct names, focus behavior, and keyboard interaction.

## 5. Start with HTML Meaning

Use the browser element that already matches the action. A `<button>` is for an action; an `<a>` is for navigation; a `<label>` names a form field.

```jsx
function Actions() {
  return (
    <nav aria-label="Account">
      <a href="/account">Account page</a>
      <button type="button" onClick={() => console.log("Saved")}>
        Save
      </button>
    </nav>
  );
}
```

✅ **Correct:** Use a real button for a click action.

❌ **Common bug:** Use `<div onClick={save}>Save</div>`. A plain `div` does not behave like a button for keyboard users unless extra behavior is added.

### 5.1 Name and describe controls

- Give each input a visible label.
- Give icon-only buttons an accessible name.
- Link error text to its field with `aria-describedby`.
- Use `aria-live` or status roles only when a changing message needs to be announced.
- Do not add ARIA when a native element already provides the needed meaning.

### 5.2 Check keyboard and focus

1. Use Tab and Shift+Tab to reach every control.
2. Use Enter or Space where the control expects it.
3. Check that focus is visible.
4. Open and close dialogs without losing the user's place.
5. After an action removes a focused element, move focus to a sensible next place.

### 5.3 Create matching IDs with `useId`

`useId` creates IDs that stay matched between a server render and browser hydration. It is useful for connecting reusable labels, descriptions, and inputs.

```jsx
import { useId } from "react";

function EmailField() {
  const id = useId();

  return (
    <>
      <label htmlFor={`${id}-email`}>Email</label>
      <input id={`${id}-email`} aria-describedby={`${id}-hint`} />
      <p id={`${id}-hint`}>We will only use this for account messages.</p>
    </>
  );
}
```

Do not use `useId` for list keys. List keys should come from the data item's stable ID.

### 5.4 Accessibility is behavior

Accessibility is not only labels or color contrast. Controls need the right keyboard behavior, focus handling, status announcements, and visible states.

## 6. Tricky Points

- A placeholder is not a lasting substitute for a label.
- `aria-label` can give an element a name, but it does not add keyboard behavior.
- Do not remove outlines unless a clear focus indicator replaces them.
- A modal must manage focus, keyboard escape behavior, and return focus when it closes.
- Test with keyboard and assistive tools; passing an automated scan alone is not proof of accessibility.

## 7. 45-Second Interview Answer

Accessible UI works for people using keyboards, screen readers, and other tools. I start with semantic HTML because buttons, links, and labels already have useful browser behavior. Then I check names, focus, keyboard support, and changing status messages. React does not make an inaccessible element accessible just because it is a component.

## 8. Interview Questions

### 8.1 Why prefer a button to a clickable `div`?

A button already supports keyboard use, focus, and button semantics. A `div` needs extra code to provide those behaviors and is easy to get wrong.

### 8.2 Is `aria-label` enough to make a control accessible?

No. It gives the control a name, but it does not make the control keyboard-operable or give it the correct behavior.

### 8.3 How do you show an input error accessibly?

Keep the error near the input, set `aria-invalid`, and connect the message with `aria-describedby`. Make sure new errors are announced when needed.

### 8.4 What should happen when a modal closes?

Focus should return to the control that opened it, unless that control no longer exists. While open, keyboard focus should stay within the modal.

## 9. Practice

Audit a search form and a dialog.

- Use only the keyboard to operate them.
- Check names, labels, focus order, and visible focus.
- Add a connected error message to one field.
- Decide where focus goes when the dialog closes.
- Explain one behavior that HTML gives you automatically.

<nav aria-label="Lecture navigation">

[Previous: Forms and Validation](day-14-forms-and-validation.md) | [Roadmap](../react-roadmap.md) | [Next: Routing and Navigation](day-16-routing-and-navigation.md)

</nav>
