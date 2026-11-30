# Day 19: Testing React Applications

<nav aria-label="Lecture navigation">

[Previous: Styling and Design Systems](day-18-styling-and-design-systems.md) | [Roadmap](../react-roadmap.md) | [Next: Error, Loading, and Suspense Boundaries](day-20-error-loading-and-suspense-boundaries.md)

</nav>

## 1. How do you test React applications?

A component test checks what users see and do. React does not require one testing tool, so choose one for the project.

- Test the visible result of an action, not private implementation details.
- Use accessible labels and roles to find controls.
- Wait for asynchronous UI instead of relying on timers or arbitrary delays.
- Add a few tests that check important flows across several parts of the app.

## 2. Practice

Test a form's invalid and valid submissions, including a pending state and server error. Assert what a user sees and can do.

## 3. Tricky Points

- Do not test hook internals when the user-visible contract is what matters.
- Async tests must wait for the expected state; otherwise they can pass or fail too early.
- Mocking every dependency can hide broken integration between application layers.

## 4. Summary

Test user-visible behavior with realistic interaction and accessible queries. Keep tests focused on stable contracts.

## 5. Test a User Action

Test that the user can complete a task, not that a component called a private helper. Query controls by role and accessible name, then assert the result the user sees.

```jsx
// SignupButton.jsx
export function SignupButton({ onSignup }) {
  return <button onClick={onSignup}>Sign up</button>;
}
```

```jsx
// SignupButton.test.jsx
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { SignupButton } from "./SignupButton";

test("calls the signup action when the user clicks the button", () => {
  const onSignup = vi.fn();
  render(<SignupButton onSignup={onSignup} />);

  fireEvent.click(screen.getByRole("button", { name: "Sign up" }));

  expect(onSignup).toHaveBeenCalledOnce();
});
```

This example uses Vitest and React Testing Library. A project may choose another runner; keep the test goal the same.

### 5.1 Think in test layers

- **Unit test:** Checks a small pure function or reducer.
- **Component test:** Checks one component through visible UI and actions.
- **Integration test:** Checks important pieces working together.
- **End-to-end test:** Checks a user flow in a real browser-like environment.

Use the cheapest test that gives confidence. Cover important flows at more than one level when their failure cost is high.

### 5.2 Test async behavior

Wait for the result rather than pausing for a guessed amount of time. For network behavior, use a predictable mock server or boundary instead of depending on a live API.

❌ **Common bug:** Assert the loading message immediately after starting a request and never wait for the final state. The test can pass while the feature is broken.

## 6. Tricky Points

- Accessible role queries make tests closer to real user interaction.
- Avoid checking internal state or implementation details that users cannot observe.
- Use realistic user interaction tools when keyboard, focus, or typing behavior matters.
- Avoid over-mocking: mocked dependencies can hide broken connections between app layers.
- Keep async tests deterministic; clean up timers and subscriptions.

## 7. 45-Second Interview Answer

I test React behavior through what a user can find and do. I use accessible roles and names, perform actions, and wait for the visible result. Small unit tests cover pure logic, while component and integration tests cover UI behavior and boundaries. I avoid tests tied to internal state because they break during safe refactors.

## 8. Interview Questions

### 8.1 What should a component test assert?

It should assert visible behavior after a user action, such as a message appearing or a callback being triggered. It should not depend on private component state.

### 8.2 Why use role-based queries?

They match how assistive technology finds controls and encourage accessible names. They also make tests describe the user's view.

### 8.3 How should an async test wait?

Wait for the expected UI state using the test library's async queries or helpers. Do not use an arbitrary sleep that may be too short or waste time.

### 8.4 What is the danger of too many mocks?

Mocks can make isolated tests pass even when real pieces do not work together. Keep important integration paths covered with fewer mocks.

## 9. Practice

Write a test for a form that shows a validation error, then accepts valid input.

- Find the field by its label.
- Type as a user would.
- Submit the form.
- Wait for the visible result.
- Add a failure case that keeps the entered values.

<nav aria-label="Lecture navigation">

[Previous: Styling and Design Systems](day-18-styling-and-design-systems.md) | [Roadmap](../react-roadmap.md) | [Next: Error, Loading, and Suspense Boundaries](day-20-error-loading-and-suspense-boundaries.md)

</nav>
