# Day 6: Architecture, Resilience, Caching, Queues, Ops, and Security

Fast recall notes for main-course lectures 33–38. Covers layered architecture, deadlines/jitter/idempotency, caching/rate limiting, background queues/DLQ, observability, and Node backend security review.

## Layered architecture and resilience

**1. Controller $\to$ Service $\to$ Repository**

- **Controller (transport):** Parses HTTP, validates schema, calls service, maps domain results/errors to HTTP responses.
- **Service (business rules):** Owns domain invariants and transaction flow; receives dependencies via **Dependency Injection (DI)** and has zero Express/SQL imports.
- **Repository (persistence):** Runs DB queries and translates rows/documents into domain objects.

**2. Deadlines, retries with jitter, and idempotency**

- **2.1 End-to-end deadlines:** Pass `AbortSignal.timeout(ms)` (or remaining request budget) to every outbound HTTP/DB call so slow dependencies cannot exhaust sockets.
- **2.2 Exponential backoff + full jitter:** Retry **only** transient failures (`503`, timeouts) on **idempotent** operations (or with an `Idempotency-Key`), using `Math.random() * min(cap, base * 2 ** attempt)` plus a retry budget to prevent thundering herds.

```js
// ✅ Full jitter prevents synchronized retry storms
const delayMs = Math.random() * Math.min(5000, 100 * 2 ** attempt);
```

**Full lecture:** [Layered backend architecture](../../Node/node-lectures/day-33-layered-backend-architecture.md) | [Deadlines, retries, and idempotency](../../Node/node-lectures/day-34-deadlines-retries-and-idempotency.md)

## Caching, rate limiting, and background queues

**1. Caching patterns and stampede defense**

- **1.1 Cache-aside vs Write-through:** Cache-aside reads Redis first, queries DB on miss, and sets TTL; write-through writes cache and DB together (adds write latency).
- **1.2 Cache stampede (dogpiling):** When a hot key expires, hundreds of requests miss at once and hit the DB. Stop it with a short **single-flight / distributed mutex lock**, stale-while-revalidate, or probabilistic early refresh.
- **1.3 In-memory vs Redis:** Process-local caches are fast but go stale across replicas and bound RAM; Redis shares state across instances.

**2. Rate limiting algorithms**

- **Token bucket:** Allows short bursts up to bucket capacity while refilling at a steady rate.
- **Leaky bucket:** Smooths outbound rate strictly.
- **Sliding window (Redis `ZSET` / counters):** Prevents double-burst spikes at fixed-minute boundaries. Return `429` with `Retry-After` and `RateLimit-*` headers.

**3. Queues and background workers**

Offload slow work (emails, webhooks, reports) to durable queues (BullMQ/RabbitMQ). Distributed queues guarantee **at-least-once delivery** (exactly-once is impossible end-to-end without idempotency), so workers **must be idempotent** (`jobId` deduplication / DB uniqueness). Route repeated failures (poison pills) to a **Dead-Letter Queue (DLQ)** after max attempts, and drain active jobs on `SIGTERM`.

**Full lecture:** [Caching and rate limiting](../../Node/node-lectures/day-35-caching-and-rate-limiting.md) | [Queues and background work](../../Node/node-lectures/day-36-queues-and-background-work.md)

## Observability and Node security review

**1. Three pillars and health probes**

- **Logs:** Structured JSON (Pino) with `requestId`/`traceId` correlation—never synchronous `console.log` in hot paths.
- **Metrics:** RED (Rate, Errors, Duration `p50`/`p95`/`p99`) + USE (CPU, memory, pool saturation) + `monitorEventLoopDelay`.
- **Traces:** OpenTelemetry spans tracking latency across HTTP, DB, and queue boundaries.
- **Probes:** **Liveness** checks if the event loop/process is alive (`200 OK`); **Readiness** checks essential DB/Redis dependencies before receiving traffic (never gate readiness on external third-party APIs).

**2. Node backend security checklist (OWASP)**

- **SSRF:** Validate user-provided URLs—resolve DNS and block private/loopback/metadata IPs (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`), disable open redirects.
- **Command injection:** Never call `exec(\`cmd ${userInput}\`)`; use `execFile`/`spawn` with argument arrays and `shell: false`.
- **Prototype pollution & ReDoS:** Filter `__proto__`/`constructor`/`prototype`; cap input length and avoid nested regex quantifiers.
- **Secrets & supply chain:** Store secrets outside code/logs, run `npm audit` + lockfiles, and harden cookies (`HttpOnly`, `Secure`, `SameSite`).

**Full lecture:** [Observability and operations](../../Node/node-lectures/day-37-observability-and-production-operations.md) | [Security review](../../Node/node-lectures/day-38-security-review-of-a-node-backend.md)

## Quick summary

- **Clean & Resilient:** Keep Express/SQL out of services; propagate `AbortSignal` timeouts; retry idempotent calls only with full jitter.
- **Cache & Queues:** Prevent stampedes with locks; pick sliding window or token bucket for rate limits; make queue consumers idempotent and use DLQs.
- **Ops & Security:** Separate liveness vs readiness probes, log structured JSON with correlation IDs, block SSRF/command injection/prototype pollution.

## Tricky points

1. **Resilience and caching**
   - **1.1 Retrying non-idempotent POSTs:** Retrying a timed-out `POST /pay` without an `Idempotency-Key` double-charges users when the first request actually succeeded.
   - **1.2 Cache failure taking down DB:** If Redis goes down and every request falls back to an unthrottled DB simultaneously, the DB collapses next—bound fallback concurrency or fail fast.
2. **Queues and probes**
   - **2.1 Poison-pill job loop:** A malformed message that crashes or fails immediately without a max-retry cap + DLQ blocks workers forever.
   - **2.2 Third-party check in `/healthz/readiness`:** Checking Stripe/SendGrid inside readiness causes Kubernetes to pull all your pods out of rotation when an external vendor blips.
3. **Security**
   - **3.1 DNS rebinding SSRF bypass:** Checking a hostname string before `fetch()` fails if DNS resolves to `169.254.169.254` or redirects to `127.0.0.1`—validate the resolved IP at socket/agent connect time.
   - **3.2 `child_process.exec` injection:** Passing user filenames into `exec()` invokes a shell where `; rm -rf` executes; use `execFile` with an array of args.
