# Day 5: Observability, Security, Architecture, Deployment, and SLOs

Fast recall notes for main-course lectures 27–35. Covers logs/metrics/traces, STRIDE security, monoliths vs microservices, discovery/gateways, config & schema evolution, rollouts, SLO error budgets, autoscaling/cost, and disaster recovery.

## Observability, security, and service architecture

**1. Observability: Logs, metrics, and traces**

- **Metrics:** **RED** for services (Rate, Errors, Duration `p50`/`p95`/`p99`) and **USE** for hardware (Utilization, Saturation, Errors). Avoid **high-cardinality** metric labels (`user_id`, `request_id`) that blow up time-series memory.
- **Structured logs & traces:** JSON logs with `trace_id`/`span_id` (OpenTelemetry `traceparent`). Use tail/head **sampling** at scale and alert on user-facing SLO burn, not noisy CPU spikes.

**2. Security and threat modeling (STRIDE)**

Protect trust boundaries using **STRIDE** (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege). Enforce **least privilege**, secrets managers, TLS in transit + encryption at rest, input/rate limits, audit logs, and **mTLS** between internal services.

**3. Monoliths vs microservices, discovery, and gateways**

- **Monolith first:** Start with a **modular monolith** (clear module and data ownership without network hops). Extract microservices only for clear scaling, isolation, or team independence—migrate gradually with the **Strangler Fig** gateway pattern.
- **Discovery & gateways:** API gateways terminate TLS, enforce auth/rate limits, and route requests. Internal calls use service discovery, sync RPC (gRPC) for immediate answers, or async events for decoupling.

**Full lectures:** [Observability](../../SystemDesign/system-design-lectures/day-27-observability-and-diagnosis.md) | [Security](../../SystemDesign/system-design-lectures/day-28-security-and-threat-modeling.md) | [Monoliths and boundaries](../../SystemDesign/system-design-lectures/day-29-monoliths-and-service-boundaries.md) | [Communication and discovery](../../SystemDesign/system-design-lectures/day-30-service-communication-and-discovery.md)

## Evolution, deployment, SLOs, scaling, and DR

**1. Configuration, feature flags, and Expand-Contract migrations**

Separate runtime config/secrets from code; use **feature flags** to decouple deploy from release and turn off broken features fast. Evolve schemas and APIs without breaking running old versions using **Expand-Contract**:
1. Add new column/field (both old and new code run).
2. Dual-write and backfill old rows.
3. Switch reads to new column.
4. Drop old column in a later release.

**2. Containers and zero-downtime rollouts**

Package immutable container images with CPU/memory limits and separate **liveness** vs **readiness** probes.
- **Rolling:** Swaps pods gradually (low cost, two versions run together).
- **Blue-Green:** Parallel full environment; instant switch & rollback ($2\times$ temporary cost).
- **Canary:** Routes 1% $\to$ 5% $\to$ 25% live traffic first to catch errors early.

**3. SLOs, error budgets, autoscaling, and disaster recovery**

- **SLI / SLO / SLA:** **SLI** is the measured metric (e.g., % fast 200 responses); **SLO** is the internal target (e.g., 99.9% = 43.2 min/month downtime); **SLA** is the external contract with penalties. **Error budget** ($100\% - \text{SLO}$) decides release speed vs reliability work using burn-rate alerts.
- **Autoscaling & cost:** Scale on real saturation signals (CPU, queue depth, request concurrency), keep warm-up headroom (pods take minutes to boot), and track dominant cost drivers (egress, DB IOPS, storage retention).
- **Disaster recovery (DR):** Maintain a dependency map, runbooks, and **regular restore drills**—an untested backup is not a recovery plan.

**Full lectures:** [Config and evolution](../../SystemDesign/system-design-lectures/day-31-configuration-and-evolution.md) | [Deployment](../../SystemDesign/system-design-lectures/day-32-deployment-and-orchestration.md) | [SLOs and error budgets](../../SystemDesign/system-design-lectures/day-33-slos-and-error-budgets.md) | [Capacity and cost](../../SystemDesign/system-design-lectures/day-34-capacity-cost-and-autoscaling.md) | [Disaster recovery](../../SystemDesign/system-design-lectures/day-35-disaster-recovery-and-readiness.md)

## Quick summary

- **Observe & Secure:** Track RED/USE metrics without high-cardinality IDs; correlate logs via `trace_id`; enforce least privilege, mTLS, and input/rate limits.
- **Evolve & Deploy:** Prefer modular monoliths first; evolve schemas via Expand-Contract; use feature flags and Canary/Rolling deploys with readiness probes.
- **Operate:** Tie alerts to SLO error-budget burn; scale with warm-up headroom; test DR restore drills regularly.

## Tricky points

1. **Observability and security**
   - **1.1 High-cardinality metric explosion:** Putting `user_id` or `url_path` with IDs into Prometheus labels creates millions of series and crashes the metrics store.
   - **1.2 Distributed rate limits on single-node memory:** Counting requests in local Node memory fails behind multiple pods—use shared Redis or gateway counters.
2. **Evolution and operations**
   - **2.1 Renaming a DB column in one deploy:** Breaks all old pods still running during a rolling deployment—always use Expand-Contract.
   - **2.2 Code rollback after destructive migration:** Rolling back app containers does not undo a dropped column or corrupted data backfill.
   - **2.3 Autoscaling vs flash spikes:** Pod spin-up + app warm-up takes 1–5 minutes, too slow for sudden 10x bursts without pre-allocated headroom or load shedding.
