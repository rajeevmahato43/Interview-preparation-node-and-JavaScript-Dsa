# Day 25: Security and Trust Boundaries

<nav aria-label="Lecture navigation">

[Previous: React Frameworks and Data Loading](day-24-react-frameworks-and-data-loading.md) | [Roadmap](../react-roadmap.md) | [Next: TypeScript with React](day-26-typescript-with-react.md)

</nav>

## 1. What are React security boundaries?

React displays ordinary text safely by default. The browser app is public, so the server must protect secrets and check access.

- Avoid inserting raw HTML unless it has been cleaned for the exact place it will appear.
- Validate and authorize every sensitive operation on the server.
- Do not place private credentials in client-side environment variables or bundles.
- Validate URLs and avoid unsafe navigation targets.
- Show user-safe messages while keeping sensitive diagnostics out of the UI.

## 2. Practice

Review a profile page that displays user-generated text and submits an admin action. Identify rendering, URL, authorization, and secret-management boundaries.

## 3. Tricky Points

- Client-side route guards only affect the interface; they do not authorize an API request.
- HTML sanitization must match the output context and threat model.
- A variable name like `SECRET_KEY` does not make a bundled value secret.

## 4. Summary

React's default text rendering helps, but security depends on safe output contexts and server enforcement. Treat client data and code as public.

## 5. Protect Each Boundary

The browser is controlled by the user. Treat values from forms, URLs, storage, and API responses as untrusted until the right system checks them.

### 5.1 Text and HTML

React escapes text rendered as a child:

```jsx
function Comment({ text }) {
  return <p>{text}</p>;
}
```

The text is displayed as text instead of being treated as HTML. `dangerouslySetInnerHTML` bypasses this protection and can create a cross-site scripting flaw if unsafe content is inserted.

Use a maintained sanitizer when rich HTML is a product requirement. Sanitization must match the exact output context.

### 5.2 URLs and navigation

Check user-controlled URL values before using them as navigation targets. An unsafe URL scheme can make a link run script-like behavior instead of opening a normal page.

✅ **Correct:** Allow only expected URL formats or known destinations.

❌ **Common bug:** Place an untrusted string directly in a link target without validation.

### 5.3 Secrets and authorization

- Never put server secrets in browser code or public build variables.
- Do not trust a hidden button or client route guard as authorization.
- Check identity and permissions on every protected server request.
- Store tokens with a deliberate threat model; browser storage can be read by injected script.
- Avoid printing credentials or sensitive personal data in client error messages.

## 6. Tricky Points

- Escaping text does not make every HTML attribute, URL, or CSS context safe.
- A TypeScript type does not validate untrusted server data at runtime.
- The client may improve user experience, but the server enforces rules.
- Use a Content Security Policy as an added layer, not a replacement for safe output handling.
- Do not pass server-only values through props that are serialized to the browser.

## 7. 45-Second Interview Answer

React escapes ordinary text children, which helps prevent HTML injection in that context. Security still depends on where data is used. I avoid raw HTML unless it is safely cleaned, validate user-controlled URLs, and treat browser code as public. The server must validate input and enforce authorization because users can change client code and requests.

## 8. Interview Questions

### 8.1 Does React prevent XSS?

React escapes normal text children, but it does not make every output context safe. Raw HTML, unsafe URLs, and other injection points still need careful handling.

### 8.2 Why is a client route guard not authorization?

The user can change browser code or call the API directly. The server must check permissions for every protected operation.

### 8.3 Can a secret be stored in a frontend environment variable?

No. Values included in the browser build can be inspected. Keep secrets on the server and expose only safe configuration to the client.

### 8.4 What does sanitizing HTML mean?

It means removing or rewriting unsafe markup before using it as HTML. Use a maintained sanitizer for the exact output context and still minimize raw HTML use.

## 9. Practice

Review a profile feature that displays a rich biography and links to user-provided websites.

- Identify each untrusted input.
- Decide which values are shown as text and which become links or HTML.
- Define server validation and authorization checks.
- Find any secret that could enter the browser bundle.
- Explain what React escapes and what it does not guarantee.

<nav aria-label="Lecture navigation">

[Previous: React Frameworks and Data Loading](day-24-react-frameworks-and-data-loading.md) | [Roadmap](../react-roadmap.md) | [Next: TypeScript with React](day-26-typescript-with-react.md)

</nav>
