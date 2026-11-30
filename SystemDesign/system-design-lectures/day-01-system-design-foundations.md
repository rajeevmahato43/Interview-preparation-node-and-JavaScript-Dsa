# Day 01: System Design Foundations

<nav aria-label="Lecture navigation">

[Roadmap](../system-design-roadmap.md) | [Next: Day 02 - A Repeatable Design Interview Method →](day-02-design-interview-method.md)

</nav>

---

## Core Concepts

### 1. What is System Design

**System design** is planning how software, servers, databases, and networks work together to solve a business problem at scale.

It is not just picking a database or drawing boxes on a whiteboard. It is making intentional trade-offs between speed, cost, reliability, and engineering simplicity.

```javascript
// Node.js: System boundary in code
// The API accepts client input, coordinates services, and writes to database
app.post("/upload", async (req, res) => {
  const { file, userId } = req.body;
  const url = await storageService.upload(file); // External cloud storage
  await db.saveMetadata({ userId, url });       // Internal database
  res.json({ success: true, url });
});
```

---

### 2. Functional vs. Non-Functional Requirements

Requirements fall into two distinct buckets:

- **Functional Requirements:** What the system *does* (the user-facing features and API capabilities).
- **Non-Functional Requirements (Quality Attributes):** How the system *performs* (how fast, reliable, and scalable it is).

```text
Functional: "Users can upload photos and share them with friends."
Non-Functional: "Photos must load in under 200ms; 99.9% uptime; zero data loss."
```

| Non-Functional Metric | What It Means in Plain English | Real-World Target |
| :--- | :--- | :--- |
| **Latency** | How fast a single request finishes | 95% of reads under 100ms |
| **Throughput** | How many requests the system handles per second | 10,000 requests per second (RPS) |
| **Availability** | Percentage of time the service is working | 99.9% uptime ("three nines") |
| **Consistency** | Whether all users see the exact same data at the same time | Read-your-own-writes consistency |
| **Durability** | Guarantee that saved data is never lost | 99.999999999% (11 nines) in S3 storage |

---

### 3. System Boundaries and Actors

A **system boundary** defines what your service controls directly versus what is handled by external dependencies.

An **actor** is any person or external system that interacts with your service.

```text
               SYSTEM BOUNDARY & ACTORS
┌──────────────┐
│ Human User   │ ──► [Mobile App] ──┐
└──────────────┘                    │
                                    ▼
┌─────────────────────────────────────────────────────────────┐
│ YOUR SYSTEM BOUNDARY                                        │
│  - API Gateway / Auth Check                                 │
│  - Order Service (Node.js)                                  │
│  - PostgreSQL Database                                      │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼ (External Uncontrolled Dependency)
                       ┌──────────────┐
                       │ Stripe API   │
                       └──────────────┘
```

> [!WARNING]
> Never assume an external dependency is 100% reliable. Third-party payment gateways and email APIs will drop packets, experience outages, or rate-limit you. Your architecture must handle their failure without crashing.

---

### 4. Constraints vs. Assumptions

When designing a system in an interview, you must clearly distinguish between a fixed constraint and a temporary assumption:

- **Constraint:** A hard limitation you cannot change (e.g., *"We must run on AWS"*, *"The budget is $5,000/month"*, *"GDPR requires user data stored in Europe"*).
- **Assumption:** An educated guess you make to keep moving when details are missing (e.g., *"I will assume our read-to-write ratio is 10:1 until we verify"*).

```javascript
// ✅ CORRECT: Explicit assumption written in code
const ASSUMED_READ_TO_WRITE_RATIO = 10; // 10 reads for every 1 write
const ESTIMATED_DAILY_USERS = 1_000_000;
```

---

### 5. High-Level Architecture Components

Every modern scalable web backend shares four foundational building blocks:

```text
[ Clients (Web / Mobile) ]
           │
           ▼
[ DNS & Load Balancer / CDN ] ──► Distributes incoming traffic across servers
           │
           ▼
[ Stateless Node.js API Servers ] ──► Computes business logic, does not store state
      │                   │
      ▼                   ▼
[ Redis Memory Cache ]  [ Database (PostgreSQL / MongoDB) ]
(Fast read queries)     (Durable persistent storage)
```

1. **Load Balancer (Nginx / ALB):** Distributes incoming traffic evenly across a cluster of server instances so no single server gets overwhelmed.
2. **Stateless Node.js Servers:** Processes business rules and API requests. They hold no user session state in local memory, making it easy to add or remove servers on demand.
3. **Cache (Redis):** Holds frequently requested data in fast RAM to protect the database from heavy read queries.
4. **Authoritative Database:** Permanently stores source-of-truth records on persistent disk.

---

## 6. Runnable Node.js Implementation

This runnable script demonstrates how a system enforces clear boundaries, validates inputs at ingress, and handles external dependency failures cleanly.

```javascript
// Node.js Implementation: System Boundary & Resilience
// File: system-boundary.js

class OrderService {
  constructor(database, paymentGateway) {
    this.db = database;
    this.paymentGateway = paymentGateway;
  }

  // Handle incoming order crossing the system boundary
  async createOrder(orderRequest) {
    // 1. Boundary Input Validation (Fail fast!)
    if (!orderRequest || !orderRequest.userId || orderRequest.amount <= 0) {
      throw new Error("400 Bad Request: Invalid order parameters");
    }

    const orderId = `ORD_${Date.now()}`;

    // 2. Save initial PENDING state in our internal database
    await this.db.save({
      orderId,
      userId: orderRequest.userId,
      amount: orderRequest.amount,
      status: "PENDING",
    });

    try {
      // 3. Call External Untrusted Dependency (Payment API)
      console.log(`[EXTERNAL CALL] Charging $${orderRequest.amount} via Payment Gateway...`);
      const paymentResult = await this.paymentGateway.charge(orderRequest.amount);

      // 4. Update internal state on success
      await this.db.update(orderId, { status: "COMPLETED", transactionId: paymentResult.txId });
      return { success: true, orderId, status: "COMPLETED" };
    } catch (err) {
      // 5. External Dependency Failure Handling
      console.error(`[DEPENDENCY ERROR] Payment Gateway failed: ${err.message}`);
      await this.db.update(orderId, { status: "FAILED_PAYMENT" });
      return { success: false, orderId, status: "FAILED_PAYMENT", reason: err.message };
    }
  }
}

// -------------------------------------------------------------
// Verification Run
// -------------------------------------------------------------
async function runDemo() {
  // In-memory mock database
  const mockDb = {
    records: new Map(),
    save: async (doc) => mockDb.records.set(doc.orderId, doc),
    update: async (id, patch) => {
      const cur = mockDb.records.get(id);
      mockDb.records.set(id, { ...cur, ...patch });
    },
  };

  // Mock payment gateway that simulates random downtime
  let simulateCrash = false;
  const mockPayment = {
    charge: async (amt) => {
      if (simulateCrash) throw new Error("503 Payment Gateway Network Timeout");
      return { txId: "TX_99410" };
    },
  };

  const service = new OrderService(mockDb, mockPayment);

  console.log("--- 1. Testing Successful Order Flow ---");
  const successOrder = await service.createOrder({ userId: "user_101", amount: 49.99 });
  console.log("Success Result:", successOrder);

  console.log("\n--- 2. Testing External Gateway Failure (Graceful Recovery) ---");
  simulateCrash = true;
  const failedOrder = await service.createOrder({ userId: "user_101", amount: 99.99 });
  console.log("Failure Handled Cleanly:", failedOrder);
}

runDemo();
```

---

## 7. Summary Cheat Sheet

- **What System Design is:** Planning how software, hardware, and networks cooperate to solve a business problem reliably at scale.
- **Functional vs. Non-Functional:** Functional is *what* the system does (APIs, features). Non-Functional is *how* it performs (latency, throughput, availability, durability).
- **System Boundary:** The line between code you control and external systems (like Stripe or email providers). Always expect external dependencies to fail.
- **Constraints vs. Assumptions:** A constraint is a fixed rule you cannot break (budget, cloud provider). An assumption is a temporary guess you make to keep moving.
- **4 Building Blocks:** Load Balancer $\to$ Stateless Node.js APIs $\to$ Memory Cache (Redis) $\to$ Persistent Database (Postgres).

### The 45-Second Interview Elevator Pitch
> *"When starting any system design interview, I never jump straight into drawing boxes or picking databases. Instead, I first define the core functional requirements and quantify the non-functional quality goals—such as latency, throughput, and availability SLAs. Next, I establish the system boundary to clarify what we control versus external dependencies like payment gateways or email services. Finally, I identify hard constraints and state explicit assumptions about traffic scale before proposing a clean, stateless architecture backed by caching and persistent storage."*

---

## 8. Practice Problems

### 8.1 Warm-Up: Separating Functional from Non-Functional
You are asked to design a URL Shortener like Bitly.
- **Problem:** Write down 3 functional requirements and 3 non-functional requirements for the service.
- *Hint 1:* What can a user click or submit? (Functional: create short URL, redirect to original URL).
- *Hint 2:* How fast must redirects be? (Non-Functional: p99 latency < 20ms, 99.99% availability).

### 8.2 Medium: Handling an Unreliable Third-Party API
Your service sends an SMS verification code whenever a new user signs up. The third-party SMS vendor has an SLA of only 95% availability (it drops 1 out of every 20 requests).
- **Problem:** How do you design your signup flow so an SMS vendor outage does not block users from creating an account?
- *Hint 1:* Should SMS sending be synchronous in the signup HTTP request, or asynchronous via a background message queue?
- *Hint 2:* How can a fallback SMS vendor be triggered if the primary vendor fails?

### 8.3 Advanced: Defining Availability SLAs Across Multiple Services
Your backend consists of an API Gateway (99.9% uptime) that calls a Payment Service (99.9% uptime) and a Database (99.9% uptime) in sequence.
- **Problem:** What is the maximum combined availability of the entire checkout flow? Why does combining independent services lower overall system uptime?
- *Hint 1:* Compute $0.999 \times 0.999 \times 0.999$.
- *Hint 2:* $0.999^3 \approx 0.997$ (99.7% uptime, meaning downtime increases from 43 minutes/month to over 2 hours/month!).
