# Day 3: Replication, Sharding, Transactions, Consistency, Search, and Backups

Fast recall notes for main-course lectures 15–20. Covers replication and read scaling, sharding and hot partitions, ACID isolation, CAP/PACELC, CQRS/search read models, and backup/recovery.

## Replication, sharding, and transactions

**1. Replication and read-after-write consistency**

- **Primary-Replica:** Writes go to Primary; Replicas scale reads. Sync replication adds write latency; async replication creates **replication lag** (stale reads).
- **Read-your-writes:** After a user updates data, route that user's reads to Primary briefly (or check replica LSN) so they see their own edit.
- **Failover & Quorum:** Promote a replica on Primary failure (risk of lost unshipped async writes). In leaderless Dynamo stores, **$R + W > N$** guarantees overlap between read and write quorums.

**2. Vertical vs horizontal partitioning (sharding)**

- **Hash sharding (`hash(key) % N` or consistent hashing):** Spreads writes evenly, avoids hot ranges, but cannot do fast cross-shard range scans.
- **Range sharding:** Good for time/ID range scans, but current timestamps create hot partitions.
- **Key rule:** Pick a high-cardinality shard key matching your main query; queries missing the shard key force slow **scatter-gather** across all shards. Resharding needs consistent hashing or virtual shards to minimize data movement.

**3. Transactions, optimistic concurrency, and isolation**

- **Optimistic vs Pessimistic:** Optimistic concurrency uses a `version` check (`WHERE id = $1 AND version = $2`) for low-conflict writes; pessimistic locks (`FOR UPDATE`) block conflicting writes directly.
- **Isolation levels:** `Read Committed` (no dirty reads) $\to$ `Repeatable Read` / Snapshot (fixed start snapshot) $\to$ `Serializable` (prevents **write skew**—e.g., two doctors both going off-call when one must stay). Avoid distributed **2PC** across services because a coordinator crash locks participants.

**Full lectures:** [Replication](../../SystemDesign/system-design-lectures/day-15-replication-and-read-scaling.md) | [Sharding](../../SystemDesign/system-design-lectures/day-16-partitioning-and-sharding.md) | [Transactions and integrity](../../SystemDesign/system-design-lectures/day-17-transactions-and-data-integrity.md)

## Consistency models, search, and recovery

**1. Consistency models and CAP / PACELC**

- **CAP:** During a **network partition (P)**, choose **Consistency (C, linearizable—every read sees latest write)** or **Availability (A, every reachable node answers)**.
- **PACELC:** Even without partitions (**E**), choose **Latency (L)** vs **Consistency (C)**.
- **User-level models:** **Read-your-writes** (see own updates) and **Monotonic reads** (never jump backward to an older replica) are often enough without full linearizability.

**2. Search indexes and read models (CQRS)**

Separate transactional writes (Postgres) from full-text search/filtering (Elasticsearch using **inverted indexes** mapping tokens $\to$ doc IDs). Sync changes asynchronously via **CDC** (Debezium reading WAL $\to$ Kafka $\to$ search index). Expect small **indexing lag**; never treat the search index as the primary source of truth.

**3. Data lifecycle, backups, RPO, and RTO**

- **RPO (Recovery Point Objective):** Max acceptable data loss in time (e.g., 5 minutes).
- **RTO (Recovery Time Objective):** Max acceptable downtime to recover (e.g., 30 minutes).
- **PITR (Point-in-Time Recovery):** Base snapshot + WAL log replay up to the exact second before a bad `DELETE`. Enforce retention/archival rules to control storage cost.

**Full lectures:** [Consistency and CAP](../../SystemDesign/system-design-lectures/day-18-consistency-models-and-cap.md) | [Search and read models](../../SystemDesign/system-design-lectures/day-19-search-and-read-models.md) | [Lifecycle, backup, and recovery](../../SystemDesign/system-design-lectures/day-20-data-lifecycle-backup-and-recovery.md)

## Quick summary

- **Scale Data:** Replicate for reads (guard against lag with primary routing for recent writes); shard on high-cardinality query keys to avoid scatter-gather.
- **Integrity:** Use Snapshot/Serializable or optimistic versioning locally; avoid distributed 2PC.
- **CAP & Search:** Pick C or A under partitions (and L vs C normally); sync Postgres $\to$ CDC $\to$ Elasticsearch for search; maintain immutable PITR backups because replicas do not stop accidental deletes.

## Tricky points

1. **Replication and sharding**
   - **1.1 Replicas are not backups:** A mistaken `DROP TABLE` or bad update replicates straight to every replica—only snapshots + WAL PITR recover deleted data.
   - **1.2 Celebrity hot shard:** Sharding posts by `author_id` melts one shard when a celebrity posts; split hot keys or handle via separate read caches.
2. **Consistency and transactions**
   - **2.1 Write skew under Snapshot Isolation:** Two concurrent transactions read the same valid state and update *different* rows, breaking a shared invariant unless `Serializable` or `FOR UPDATE` is used.
   - **2.2 Backward time travel on reads:** Hitting Replica A (caught up) then Replica B (lagging 10s) makes data disappear on refresh unless sticky-replica or LSN checks ensure monotonic reads.
   - **2.3 Treating search as primary DB:** Elasticsearch is eventually consistent and lacks full ACID guarantees—always persist source-of-truth writes in your primary DB first.
