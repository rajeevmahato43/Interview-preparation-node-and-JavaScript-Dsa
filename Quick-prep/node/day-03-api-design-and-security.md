# Day 3: Express Pipeline, Validation, Errors, Contracts, Auth, and Security

Fast recall notes for main-course lectures 13–20. Covers app factories, middleware order, routing, validation/DTOs, async errors, pagination/idempotency, auth/IDOR, and Express hardening.

## Structure, middleware, and routing

**1. App factory and layering**

Build `createApp(deps)` in `app.js` without calling `app.listen()`. Put `listen()` in `server.js` so integration tests can import `app` directly with no port collisions and inject test dependencies.

**2. Middleware pipeline (`(req, res, next)`)**

Runs strictly in registration order. Every middleware must finish (`res.json`/`res.end`), call `next()`, or pass `next(err)`. Always `return` after sending a response so later code does not run and trigger `ERR_HTTP_HEADERS_SENT`.

**3. Routing, parameters, and precedence**

- **3.1 Route order:** Specific routes (`/users/me`) must come **before** parameter routes (`/users/:id`), or `"me"` matches `:id`.
- **3.2 `router.param` and `req.query`:** Use `router.param("id", ...)` for shared validation. Remember `req.query.tag` can be a `string`, `undefined`, **or an `Array`** (`?tag=a&tag=b`—HTTP Parameter Pollution).

**Full lecture:** [Express structure](../../Node/node-lectures/day-13-express-application-structure.md) | [Middleware flow](../../Node/node-lectures/day-14-express-middleware-and-request-flow.md) | [Routing and parameters](../../Node/node-lectures/day-15-express-routing-and-route-parameters.md)

## Validation, serialization, and async errors

**1. Input limits, validation, and DTO output**

- **1.1 Body limits:** Set `express.json({ limit: "100kb" })` to block huge payload DoS.
- **1.2 Schema validation & mass assignment:** Parse `body`, `query`, and `params` with a schema validator (e.g., Zod) and pass **only validated fields** to services—never spread raw `req.body` into DB updates (prevents setting `isAdmin: true`).
- **1.3 Output DTOs:** Serialize explicit fields out so password hashes or internal flags never leak.

**2. Async handlers and centralized error middleware**

In **Express 4**, rejected promises inside `async` routes are ignored and hang requests unless caught with `try/catch` or an `asyncHandler` wrapper (`Promise.resolve(fn(req, res, next)).catch(next)`). **Express 5** catches rejected async handlers automatically.

Centralized error middleware **must take 4 arguments** `(err, req, res, next)` (`fn.length === 4`). Map operational errors (`400`, `404`, `409`, `422`) cleanly (e.g., RFC 7807 JSON), and hide stack traces in production on `500` programmer errors.

```js
// ✅ Express 4 wrapper + 4-arg error handler (never drop unused `next`)
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
app.use((err, req, res, next) => {
  const status = err.statusCode ?? 500;
  res.status(status).json({ error: status === 500 ? "Internal Error" : err.message });
});
```

**Full lecture:** [Input validation and serialization](../../Node/node-lectures/day-16-express-input-validation-and-serialization.md) | [Async Express and errors](../../Node/node-lectures/day-17-async-express-and-centralized-errors.md)

## API contracts, pagination, and idempotency

**1. Offset vs Cursor pagination**

- **Offset (`LIMIT 20 OFFSET 10000`):** Scans and throws away 10,000 rows ($O(n)$) and shifts/duplicates rows when new items arrive.
- **Cursor (`WHERE (created_at, id) < ($1, $2) LIMIT 20`):** Seeks straight to the index position ($O(\log n)$ / constant page cost) and stays stable under writes—requires a deterministic unique tie-breaker column (`id`).

**2. Status codes and idempotency**

Use accurate HTTP semantics (`201` Created, `204` No Content, `400`/`422` validation, `409` conflict). For retry-safe `POST` mutations (like charges), require an `Idempotency-Key` header backed by an atomic lock/record storing the first response (and rejecting mismatched payloads).

**Full lecture:** [API contracts, pagination, and idempotency](../../Node/node-lectures/day-18-api-contracts-pagination-and-idempotency.md)

## Authentication, authorization, and security

**1. Authentication vs Authorization, and IDOR**

- **1.1 Cookies vs JWTs:** Store session/refresh tokens in `HttpOnly`, `Secure`, `SameSite=Lax|Strict` cookies (not `localStorage`, which XSS can read). Remember stateless JWTs cannot be easily revoked before expiry without a blocklist/version check.
- **1.2 Context and RBAC/ABAC:** Store verified user info on `res.locals.user` (or `req.user`). Always check **resource ownership** (`order.userId === req.user.id`), not just login/role, to stop **IDOR** (Insecure Direct Object Reference).

**2. Express hardening and HTTP testing**

- **2.1 Headers & CORS:** Use `helmet` for security headers; configure CORS with an explicit origin allowlist (`*` + `credentials: true` is invalid/unsafe).
- **2.2 Rate limits & timing safety:** Apply rate limits behind trusted `app.set("trust proxy", ...)`; compare API secrets/HMACs with `crypto.timingSafeEqual`.
- **2.3 HTTP testing:** Test the exported `app` end-to-end with `supertest` or Node `fetch` against an ephemeral port (`server.listen(0)`).

**Full lecture:** [Auth boundaries](../../Node/node-lectures/day-19-authentication-and-authorization-boundaries.md) | [Express security and HTTP testing](../../Node/node-lectures/day-20-express-security-and-http-testing.md)

## Quick summary

- **App & Middleware:** Separate `createApp()` from `listen()`; register specific routes before `:id`; guard query arrays (`?a=1&a=2`).
- **Validation & Errors:** Cap `express.json` size, validate schemas, never pass raw `req.body` to DB; use `asyncHandler` (Express 4) + 4-arg `(err, req, res, next)`.
- **Contracts:** Prefer cursor pagination with a unique tie-breaker; guard non-idempotent `POST`s with `Idempotency-Key`.
- **Auth & Security:** Keep tokens in `HttpOnly` cookies, enforce ownership checks against IDOR, allowlist CORS origins, and use `timingSafeEqual`.

## Tricky points

1. **Middleware and routing**
   - **1.1 Missing `return` after `res.json()`:** Code keeps running and calls `next()`, throwing `ERR_HTTP_HEADERS_SENT`.
   - **1.2 3-arg error handler:** Dropping unused `next` from `(err, req, res, next)` makes `fn.length === 3`, so Express skips it as normal middleware.
   - **1.3 `req.query.sort` array crash:** Sending `?sort=asc&sort=desc` makes `req.query.sort` an array instead of a string, crashing `.toLowerCase()`.
2. **Validation and pagination**
   - **2.1 Express 4 hanging requests:** An unawaited or unwrapped `async` route error never reaches error middleware; the client hangs until timeout.
   - **2.2 Non-unique cursor column:** Cursor pagination on `created_at` alone skips rows that share the exact same timestamp—pair with `id`.
3. **Auth and security**
   - **3.1 Missing ownership check (IDOR):** Verifying JWT validity without checking `record.ownerId === req.user.id` lets any logged-in user read/delete others' data.
   - **3.2 Reflecting `req.headers.origin` blindly in CORS:** Mirroring any request `Origin` with `credentials: true` lets any malicious site steal authenticated API responses.
   - **3.3 `===` on HMAC/API keys:** Early-exit string equality leaks secret prefix length via timing differences; use `crypto.timingSafeEqual`.
