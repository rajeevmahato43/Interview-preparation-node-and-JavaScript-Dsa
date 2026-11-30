# Day 5: PostgreSQL Pooling, Parameterized SQL, Performance, and MVCC

Fast recall notes for main-course lectures 27–32. Covers `pg.Pool` lifecycle, parameterized SQL, relational constraints and error codes, joins/indexes/`EXPLAIN`, MVCC, isolation, locking, and Express integration.

## `pg.Pool` lifecycle and parameterized SQL

**1. `pg.Pool` vs `pg.Client`**

One shared `pg.Pool` reuses TCP connections across requests (`max`, `idleTimeoutMillis`, `connectionTimeoutMillis`). Always attach `pool.on("error", ...)` for idle disconnects and call `await pool.end()` on `SIGTERM`.
- **`pool.query()`:** Auto-checks out, runs one statement, and releases.
- **`pool.connect()`:** Checks out one pinned client for multi-step transactions—**must** call `client.release()` inside `finally`.

**2. Parameterized queries, `RETURNING`, JSONB, and batches**

Pass values with `$1, $2` so the query plan treats them strictly as data, never SQL grammar. Use `RETURNING id, created_at` to avoid a second `SELECT`. Parameters cannot substitute table/column names—allowlist dynamic sort columns or escape identifiers with `pg-format` (`%I`).

- **JSONB & NULLs:** Query JSONB with `->>` / `@>` (index with GIN). Remember `col = NULL` is always unknown—use `IS NULL` / `IS NOT DISTINCT FROM`.
- **Batch inserts:** Pass column arrays with `UNNEST($1::text[], $2::int[])` instead of looping 500 single `INSERT`s.

```js
// ✅ Parameterized value ($1) + allowlisted sort column
const SORT_COLS = new Set(["created_at", "price"]);
const orderCol = SORT_COLS.has(req.query.sort) ? req.query.sort : "created_at";
const { rows } = await pool.query(`SELECT id FROM orders WHERE user_id = $1 ORDER BY ${orderCol} DESC`, [userId]);
```

**Full lecture:** [PostgreSQL pool lifecycle](../../Node/node-lectures/day-27-postgresql-and-pg-pool-lifecycle.md) | [Parameterized SQL CRUD](../../Node/node-lectures/day-28-parameterized-sql-crud.md)

## Relational correctness, joins, and query plans

**1. Constraints, migrations, and SQLSTATE error codes**

Enforce invariants inside Postgres (`PRIMARY KEY`, `FOREIGN KEY ... ON DELETE RESTRICT | CASCADE`, `UNIQUE`, `CHECK`, `NOT NULL`). Store money in integer cents or `NUMERIC(12, 2)`, never floating-point `REAL`/`FLOAT`. Map known `err.code` values in repositories:
- **`23505` (`unique_violation`):** Map to HTTP `409 Conflict`.
- **`23503` (`foreign_key_violation`):** Map to HTTP `400` or `404`.
- **`40P01` (`deadlock_detected`):** Safe to retry transaction.

Zero-downtime migrations add nullable columns first, backfill in batches, then add `NOT NULL` (`NOT VALID` + `VALIDATE CONSTRAINT`).

**2. SQL execution order, joins, CTEs, and `EXPLAIN (ANALYZE, BUFFERS)`**

Logical SQL order: `FROM/JOIN` $\to$ `WHERE` $\to$ `GROUP BY` $\to$ `HAVING` $\to$ `SELECT` $\to$ `DISTINCT` $\to$ `ORDER BY` $\to$ `LIMIT`. Avoid **N+1 queries** by fetching with `JOIN` or `WHERE id = ANY($1)`. Inspect slow plans with `EXPLAIN (ANALYZE, BUFFERS)`: look for `Seq Scan` on big tables, wrong row estimates, or high shared buffer reads.

**Full lecture:** [Relational correctness](../../Node/node-lectures/day-29-relational-correctness-for-apis.md) | [SQL composition and performance](../../Node/node-lectures/day-30-sql-composition-and-performance-awareness.md)

## Transactions, MVCC, isolation, locks, and Express

**1. Transactions on a pinned client**

Never run `BEGIN`/`COMMIT` with `pool.query()`—each call may hit a different connection! Check out one `client = await pool.connect()`, wrap in `try { BEGIN ... COMMIT } catch { ROLLBACK; throw } finally { client.release() }` (a reusable `withTransaction(fn)` helper).

**2. MVCC and isolation levels**

Under **MVCC**, each `UPDATE` writes a new row version (old dead tuples are cleaned by `VACUUM`), so **readers never block writers and writers never block readers**.

| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read / Serialization Anomaly |
| --- | --- | --- | --- |
| `READ COMMITTED` (Postgres default) | No | Possible (each statement gets fresh snapshot) | Possible |
| `REPEATABLE READ` | No | No (transaction keeps start snapshot) | Write-skew possible; throws `40001` on write conflict |
| `SERIALIZABLE` | No | No | No (retries needed on `40001`) |

**3. Row locking and `statement_timeout`**

Use `SELECT ... FOR UPDATE` inside a transaction to lock balances before deducting. Use **`FOR UPDATE SKIP LOCKED`** for Postgres-backed worker queues so multiple workers grab distinct unlocked jobs without waiting. Set `statement_timeout` (per pool or transaction) so runaway queries do not lock up pool connections.

```sql
-- ✅ Concurrent worker queue without lock contention
SELECT id, payload FROM jobs WHERE status = 'PENDING' ORDER BY id FOR UPDATE SKIP LOCKED LIMIT 1;
```

**Full lecture:** [Transactions, MVCC, and locks](../../Node/node-lectures/day-31-postgresql-transactions-mvcc-and-locks.md) | [PostgreSQL in Express](../../Node/node-lectures/day-32-postgresql-in-express.md)

## Quick summary

- **Pool & SQL:** Use `pool.query` for single queries, `pool.connect` + `finally { client.release() }` for transactions; parameterize all values with `$1`.
- **Integrity & Speed:** Enforce `UNIQUE`/`FK`/`CHECK` in Postgres; map `23505` to `409`; check `EXPLAIN (ANALYZE, BUFFERS)` for `Seq Scan` and index foreign keys manually.
- **MVCC & Locks:** Readers do not block writers; use `FOR UPDATE` for critical balances, `FOR UPDATE SKIP LOCKED` for queues, and `statement_timeout` to cap slow queries.

## Tricky points

1. **Pooling and SQL**
   - **1.1 `pool.query("BEGIN")` bug:** Runs `BEGIN`, `INSERT`, and `COMMIT` on different pool connections, breaking atomicity and leaking open transactions.
   - **1.2 Missing `client.release()` on error:** Leaks a connection on every exception until the entire API freezes waiting for pool slots.
   - **1.3 Wrapping indexed columns in functions:** `WHERE LOWER(email) = $1` skips a plain B-tree index on `email`—create an expression index on `LOWER(email)`.
2. **Schema and plans**
   - **2.1 Unindexed foreign keys:** Postgres creates indexes for `PRIMARY KEY` and `UNIQUE`, **not** `FOREIGN KEY`—deleting a parent row causes a full `Seq Scan` on child tables.
   - **2.2 `col = NULL` returns 0 rows:** In SQL, `NULL = NULL` is `UNKNOWN`, not `TRUE`—always write `IS NULL` or `IS NOT DISTINCT FROM`.
3. **MVCC and locks**
   - **3.1 Deadlock (`40P01`):** Tx A locks row 1 then row 2 while Tx B locks row 2 then row 1—always sort IDs before `FOR UPDATE`.
   - **3.2 Long idle-in-transaction:** An uncommitted transaction stops `VACUUM` from reclaiming dead tuples, causing table bloat across the database.
