# Day 2: APIs, Data Models, Indexes, Caching, Queues, and CDN

Fast recall notes for main-course lectures 8–14. Covers API contracts/versioning, storage choices, B-tree vs LSM indexes, caching patterns, load balancing, queues vs logs, and object storage/CDNs.

## APIs, data models, and indexes

**1. API contracts, pagination, and versioning**

- **REST vs gRPC:** REST uses HTTP verbs + JSON (public/external friendly); gRPC uses HTTP/2 + Protobuf (fast internal service-to-service calls).
- **Contracts:** Validate inputs explicitly, use `Idempotency-Key` for safe write retries, and use **cursor pagination** (`WHERE id < :cursor LIMIT 20`) instead of slow `OFFSET` scans.
- **Versioning & compatibility:** Use additive non-breaking changes (optional fields, `/v1/` paths) so old clients do not break.

**2. Choosing a database and storage engine**

| Model | Strengths | Engine type | Best fit |
| --- | --- | --- | --- |
| Relational (Postgres) | ACID, joins, strong constraints | B-Tree ($O(\log n)$ reads) | Orders, payments, core entities |
| Document (MongoDB) | Flexible schema, embedded sub-docs | B-Tree | Catalogs, profiles, content |
| Key-Value (Redis) | Sub-ms RAM reads, TTL, counters | Hash / Skiplist | Caches, sessions, rate limits |
| Wide-Column (Cassandra) | High write throughput, linear scale | LSM-Tree (MemTable + WAL + SSTables) | Telemetry, logs, chat history |

> **B-Tree vs LSM:** B-Trees update pages in place (fast reads, slower random writes). LSM-Trees append sequentially to WAL + MemTable (fast writes, slower reads across SSTables without compaction/Bloom filters).

**3. Indexes, selectivity, and hot keys**

Add indexes for high-selectivity filters (`user_id`, `email`), not low-selectivity flags (`is_active`), and always bound query result sizes (`LIMIT`). Every extra index adds **write amplification** on `INSERT`/`UPDATE`. Watch **hot keys** where one popular ID overloads a single node.

**Full lectures:** [API design](../../SystemDesign/system-design-lectures/day-08-api-and-interface-design.md) | [Data modeling](../../SystemDesign/system-design-lectures/day-09-data-modeling-and-storage-choices.md) | [Indexes and query patterns](../../SystemDesign/system-design-lectures/day-10-indexes-and-query-patterns.md)

## Caching, load balancing, queues, and object delivery

**1. Caching patterns and stampedes**

- **Cache-aside:** App checks cache $\to$ on miss reads DB and sets TTL; on write updates DB and **deletes** cache key.
- **Write-through / Write-back:** Write-through writes cache + DB together (safe, slower writes); write-back flushes async (fast writes, crash can lose data).
- **Stampede protection:** When a hot key expires, use a mutex lock (`SET NX EX`) or early refresh so only one request hits the DB.

**2. Load balancing and stateless services**

- **L4 vs L7:** L4 routes TCP/UDP by IP/port (ultra-fast); L7 reads HTTP paths/headers/cookies and terminates TLS.
- **Stateless apps & draining:** Keep sessions in Redis, not server RAM, so any instance handles any request; use health checks and connection **draining** before shutting down instances.
- **Consistent hashing:** Maps servers and keys onto a ring with virtual nodes so adding/removing 1 node moves only ~$K/N$ keys.

**3. Queues vs logs, and backpressure**

- **Work Queue (SQS/RabbitMQ):** Messages are deleted once acknowledged (`ack`); good for independent background jobs.
- **Append-Only Log (Kafka):** Retains ordered events by offset; multiple **consumer groups** read independently and can replay history.
- Both need retry limits, **Dead-Letter Queues (DLQ)** for poison messages, and **backpressure** when consumers fall behind.

**4. Object storage and CDNs**

Keep heavy binaries (images, videos) out of app servers and databases. Issue short-lived **pre-signed URLs** for direct client upload/download to S3/object storage, and serve static/public reads through a **CDN** edge cache with `Cache-Control` headers (`max-age`, immutable hashed filenames for easy invalidation).

**Full lectures:** [Caching](../../SystemDesign/system-design-lectures/day-11-caching-fundamentals.md) | [Load balancing](../../SystemDesign/system-design-lectures/day-12-load-balancing-and-stateless-services.md) | [Queues and async](../../SystemDesign/system-design-lectures/day-13-queues-and-asynchronous-processing.md) | [Object storage and CDN](../../SystemDesign/system-design-lectures/day-14-object-storage-and-content-delivery.md)

## Quick summary

- **APIs & Storage:** Cursor pagination beats `OFFSET`; B-Trees optimize reads while LSM-Trees optimize writes; indexes cost write speed.
- **Cache & LB:** Invalidate (don't overwrite) in cache-aside; guard hot keys against stampedes; keep app servers stateless behind L7 LBs.
- **Queues & Media:** Pick queues for tasks and Kafka logs for replayable streams; upload blobs directly via pre-signed URLs and cache reads at the CDN.

## Tricky points

1. **Indexes and caches**
   - **1.1 Composite index left-prefix rule:** Index `(tenant_id, created_at)` speeds up `tenant_id` queries, not queries filtering only on `created_at`.
   - **1.2 Cache penetration:** Repeated queries for missing IDs miss cache and hammer the DB—cache short-TTL `null` placeholders or use a Bloom filter.
   - **1.3 Concurrent cache overwrite race:** Updating cache values instead of deleting on DB write lets a slower stale update overwrite a newer write.
2. **Scaling and queues**
   - **2.1 Stateful sticky sessions:** Keeping session data in local server memory breaks rolling deploys and autoscaling.
   - **2.2 Unbounded queue backlog:** Slow consumers without backpressure or DLQs exhaust broker memory/disk and delay healthy jobs.
   - **2.3 Public vs private CDN caching:** Caching authenticated user responses on a shared CDN without proper `Cache-Control: private` or signed URLs leaks user data.
