# Day 13: Async Data and Request Lifecycles

<nav aria-label="Lecture navigation">

[Previous: Effects and External Systems](day-12-effects-and-synchronization.md) | [Roadmap](../react-roadmap.md) | [Next: Forms and Validation](day-14-forms-and-validation.md)

</nav>

## 1. How should async data be loaded?

Server data can take time, return no results, or fail. Show its state and ignore results from outdated requests.

- Keep request state explicit and avoid showing old data as if it belongs to a new request.
- Cancel a request when possible, or ignore its result after the user has moved on.
- Put server communication behind a clear client or framework data boundary.
- Handle errors visibly and provide a safe retry path when useful.

## 2. Practice

Load a record by route ID. Add loading, empty, success, and error UI. Change IDs quickly and verify that an older response cannot overwrite the latest result.

## 3. Tricky Points

- `fetch` does not reject for every HTTP error status; check the response status.
- An Effect can run again when inputs change, so cleanup must match the request it started.
- Client cancellation does not guarantee that the server stopped processing a request.

## 4. Summary

Treat a request as a lifecycle with explicit UI states. Protect the screen from stale results and keep network concerns outside presentational components.

## 5. Model the Request State

Use one clear state for the request instead of several booleans that can conflict.

```text
idle -> loading -> success(data)
                 -> error(message)
```

An empty result is still `success`; the data array simply has no items. The UI can then show a separate empty message.

### 5.1 Fetch with cleanup

```jsx
import { useEffect, useState } from "react";

function UserDetails({ userId }) {
  const [result, setResult] = useState({ userId, status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadUser() {
      setResult({ userId, status: "loading" });

      try {
        const response = await fetch(`/api/users/${userId}`, {
          signal: controller.signal
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const user = await response.json();
        if (active) setResult({ userId, status: "success", user });
      } catch (error) {
        if (active && error.name !== "AbortError") {
          setResult({ userId, status: "error", message: error.message });
        }
      }
    }

    loadUser();
    return () => {
      active = false;
      controller.abort();
    };
  }, [userId]);

  if (result.userId !== userId || result.status === "loading") {
    return <p>Loading user…</p>;
  }
  if (result.status === "error") return <p role="alert">{result.message}</p>;
  return <h2>{result.user.name}</h2>;
}
```

This example shows the request boundary. A real app should also validate response data and use a project-wide API client when that improves consistency.

### 5.2 Handle races

Suppose the user selects ID `1`, then quickly selects ID `2`. If request `1` finishes last, it must not replace the screen for ID `2`. Cleanup aborts the old request when possible; the `active` flag also prevents the old result from being used.

❌ **Common bug:** Start a request every render and never clean it up. This can create repeated requests and stale UI.

## 6. Tricky Points

- `fetch` rejects on network failure, but not simply because the server returned a 404 or 500. Check `response.ok`.
- Aborting the browser request does not prove that the server stopped its work.
- Validate the JSON shape; a successful HTTP response can still contain invalid data.
- For larger apps, a router loader or a data-fetching library may handle caching and request deduplication better than a manual Effect.

## 7. 45-Second Interview Answer

Server data has a lifecycle: it can be loading, successful, empty, or failed. I model those states explicitly and check the HTTP response before using its body. If the selected ID changes, I cancel or ignore the old request so stale data cannot replace the current screen. For repeated data needs, I consider a framework loader or query library instead of copying fetch logic everywhere.

## 8. Interview Questions

### 8.1 Why check `response.ok`?

`fetch` normally resolves when it receives an HTTP response, including many error status codes. The app must check the status and turn an unsuccessful response into an error state.

### 8.2 What is a stale response?

It is a result from an earlier request that finishes after newer input has been selected. Showing it can put the wrong record on the screen.

### 8.3 Does aborting a request cancel server work?

Not necessarily. It signals the browser request to stop waiting or reading, but the server may already be processing the operation.

### 8.4 When should data loading move out of an Effect?

When the router or framework already provides route loading, or when the app needs shared caching, deduplication, retries, and invalidation. Use one clear owner for each request.

## 9. Practice

Build a user search that requests results after the query changes.

- Show loading, empty, results, and error states.
- Check the HTTP status.
- Ignore or cancel results for an older query.
- Add a retry action.
- Explain how the request state changes from start to finish.

<nav aria-label="Lecture navigation">

[Previous: Effects and External Systems](day-12-effects-and-synchronization.md) | [Roadmap](../react-roadmap.md) | [Next: Forms and Validation](day-14-forms-and-validation.md)

</nav>
