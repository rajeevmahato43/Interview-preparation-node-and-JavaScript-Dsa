# Day 6: Case Studies — URL Shortener, Rate Limiter, Notifications, Social Feed

Fast recall notes for main-course lectures 36–39. Summarizes core decisions, data paths, bottlenecks, and trade-offs for four classic backend designs.

## URL shortener and rate limiter

**1. URL Shortener**

- **Key generation:** 7-char Base62 (`[0-9a-zA-Z]`) gives $62^7 \approx 3.5\text{T}$ links. Avoid MD5/SHA truncation (collisions); use an auto-increment/Snowflake counter encoded in Base62 or a pre-generated **Key Generation Service (KGS)** batching unused keys into app RAM.
- **Read path (read-heavy ~100:1):** Check Redis cache (hot 20% links) $\to$ fallback to DB (`short_code` primary/unique index).
- **301 vs 302 redirect:** `301` (Permanent) lets browsers cache locally (saves server hits, loses analytics); `302`/`307` (Temporary) hits your server every click (tracks analytics/geo).
- **Abuse & expiration:** Rate-limit creation, scan target URLs for malware/phishing, and clean expired links via TTL + async cleanup.

**2. Distributed Rate Limiter**

| Algorithm | Burst handling | Memory | Best for |
| --- | --- | --- | --- |
| Token Bucket | Allows burst up to capacity $B$ | Low (count + timestamp) | Standard APIs |
| Leaky Bucket | Smooth fixed output rate | Queue size | Protecting downstream DBs |
| Fixed Window | 2x spike across minute boundary | Very low (1 counter) | Simple coarse limits |
| Sliding Window Log / Counter | Smooth & accurate across boundary | High (`ZSET`) / Low (2 buckets) | Strict per-user/IP quotas |

- **Atomicity & failure mode:** Run read-check-increment atomically in Redis (Lua script or `INCR` + `EXPIRE`), never separate `GET` + `SET`. Choose **fail-open** (allow traffic if Redis dies—protect UX) vs **fail-closed** (block—protect security/billing).

**Full cases:** [URL shortener](../../SystemDesign/system-design-lectures/day-36-case-study-url-shortener.md) | [Rate limiter](../../SystemDesign/system-design-lectures/day-37-case-study-rate-limiter.md)

## Notification service and social feed

**1. Notification Service**

- **Priority queues:** Separate critical OTPs/alerts from bulk marketing emails so promotions never delay login codes.
- **Flow:** API validates user preferences/opt-outs $\to$ stores notification record (`PENDING`) $\to$ pushes to priority queue $\to$ workers render templates, respect provider rate limits, and call APNs/FCM/Twilio/SendGrid.
- **Reliability:** Deduplicate with `notification_id` so retries do not double-text; add circuit breakers + secondary vendor fallback + DLQ for failed deliveries.

**2. Social Timeline Feed**

- **Fan-out-on-write (Push):** Post writes push post IDs into every follower's Redis timeline list. Fast $O(1)$ feed reads (`LRANGE`), but celebrity posts (50M followers) trigger 50M writes and lag.
- **Fan-out-on-read (Pull):** Query recent posts from followed accounts at read time and merge-sort. Zero write amplification, slow reads when following thousands.
- **Hybrid (Best balance):** Push for regular users ($< 10\text{k–}25\text{k}$ followers); skip push for celebrities and merge their cached recent posts at read time. Use cursor pagination on feed timestamps/IDs.

```text
Normal post  -> [Push Worker] -> Follower Redis timelines
Celebrity    -> Author cache only -> Merged on read with user's Redis timeline
```

**Full cases:** [Notification service](../../SystemDesign/system-design-lectures/day-38-case-study-notification-service.md) | [Social feed](../../SystemDesign/system-design-lectures/day-39-case-study-social-feed.md)

## Quick summary

- **URL Shortener:** KGS or Base62 counter avoids hash collisions; cache top links in Redis; pick `301` (caching) vs `302` (analytics).
- **Rate Limiter:** Atomic Redis Lua/counters stop race conditions; choose Token Bucket or Sliding Window; decide fail-open vs fail-closed explicitly.
- **Notifications & Feed:** Split priority queues + vendor fallback + idempotent IDs; use hybrid push/pull fan-out to prevent celebrity write storms.

## Tricky points

1. **URL shortener and rate limiter**
   - **1.1 Predictable sequential short URLs:** Exposing raw `Base62(1, 2, 3)` lets scrapers enumerate every link—add obfuscation/Feistel mapping or pre-generated random KGS keys.
   - **1.2 Non-atomic Redis `GET` then `SET`:** Concurrent bursts read the same count and bypass the limit unless updated atomically in Lua or `INCR`.
2. **Notifications and feeds**
   - **2.1 Marketing blast blocking OTPs:** Putting all notification types in one shared FIFO queue delays 2FA codes by minutes during newsletters.
   - **2.2 Unbounded celebrity push:** Pushing a single celebrity post to tens of millions of follower lists starves queue workers and blows up Redis RAM.
