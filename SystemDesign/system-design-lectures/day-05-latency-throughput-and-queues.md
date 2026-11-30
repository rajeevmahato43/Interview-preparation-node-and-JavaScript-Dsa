# Day 05: Latency, Throughput, and Tail Behavior

<nav aria-label="Lecture navigation">

[← Previous: Day 04 - Estimation and Back-of-the-Envelope Math](day-04-capacity-estimation.md) | [Roadmap](../system-design-roadmap.md) | [Next: Day 06 - Networking and Request Lifecycle →](day-06-networking-and-request-lifecycle.md)

</nav>

---

## Core Concepts

### 1. Latency vs. Throughput

- **Latency** is how long one request takes from start to finish (measured in milliseconds).
- **Throughput** is how many requests the system finishes in one second (measured in Requests Per Second, RPS).

```javascript
// Node.js: Measuring request latency
const start = performance.now();
await handleUserRequest(req);
const latencyMs = Math.round(performance.now() - start);
console.log(`Request completed in ${latencyMs}ms`);
```

Imagine a water pipe:
- **Throughput** is the **width of the pipe**. A wide pipe lets 10,000 liters flow through per second.
- **Latency** is the **length of the pipe**. Even in a huge pipe, a single drop of water still takes 5 seconds to travel from one end to the other.

---

### 2. Service Time vs. Queue Wait Time

Total user-visible latency is split into two parts:

$$\text{Total Latency} = \text{Service Time} + \text{Queue Wait Time}$$

- **Service Time:** The actual time the CPU or database spends calculating the result (e.g., 5ms to run a query).
- **Queue Wait Time:** The time a request sits waiting in line because all workers or database connections are busy.

```text
Low Load (30% CPU):
Incoming Request ──► [Worker] ──► Instant Execution (5ms work + 0ms wait = 5ms total)

Near Saturation (90% CPU):
Incoming Request ──► [QUEUE: 500 Waiting] ──► [Worker] ──► (5ms work + 495ms wait = 500ms total!)
```

> [!NOTE]
> When a server's CPU or database pool reaches 80% to 90% utilization, queue wait times do not grow linearly—they explode exponentially.

---

### 3. Little's Law

**Little's Law** tells you how many requests are in-flight in your system at any given moment:

$$L = \lambda \times W$$

- $L$ = Number of requests currently inside the system (in-flight concurrency).
- $\lambda$ = Requests arriving per second (RPS).
- $W$ = Average latency each request spends in the system (in seconds).

```javascript
// Node.js: Calculating required database connection pool size
const arrivalRateRps = 500;       // 500 requests per second
const avgLatencySeconds = 0.04;   // 40ms average database query time
const inFlightRequests = arrivalRateRps * avgLatencySeconds; // 20 concurrent connections

console.log(`Average active in-flight requests: ${inFlightRequests}`);
```

If database latency spikes from 40ms to 400ms ($0.4\text{s}$):
$$L = 500 \times 0.4 = 200\text{ in-flight requests}$$
Your database pool of 50 connections is instantly exhausted, and requests pile up in queues.

---

### 4. Percentiles and Why Averages Lie

**Never use arithmetic average to measure API speed.** Averages hide the slow requests that frustrate users.

Suppose 100 users visit checkout:
- 99 users finish in **10ms**.
- 1 user hits a database lock and waits **10,000ms (10 seconds)**.

$$\text{Average Latency} = \frac{(99 \times 10) + 10,000}{100} = 109.9\text{ ms}$$

Management sees an "average of 110ms" and thinks the system is fast. In reality, 1 customer stared at a frozen checkout screen for 10 full seconds!

```javascript
// Calculating p50, p95, and p99 in Node.js
function getPercentiles(sortedLatencies) {
  const p50 = sortedLatencies[Math.floor(sortedLatencies.length * 0.50)];
  const p95 = sortedLatencies[Math.floor(sortedLatencies.length * 0.95)];
  const p99 = sortedLatencies[Math.floor(sortedLatencies.length * 0.99)];
  return { p50, p95, p99 };
}
```

- **p50 (Median):** 50% of requests are faster than this number. Typical user speed.
- **p95:** Captures mild slowdowns during small spikes.
- **p99 (Tail Latency):** 99% of requests are faster; 1% are slower. This represents your worst-case customer experience.

---

### 5. The Fan-Out Tail Latency Problem

When an API Gateway calls multiple microservices in parallel, the user must wait for the **slowest** service to finish.

```text
                        ┌──► User Profile (p99 = 40ms)
Incoming Request ───────┼──► Inventory    (p99 = 50ms)
                        ├──► Discounts    (p99 = 35ms)
                        └──► Recommendations (Slow Tail: 300ms!)
```

If each service is fast 99% of the time ($P = 0.99$), the chance that **all** $N$ services finish under their p99 threshold drops rapidly:

$$P(\text{All fast}) = 0.99^N$$

$$\text{Chance of a Slow User} = 1 - 0.99^N$$

| Services Called in Parallel ($N$) | Chance Entire Request is Fast | Chance User Hits a Tail Latency Spike |
| :--- | :--- | :--- |
| **1 service** | $99.0\%$ | $1.0\%$ (1 in 100) |
| **10 services** | $90.4\%$ | $9.6\%$ (1 in 10) |
| **50 services** | $60.5\%$ | **$39.5\%$ (Almost 4 in 10 users suffer!)** |

#### The Fix: Graceful Degradation & Timeout Budgets
Set a strict timeout on non-essential services (like recommendations). If they do not reply in time, return the page without them.

```javascript
// Node.js: Graceful degradation with Promise.allSettled
const [profile, recs] = await Promise.allSettled([
  fetchProfile(userId),
  fetchRecommendationsWithTimeout(userId, 60), // Max 60ms budget!
]);

return {
  user: profile.status === "fulfilled" ? profile.value : null,
  recommendations: recs.status === "fulfilled" ? recs.value : [], // Safe empty fallback!
};
```

---

## 6. Runnable Node.js Implementation

This runnable script demonstrates:
1. Exact p50, p95, and p99 percentile calculation.
2. A Bounded Concurrency Queue that prevents queue saturation.
3. Parallel fan-out with a deadline and graceful degradation.

```javascript
// Node.js Implementation: Percentiles, Bounded Queue, and Fan-Out Degradation
// File: latency-demo.js

// 1. Calculate Exact Percentiles
function calculatePercentiles(latencies) {
  const sorted = [...latencies].sort((a, b) => a - b);
  const getP = (p) => sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
  const sum = sorted.reduce((acc, v) => acc + v, 0);

  return {
    total: sorted.length,
    avg: Number((sum / sorted.length).toFixed(2)),
    p50: getP(50),
    p95: getP(95),
    p99: getP(99),
    max: sorted[sorted.length - 1],
  };
}

// 2. Bounded Concurrency Queue
// Limits the number of tasks running at once to prevent server saturation
class BoundedQueue {
  constructor(maxConcurrency = 2) {
    this.max = maxConcurrency;
    this.active = 0;
    this.queue = [];
  }

  run(taskFn) {
    return new Promise((resolve, reject) => {
      this.queue.push({ taskFn, resolve, reject });
      this.next();
    });
  }

  async next() {
    if (this.active >= this.max || this.queue.length === 0) return;

    this.active++;
    const { taskFn, resolve, reject } = this.queue.shift();

    try {
      resolve(await taskFn());
    } catch (err) {
      reject(err);
    } finally {
      this.active--;
      this.next(); // Run next queued task
    }
  }
}

// 3. Parallel Fan-Out with Graceful Degradation
async function fetchDashboard(userId) {
  // Critical service (must succeed)
  const fetchAuth = async () => ({ id: userId, name: "Alice" });

  // Optional service that simulates a slow tail latency timeout
  const fetchAds = () =>
    new Promise((resolve, reject) => {
      // Simulate 150ms slow query with a 50ms deadline
      const timer = setTimeout(() => resolve(["Ad 1", "Ad 2"]), 150);
      setTimeout(() => {
        clearTimeout(timer);
        reject(new Error("Ads service timed out"));
      }, 50);
    });

  const [authRes, adsRes] = await Promise.allSettled([fetchAuth(), fetchAds()]);

  return {
    user: authRes.status === "fulfilled" ? authRes.value : null,
    ads: adsRes.status === "fulfilled" ? adsRes.value : [], // Graceful empty fallback!
    adsDegraded: adsRes.status === "rejected",
  };
}

// -------------------------------------------------------------
// Verification Run
// -------------------------------------------------------------
async function runDemo() {
  console.log("--- 1. Testing Percentiles (98 fast requests + 2 slow tails) ---");
  const latencies = [];
  for (let i = 0; i < 98; i++) latencies.push(10 + Math.floor(Math.random() * 10)); // 10-20ms
  latencies.push(400); // Tail
  latencies.push(900); // Extreme tail

  const metrics = calculatePercentiles(latencies);
  console.log(`Average: ${metrics.avg}ms (Misleading) | p50: ${metrics.p50}ms | p99: ${metrics.p99}ms (Tail problem)`);

  console.log("\n--- 2. Testing Bounded Queue (Max 2 concurrent workers) ---");
  const queue = new BoundedQueue(2);
  let peakRunning = 0;
  let currentlyRunning = 0;

  const makeTask = (id) =>
    queue.run(async () => {
      currentlyRunning++;
      peakRunning = Math.max(peakRunning, currentlyRunning);
      await new Promise((r) => setTimeout(r, 40));
      currentlyRunning--;
      return `Task ${id}`;
    });

  await Promise.all([makeTask(1), makeTask(2), makeTask(3), makeTask(4)]);
  console.log(`Completed 4 tasks. Peak Concurrency Observed: ${peakRunning} (Limit: 2)`);

  console.log("\n--- 3. Testing Fan-Out with Graceful Degradation ---");
  const dashboard = await fetchDashboard("user_101");
  console.log("Dashboard Result:", dashboard);
}

runDemo();
```

---

## 7. Summary Cheat Sheet

- **Latency vs. Throughput:** Latency is how fast a single request finishes. Throughput is how many requests complete per second.
- **Service Time vs. Queue Wait:** Total Latency = Service Time + Queue Wait. As CPU/pool load passes 80%, queue wait explodes.
- **Little's Law:** In-flight concurrency $L = \lambda \times W$. If latency spikes 10x, in-flight load spikes 10x.
- **Percentiles (p50, p95, p99):** Never trust averages. Use p50 for normal speed, p99 for worst-case customer experience.
- **Fan-Out Tail Multiplier:** Calling $N$ microservices in parallel means slow tail probability is $1 - 0.99^N$. Calling 50 services means ~40% of requests are slow.
- **Fixes:** Bound worker queues, set strict deadlines with `AbortController`, and gracefully degrade non-critical data.

### The 45-Second Interview Elevator Pitch
> *"In system design, I avoid looking at average latency because averages mask severe tail-latency spikes that ruin customer experiences. Instead, I measure p50, p95, and p99 percentiles alongside Little's Law ($L = \lambda W$) to ensure our connection pools and queues have enough headroom under peak traffic. When building microservice gateways that fan out to multiple services in parallel, I know that tail latency multiplies ($1 - 0.99^N$). To keep user responses fast, I enforce strict deadline budgets and design non-critical services to gracefully degrade so an ad service timeout never blocks the main user page."*

---

## 8. Practice Problems

### 8.1 Warm-Up: Concurrency Calculation
A backend service receives 1,000 requests per second. The average database query time is 30ms (0.03 seconds).
- **Problem:** How many concurrent database connections are needed on average? What happens if an unindexed query increases latency to 300ms?
- *Hint 1:* Use Little's Law: $L = \lambda \times W$.
- *Hint 2:* Multiply $1000 \times 0.03$.

### 8.2 Medium: E-Commerce Product Page Fan-Out
A product page calls 12 separate microservices in parallel. Each service is fast 99% of the time (p99 = 80ms).
- **Problem:** What is the probability that a customer experiences a tail latency slowdown on the page? How do you fix it?
- *Hint 1:* Compute $1 - 0.99^{12}$.
- *Hint 2:* Which services can be made optional with graceful degradation?

### 8.3 Advanced: Hedged Requests for Slow Tails
In a search cluster with 3 read replicas, a query's p50 is 10ms, but p99 is 400ms due to garbage collection pauses.
- **Problem:** Design a hedged-request algorithm in Node.js that fires a duplicate query to a backup replica if the first replica does not respond within 25ms.
- *Hint 1:* Why does waiting until 25ms limit extra network traffic to only the slowest 5% of requests?
- *Hint 2:* Why must you cancel the slower request with `AbortController` once the first one answers?
