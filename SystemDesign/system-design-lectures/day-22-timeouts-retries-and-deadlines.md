# Day 22: Timeouts, Deadlines, Retries, and Backoff

<nav aria-label="Lecture navigation">

[← Previous: Day 21 - Multi-Region Design](day-21-multi-region-design.md) | [Roadmap](../system-design-roadmap.md) | [Next: Day 23 - Idempotency and Message Delivery →](day-23-idempotency-and-message-delivery.md)

</nav>

---

## Core Concepts

### 1. Timeouts vs. Deadlines

- A **Timeout** is the maximum time you wait for a **single network call attempt** before giving up (e.g., 200ms).
- A **Deadline** is the total time budget for the **entire user request**, including all retries and downstream services (e.g., 1,000ms).

```javascript
// Node.js: Setting an attempt timeout with AbortSignal
const signal = AbortSignal.timeout(200); // Fails after 200ms
const res = await fetch("https://api.example.com/data", { signal });
```

Think of a basketball game:
- The **Deadline** is the **Game Clock** (48 minutes total). When it reaches zero, the game ends immediately.
- The **Timeout** is the **Shot Clock** (24 seconds per play). Teams have at most 24 seconds to shoot, but multiple plays fit inside the total game clock.

```text
Total Request Deadline Budget: 1,000ms
├─────────────────────────┬─────────────────────────┬───────────────────┐
│ Attempt 1 (Timeout 300ms)│ Backoff Wait (100ms)    │ Attempt 2 (300ms) │ Remaining (300ms)
└─────────────────────────┴─────────────────────────┴───────────────────┘
```

---

### 2. Deadline Propagation

**Deadline Propagation** means passing the remaining time budget to downstream microservices through HTTP headers so they know how much time is left.

If your API Gateway has a 1,000ms deadline and spends 900ms doing work, the downstream Payment service only has $1000 - 900 = 100\text{ms}$ left. It must not be given a fresh 1,000ms timeout!

```javascript
// Node.js: Passing and checking deadline headers
// Caller:
const deadline = Date.now() + remainingBudgetMs;
headers["X-Request-Deadline"] = deadline.toString();

// Receiver:
const deadlineHeader = Number(req.headers["x-request-deadline"]);
if (deadlineHeader && Date.now() >= deadlineHeader) {
  // Discard immediately: work is already too late!
  return res.status(504).json({ error: "Deadline already expired" });
}
```

---

### 3. The Uncertainty of Distributed Timeouts

A timeout means your app **stopped waiting for a response**. It does **NOT** mean the remote server failed to do the work.

```text
[Client] ──1. Request lost in transit ────────► [Server] (Work NEVER started)
[Client] ──2. Server running slowly ──────────► [Server] (Work IN PROGRESS)
[Client] ◄─3. 200 OK lost on network return ── [Server] (Work COMPLETED & COMMITTED!)
```

If failure happens at step 3, the customer's credit card was charged, but the client timed out. If you blindly retry without an **Idempotency Key**, the customer will be charged twice!

```javascript
// ✅ CORRECT: Retrying with an Idempotency Key
const idempotencyKey = crypto.randomUUID();
await callPaymentAPI({ amount: 100, idempotencyKey });

// ❌ ANTI-PATTERN: Blind retry on timeout
try {
  await chargeCard(amount);
} catch (err) {
  await chargeCard(amount); // BUG: Charges customer twice if first call succeeded!
}
```

---

### 4. Retry Storms and Retry Budgets

A **Retry Storm** happens when a struggling database slows down and thousands of clients retry at the same time, multiplying traffic and crashing the system.

In a 3-layer system where each layer retries 3 times:
$$\text{Web App (3)} \times \text{API Gateway (3)} \times \text{Database Client (3)} = 27\text{ requests!}$$
One user click creates 27 database requests, guaranteeing an outage.

```javascript
// Node.js: Only retry transient errors; fail fast on permanent 4xx errors
function shouldRetry(error) {
  // Safe to retry: network drop, timeout, or server overload
  if (error.code === "ECONNRESET" || error.status === 503 || error.status === 429) {
    return true;
  }
  // DO NOT retry: client input errors or authorization
  return false; // 400, 401, 403, 404, 422
}
```

---

### 5. Exponential Backoff with Full Jitter

If 1,000 failed clients all wait exactly 1,000ms before retrying, they will all hit the server again at the exact same millisecond.

**Full Jitter** breaks this traffic synchronization by adding a random delay between 0 and the exponential maximum:

$$\text{sleep} = \text{random}(0, \min(\text{maxDelay}, \text{baseDelay} \times 2^{\text{attempt}}))$$

```javascript
// Node.js: Full Jitter Backoff calculation
function getFullJitterDelay(attempt, baseDelayMs = 100, maxDelayMs = 2000) {
  const cap = Math.min(maxDelayMs, baseDelayMs * Math.pow(2, attempt));
  return Math.floor(Math.random() * cap); // Random value from 0 to cap
}

console.log("Delay for attempt 0:", getFullJitterDelay(0)); // 0 to 100ms
console.log("Delay for attempt 1:", getFullJitterDelay(1)); // 0 to 200ms
console.log("Delay for attempt 2:", getFullJitterDelay(2)); // 0 to 400ms
```

---

## 6. Runnable Node.js Implementation

This runnable script demonstrates:
1. End-to-end deadline budget tracking.
2. Per-attempt timeout cancellation using native `AbortController`.
3. Full Jitter exponential backoff.
4. Fast failure on non-retryable 400 errors.

```javascript
// Node.js Implementation: Robust Fetch with Deadline and Full Jitter
// File: deadline-client.js

function getJitterDelay(attempt, baseMs = 100, maxMs = 1000) {
  const cap = Math.min(maxMs, baseMs * Math.pow(2, attempt));
  return Math.floor(Math.random() * cap);
}

function isRetryable(err) {
  return err.name === "AbortError" || err.status === 503 || err.status === 429;
}

async function requestWithDeadline(url, options = {}) {
  const { maxAttempts = 3, totalDeadlineMs = 2000, attemptTimeoutMs = 500 } = options;
  const deadlineAt = Date.now() + totalDeadlineMs;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const remaining = deadlineAt - Date.now();
    if (remaining <= 0) {
      throw new Error(`[DEADLINE EXPIRED] Budget of ${totalDeadlineMs}ms ran out.`);
    }

    const currentTimeout = Math.min(attemptTimeoutMs, remaining);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), currentTimeout);

    try {
      console.log(`[ATTEMPT ${attempt + 1}] Budget left: ${remaining}ms | Timeout: ${currentTimeout}ms`);
      const res = await mockNetworkCall(url, controller.signal, attempt);
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);

      // Fail fast on permanent errors
      if (!isRetryable(err)) {
        console.log(`[PERMANENT ERROR] Status ${err.status || err.message}: No retry!`);
        throw err;
      }

      if (attempt === maxAttempts - 1) throw err;

      const delay = getJitterDelay(attempt, 80, 500);
      if (Date.now() + delay >= deadlineAt) break;

      console.log(`[TRANSIENT FAILURE] ${err.message}. Sleeping with jitter: ${delay}ms...`);
      await new Promise((r) => setTimeout(r, delay));
    }
  }

  throw new Error("[RETRIES EXHAUSTED] Could not complete request in deadline.");
}

// -------------------------------------------------------------
// Mock Network Simulator
// -------------------------------------------------------------
let failures = 0;
async function mockNetworkCall(url, signal, attempt) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (url.includes("bad-request")) {
        const err = new Error("400 Bad Request");
        err.status = 400;
        return reject(err);
      }

      if (failures < 2) {
        failures++;
        const err = new Error("503 Service Overloaded");
        err.status = 503;
        return reject(err);
      }

      resolve({ status: 200, orderId: "ORD_7712", success: true });
    }, 120);

    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      const abortErr = new Error("Timeout");
      abortErr.name = "AbortError";
      reject(abortErr);
    });
  });
}

// -------------------------------------------------------------
// Verification Run
// -------------------------------------------------------------
async function runDemo() {
  console.log("--- 1. Testing Transient Failure with Successful Retry ---");
  failures = 0;
  const order = await requestWithDeadline("https://api.example.com/checkout", {
    totalDeadlineMs: 3000,
    attemptTimeoutMs: 400,
  });
  console.log("Success Result:", order);

  console.log("\n--- 2. Testing Permanent Error (Fast Failure) ---");
  try {
    await requestWithDeadline("https://api.example.com/bad-request");
  } catch (err) {
    console.log("Handled permanent failure cleanly:", err.message);
  }
}

runDemo();
```

---

## 7. Summary Cheat Sheet

- **Timeout vs. Deadline:** A timeout bounds 1 network attempt. A deadline bounds the total end-to-end user request.
- **Uncertainty Principle:** A timeout means you stopped waiting, not that the database did not write the data. Mutating calls require **Idempotency Keys**.
- **Retry Storms:** Calling services with nested retries multiplies load ($3 \times 3 \times 3 = 27$) and crashes servers. Use a **Retry Budget** (max 10% retries).
- **Transient vs. Permanent:** Never retry 4xx validation or auth errors. Only retry transient 503, 429, or network disconnects.
- **Full Jitter Formula:** $\text{sleep} = \text{random}(0, \min(\text{cap}, \text{base} \times 2^{\text{attempt}}))$. Breaks synchronized client waves.
- **Deadline Propagation:** Pass `X-Request-Deadline` downstream so servers immediately drop requests whose time has already passed.

### The 45-Second Interview Elevator Pitch
> *"In distributed systems, I separate single-attempt timeouts from end-to-end request deadlines. I propagate remaining deadlines downstream via headers so services immediately reject requests whose budgets have expired. When transient network failures happen, I use exponential backoff with Full Jitter to break synchronized client spikes, and enforce a retry budget so retries never exceed 10% of total traffic. Finally, because a network timeout leaves remote mutation states uncertain, I never retry a write operation without an idempotency key to prevent duplicate charges."*

---

## 8. Practice Problems

### 8.1 Warm-Up: Multiplicative Retry Cascades
An app has 3 service layers: Mobile App $\to$ API Gateway $\to$ Order Service. Each layer retries 3 times on failure.
- **Problem:** If the Order Service slows down, how many total requests hit it for one single button tap?
- *Hint 1:* Compute $3 \times 3 = 9$.
- *Hint 2:* Why should retries be placed only at the topmost client layer?

### 8.2 Medium: Checkout Workflow Deadline Budget
A checkout request has an overall deadline of 1,000ms. It must call Fraud Detection (p99 = 200ms) and Payment Gateway (p99 = 400ms) in sequence.
- **Problem:** If Fraud Detection takes 750ms, should the system proceed to call Payment Gateway?
- *Hint 1:* How much budget remains ($1000 - 750 = 250\text{ms}$)?
- *Hint 2:* If Payment needs 400ms, calling it will exceed the 1,000ms deadline and fail anyway. Fail early!

### 8.3 Advanced: Double-Charge Prevention After Network Timeout
A client sends `POST /pay` to charge \$50. At 5,000ms, the client gets a socket timeout error.
- **Problem:** How does the server use an `Idempotency-Key` header with Redis `SET NX` to ensure the second retry returns the existing receipt instead of charging another \$50?
- *Hint 1:* What happens if the first request successfully charged the card right before the timeout?
- *Hint 2:* How does checking the saved receipt in Redis allow returning HTTP 200 instantly?
