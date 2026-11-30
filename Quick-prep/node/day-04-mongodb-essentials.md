# Day 4: MongoDB Driver, Modeling, Indexes, and Transactions

Fast recall notes for main-course lectures 21–26. Covers `MongoClient` pooling, BSON/`ObjectId`, atomic CRUD and cursors, embedding vs referencing, aggregation and ESR indexing, transactions, and Express integration.

## Driver lifecycle, BSON, and CRUD

**1. `MongoClient` singleton and pooling**

Create one `MongoClient` at startup and share `client.db()` across requests (`maxPoolSize`, `minPoolSize`, `serverSelectionTimeoutMS`). Never create a client per request. Close `client.close()` during `SIGTERM`.

**2. BSON and `ObjectId`**

MongoDB stores BSON (supports `Date`, `ObjectId`, `Decimal128`, `Long`, binary). Validate external IDs with `ObjectId.isValid(id)` and convert strings with `new ObjectId(id)`—a raw string never matches an `ObjectId` `_id`.

**3. Cursors, atomic updates, and read/write concerns**

- **3.1 Cursors:** `find()` returns a streamable cursor; iterate with `for await (const doc of cursor)` instead of `.toArray()` on large sets to bound RAM.
- **3.2 Atomic updates:** Never read-modify-write in JS; use `$set`, `$inc`, `$push`, `$addToSet` with filter guards (`findOneAndUpdate({ _id, stock: { $gte: qty } }, { $inc: { stock: -qty } })`).
- **3.3 Concerns:** `writeConcern: { w: "majority" }` guarantees durability across replica set majority (higher latency than `w: 1`). `readConcern: "majority"` avoids reading rolled-back dirty writes.

**Full lecture:** [Driver lifecycle and BSON](../../Node/node-lectures/day-21-mongodb-driver-lifecycle-and-bson.md) | [CRUD from Node](../../Node/node-lectures/day-22-mongodb-crud-from-node.md)

## Access patterns and document shape

**1. Embedding vs referencing (16MB limit)**

Design documents around query shapes, respecting the **16MB per-document cap** and avoiding unbounded document growth (which forces costly on-disk reallocation):
- **Embed (1:few, bounded, read together):** Address inside user, items inside an order.
- **Reference (1:many unbounded, updated separately):** Logs, comments, or reviews stored in their own collection with `parentId`.

**2. Schema versioning and bucket pattern**

Add a `schemaVersion` field to evolve documents lazily without downtime migrations. Group high-frequency time-series events into fixed-size **buckets** (e.g., 1 document per sensor-hour) to cut index size and document count.

**Full lecture:** [Access patterns and document shape](../../Node/node-lectures/day-23-mongodb-access-patterns-and-document-shape.md)

## Aggregation pipelines and indexes

**1. Pipeline optimization**

Order stages **`$match` $\to$ `$sort` $\to$ `$limit`** first so MongoDB uses indexes and drops rows before `$group`, `$unwind`, or `$lookup`. Keep `$lookup` bounded and indexed on the foreign field.

**2. Compound indexes and the ESR rule**

Order compound index keys as **E**quality $\to$ **S**ort $\to$ **R**ange (`{ status: 1, createdAt: -1, age: 1 }`). Thanks to the **prefix rule**, an index `{ a: 1, b: 1, c: 1 }` supports queries on `a`, `(a, b)`, and `(a, b, c)`—not `b` alone.

**3. `explain("executionStats")` and covered queries**

Check for `IXSCAN` (not `COLLSCAN`) and confirm `totalDocsExamined` $\approx$ `nReturned`. If a projection requests only indexed fields (plus `{ _id: 0 }`), `totalDocsExamined === 0` (**covered query**—served straight from index RAM).

**Full lecture:** [Aggregation and index awareness](../../Node/node-lectures/day-24-mongodb-aggregation-and-index-awareness.md)

## Transactions, retries, and Express safety

**1. Single-doc atomicity, OCC, and ACID transactions**

Writes to a single document are always atomic. For safe updates without locks, use optimistic concurrency (`version` field in filter + `$inc: { version: 1 }`). For multi-document invariants, use a replica-set `ClientSession` with `session.withTransaction()` (automatically retries `TransientTransactionError` / `WriteConflict`) and always `await session.endSession()` in `finally`.

**2. Express repository safety and operator injection**

Never pass raw user objects into Mongo filters (`{ email: req.body.email }` fails if `req.body.email` is `{ "$ne": "" }`!). Validate inputs as primitives (`String` / schema) and reject `$`-prefixed keys and `$where`.

```js
// ❌ NoSQL operator injection if req.body.email is { "$gt": "" }
db.collection("users").findOne({ email: req.body.email });
// ✅ Validate primitive string first via schema before querying
```

**Full lecture:** [Atomicity, transactions, and retries](../../Node/node-lectures/day-25-mongodb-atomicity-transactions-and-retries.md) | [MongoDB in Express](../../Node/node-lectures/day-26-mongodb-in-express.md)

## Quick summary

- **Client & BSON:** Share one `MongoClient`; convert string IDs to `new ObjectId`; stream big queries via cursors.
- **Schema:** Embed bounded 1:few data; reference unbounded 1:many to stay far below 16MB.
- **Indexes:** Put `$match`/`$sort` first in aggregations; order compound keys by **ESR** (Equality, Sort, Range); verify with `explain("executionStats")`.
- **Safety:** Use `session.withTransaction()` on replica sets; strictly validate query fields against `{ $ne: ... }` operator injection.

## Tricky points

1. **Driver and CRUD**
   - **1.1 String `_id` returns `null`:** Querying `{ _id: "65f..." }` never matches an `ObjectId` `_id`.
   - **1.2 Read-modify-write lost updates:** Updating a count in JS and calling `$set` drops concurrent increments; use `$inc` with filter preconditions.
2. **Modeling and indexes**
   - **2.1 Unbounded embedded array:** Pushing every log/comment into one document hits the 16MB BSON limit and slows writes via document moves.
   - **2.2 Range before Sort breaks ESR:** Putting a range key before a sort key forces an in-memory `SORT` stage that fails past **100MB** RAM.
3. **Transactions and security**
   - **3.1 Standalone server transactions:** Multi-document transactions fail on a standalone MongoDB node—they require a **replica set**.
   - **3.2 NoSQL operator injection:** Passing unvalidated `req.body` fields into `findOne` lets attackers inject `{ "$ne": null }` to bypass auth.
