# Day 37: Case Study - Rate Limiter

<nav aria-label="Lecture navigation">

[← Previous: Day 36 - Case Study: URL Shortener](day-36-case-study-url-shortener.md) | [Roadmap](../system-design-roadmap.md) | [Next: Day 38 - Case Study: Notification Service →](day-38-case-study-notification-service.md)

</nav>

---

## Core Concepts

### 1. What is a Rate Limiter

A **rate limiter** limits how many requests a client can make in a given time window (e.g., 100 requests per minute). If a client sends too many requests, excess calls are rejected with HTTP `429 Too Many Requests`.

```javascript
// Node.js: Returning HTTP 429 when quota is exceeded
if (requestCount > 100) {
  res.writeHead(429, { "Retry-After": "60" });
  return res.end(JSON.stringify({ error: "Too Many Requests" }));
}
```

Think of a nightclub bouncer:
- The nightclub has a strict capacity limit of 100 people.
- The bouncer counts people walking through the door.
- When full, the bouncer makes new arrivals wait outside until earlier guests leave.

---

### 2. Standard Rate Limiting Headers

Every API response should include standardized headers so clients know their remaining quota:

- **`RateLimit-Limit`:** Maximum requests allowed in the window (e.g., `100`).
- **`RateLimit-Remaining`:** How many requests the client has left in the current window (e.g., `42`).
- **`RateLimit-Reset`:** Seconds until the quota resets to full (e.g., `18`).
- **`Retry-After`:** (On HTTP 429) How many seconds to wait before trying again.

```javascript
// Node.js: Setting RFC rate limiting headers
res.setHeader("RateLimit-Limit", 100);
res.setHeader("RateLimit-Remaining", remainingTokens);
res.setHeader("RateLimit-Reset", resetSeconds);
if (remainingTokens === 0) res.setHeader("Retry-After", resetSeconds);
```

---

### 3. Rate Limiting Algorithms

```text
1. FIXED WINDOW: Resets at fixed clock times (12:00, 12:01). Has 2x boundary burst flaw!
2. SLIDING WINDOW COUNTER: Blends current window with previous window. Smooth and memory-cheap.
3. TOKEN BUCKET: Adds tokens at steady rate. Allows short bursts up to bucket capacity.
```

#### Fixed Window Counter
Counts requests in fixed calendar windows (e.g. 12:00:00 to 12:01:00).
- **Flaw:** If a client sends 100 requests at 11:59:59 and another 100 requests at 12:00:01, they successfully send **200 requests in 2 seconds**, doubling your limit!

#### Sliding Window Counter
Smooths window boundaries by blending the previous window's count:

$$\text{Count} = \text{Current Count} + \text{Previous Count} \times \left(1 - \frac{\text{Time Elapsed in Window}}{\text{Window Size}}\right)$$

```javascript
// Node.js: Calculating Sliding Window Counter
const timeElapsed = Date.now() - currentWindowStart;
const weight = 1 - (timeElapsed / windowSizeMs);
const estimatedCount = Math.floor(prevCount * Math.max(0, weight) + currCount);
```

#### Token Bucket (Stripe & AWS Default)
A bucket holds up to $N$ tokens. New tokens are added at a constant rate (e.g., 5 tokens per second). Each request consumes 1 token.
- **Good:** Allows sudden short bursts of traffic up to the bucket capacity while keeping the long-term rate steady.

| Algorithm | Memory | Burst Friendly? | Boundary Burst Safe? | Best Used For |
| :--- | :--- | :--- | :--- | :--- |
| **Fixed Window** | Low ($O(1)$) | No | ❌ No (2x spike) | Simple daily quotas |
| **Sliding Counter** | Low ($O(1)$) | Smooth | ✅ Yes | General high-traffic web APIs |
| **Token Bucket** | Low ($O(1)$) | **Yes (up to limit)** | ✅ Yes | **Public developer APIs (Stripe/AWS)** |

---

### 4. Distributed Race Conditions and The Redis Lua Solution

When you run multiple stateless Node.js server instances behind a load balancer, using separate `GET` and `SET` calls creates a **read-modify-write race condition**.

```javascript
// ❌ ANTI-PATTERN: Distributed race condition!
// 10 concurrent requests read the old count simultaneously!
async function badCheckQuota(userKey) {
  const current = await redis.get(userKey);
  if (current < 100) {
    await redis.incr(userKey);
    return true; // 10 requests can all pass when current = 99!
  }
  return false;
}
```

```javascript
// ✅ CORRECT: Atomic check-and-increment using a Redis Lua script
// Redis executes Lua scripts in a single thread, guaranteeing zero race conditions!
const luaScript = `
  local current = redis.call('INCR', KEYS[1])
  if current == 1 then
    redis.call('EXPIRE', KEYS[1], ARGV[1])
  end
  if current > tonumber(ARGV[2]) then
    return 0 -- Rejected
  end
  return 1 -- Allowed
`;
const isAllowed = await redis.eval(luaScript, 1, `limit:${userId}`, 60, 100);
```

---

### 5. Fail-Open vs. Fail-Closed Resilience

What should happen if the Redis rate-limiting cluster crashes or becomes unreachable?

- **Fail-Open (Allow Traffic):** If Redis fails, let requests pass through.
  - *Use for:* Product catalog, search, public marketing pages. A rate limiter outage should not take down the entire business.
- **Fail-Closed (Block Traffic):** If Redis fails, reject requests.
  - *Use for:* Login forms (`POST /login`), credit card processing, OTP generation. You must prevent brute-force credential stuffing and financial fraud.

---

## 6. Runnable Node.js Implementation

This runnable script demonstrates:
1. An Express-compatible sliding window rate limiter.
2. Standard RFC headers emission.
3. Fail-open fallback handling when the database crashes.

```javascript
// Node.js Implementation: Sliding Window Rate Limiter
// File: rate-limiter-demo.js

class SlidingWindowLimiter {
  constructor(limit = 5, windowMs = 2000, failClosed = false) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.failClosed = failClosed;
    this.store = new Map(); // Simulating Redis
  }

  async check(userId) {
    const now = Date.now();
    const currentWindowStart = Math.floor(now / this.windowMs) * this.windowMs;

    try {
      let record = this.store.get(userId);

      if (!record || record.start < currentWindowStart - this.windowMs) {
        record = { prev: 0, curr: 1, start: currentWindowStart };
        this.store.set(userId, record);
      } else if (record.start === currentWindowStart) {
        record.curr++;
      } else {
        record.prev = record.curr;
        record.curr = 1;
        record.start = currentWindowStart;
      }

      // Calculate sliding weight
      const elapsed = now - currentWindowStart;
      const weight = 1 - elapsed / this.windowMs;
      const count = Math.floor(record.prev * Math.max(0, weight) + record.curr);

      const allowed = count <= this.limit;
      const remaining = Math.max(0, this.limit - count);
      const resetSec = Math.ceil((currentWindowStart + this.windowMs - now) / 1000);

      return { allowed, remaining, resetSec };
    } catch (err) {
      // Store failure: Fail-Open vs Fail-Closed
      return { allowed: !this.failClosed, remaining: 0, resetSec: 1, degraded: true };
    }
  }
}

// -------------------------------------------------------------
// Verification Run
// -------------------------------------------------------------
async function runDemo() {
  console.log("--- 1. Testing Sliding Window Rate Limiter (Limit = 5 req / 2s) ---");
  const limiter = new SlidingWindowLimiter(5, 2000);
  const user = "user_42";

  for (let i = 1; i <= 7; i++) {
    const res = await limiter.check(user);
    console.log(`Request #${i}: Allowed = ${res.allowed ? "✅ YES" : "❌ 429 BLOCKED"} | Remaining = ${res.remaining}`);
  }

  console.log("\n--- 2. Testing Cooldown After Window Progresses ---");
  await new Promise((r) => setTimeout(r, 2100)); // Wait 2.1s
  const postCooldown = await limiter.check(user);
  console.log(`Request after cooldown: Allowed = ${postCooldown.allowed ? "✅ YES" : "❌ BLOCKED"}`);

  console.log("\n--- 3. Testing Fail-Open Fallback ---");
  const broken = new SlidingWindowLimiter(5, 2000, false); // Fail-Open
  broken.store = null; // Simulate Redis outage
  const fallback = await broken.check(user);
  console.log(`Redis Down (Fail-Open): Allowed = ${fallback.allowed ? "✅ YES (Allowed for Availability)" : "❌ NO"}`);
}

runDemo();
```

---

## 7. Summary Cheat Sheet

- **What a Rate Limiter does:** Limits requests per user, IP, or API key to prevent DoS attacks and server overload.
- **Token Bucket:** Best for public APIs (Stripe/AWS). Allows short bursts while keeping a steady average rate.
- **Sliding Window Counter:** Best for web APIs. Blends adjacent windows to stop the 2x boundary spike of fixed windows.
- **Distributed Race Conditions:** Never use separate `GET` and `SET` across Node.js instances. Use atomic **Redis Lua scripts**.
- **Standard Headers:** Return `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`, and `Retry-After`.
- **Fail-Open vs. Fail-Closed:** Fail-Open for public browsing (keeps site up); Fail-Closed for login/payments (prevents brute-force attacks).

### The 45-Second Interview Elevator Pitch
> *"When designing a distributed rate limiter, I place the middleware at the API Gateway backed by an in-memory Redis cluster. I choose the Token Bucket algorithm when API clients need to tolerate short bursts, or the Sliding Window Counter when I need memory-efficient smooth rate limiting without the 2x boundary burst flaw of fixed windows. To eliminate distributed race conditions across multiple Node.js instances, I execute quota checks inside an atomic Redis Lua script. For high availability, I configure a Fail-Open policy for non-critical reading routes so a cache outage never takes down the business, but enforce Fail-Closed on login and checkout endpoints to prevent brute-force attacks."*

---

## 8. Practice Problems

### 8.1 Warm-Up: The Fixed Window 2x Boundary Spike
A service allows 100 requests per minute using fixed windows resetting at :00.
- **Problem:** How can an attacker send 200 requests within a 2-second span without getting blocked?
- *Hint 1:* Look at 11:59:59 and 12:00:01.
- *Hint 2:* How does the Sliding Window Counter weight previous window requests to stop this?

### 8.2 Medium: Tier-Based Quotas
An API has Free (60 req/min) and Pro (600 req/min) tiers.
- **Problem:** How do you structure the Redis key and cache user tier memberships in Node.js memory so tier lookups do not hit the database on every request?
- *Hint 1:* Key format: `rate:${tier}:${userId}`.
- *Hint 2:* Use an in-memory Node.js LRU cache with a 60-second TTL for user tier lookups.

### 8.3 Advanced: Global Quota Across 3 Cloud Regions
A global app runs in US, EU, and Asia. Users have a global limit of 1,000 requests per hour.
- **Problem:** Why does querying a single US Redis cluster from Asia add 200ms of latency to every API call? How does token batching / leasing solve this?
- *Hint 1:* Centralized cross-region WAN network hops destroy API latency.
- *Hint 2:* Have the central cluster lease 300 tokens to each regional Redis instance to serve requests locally.
