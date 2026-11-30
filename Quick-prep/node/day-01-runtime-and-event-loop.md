# Day 1: Runtime, Event Loop, Modules, Process, Files, and Buffers

Fast recall notes for main-course lectures 1–6. Covers Node runtime architecture, libuv event loop phases, CJS vs ESM, process lifecycle, safe file I/O, and `Buffer` safety.

## Runtime architecture and event loop

**1. V8, Node APIs, and libuv**

- **1.1 V8:** Compiles and runs JS on one main thread.
- **1.2 Node APIs:** Host bindings (`process`, `Buffer`, `node:fs`, `node:http`).
- **1.3 libuv:** Runs the event loop and handles async I/O—uses OS non-blocking kernels (`epoll`/`kqueue`/`IOCP`) for network sockets, and a **worker thread pool** (default 4 threads, `UV_THREADPOOL_SIZE` up to 1024) for `fs.*`, `dns.lookup`, `crypto` (`pbkdf2`/`scrypt`), and `zlib`.
- **1.4 Concurrency vs parallelism:** One thread interleaves I/O (concurrency); multiple cores or Worker Threads run CPU work at the exact same time (parallelism).

**2. Event loop phases and microtask priority**

The loop cycles through 6 phases: **Timers** (`setTimeout`/`setInterval`) $\to$ **Pending Callbacks** $\to$ **Idle/Prepare** $\to$ **Poll** (new I/O & I/O callbacks) $\to$ **Check** (`setImmediate`) $\to$ **Close Callbacks**. Between **every** callback/phase step, Node drains microtasks completely: **`process.nextTick` queue first, then Promise microtasks**.

```js
setTimeout(() => console.log("3. timer"), 0);
setImmediate(() => console.log("4. immediate")); // Inside an I/O callback, check runs BEFORE timer!
Promise.resolve().then(() => console.log("2. promise"));
process.nextTick(() => console.log("1. nextTick"));
```

**3. Starvation and event loop lag**

Heavy sync JS (large `JSON.parse`, `pbkdf2Sync`, huge loops) or recursive `process.nextTick` starves the loop and stalls all incoming HTTP requests. Monitor lag with `perf_hooks.monitorEventLoopDelay`.

**Full lecture:** [Runtime and architecture](../../Node/node-lectures/day-01-node-runtime-and-architecture.md) | [Event loop and scheduling](../../Node/node-lectures/day-02-event-loop-and-scheduling.md)

## Modules, packages, and process lifecycle

**1. CommonJS vs ESM**

| Feature | CommonJS (`require`) | ESM (`import`) |
| --- | --- | --- |
| Loading | Sync on demand; caches `module.exports` | Static graph parsed before run; async |
| Export binding | Value/object snapshot at export time | Live read-only link to exporter |
| Circular deps | Returns partial `module.exports` so far | Live link; top-level `let`/`const` can hit TDZ |

> **Note:** ESM can `import` CJS (CJS `module.exports` becomes default). CJS uses `import()` for async ESM, or `require(esm)` in Node 20.19+/22+ when the ESM file has no top-level `await`.

**2. `package.json` boundaries**

`"type": "module"` treats `.js` as ESM. `"exports"` defines the public entry points and blocks deep imports into private files; `"imports"` defines private `#alias` paths. Watch the **dual-package hazard** (loading both CJS and ESM copies of the same library creates two separate state/class instances).

**3. Process config, signals, and crashes**

- **3.1 Fail-fast startup:** Read `process.env` / `process.argv` and validate required config before listening.
- **3.2 Graceful shutdown:** Trap `SIGTERM`/`SIGINT`, call `server.close()` to stop new connections, drain in-flight requests, close DB pools, and set a `.unref()` force-exit timer.
- **3.3 Fatal error handlers:** `uncaughtException` and `unhandledRejection` leave process state corrupted—log, clean up fast, and exit with non-zero code (`1`) so the orchestrator restarts a clean process.

**Full lecture:** [Modules and packages](../../Node/node-lectures/day-03-modules-packages-and-resolution.md) | [Process configuration and lifecycle](../../Node/node-lectures/day-04-process-configuration-and-lifecycle.md)

## Files, paths, URLs, and buffers

**1. Safe filesystem I/O**

- **1.1 Never block routes:** Use `node:fs/promises`, never `readFileSync` inside request handlers.
- **1.2 Path traversal:** Use `path.resolve(baseDir, userInput)` and verify `target.startsWith(safeBase + path.sep)` (also handle symlinks with `fs.realpath` if needed). Use `import.meta.url` + `fileURLToPath` in ESM.
- **1.3 TOCTOU races and atomic writes:** Do not check `fs.access()` then `fs.open()`—open directly with flags (`wx` for exclusive create) and handle `ENOENT`/`EEXIST`. Write to a temp file in the same directory, then `fs.rename()` for atomic replacement.

**2. `Buffer`, encodings, and serialization**

- **2.1 Off-heap memory:** `Buffer` holds raw bytes outside the V8 JS heap (`utf8`, `base64`, `hex`). `buf.subarray()` shares memory with the parent buffer; `Buffer.from(buf)` copies.
- **2.2 `alloc` vs `allocUnsafe`:** `Buffer.alloc(n)` zero-fills memory safely; `Buffer.allocUnsafe(n)` is faster but can expose old process secrets unless overwritten immediately.
- **2.3 Multi-byte chunks:** Splitting a 4-byte UTF-8 emoji across chunks breaks `.toString("utf8")`; use `StringDecoder` to buffer incomplete bytes cleanly.
- **2.4 Serialization limits:** `JSON.stringify` drops `undefined`/functions/symbols and throws on `BigInt` or circular objects.

```js
// ✅ Zero-filled safe buffer vs ❌ uninitialized memory leak
const safe = Buffer.alloc(16);
const unsafe = Buffer.allocUnsafe(16);
```

**Full lecture:** [Safe file I/O](../../Node/node-lectures/day-05-files-paths-urls-and-safe-io.md) | [Buffers and serialization](../../Node/node-lectures/day-06-buffers-encodings-and-serialization.md)

## Quick summary

- **Runtime:** One JS thread + libuv OS polling (sockets) + 4-thread pool (`fs`, `dns.lookup`, `crypto`, `zlib`); drain `nextTick` $\to$ Promise jobs between loop steps.
- **Modules & Process:** CJS caches snapshots; ESM links live bindings; validate env at boot, handle `SIGTERM`, and exit on uncaught exceptions.
- **Files & Buffers:** Prevent `../` traversal with `path.resolve`, avoid TOCTOU checks, use `Buffer.alloc` + `StringDecoder` for UTF-8 chunks.

## Tricky points

1. **Runtime and event loop**
   - **1.1 `Promise` wrapping sync CPU work:** Wrapping a `while` loop or `crypto.pbkdf2Sync` inside `async` still blocks the single main thread.
   - **1.2 `setTimeout(0)` vs `setImmediate`:** At top level, order depends on process startup timing; inside an I/O callback (Poll phase), `setImmediate` (Check phase) always runs first.
   - **1.3 Recursive `nextTick`:** Starves I/O and timers forever because `nextTick` drains before the loop advances.
2. **Modules and process**
   - **2.1 `require.cache` mutation:** Mutating an imported CJS object mutates it for the entire process.
   - **2.2 `process.exit()` truncation:** Exits immediately without waiting for buffered logs or open sockets to flush; prefer setting `process.exitCode = 1` and closing servers.
3. **Files and buffers**
   - **3.1 `replace("../", "")` bypass:** `....//` turns into `../` after one replace—always validate resolved path prefixes.
   - **3.2 `Buffer.allocUnsafe` leaks:** Sending uninitialized buffer bytes over HTTP can leak keys or old request payloads.
