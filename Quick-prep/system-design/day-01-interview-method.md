# Day 1: Scope, Estimation, Latency, Networking, and Diagrams

Fast recall notes for main-course lectures 1–7. Covers scoping and the 4-step interview flow, quality targets, estimation math, tail latency, network lifecycle, and architecture diagrams.

## Foundations, method, and quality goals

**1. Scope: Functional vs non-functional requirements**

- **Functional:** What the system does (create short link, redirect, send message).
- **Non-functional (quality attributes):** How well it runs—latency (`p99 < 50ms`), throughput (QPS), availability (`99.99%`), durability, consistency, privacy/security, budget, and compliance.

**2. The 4-step design flow (45 minutes)**

1. **Clarify & scope (5–7 min):** Confirm actors, core features, exclusions, read/write ratio, and scale assumptions.
2. **APIs & data + high-level design (10–12 min):** Define contracts, data ownership, and main blocks.
3. **Deep dives (15–18 min):** Solve the main bottlenecks (storage, sharding, cache, queues, consistency).
4. **Failures & trade-offs (5–7 min):** Trace timeouts, SPOFs, monitoring, and alternatives.

**3. Architecture diagrams and boundaries**

Show layers clearly (Client $\to$ DNS/CDN $\to$ LB/API Gateway $\to$ Stateless App $\to$ Cache/Queue/DB). Mark **sync vs async** edges, **data ownership**, and **trust boundaries** (where untrusted public traffic enters).

**Full lectures:** [System design foundations](../../SystemDesign/system-design-lectures/day-01-system-design-foundations.md) | [Design interview method](../../SystemDesign/system-design-lectures/day-02-design-interview-method.md) | [Requirements and quality](../../SystemDesign/system-design-lectures/day-03-requirements-and-quality-attributes.md) | [Diagrams and communication](../../SystemDesign/system-design-lectures/day-07-diagrams-and-architecture-communication.md)

## Estimation, latency, and networking

**1. Back-of-the-envelope math**

Use $1\text{ day} \approx 86{,}400\text{ s} \approx 10^5\text{ s}$ for quick estimates:
- **Avg QPS** $= \text{Daily requests} / 86{,}400$; **Peak QPS** $= \text{Avg QPS} \times (2\text{–}5\times)$.
- **Storage** $= \text{Daily writes} \times \text{Payload size} \times 365 \times \text{Years}$ (plus replication & indexes).
- **Bandwidth** $= \text{QPS} \times \text{Average payload size}$.
- Always check **headroom** and note which assumption drives the design most.

**2. Latency, throughput, queueing, and percentiles**

- **Latency vs throughput:** Latency is time for one request; throughput is requests handled per second.
- **Tail latency (`p95`, `p99`):** Averages hide slow outliers. In parallel **fan-out** across 50 services, if each is fast 99% of the time, the chance all 50 are fast is only $0.99^{50} \approx 60.5\%$—tail latency amplifies!
- **Saturation & Little's Law:** Above ~70–80% utilization, queue wait time shoots up sharply. Concurrency $L = \lambda \times W$ (Arrival rate $\times$ Avg response time, e.g., $10{,}000\text{ QPS} \times 0.2\text{ s} = 2{,}000$ open requests).

**3. Networking and request lifecycle**

- **DNS & Anycast:** Resolves domain to nearest edge IP.
- **TCP + TLS 1.3:** Connection setup + encryption handshake (1 RTT in TLS 1.3 vs 2 in TLS 1.2)—reuse connections via pooling/keep-alive.
- **HTTP/1.1 vs HTTP/2 vs HTTP/3:** HTTP/1.1 blocks per connection; HTTP/2 multiplexes streams on one TCP socket; HTTP/3 uses QUIC (UDP) to avoid TCP head-of-line packet stalls.
- **Proxies, timeouts, partial failure:** A client timeout only means *you stopped waiting*—the remote server may still have executed the write.

**Full lectures:** [Capacity estimation](../../SystemDesign/system-design-lectures/day-04-capacity-estimation.md) | [Latency, throughput, and queues](../../SystemDesign/system-design-lectures/day-05-latency-throughput-and-queues.md) | [Networking and request lifecycle](../../SystemDesign/system-design-lectures/day-06-networking-and-request-lifecycle.md)

## Quick summary

- **Method:** Clarify scope and scale numbers first; draw clean sync/async boundaries before picking tools.
- **Math:** $1\text{ day} \approx 10^5\text{ s}$; size for $2\text{–}5\times$ peak; compute in-flight connections with $L = \lambda \times W$.
- **Latency & Network:** Track `p99` (especially on fan-out); reuse TLS/TCP sockets; treat timeouts as uncertain outcomes, not guaranteed rollbacks.

## Tricky points

1. **Method and estimation**
   - **1.1 Picking tools before numbers:** Jumping straight to Kafka or Cassandra before confirming QPS or data size signals guesswork.
   - **1.2 Ignoring peak and index overhead:** Raw row size is not disk size—account for $2\text{–}5\times$ peak traffic, B-tree indexes (+20–50%), WAL, and $3\times$ replicas.
2. **Latency and networking**
   - **2.1 Averages hiding broken `p99`:** A 15ms average can still hide a 4-second `p99` caused by GC pauses, queue buildup, or fan-out calls.
   - **2.2 Ambiguous timeout failure:** A timeout does not prove the downstream write failed—retrying without idempotency causes duplicate side effects.
