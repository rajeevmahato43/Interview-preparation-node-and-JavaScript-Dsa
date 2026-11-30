# Day 7: Case Studies — Messaging, File Storage, and Capstone Review

Fast recall notes for main-course lectures 40–42. Covers real-time messaging, cloud file storage and sync, and the end-to-end senior system-design review checklist.

## Real-time messaging and cloud file storage

**1. Chat / Real-Time Messaging (WhatsApp / Slack)**

- **Persistent connections:** Clients hold stateful WebSockets (or SSE/long-poll fallback) to **Chat Gateways**; a Redis registry maps `user_id -> gateway_id`.
- **Routing & offline sync:** Gateway A writes the message to DB first, then routes via Pub/Sub/Kafka to Gateway B (if recipient is online) or pushes APNs/FCM + queues for **offline sync** when the client reconnects.
- **Storage & ordering:** Partition by `channel_id` and cluster by time-ordered Snowflake/UUIDv7 `message_id` (e.g., Cassandra/ScyllaDB). Guarantee ordering **per conversation**, not globally.
- **Receipts & deduplication:** Track `SENT` $\to$ `DELIVERED` $\to$ `READ`; clients send a `client_message_id` so reconnect retries do not show duplicate bubbles.

```text
[User A] ==WS==> [Gateway 1] -> [Message DB (channel_id, msg_id)]
                      |
               [Pub/Sub / Kafka] -> [Gateway 2] ==WS==> [User B]
```

**2. File Storage & Sync (Dropbox / Google Drive)**

- **Chunking & delta sync:** Split large files into fixed chunks (e.g., 4MB), hash each with SHA-256 (**Content-Addressable Storage**). Upload only changed or missing chunks directly to S3 via pre-signed URLs (multipart upload + deduplication).
- **Metadata vs Blobs:** Store folders, permissions, versions, and ordered chunk hashes in Postgres; store immutable binary chunks in Object Storage (S3).
- **Lifecycle, security, and sharing:** Run async **malware scanning** before publishing shared links; issue short-lived **signed download URLs**; handle soft-delete/version retention and background GC for unreferenced chunks.

**Full cases:** [Messaging](../../SystemDesign/system-design-lectures/day-40-case-study-messaging.md) | [File storage](../../SystemDesign/system-design-lectures/day-41-case-study-file-storage.md)

## End-to-end capstone review checklist

Use this loop to review any system design from start to finish:

1. **Scope & assumptions:** Separate core features from exclusions; confirm read/write ratios, payload size, and consistency targets.
2. **Capacity math:** Compute average/peak QPS, daily storage growth, and bandwidth; spot the first bottleneck (DB writes, hot keys, or fan-out).
3. **APIs & data ownership:** Define clear contracts, pagination, idempotency keys, and one source of truth per dataset.
4. **Trace normal + 2 failure paths:** Walk a happy request end-to-end, then trace what happens when the cache, queue, or primary DB fails.
5. **Reliability, security, & ops:** Add timeouts, bounded retries, outbox/dedup, auth/rate limits, RED/USE observability, and PITR restore drills.
6. **Honest alternatives:** Name one credible alternative (e.g., Postgres vs Cassandra, monolith vs microservices) and state what evidence would change your choice.

**Full lecture:** [Capstone and interview review](../../SystemDesign/system-design-lectures/day-42-capstone-and-interview-review.md)

## Quick summary

- **Messaging:** Route WebSockets via gateway registry + Pub/Sub; partition by `channel_id` with Snowflake IDs; deduplicate reconnects with `client_message_id`.
- **File Storage:** Separate Postgres metadata from S3 4MB SHA-256 chunks; upload via pre-signed URLs; scan files and clean orphan chunks asynchronously.
- **Capstone Loop:** Always tie capacity math $\to$ bottleneck $\to$ data/API choices $\to$ failure paths $\to$ honest trade-offs.

## Tricky points

1. **Messaging**
   - **1.1 Global ordering bottleneck:** Trying to sort every chat message globally across all users kills throughput—order strictly per `channel_id` using client/server sequence or Snowflake IDs.
   - **1.2 Silent WebSocket drops:** Mobile clients lose signal without closing TCP cleanly—use periodic heartbeat pings (`30–60s`) to prune dead sockets and switch to offline push.
2. **File storage**
   - **2.1 Orphan chunks on failed commit:** If chunks upload to S3 but metadata commit fails, unreferenced blobs stay billed forever unless a background sweep deletes unlinked chunks after a grace window.
   - **2.2 Concurrent offline edits:** Blindly overwriting chunks on reconnect loses work—create conflict copies or version branches when base version differs.
3. **Capstone review**
   - **3.1 Designing without failure paths:** Presenting only the happy diagram misses timeouts, duplicate deliveries, stale caches, and backup restoration.
