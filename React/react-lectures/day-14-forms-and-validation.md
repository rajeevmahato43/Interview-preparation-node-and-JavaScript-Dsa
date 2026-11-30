# Day 14: Forms and Validation

<nav aria-label="Lecture navigation">

[Previous: Async Data and Request Lifecycles](day-13-async-data-and-request-lifecycles.md) | [Roadmap](../react-roadmap.md) | [Next: Accessibility and Semantic UI](day-15-accessibility-and-semantic-ui.md)

</nav>

## 1. How do forms and validation work?

A controlled input gets its value from React state. An uncontrolled input keeps its value in the browser until the form reads it.

- Give every field a real label.
- Check input in the browser to help users, and check it again on the server for safety.
- Show field errors near their fields and provide a clear submit state.
- Do not erase user input just because a request failed.

## 2. Practice

Build a sign-up form with required fields, inline errors, pending submission, success confirmation, and server rejection handling.

## 3. Tricky Points

- A controlled input needs a stable value and a change handler.
- Browser validation improves usability but is not a security control.
- Async submit handlers need clear pending and failure behavior to prevent confusing repeated actions.

## 4. Summary

Forms combine user input, validation, and an async submission lifecycle. Keep ownership and error feedback explicit.

## 5. Controlled Form Flow

A controlled input reads its value from state. Every edit sends a new value to the state owner, so the screen and input stay in sync.

```jsx
import { useState } from "react";

function SignupForm({ onSave }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setStatus("saving");
    try {
      await onSave({ email: cleanEmail });
      setStatus("saved");
    } catch {
      setStatus("idle");
      setError("We could not save your email. Try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="signup-email">Email</label>
      <input
        id="signup-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "signup-error" : undefined}
      />
      {error && <p id="signup-error" role="alert">{error}</p>}
      <button disabled={status === "saving"}>
        {status === "saving" ? "Saving…" : "Sign up"}
      </button>
      {status === "saved" && <p>Saved.</p>}
    </form>
  );
}
```

The parent supplies `onSave`, so the form does not need to know how the server stores the data.

### 5.1 Validate in the right places

- **Browser checks:** Help users correct common mistakes quickly.
- **Server checks:** Protect the system because browser code and requests can be changed.
- **Accessible feedback:** Connect the error to the field and tell assistive tools when it appears.

Client checks improve the experience; they never replace server validation.

### 5.2 Show errors at the right time

“Touched” means the user has focused and then left a field. A form can wait until blur or submit before showing an error, so it does not warn before the user has a chance to enter a value.

```jsx
const [touched, setTouched] = useState(false);

<input
  value={email}
  onChange={(event) => setEmail(event.target.value)}
  onBlur={() => setTouched(true)}
/>
{touched && error && <p role="alert">{error}</p>}
```

This field fragment belongs inside a component that owns `email`, `touched`, and `error` state.

### 5.3 Use uncontrolled inputs when useful

For a simple form submission, browser form data can be read at submit time instead of storing every keystroke in React state. Use a controlled input when the UI must respond to each edit, such as live validation or dependent fields.

## 6. Tricky Points

- A controlled input should not switch from `undefined` to a string value. Initialize text state with `""`.
- Call `event.preventDefault()` when handling submit in the client so the browser does not reload the page.
- Disable or guard repeated submissions while a request is pending.
- Keep field errors near their fields and preserve user input when a request fails.
- Client validation is for usability; server validation is for trust.

## 7. React 19 Form Actions

React 19 adds Hooks that help manage form submissions and pending UI. Use them only when the project runs a compatible React version; traditional `onSubmit` handlers remain valid.

- `useActionState` connects a form action to returned state and a pending flag.
- `useFormStatus` lets a child submit button read the status of its parent form.
- `useOptimistic` can show an expected result while a request is still in progress.

```jsx
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

async function saveNameToServer(name) {
  const response = await fetch("/api/name", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name })
  });

  if (!response.ok) {
    throw new Error("The server could not save the name.");
  }
}

async function saveName(previousState, formData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Enter a name." };

  try {
    await saveNameToServer(name);
    return { error: "" };
  } catch {
    return { error: "We could not save your name. Try again." };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>;
}

function NameForm() {
  const [state, formAction] = useActionState(saveName, { error: "" });

  return (
    <form action={formAction}>
      <label>
        Name
        <input name="name" />
      </label>
      {state.error && <p role="alert">{state.error}</p>}
      <SubmitButton />
    </form>
  );
}
```

`saveNameToServer` represents the app's server action or API call. A browser app must use a real server boundary; a client function cannot keep secrets private.

Use optimistic UI only when the expected result is safe to show before the server confirms it. The parent must still update the confirmed value after success.

```jsx
import { startTransition, useOptimistic, useState } from "react";

function LikeButton({ confirmedCount, saveLike }) {
  const [optimisticCount, addLike] = useOptimistic(
    confirmedCount,
    (currentCount, amount) => currentCount + amount
  );
  const [error, setError] = useState("");

  function handleLike() {
    setError("");
    startTransition(async () => {
      addLike(1);
      try {
        await saveLike();
      } catch {
        setError("Like was not saved.");
      }
    });
  }

  return (
    <>
      <button onClick={handleLike}>Likes: {optimisticCount}</button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
```

While the action is pending, the button shows the expected count. When it finishes, the parent should pass the new confirmed count; if the request fails, React returns to the old confirmed count and the error explains what happened.

## 8. Tricky Points for Actions

- `useFormStatus` must be called by a component rendered inside the form it reads.
- A pending button prevents confusing repeated clicks but does not make the server operation idempotent.
- `useOptimistic` shows a temporary expected value; it does not confirm the write succeeded.
- Keep server validation and authorization even when the form uses React Actions.

## 9. 45-Second Interview Answer

A form collects values, checks them, and sends them to a server. A controlled input gets its value from React state and reports edits through an event handler. I show field errors and pending status clearly, preserve values after failure, and validate again on the server because users can bypass browser checks.

## 10. Interview Questions

### 10.1 Controlled versus uncontrolled input?

A controlled input gets its value from React state. An uncontrolled input keeps its value in the browser DOM and can be read when the form is submitted.

### 10.2 Where should validation happen?

The browser can give fast feedback, but the server must check the data again. Client code can be changed or bypassed.

### 10.3 Why use a `<label>`?

A label gives the field a name and a larger click target. It also helps assistive tools identify what the input is for.

### 10.4 How should a form handle a failed save?

Show a clear error, keep the user's entered values, and allow a retry when safe. Do not report success until the save actually completes.

## 11. Practice

Build an address form with name, email, and postal code.

- Use controlled fields where live feedback is needed.
- Connect labels to inputs.
- Show per-field and submission errors.
- Keep values after a failed request.
- Explain what the browser checks and what the server must check again.

<nav aria-label="Lecture navigation">

[Previous: Async Data and Request Lifecycles](day-13-async-data-and-request-lifecycles.md) | [Roadmap](../react-roadmap.md) | [Next: Accessibility and Semantic UI](day-15-accessibility-and-semantic-ui.md)

</nav>
