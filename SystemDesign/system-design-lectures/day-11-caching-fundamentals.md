# Day 11: Caching Fundamentals

<nav aria-label="Lecture navigation">

[← Previous: Day 10 - Indexes and Query Patterns](day-10-indexes-and-query-patterns.md) | [Roadmap](../system-design-roadmap.md) | [Next: Day 12 - Load Balancing and Stateless Services →](day-12-load-balancing-and-stateless-services.md)

</nav>

---

## Core Concepts

### 1. What is a Cache

A **cache** is a fast temporary memory store. It keeps a copy of data you recently read so the next request does not need to ask the slow database or disk.

Reading from memory (RAM, like Redis) takes under **1 millisecond**. Reading from a database on a hard disk takes **10 to 50 milliseconds**.

```javascript
// Node.js: Reading from memory cache vs slow database
const user = cache.get(`user:${id}`) || await database.findUser(id);
```

Imagine a chef in a restaurant kitchen:
- The **database** is the cold storage basement. Walking downstairs to get cheese takes 5 minutes.
- The **cache** is the small prep counter next to the grill. Grabbing sliced cheese takes 2 seconds.
- Counter space is small. When it is full, the chef throws away ingredients that have not been touched recently.

> [!NOTE]
> Reading from RAM is roughly **100,000 times faster** than reading from a physical hard disk or waiting for a relational database join.

---

### 2. Cache Hit, Cache Miss, and Hit Ratio

- **Cache Hit:** The requested key is in the cache. The app returns it immediately.
- **Cache Miss:** The key is not in the cache. The app must fetch it from the database, save a copy in the cache, and return it.

The **Hit Ratio** is the percentage of reads served directly by the cache:

$$\text{Hit Ratio} = \frac{\text{Cache Hits}}{\text{Cache Hits} + \text{Cache Misses}}$$

```javascript
// Quick Hit Ratio calculation in Node.js
const hitRatio = hits / (hits + misses);
console.log(`Cache Efficiency: ${(hitRatio * 100).toFixed(1)}%`);
```

> [!WARNING]
> A 95% hit ratio sounds great, but if the remaining 5% of misses run a heavy 2-second database query, that 5% will overload your database connection pool and crash your app.

---

### 3. Caching Patterns

A caching pattern decides how reads and writes move between your app, the cache, and the database.

```text
CACHE-ASIDE (LAZY LOADING)
App ──1. Check Cache──► Cache (Hit: Return data)
 │
 ├──2. (On Miss) Query DB──► Database
 │
 └──3. Save to Cache──► Cache
```

#### Cache-Aside (Lazy Loading)
The app checks the cache first. If missing, it reads the database, writes the result to the cache, and returns it.

```javascript
// Node.js: Cache-Aside pattern
async function getProduct(id) {
  // 1. Check cache first
  const cached = await redis.get(`product:${id}`);
  if (cached) return JSON.parse(cached); // Cache Hit

  // 2. Cache Miss: Query database
  const product = await db.query("SELECT * FROM products WHERE id = $1", [id]);

  // 3. Save in cache with 1-hour expiration
  await redis.set(`product:${id}`, JSON.stringify(product), "EX", 3600);
  return product;
}
```

#### Write-Through
The app writes data directly to the cache. The cache immediately writes that data to the database before telling the app it succeeded.
- **Good:** Cache data is always fresh. Readers never see stale data.
- **Bad:** Every write is slower because it must write to both cache and database.

#### Write-Behind (Write-Back)
The app writes only to the cache. The cache saves it in memory and writes it to the database in background batches every few seconds.
- **Good:** Ultra-fast writes (speed of RAM).
- **Bad:** If the cache crashes before saving to the database, recent data is permanently lost.

| Pattern | Read Speed | Write Speed | Stale Data Risk | Best Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Cache-Aside** | Fast on hit, slow on miss | Fast | Low | General APIs, user profiles, catalog |
| **Write-Through** | Fast | Slow (2 writes) | Zero | Payment status, user permissions |
| **Write-Behind** | Fast | Fastest (RAM only) | High (loss on crash) | View counters, click tracking, logs |

---

### 4. Cache Invalidation and The Stale Refill Race

**Cache invalidation** means deleting or updating cached data when the database changes so users do not see old, wrong data.

#### The Big Question: Update Database First or Delete Cache First?
Always **update the database first, then delete the cache key**.

Look at the bug that happens if you delete the cache first:

```text
Time   Reader Request                      Writer Request
────   ──────────────                      ──────────────
T1                                         1. Deletes cache key "price" ($10 removed)
T2     2. Checks cache -> MISS
T3     3. Reads DB -> gets old price ($10)
T4                                         4. Updates DB price to $20 and commits
T5     5. Writes $10 into cache!
Result: The cache now holds STALE price $10 until expiration!
```

```javascript
// ✅ CORRECT: Update database first, then delete cache key
async function updateProductPrice(id, newPrice) {
  await db.query("UPDATE products SET price = $1 WHERE id = $2", [newPrice, id]);
  await redis.del(`product:${id}`); // Invalidate cache after commit
}

// ❌ ANTI-PATTERN: Deleting cache before database update commits
async function badUpdateProductPrice(id, newPrice) {
  await redis.del(`product:${id}`); // RACE HAZARD: Reader can refill old value!
  await db.query("UPDATE products SET price = $1 WHERE id = $2", [newPrice, id]);
}
```

---

### 5. The Three Production Cache Disasters

```text
1. STAMPEDE    ──► Hot key expires ──► 5,000 requests hit DB at once ──► DB crashes!
2. PENETRATION ──► Query for fake ID ──► Cache miss, DB empty ──► Attack bypasses cache!
3. AVALANCHE   ──► 10,000 keys expire at midnight at once ──► Sudden traffic flood!
```

#### 5.1 Cache Stampede (Thundering Herd)
A popular key (like the homepage banner) expires. At that exact millisecond, 5,000 requests arrive, find a cache miss, and all query the database at once.

**The Fix: Single-Flight Request Coalescing (Promise Deduplication)**
If 50 requests ask for the same product while the database query is running, make all 50 wait for **one single database Promise**.

```javascript
// Node.js: Single-Flight Promise Coalescing
const inFlight = new Map();

function fetchWithSingleFlight(key, fetchFromDbFn) {
  // If a DB query is already in-flight for this key, share the same Promise!
  if (inFlight.has(key)) {
    return inFlight.get(key);
  }

  const promise = fetchFromDbFn().finally(() => {
    inFlight.delete(key); // Clean up when done
  });

  inFlight.set(key, promise);
  return promise;
}
```

#### 5.2 Cache Penetration
An attacker requests keys that do not exist in your database (like `user:-99999`). The cache misses, the database finds nothing, and nothing gets cached. Every repeated request hits the database.

**The Fix: Negative Caching**
Store the empty result (`null`) in the cache with a short 30-second expiration.

```javascript
// Node.js: Negative Caching
async function getUser(id) {
  const cached = await redis.get(`user:${id}`);
  if (cached === "NULL") return null; // Block penetration directly from cache!
  if (cached) return JSON.parse(cached);

  const user = await db.findUser(id);
  if (!user) {
    // Cache the empty result for 30 seconds
    await redis.set(`user:${id}`, "NULL", "EX", 30);
    return null;
  }

  await redis.set(`user:${id}`, JSON.stringify(user), "EX", 3600);
  return user;
}
```

#### 5.3 Cache Avalanche
Thousands of keys are saved with the exact same expiration (like `TTL = 3600`). When 1 hour passes, all keys expire at the exact same second, flooding the database.

**The Fix: TTL Jitter**
Add a small random number of seconds to the expiration time so keys expire smoothly across several minutes.

```javascript
// Node.js: Add random jitter to TTL
function getJitteredTTL(baseSeconds = 3600, jitterSeconds = 300) {
  const randomJitter = Math.floor(Math.random() * jitterSeconds);
  return baseSeconds + randomJitter; // e.g., 3600 to 3900 seconds
}

await redis.set(key, JSON.stringify(data), "EX", getJitteredTTL());
```

---

### 6. Cache Eviction vs. Expiration

- **Expiration (TTL):** A key is removed because its timer ran out.
- **Eviction:** The cache memory is full (`maxmemory`), so Redis forcefully discards older keys to make room for new writes.

| Eviction Policy | What It Deletes | When to Use |
| :--- | :--- | :--- |
| **allkeys-lru** | Keys not used recently (**Least Recently Used**) | General web apps with hot and cold data |
| **allkeys-lfu** | Keys used least often (**Least Frequently Used**) | When popular items stay popular over time |
| **volatile-ttl** | Keys with active TTL closest to expiring | When temporary cached pages can be rebuilt |
| **noeviction** | Nothing. Returns an error on new writes | When cache is used as primary database |

---

## 7. Runnable Node.js Implementation

This complete Node.js module demonstrates a production **Cache-Aside Client** with single-flight request coalescing, negative caching, and TTL jitter.

```javascript
// Node.js Production Implementation: Cache-Aside with Stampede & Penetration Defense
// File: cache-service.js

class CacheService {
  constructor() {
    this.store = new Map();         // Fast in-memory cache
    this.inFlight = new Map();      // Single-flight promise tracker
  }

  // Generate TTL with random jitter (+/- 10%)
  getExpiry(baseMs = 5000) {
    const jitter = (Math.random() * 0.2 - 0.1) * baseMs;
    return Date.now() + Math.round(baseMs + jitter);
  }

  // ✅ CORRECT: Cache-Aside with Single-Flight and Negative Caching
  async get(key, fetchFromDbFn) {
    const entry = this.store.get(key);

    // 1. Cache Hit
    if (entry && entry.expiresAt > Date.now()) {
      return { data: entry.value, source: "CACHE" };
    }

    // 2. Single-Flight Coalescing: join in-flight query if one is running
    if (this.inFlight.has(key)) {
      const data = await this.inFlight.get(key);
      return { data, source: "COALESCED_DB" };
    }

    // 3. Cache Miss: start single DB query
    const promise = (async () => {
      try {
        const result = await fetchFromDbFn();

        // 4. Negative Caching for missing items
        if (result === null || result === undefined) {
          this.store.set(key, { value: null, expiresAt: Date.now() + 2000 });
          return null;
        }

        // 5. Store valid result
        this.store.set(key, { value: result, expiresAt: this.getExpiry(5000) });
        return result;
      } finally {
        this.inFlight.delete(key); // Clear active promise
      }
    })();

    this.inFlight.set(key, promise);
    const data = await promise;
    return { data, source: "DB" };
  }

  // ✅ CORRECT: Invalidate on write
  async update(key, updateDbFn) {
    const result = await updateDbFn();
    this.store.delete(key); // Invalidate after DB update
    return result;
  }
}

// -------------------------------------------------------------
// Verification Run
// -------------------------------------------------------------
async function runDemo() {
  const cache = new CacheService();
  let dbQueries = 0;

  const mockDb = async (id) => {
    dbQueries++;
    await new Promise((r) => setTimeout(r, 100)); // 100ms slow query
    return { id, name: "Mechanical Keyboard", price: 99 };
  };

  console.log("--- 1. Testing Cache Stampede (5 simultaneous requests) ---");
  const responses = await Promise.all([
    cache.get("item:1", () => mockDb(1)),
    cache.get("item:1", () => mockDb(1)),
    cache.get("item:1", () => mockDb(1)),
    cache.get("item:1", () => mockDb(1)),
    cache.get("item:1", () => mockDb(1)),
  ]);

  console.log("Sources:", responses.map((r) => r.source));
  console.log(`DB Queries Run: ${dbQueries} (Expected: 1)`);

  console.log("\n--- 2. Testing Cache Hit ---");
  const hit = await cache.get("item:1", () => mockDb(1));
  console.log("Source:", hit.source, "| Data:", hit.data.name);

  console.log("\n--- 3. Testing Cache Penetration (Missing Item) ---");
  const miss1 = await cache.get("item:999", async () => {
    dbQueries++;
    return null; // Item does not exist in DB
  });
  console.log("First request for missing item -> Source:", miss1.source, "| Data:", miss1.data);

  const miss2 = await cache.get("item:999", async () => {
    throw new Error("DB should never be called because null is cached!");
  });
  console.log("Second request for missing item -> Source:", miss2.source, "| Data:", miss2.data);
}

runDemo();
```

---

## 8. Summary Cheat Sheet

- **What a cache does:** Keeps data in fast RAM so you do not hit the slow database.
- **Cache-Aside flow:** Check cache first. On miss, read database and write to cache. On write, update database first, then delete cache key.
- **Cache Stampede (Thundering Herd):** Thousands of requests hit an expired key at once. Fix with **Single-Flight** promise sharing.
- **Cache Penetration:** Requests for non-existent IDs bypass cache. Fix by caching `null` (**Negative Caching**) for 30 seconds.
- **Cache Avalanche:** Many keys expire at the exact same second. Fix with **TTL Jitter** (add random seconds).
- **Eviction vs Expiration:** Expiration happens when the key's timer runs out. Eviction happens when RAM is full and Redis discards older keys (like LRU).

### The 45-Second Interview Elevator Pitch
> *"In high-traffic systems, I use the Cache-Aside pattern with Redis to protect the database from read overload. On reads, the app checks Redis first and refills from the database on a miss. On writes, I update the database first and delete the cache key post-commit to prevent stale refill races. To prevent cache stampedes when hot keys expire, I use single-flight promise coalescing in Node.js so only one database query runs while other concurrent requests wait for that result. Finally, I add random jitter to TTLs to avoid cache avalanches, and cache empty results with short TTLs to guard against cache penetration."*

---

## 9. Practice Problems

### 9.1 Warm-Up: Flash Sale Product Pricing
A product drops price from \$100 to \$70 at 12:00:00 PM.
- **Problem:** If you cache the product with a 10-minute TTL, users will see the old \$100 price until 12:10:00 PM. How do you ensure users see \$70 immediately at 12:00:00 PM?
- *Hint 1:* What happens if your admin tool actively deletes the cache key at 12:00:00 PM?
- *Hint 2:* Why is active invalidation on mutation better than waiting for TTL expiration?

### 9.2 Medium: Multilingual User Profile
A developer caches user profiles using the key `user:${id}`. Users who switch their app from English to Spanish still see English text.
- **Problem:** What is wrong with the cache key, and how do you fix it?
- *Hint 1:* Does the cached data depend on more than just the user ID?
- *Hint 2:* Key format: `user:${id}:locale:${locale}`.

### 9.3 Advanced: Distributed Lock for Heavy Cache Rebuild
A complex analytics report takes 8 seconds of database calculation to generate. Single-flight only works inside one single Node.js process, but you have 20 server instances behind a load balancer.
- **Problem:** When the report key expires in Redis, how do you ensure only 1 out of the 20 Node.js servers runs the 8-second calculation?
- *Hint 1:* Look up Redis distributed locks using `SET key value NX PX 10000`.
- *Hint 2:* If server 1 gets the lock, what should the other 19 servers do while waiting?
