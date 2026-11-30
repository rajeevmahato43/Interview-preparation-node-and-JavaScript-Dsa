# Day 7: Testing, Debugging, System Design, and Senior Integration

Fast recall notes for main-course lectures 39–42. Covers the Node testing pyramid, production debugging (event loop lag, heap snapshots, pool starvation), Transactional Outbox & system design, and senior backend integration.

## Testing strategy across boundaries

**1. Testing pyramid and boundary isolation**

- **Unit tests:** Fast, zero-I/O tests for pure domain logic and services (inject stub repositories/fake clocks).
- **Integration tests:** Test Express routes + real Postgres/MongoDB/Redis (ephemeral containers or isolated schemas) via `supertest`/`fetch` to catch real SQL errors, constraints, and middleware order.
- **External HTTP mocks:** Intercept outbound calls with `nock` or `msw`—test timeouts, `500`s, and malformed payloads, not just happy paths.

**2. Deterministic parallel tests**

Avoid flakiness from parallel suites truncating shared tables: isolate each test with its own transaction rollback, unique tenant/UUID keys, or per-worker database schemas, and always restore mocks/timers in `afterEach`.

**Full lecture:** [Testing strategy across boundaries](../../Node/node-lectures/day-39-testing-strategy-across-boundaries.md)

## Performance and debugging case studies

**1. Triage: CPU blocking vs Pool/I/O stall**

| Symptom | Metric Clue | Root Cause | Fix |
| --- | --- | --- | --- |
| All routes slow, health check stalls | Event loop lag > 50ms, CPU ~100% | Sync loop, huge `JSON.parse`, ReDoS, `nextTick` loop | Profile `--cpu-prof`; move CPU to Worker Pool; stream |
| High latency, CPU < 20% | Low loop lag, rising pending promises | Exhausted DB pool, leaked `client.release()`, slow downstream without timeout | Fix `finally` release; add `AbortSignal.timeout`; tune indexes |
| RSS/Heap climbs until OOM | Heap grows across GC cycles | Unremoved listeners, unbounded cache, retained closures | Compare two `v8.writeHeapSnapshot()` dumps by **Retained Size** |

**2. Cascading timeout storms and post-mortems**

When an upstream timeout is *shorter* than downstream retries, callers retry while workers are still churning, multiplying load. Write blameless post-mortems covering timeline, root cause, detection gap, and concrete guardrails (limits, alerts, regression tests).

**Full lecture:** [Performance and debugging case studies](../../Node/node-lectures/day-40-performance-and-debugging-case-studies.md)

## Reliable backend design and senior integration

**1. Transactional Outbox (solving Dual-Write)**

Writing to Postgres and publishing to Kafka/RabbitMQ as two separate `await` calls breaks consistency if the process crashes in between. Save the order **and** an `outbox_events` row in the **same** DB transaction, then have a background worker/CDC relay publish outbox rows at-least-once.

```text
[DB TX: INSERT orders + INSERT outbox_events] -> COMMIT -> [Relay Worker] -> [Broker]
```

**2. End-to-end backend interview review checklist**

- **Clarify & bottleneck:** Confirm QPS, read/write ratio, payload size, and consistency needs; spot the first bottleneck (DB writes, pool size, or fan-out).
- **Runtime & memory:** Keep handlers non-blocking, stream big files with `pipeline()`, bound caches/queues.
- **Contracts & DB:** Validate inputs with schemas, use cursor pagination, enforce DB constraints/indexes, use `Idempotency-Key`.
- **Operations & shutdown:** Propagate deadlines (`AbortSignal`), log with correlation IDs, separate liveness/readiness, drain servers and DB pools on `SIGTERM`.

**Full lecture:** [Designing a reliable backend system](../../Node/node-lectures/day-41-designing-a-reliable-backend-system.md) | [Senior integration review](../../Node/node-lectures/day-42-senior-integration-review-and-capstone.md)

## Quick summary

- **Testing:** Test pure services in unit tests; verify real SQL, constraints, and middleware in isolated integration tests; mock external HTTP failures.
- **Debugging:** High CPU + high loop lag = main-thread block (`--cpu-prof`); low CPU + high latency = I/O or pool starvation; rising heap = compare heap snapshots by Retained Size.
- **Architecture:** Use Transactional Outbox to eliminate dual-writes; enforce backpressure, timeouts, idempotency, observability, and graceful `SIGTERM` teardown everywhere.

## Tricky points

1. **Testing**
   - **1.1 Over-mocking DB layers:** Mocking `pool.query` lets broken SQL syntax, missing indexes, and `23505`/`23503` constraint bugs pass unit tests.
   - **1.2 Cross-test pollution:** Parallel integration tests sharing one `TRUNCATE` wipe each other's rows mid-request.
2. **Debugging**
   - **2.1 Shallow vs Retained Size:** A tiny array or closure shows a small Shallow Size (bytes on itself) while locking hundreds of MB in Retained Size.
   - **2.2 Attaching listeners per request:** Adding `process.on(...)` or singleton `emitter.on(...)` inside an HTTP handler leaks the whole request closure forever.
3. **Architecture**
   - **3.1 Dual-write inconsistency:** `await db.save(); await queue.publish();` drops events on crash after `save()`, or publishes phantom events if `save()` later rolls back.
   - **3.2 Mismatched timeout budgets:** Retrying 3 times with a 5s timeout each inside a 3s API gateway timeout creates zombie backend work after the client already disconnected.
