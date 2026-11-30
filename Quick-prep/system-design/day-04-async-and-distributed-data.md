# Day 4: Multi-Region, Reliability, Idempotency, Locks, and Sagas

Fast recall notes for main-course lectures 21–26. Covers multi-region trade-offs, timeouts/retries/jitter, idempotency and outbox, distributed locks and ordering, circuit breakers/bulkheads, and sagas.

## Multi-region, timeouts, and resilience

**1. Multi-region systems**

- **Active-Passive:** One region takes writes, standby replicates async. Simple consistency, but cross-region failover risks RPO > 0 data loss and standby costs.
- **Active-Active:** Nearby writes in multiple regions (low latency), but concurrent writes conflict (requires LWW clocks, CRDTs, or home-region pinning per user). Often driven by **data residency** laws (GDPR) or disaster tolerance.

**2. Timeouts, deadlines, retries, and jitter**

Set strict connect + request timeouts and pass the remaining **end-to-end deadline** down the call chain. Retry only **transient** errors on **idempotent** steps using **exponential backoff + full jitter** (`random(0, min(cap, base * 2^attempt))`) and a **retry budget** (e.g., max 10% extra traffic) to stop retry storms.

**3. Circuit breakers, bulkheads, and load shedding**

- **Circuit breaker:** **Closed** (normal) $\to$ trips **Open** when error rate spikes (fail fast without hammering sick service) $\to$ **Half-Open** probes recovery.
- **Bulkheads:** Separate thread/connection pools per dependency so one slow third-party API does not drain pools for healthy routes.
- **Load shedding & graceful degradation:** Drop low-priority requests early (HTTP `503`) under overload and return cached/simplified fallbacks (e.g., hide recommendations during checkout).

**Full lectures:** [Multi-region design](../../SystemDesign/system-design-lectures/day-21-multi-region-design.md) | [Timeouts, retries, deadlines](../../SystemDesign/system-design-lectures/day-22-timeouts-retries-and-deadlines.md) | [Resilience patterns](../../SystemDesign/system-design-lectures/day-25-resilience-patterns.md)

## Idempotency, coordination, and sagas

**1. Idempotency, deduplication, and Transactional Outbox**

Networks give **at-least-once** delivery ("exactly-once" only exists end-to-end as at-least-once + idempotent receivers). Clients send an `Idempotency-Key`; servers store key + response inside a dedup window. To avoid **dual-write** bugs between DB and Kafka, insert both business data and an `outbox` event in one DB transaction, then relay asynchronously.

**2. Ordering, leases, and fencing tokens**

Avoid global ordering—partition by entity key (e.g., `account_id`) so per-entity events stay ordered in parallel. Never trust wall-clock timestamps across servers for strict order. For distributed locks/leases, a GC pause can let a lock expire while the old worker still tries to write—issue a monotonic **fencing token** so storage rejects stale tokens (`token < maxSeen`).

```text
Client 1 gets Lock (token 41) -> GC pause -> Lock expires
Client 2 gets Lock (token 42) -> Writes with token 42 (OK)
Client 1 wakes up -> Tries write with token 41 -> Rejected (41 < 42)
```

**3. Sagas and distributed workflows**

Coordinate multi-service steps without 2PC using durable state machines:
- **Choreography:** Services react to events (decoupled, hard to trace when >3 steps).
- **Orchestration:** One coordinator runs steps and triggers **compensating actions** (e.g., refund payment) on failure, plus background **reconciliation** for stuck states.

**Full lectures:** [Idempotency and delivery](../../SystemDesign/system-design-lectures/day-23-idempotency-and-message-delivery.md) | [Ordering and coordination](../../SystemDesign/system-design-lectures/day-24-ordering-and-coordination.md) | [Sagas and workflows](../../SystemDesign/system-design-lectures/day-26-sagas-and-workflows.md)

## Quick summary

- **Multi-region & Resilience:** Only go active-active if latency/residency justifies write conflicts; pair deadlines + full-jitter retries + circuit breakers + bulkheads + load shedding.
- **Delivery & Locks:** Solve dual-write with Transactional Outbox; make consumers idempotent; protect distributed locks with monotonic fencing tokens.
- **Workflows:** Use Sagas (usually orchestrated) with retryable compensations instead of blocking 2PC.

## Tricky points

1. **Retries and resilience**
   - **1.1 Retry amplification:** 3 retries at each of 3 service layers creates $3^3 = 27\times$ load during an outage—cap retries with deadlines and retry budgets.
   - **1.2 Circuit breaker hiding permanent bugs:** A circuit breaker masking a bad config or expired cert keeps returning fallbacks while masking broken functionality—always alert on open circuits.
2. **Coordination and workflows**
   - **2.1 Distributed lock without fencing:** Redis `SET NX PX` alone cannot stop a paused client from corrupting the DB after its lease expires.
   - **2.2 Compensation is not a true DB rollback:** Sending an email or charging a card cannot be "rolled back" invisibly—compensations (sending cancellation/refund) leave audit history and must themselves be retry-safe and idempotent.
