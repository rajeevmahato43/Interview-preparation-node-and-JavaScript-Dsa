# Day 2: Events, Streams, HTTP, Networking, Workers, and Diagnostics

Fast recall notes for main-course lectures 7–12. Covers `EventEmitter` and timers, streams and backpressure, `node:http`, TCP/DNS/TLS timeouts, Worker Threads vs Child Processes, and diagnostics.

## Events, timers, and resource ownership

**1. `EventEmitter` behavior**

- **1.1 Synchronous dispatch:** `emitter.emit()` calls all listeners **synchronously** in registration order—not on the next tick.
- **1.2 Special `"error"` event:** Emitting `"error"` with no `"error"` listener crashes the Node process.
- **1.3 Listener leaks:** More than 10 listeners trigger `MaxListenersExceededWarning`; clean up with `.once()`, `removeListener`, or `{ signal: abortController.signal }`.

**2. Timers and `unref()`**

Open timers/sockets keep the event loop alive. Calling `timer.unref()` lets Node exit naturally when only that background timer remains. `node:timers/promises` (`setTimeout(ms, val, { signal })`) supports `await` and cancellation.

**Full lecture:** [Events, timers, and resource ownership](../../Node/node-lectures/day-07-events-timers-and-resource-ownership.md)

## Streams and backpressure

**1. Four stream types and modes**

`Readable` (source), `Writable` (sink), `Duplex` (independent read + write, like TCP socket), `Transform` (computes output from input, like gzip from `"node:stream"` / `"node:zlib"`). Readable streams start **paused** and enter **flowing** mode when attaching `"data"`, `.pipe()`, or `for await...of`.

**2. Backpressure and `highWaterMark`**

Backpressure protects RAM when a fast producer feeds a slow consumer. When `writable.write(chunk)` returns `false`, its buffer reached `highWaterMark` (default 16KB bytes, or 16 objects in `objectMode`)—pause writing until `"drain"` fires.

**3. `pipeline` vs `pipe`, and async iteration**

`readable.pipe(writable)` does **not** forward errors or destroy upstream streams, leaking file descriptors. Always use `stream/promises` `pipeline()` or `for await (const chunk of readable)` (auto-manages backpressure and cleanup).

```js
import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { createGzip } from "node:zlib";

// ✅ Propagates errors and closes all FDs automatically
await pipeline(createReadStream("in.log"), createGzip(), createWriteStream("in.log.gz"));
```

**Full lecture:** [Streams and backpressure](../../Node/node-lectures/day-08-streams-and-backpressure.md)

## Node HTTP, networking, DNS, TLS, and timeouts

**1. `node:http` primitives**

`req` (`IncomingMessage`) is a `Readable` stream; `res` (`ServerResponse`) is a `Writable` stream. Send headers once via `res.writeHead` before body writes. Reuse outbound TCP/TLS sockets with **HTTP keep-alive** (`http.Agent({ keepAlive: true })`, default on in modern Node `fetch`/agents) to skip repeated handshakes.

**2. DNS, TLS, and client timeouts**

- **2.1 `dns.lookup` vs `dns.resolve`:** `dns.lookup()` runs inside the **4-thread libuv pool** (slow DNS can starve `fs` calls); `dns.resolve*()` uses non-blocking c-ares network queries directly.
- **2.2 Timeout layers:** Separate **connect timeout** (TCP/TLS setup), **request/deadline timeout** (`AbortSignal.timeout(ms)`), and **idle socket timeout** (`server.requestTimeout`, `headersTimeout`, `keepAliveTimeout`).
- **2.3 Keep-alive race:** Set Node server `keepAliveTimeout` slightly *higher* than your reverse proxy/ALB idle timeout (for example, 65s vs 60s) to avoid `502 Bad Gateway` race resets.

**Full lecture:** [Node HTTP fundamentals](../../Node/node-lectures/day-09-node-http-fundamentals.md) | [Networking, DNS, TLS, and timeouts](../../Node/node-lectures/day-10-networking-dns-tls-and-timeouts.md)

## Workers, child processes, testing, and diagnostics

**1. Worker Threads vs Child Processes vs Cluster**

| Mechanism | Memory | Communication | Best for |
| --- | --- | --- | --- |
| `node:worker_threads` | Shared process, isolated V8 heaps (`SharedArrayBuffer` possible) | `MessagePort` / structured clone | CPU-heavy JS (crypto, parsing, image math) |
| `node:child_process` (`spawn`/`fork`) | Separate OS process & memory | OS pipes / IPC | Running external binaries or strong crash isolation |
| `node:cluster` | Multiple OS processes sharing one port | IPC | Multi-core HTTP scaling (or run multiple containers) |

> **Note:** Spawning a new Worker per request is slower than a fixed-size **worker pool**. Pass `Transferable` `ArrayBuffer`s to avoid structured-clone copying.

**2. Native testing, diagnostics, and shutdown**

- **2.1 Built-in tools:** `node:test` + `node:assert/strict` for zero-dependency unit/mock tests; `perf_hooks` (`monitorEventLoopDelay`) for loop lag; `diagnostics_channel` for low-overhead instrumentation.
- **2.2 Profiling & snapshots:** `--cpu-prof` finds hot sync functions; `v8.writeHeapSnapshot()` exposes retained memory leaks.
- **2.3 Graceful shutdown:** Call `server.close()`, stop idle keep-alive sockets (`server.closeIdleConnections()`), drain worker pools/DB clients, and exit within Kubernetes `terminationGracePeriodSeconds`.

**Full lecture:** [Worker threads and child processes](../../Node/node-lectures/day-11-worker-threads-and-child-processes.md) | [Testing, diagnostics, and shutdown](../../Node/node-lectures/day-12-testing-diagnostics-observability-and-shutdown.md)

## Quick summary

- **Events & Timers:** `emit()` is sync; always handle `"error"`; clean up listeners with `{ signal }`; `.unref()` background timers.
- **Streams:** Respect `write() === false` + `"drain"`; always compose with `stream/promises` `pipeline()`, never raw `.pipe()`.
- **HTTP & Network:** `dns.lookup` uses the libuv thread pool; align `keepAliveTimeout` > LB timeout; enforce `AbortSignal.timeout`.
- **Workers & Ops:** Use a fixed Worker Thread pool for CPU tasks, `child_process.spawn` for external commands, and `monitorEventLoopDelay` + `server.close()` in production.

## Tricky points

1. **Events and streams**
   - **1.1 Unhandled `"error"` crash:** An `EventEmitter` (including streams) without an `"error"` listener crashes the whole Node process on error.
   - **1.2 Ignoring `write() === false`:** Pushing chunks into a slow socket without waiting for `"drain"` buffers gigabytes in RAM and causes OOM.
   - **1.3 `pipe()` FD leaks:** If a middle stream in `a.pipe(b).pipe(c)` fails, `a` and `c` stay open forever.
2. **HTTP and networking**
   - **2.1 Load balancer `502` resets:** If Node's `keepAliveTimeout` (default 5s in older versions) closes a socket right as Nginx/ALB reuses it, clients get `502`.
   - **2.2 Timeout does not cancel remote DB/API:** `AbortController` stops waiting on the client socket, but the downstream server may still finish the work unless it propagates cancellation.
   - **2.3 Slow `dns.lookup` starving `fs`:** Flooding `dns.lookup` saturates all 4 libuv threads and blocks unrelated file I/O.
3. **Workers and shutdown**
   - **3.1 Worker IPC copy cost:** Sending huge JSON objects to Worker Threads copies them via structured clone—use `SharedArrayBuffer` or transfer `ArrayBuffer` ownership.
   - **3.2 Hanging shutdown on keep-alive:** `server.close()` waits for idle HTTP keep-alive connections unless `closeIdleConnections()` or `Connection: close` is used.
