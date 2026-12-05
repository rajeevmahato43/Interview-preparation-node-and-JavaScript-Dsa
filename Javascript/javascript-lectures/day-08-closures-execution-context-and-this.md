# Day 08: Closures, Execution Context, and `this`

<nav aria-label="Lecture navigation">

[← Day 07: Errors and Exception Flow](day-07-errors-and-exception-flow.md) | [Roadmap](../javascript-roadmap.md) | [Day 09: Objects and Property Access →](day-09-objects-and-property-access.md)

</nav>

---

JavaScript has two separate lookup systems inside every function:

- **Variable lookup (Lexical):** JavaScript finds variables by looking at **where you wrote** the function in your file.
- **`this` lookup (Dynamic):** Regular functions decide `this` by looking at **how you called** the function.

Keeping these two rules separate makes scope, closures, and `this` easy to trace.

---

## 1. Execution Context and Lexical Scope

### 1.1 Execution Context and the Call Stack

> **Execution Context**: A temporary work area that JavaScript creates to run a functions.

> **Call Stack**: A stack that tracks which function calls are currently running, with the newest call on top.

Every time you call a function, JavaScript creates a fresh work area for that single call. It holds that call's local variables, its own `this` value, and a link to its outer scope. When the function returns, JavaScript removes that work area from the top of the stack.

```javascript
// Node.js code
"use strict";

function computeDiscount(price) {
  // Call stack: [Global, checkout, computeDiscount]
  return price * 0.1;
}

function checkout(item, price) {
  // Call stack: [Global, checkout]
  const discount = computeDiscount(price);
  return price - discount;
}

// Call stack: [Global]
const finalTotal = checkout("Book", 50);
console.log("Final total:", finalTotal); // Final total: 45
```

While `computeDiscount` is running, the call stack looks like this:

```text
top ──► computeDiscount(50)   [price: 50]
        checkout("Book", 50)  [item: "Book", price: 50]
        Global / Module code  [finalTotal: (waiting)]
```

When `computeDiscount` returns `5`, its work area is removed. Next, `checkout` returns `45` and is removed too. Only `finalTotal = 45` remains in the outer scope.

> **Keep these ideas separate:** An execution context is the temporary work for a running call. Scope decides where a variable can be found. A closure can keep access to an outer variable after its function call has finished.

> [!NOTE]
> Self-check: If `checkout` calls `computeDiscount` twice, does JavaScript reuse the same execution context or create a new one for each call?

---

### 1.2 Lexical Scope and the Scope Chain

> **Scope**: The area of the code where a variables and functions are declared.
- Global scope
- Module scope
- Block scope
- Function scope

> **Lexical scope**: The JavaScript rule to find variables from the scopes based on where the code was written.
- An inner function can use variables from outer function and from global or module scope.
- An outer function cannot use variables from inside an inner function.
- A function looks for variables where it was **written**, not where it was called.

> **Scope Chain**: The step-by-step path from the current scope outward to the global or module scope.

Think of nested functions like one-way glass rooms built inside each other. Someone in the inner room can look outward and read notes on the outer wall. Someone in the outer room cannot look inward to read notes inside the inner room.

```text
                       Lexical Scope Chain
┌────────────────────────────────────────────────────────┐
│ Module / Global Scope: const appName = "AuthService"   │
│   ┌──────────────────────────────────────────────────┐ │
│   │ Outer Function: const version = "v1"             │ │
│   │   ┌────────────────────────────────────────────┐ │ │
│   │   │ Inner Function: const port = 3000          │ │ │
│   │   │ Lookup 'port'    ──► Found in Inner Scope  │ │ │
│   │   │ Lookup 'version' ──► Found in Outer Scope  │ │ │
│   │   │ Lookup 'appName' ──► Found in Module Scope │ │ │
│   │   │ Lookup 'missing' ──► ReferenceError!       │ │ │
│   │   └────────────────────────────────────────────┘ │ │
│   └──────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────┘
```

An **identifier** is a variable or function name. JavaScript checks the current scope first, then looks outward until the global scope.
If the name is not found:
- In **strict mode** (`"use strict"`), reading an undeclared variable throws a `ReferenceError`.
- In **sloppy mode** (non-strict), assigning to an undeclared variable silently creates a property on the global object.

```javascript
// Node.js code
"use strict";

const serviceName = "BillingGateway";

function createReporter() {
  const version = "2.4.0";

  // ✅ CORRECT: Uses 'version' and 'serviceName' from where createReporter is written
  return function getInfo() {
    return `${serviceName} [${version}]`;
  };
}

function callerWithShadow() {
  // ❌ COMMON BUG: Expecting a caller's local variable to affect getInfo()
  const serviceName = "FakeGateway";
  const report = createReporter();
  return report();
}

console.log(callerWithShadow()); // BillingGateway [2.4.0]
```

Even though `report()` runs inside `callerWithShadow`, it ignores `"FakeGateway"`. It prints `"BillingGateway [2.4.0]"` because `getInfo` was written inside `createReporter`, where the outer `serviceName` is `"BillingGateway"`.

> [!NOTE]
> Self-check: Why does `callerWithShadow`'s local `serviceName` have zero effect on `report()`?

---

## 2. Closures

### 2.1 How Closures Work

> **Closure**: A function that can access the variables from its outer function, even after that outer function has finished running. In JavaScript, every function forms a closure at creation time.

It remembers the scope where it was born through an internal link.

Think of an outer function as an office where a worker starts a job. When the office closes (the outer function returns), the worker does not lose their files. They walk out carrying a backpack with the variables they still need. Wherever that worker goes later, they can open that backpack and read or update those live variables.

```javascript
// Node.js code
"use strict";

// ✅ CORRECT: Return a function that keeps access to 'count'
function createCounter() {
  let count = 0;

  return function addOne() {
    count += 1;
    return count;
  };
}

// ❌ COMMON BUG: Returning the number directly gives no closure and no way to update
function createBrokenCounter() {
  let count = 0;
  return count;
}

const firstCounter = createCounter();
const secondCounter = createCounter();
const staticNumber = createBrokenCounter();

console.log(firstCounter());  // 1
console.log(firstCounter());  // 2
console.log(secondCounter()); // 1 (separate backpack per createCounter call)
console.log(staticNumber);    // 0 (just a plain number)
```

Follow what happens step by step for `firstCounter`:

```text
1. createCounter() runs
   Creates local variable count = 0.

2. createCounter() returns addOne
   createCounter leaves the call stack.
   Because addOne still uses count, JavaScript keeps count alive.

3. firstCounter() runs
   Reads count (0), updates it to 1, and returns 1.
```

Each call to `createCounter()` creates its own separate `count`, so `firstCounter` and `secondCounter` never mix their numbers.

> [!NOTE]
> Self-check: Why does calling `firstCounter()` not change the `count` inside `secondCounter()`?

---

### 2.2 Encapsulation and Data Privacy

Closures provide private state in JavaScript without classes or special symbols.

The counter's `count` variable cannot be read or changed directly from outside `createCounter`. The returned function is the only way to change it. This is one way closures can keep state private:

```javascript
// Node.js code
"use strict";

function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error("Deposit must be positive");
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount <= 0) throw new Error("Withdraw must be positive");
      if (amount > balance) throw new Error("Insufficient funds");
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(100);
console.log("After deposit:", account.deposit(50)); // After deposit: 150

// ❌ COMMON BUG: Trying to read or edit private closure state as an object property
account.balance = 999999; // Adds a separate property; does NOT touch closed-over 'balance'
console.log("Real balance:", account.getBalance()); // Real balance: 150
```

Here, `account.balance = 999999` only sets a property on the returned object. The real `balance` variable inside `createBankAccount` stays safe at `150`.

> [!NOTE]
> Self-check: If a factory returns an object stored inside its closure directly (like `return internalConfig`), can callers still change its properties from outside?

---

### 2.3 Closures Use the Current Value

> **Current value**: A closure reads the same variable each time it runs; it does not save a separate copy.

In this example, `readStatus` first reads `"starting"`. Then `status` changes, so the next call reads `"ready"`.

```javascript
// Node.js code
"use strict";

function createStatusReader() {
  let status = "starting";
  const readStatus = () => `Server is: ${status}`;

  console.log(readStatus()); // Server is: starting
  status = "ready";
  console.log(readStatus()); // Server is: ready

  return readStatus;
}

const checkStatus = createStatusReader();
console.log(checkStatus()); // Server is: ready
```

#### The Classic Loop Trap

When closures are created inside loops, whether the loop shares a single binding or creates a new binding depends on how the variable is declared:
- `var` in a loop: All closures share one single binding.
- `let` in a `for` loop header (`for (let i = 0; ...)`): Each iteration creates a new binding.
- `let` or `const` in `for...of` / `for...in`: Each iteration creates a new binding.
- `let` declared outside the loop (`let i = 0; while (...)`): All closures share one single binding.

```javascript
// Node.js code
"use strict";

// ❌ COMMON BUG: 'var' creates one shared 'i' for all 3 closures
const varCallbacks = [];
for (var i = 0; i < 3; i++) {
  varCallbacks.push(() => i);
}
// When the loop finishes, the shared 'i' is 3
console.log("var loop:", varCallbacks.map((fn) => fn())); // var loop: [ 3, 3, 3 ]

// ✅ CORRECT: 'let' in for-header gives each loop turn its own 'j'
const letCallbacks = [];
for (let j = 0; j < 3; j++) {
  letCallbacks.push(() => j);
}
console.log("let loop:", letCallbacks.map((fn) => fn())); // let loop: [ 0, 1, 2 ]

// ✅ CORRECT (pre-ES2015 style): A helper function creates a fresh parameter per turn
const functionCallbacks = [];
for (var k = 0; k < 3; k++) {
  (function (capturedK) {
    functionCallbacks.push(() => capturedK);
  })(k);
}
console.log("IIFE loop:", functionCallbacks.map((fn) => fn())); // IIFE loop: [ 0, 1, 2 ]
```

> [!NOTE]
> Self-check: What will `[fn(), fn()]` print if you use `let i = 0` **before** a `while (i < 2)` loop and push `() => i` inside the loop?

---

### 2.4 Memory Retention and Closure Leaks

A closure keeps an outer value alive only when **both** of these are true:
1. The inner function actually uses that variable.
2. The inner function itself stays reachable (for example, stored in a long-lived array or listener list).

If an outer function creates a huge object that the inner function never reads, modern engines do not need to keep that unused object alive. Leaks happen when a long-lived callback holds onto a large object it **does** reference and you never remove the callback.

```javascript
// Node.js code
"use strict";

const activeListeners = [];

// ❌ COMMON BUG: Callback uses 'bigPayload' and is never removed from activeListeners
function registerLeakyListener(requestId) {
  const bigPayload = new Array(100000).fill("log-data");

  activeListeners.push(function onPing() {
    return `${requestId}: ${bigPayload.length}`;
  });
}

// ✅ CORRECT: Extract only the small primitive value and return an unsubscribe cleanup
function registerSafeListener(requestId) {
  const bigPayload = new Array(100000).fill("log-data");
  const payloadSize = bigPayload.length; // Only keep the number we actually need

  function onPing() {
    return `${requestId}: ${payloadSize}`;
  }

  activeListeners.push(onPing);

  return function unsubscribe() {
    const index = activeListeners.indexOf(onPing);
    if (index !== -1) {
      activeListeners.splice(index, 1);
    }
  };
}

registerLeakyListener("REQ_1");
const stopListening = registerSafeListener("REQ_2");
console.log("Listeners before cleanup:", activeListeners.length); // Listeners before cleanup: 2

stopListening();
console.log("Listeners after cleanup:", activeListeners.length);  // Listeners after cleanup: 1
```

Three habits prevent closure leaks in backend services:
1. Pull out only the small fields (`id`, `length`, `status`) you need before creating a long-lived callback.
2. Always provide and call a cleanup function (`unsubscribe` / `off`) when a request or component finishes.
3. Clear references to big temporary structures once processing ends.

> [!NOTE]
> Self-check: In `registerSafeListener`, once `registerSafeListener` returns, can JavaScript free `bigPayload` even before `stopListening()` is called?

---

## 3. How `this` Works

Before learning the `this` rules, lock in this core difference:

| Feature | How JavaScript finds it | Fixed when written? |
| :--- | :--- | :--- |
| **Regular variable (`count`)** | Walks outward in lexical scope | Yes |
| **`this` in a regular function** | Looks at **how the function was called** | No |
| **`this` in an arrow function** | Walks outward in lexical scope like a variable | Yes |

### 3.1 The 4 Call-Site Rules

For any regular `function`, `this` depends on the **call site**—the exact place where `()` runs the function.

```text
                       The 4 Call-Site Rules
                                 │
      ┌──────────────────────────┼──────────────────────────┼─────────────────────┐
      ▼                          ▼                          ▼                     ▼
1. new Binding            2. Explicit Binding        3. Implicit Binding   4. Default Binding
   new Service()             fn.call(obj)               obj.method()          fn()
   this = new object         fn.apply(obj)              this = obj            Strict: undefined
                             fn.bind(obj)                                     Sloppy: globalThis
```

#### 1. Default Binding

When you call a function directly using `fn()` without an object before it, without `new`, and without `.call()`, `.apply()`, or `.bind()`:
- In **strict mode**: `this` is `undefined`.
- In **sloppy mode**: `this` is the global object (`global` in Node.js, `window` in browsers).

> **Note:**
> - Top-level `var`, `let`, and `const` in a Node.js file belong to the **module scope**, not `globalThis`.
> - In a **closure**, if the returned regular function is called standalone as `fn()`, it follows the default binding rule, so `this` is `globalThis` in sloppy mode and `undefined` in strict mode.

```javascript
// Node.js code
function showSloppyThis() {
  return this === globalThis;
}

function showStrictThis() {
  "use strict";
  return this;
}

// Top-level var in a Node.js file stays in module scope, not globalThis
var x = 10;
console.log("globalThis.x:", globalThis.x);                  // globalThis.x: undefined

// ❌ COMMON BUG (sloppy mode): Standalone call silently exposes globalThis
console.log("Sloppy this is globalThis:", showSloppyThis()); // Sloppy this is globalThis: true

// ✅ CORRECT (strict mode): Standalone call keeps this as undefined
console.log("Strict this:", showStrictThis());               // Strict this: undefined
```

#### 2. Implicit Binding
When a function is called as a method of an object (`obj.method()`), `this` points to that object.

```javascript
// Node.js code
"use strict";

const database = {
  host: "db.production.local",
  getHost() {
    return this.host;
  }
};

const cluster = {
  host: "cluster.local",
  primary: database
};

// ✅ Direct owner before the dot is 'database'
console.log(database.getHost());        // db.production.local

// ✅ Immediate owner before the dot is 'cluster.primary' (database), NOT 'cluster'
console.log(cluster.primary.getHost()); // db.production.local
```

#### 3. Explicit Binding

You can tell JavaScript which object to use `this` by calling one of three function methods:
- `fn.call(thisArg, arg1, arg2)`: runs `fn` right away with arguments listed one by one.
- `fn.apply(thisArg, [arg1, arg2])`: runs `fn` right away with arguments inside an array.
- `fn.bind(thisArg, arg1)`: returns a **brand-new function** whose `this` is locked to `thisArg`.

>Note:
- In strict mode, passing `null` or `undefined` as `thisArg` keeps `this` as `null` or `undefined`. 
- In sloppy mode, JavaScript replaces `null` or `undefined` with `globalThis`.

```javascript
// Node.js code
"use strict";

function formatQuery(table, limit) {
  return `SELECT * FROM ${this.prefix}_${table} LIMIT ${limit}`;
}

const tenant = { prefix: "tenant_42" };

// ✅ call: passes arguments one by one
console.log(formatQuery.call(tenant, "users", 10));
// SELECT * FROM tenant_42_users LIMIT 10

// ✅ apply: passes arguments as an array
console.log(formatQuery.apply(tenant, ["orders", 5]));
// SELECT * FROM tenant_42_orders LIMIT 5

// ✅ bind: creates a new locked function for later calls
const queryTenant = formatQuery.bind(tenant, "invoices");
console.log(queryTenant(20));
// SELECT * FROM tenant_42_invoices LIMIT 20
```

#### 4. `new` Binding

When you call a regular function with `new` (`new Microservice(...)`):
1. JavaScript creates a brand-new empty object.
2. It links that object's prototype to `Microservice.prototype`.
3. It runs the function with `this` pointing to that new object.
4. It returns `this` automatically (unless the function explicitly returns its own object).

```javascript
// Node.js code
"use strict";

function Microservice(name, port) {
  this.name = name;
  this.port = port;
}

// ✅ CORRECT: Called with 'new' creates a new instance
const authService = new Microservice("Auth", 8080);
console.log(authService.name, authService.port); // Auth 8080

// ❌ COMMON BUG: Calling a constructor without 'new' in strict mode fails
try {
  Microservice("Billing", 8081);
} catch (err) {
  console.log("Forgot new:", err.message); // Forgot new: Cannot set properties of undefined (setting 'name')
}
```

#### Rule Precedence

When more than one rule applies at the same call site, JavaScript picks the winner in this exact order (strongest to weakest):
1. **`new` binding** (`new BoundFn()`)
2. **Explicit binding** (`fn.bind(obj)`, `fn.call(obj)`, `fn.apply(obj)`)
3. **Implicit binding** (`obj.fn()`)
4. **Default binding** (`fn()`)

```javascript
// Node.js code
"use strict";

function Tag(label) {
  this.label = label;
}

const fixed = { label: "from-bind" };
const BoundTag = Tag.bind(fixed);

// Explicit binding beats implicit binding, and 'new' beats .bind()!
const instance = new BoundTag("from-new");
console.log("instance.label:", instance.label); // instance.label: from-new
console.log("fixed.label:", fixed.label);       // fixed.label: from-bind
```

> [!NOTE]
> Self-check: In `obj.method.call(otherObj)`, which object becomes `this` inside `method`?

---

### 3.2 Arrow Functions and Lexical `this`

Arrow functions (`() => {}`) **ignore all four call-site rules**.

An arrow function does not create its own `this`. Instead, it looks up `this` in its **enclosing lexical scope**, just like a normal variable. Because it has no `this` of its own:
- `.call()`, `.apply()`, and `.bind()` **cannot** change an arrow function's `this`.
- Calling `new` on an arrow function throws a `TypeError` because arrows are not constructors.

```javascript
// Node.js code
"use strict";

const receiver = { id: "TARGET" };

const regularFn = function () {
  return this.id;
};

const arrowFn = () => {
  // Inherits module-level 'this' in CommonJS (module.exports) or undefined in ESM
  return this ? this.id : undefined;
};

// ✅ Regular function obeys .call()
console.log("Regular with call:", regularFn.call(receiver)); // Regular with call: TARGET

// ❌ COMMON BUG: Assuming .call() rebinds an arrow function
console.log("Arrow with call:", arrowFn.call(receiver));     // Arrow with call: undefined
```

This makes arrow functions great for **callbacks inside methods**, and dangerous as **top-level object methods**:

```javascript
// Node.js code
"use strict";

const metricCollector = {
  service: "PaymentGateway",
  latencies: [10, 20],

  // ✅ CORRECT: Regular method gets 'this = metricCollector'; arrow callback inherits it
  formatReport() {
    return this.latencies.map((ms) => `${this.service}: ${ms}ms`);
  },

  // ❌ COMMON BUG: Arrow function as a direct object method loses the object
  brokenSummary: () => {
    return `Service: ${this?.service}`;
  }
};

console.log(metricCollector.formatReport());  // [ 'PaymentGateway: 10ms', 'PaymentGateway: 20ms' ]
console.log(metricCollector.brokenSummary()); // Service: undefined
```

> [!NOTE]
> Self-check: Why does `latencies.map((ms) => ...)` inside `formatReport()` see `this.service`, while `brokenSummary` does not?

---

### 3.3 Tricky `this` Cases

Most `this` bugs come from four mistakes:
1. Expecting top-level `this` to be `globalThis`.
2. Using an arrow function where a dynamic `this` is needed.
3. Separating a method from its object before calling it.
4. Misunderstanding how `.bind()` creates and locks functions.

#### 3.3.1 Top-Level `this`

Outside any function or object, `this` depends on the Node.js module system:

| File Type | Top-Level `this` | Why |
| :--- | :--- | :--- |
| **CommonJS** (`.cjs` or default `.js`) | `module.exports` (starts as `{}`) | Node wraps the file in a function and runs it with `this = module.exports` |
| **ES Module** (`.mjs` or `"type": "module"`) | `undefined` | ES Modules run in strict mode with no module wrapper |

In CommonJS, Node wraps file in `(function (exports, require, module, __filename, __dirname) { ... })` and calls it with `this = module.exports`, not `globalThis`:

```javascript
// Node.js code (CommonJS)
"use strict";

// ✅ CORRECT: Top-level 'this' is module.exports in CommonJS
console.log(this);                    // {}
console.log(this === module.exports); // true

// ❌ COMMON BUG: Expecting top-level 'this' to be globalThis
console.log(this === globalThis);     // false


///In an ES Module (`.mjs`), 
`console.log(this)` // prints `undefined`.
```

#### 3.3.2 Arrow Functions and Object Literals

> **Object Literal Rule**: Curly braces `{ ... }` in an object literal do **not** create a scope or their own `this`.

Because `{ ... }` is not a scope, an arrow method—or reading `this` directly in a property, it skips the object and reads `this` from the outer file or outer function:

```javascript
// Node.js code
"use strict";

const apiClient = {
  service: "PaymentGateway",

  // ❌ COMMON BUG: Arrow method skips apiClient and reads outer file 'this' ({} in CommonJS)
  getServiceArrow: () => {
    return this.service;
  },

  // ❌ COMMON BUG: Property value also reads outer file 'this', not apiClient
  label: this.service,

  // ✅ CORRECT: Regular method shorthand binds 'this = apiClient' at call time
  getService() {
    return this.service;
  }
};

console.log("Arrow method:", apiClient.getServiceArrow()); // Arrow method: undefined
console.log("Property label:", apiClient.label);           // Property label: undefined
console.log("Regular method:", apiClient.getService());    // Regular method: PaymentGateway
```

An arrow **inside** a regular method works because the method sets `this = apiClient` first, and the arrow inherits it.

#### 3.3.3 Closures and `this`

A closure remembers outer **variables** (like `userId`), **not** `this`.

A returned regular function gets its own `this` at call time (`undefined` in strict mode, `globalThis` in sloppy mode). 
To keep the outer method's `this`, return an arrow function, save `const self = this;`, or attach `.bind(this)`.

```javascript
// Node.js code
"use strict";

const session = {
  userId: "user_99",

  // ❌ COMMON BUG: Regular inner function gets its own 'this' when called standalone
  createBrokenReader() {
    return function () {
      return this?.userId;
    };
  },

  // ✅ CORRECT: Arrow captures 'this = session' from createArrowReader()
  createArrowReader() {
    return () => this.userId;
  },

  // ✅ CORRECT (pre-ES2015 pattern): Save 'this' in a normal variable 'self'
  createSelfReader() {
    const self = this;
    return function () {
      return self.userId;
    };
  }
};

const brokenReader = session.createBrokenReader();
const arrowReader = session.createArrowReader();
const selfReader = session.createSelfReader();

console.log("Broken closure:", brokenReader()); // Broken closure: undefined
console.log("Arrow closure:", arrowReader());   // Arrow closure: user_99
console.log("Self closure:", selfReader());     // Self closure: user_99
```

#### 3.3.4 Lost Receivers

> **Receiver**: The object right before the dot is receiver (in `client.ping()`, `client` is the receiver).

Passing or copying `client.ping` without `()` hands over only the function value. Without its receiver, calling it later triggers default binding (`undefined` in strict mode). Four common ways this happens:
1. **Callbacks:** `run(client.ping)` invokes `callback()` with no object before a dot.
2. **Destructuring or copying:** `const { ping } = client; ping()` drops `client`.
3. **Array callbacks:** `tags.forEach(function (t) { ... })` invokes the callback standalone. Use an arrow or pass `this` as the second argument (`tags.forEach(fn, this)`).
4. **Expressions before `()`:** `(false || client.ping)()` drops `client` because `||` returns a plain function value before `()` runs (`(client.ping)()` keeps `client`).

```javascript
// Node.js code
"use strict";

const client = {
  name: "redis-primary",
  tags: ["cache", "session"],

  ping() {
    return `PONG from ${this.name}`;
  },

  // ✅ CORRECT: Arrow callback keeps 'this = client' (or pass 'this' as 2nd arg to forEach)
  listTags() {
    return this.tags.map((tag) => `${this.name}:${tag}`);
  }
};

function run(callback) {
  return callback();
}

// ❌ COMMON BUG 1: Passing method as callback drops 'client'
try {
  run(client.ping);
} catch (err) {
  console.log("Callback lost receiver:", err.message);
  // Callback lost receiver: Cannot read properties of undefined (reading 'name')
}

// ❌ COMMON BUG 2: Destructuring separates method from 'client'
const { ping } = client;
try {
  ping();
} catch (err) {
  console.log("Destructured lost receiver:", err.message);
  // Destructured lost receiver: Cannot read properties of undefined (reading 'name')
}

// ❌ COMMON BUG 3: Evaluating '||' strips the receiver before '()' runs
try {
  (false || client.ping)();
} catch (err) {
  console.log("Expression lost receiver:", err.message);
  // Expression lost receiver: Cannot read properties of undefined (reading 'name')
}

// ✅ CORRECT: Keep the receiver with an arrow wrapper or .bind()
console.log("Arrow wrapper:", run(() => client.ping())); // Arrow wrapper: PONG from redis-primary
console.log("Bound method:", run(client.ping.bind(client))); // Bound method: PONG from redis-primary
console.log("Array map:", client.listTags()); // Array map: [ 'redis-primary:cache', 'redis-primary:session' ]
```

#### 3.3.5 `.bind()` Edge Cases

Calling `fn.bind(obj)` returns a **new function** with `this` permanently locked to `obj`:
1. **New reference every call:** `fn.bind(obj) === fn.bind(obj)` is `false`.
2. **First `.bind()` wins:** A later `.bind(b)`, `.call(b)`, or `.apply(b)` cannot change `this`. Only `new` overrides `.bind()`.
3. **`null` or `undefined` as `thisArg`:** Strict mode keeps `null` or `undefined`; sloppy mode replaces them with `globalThis`.

```javascript
// Node.js code
"use strict";

function getRegion(prefix) {
  return `${prefix}:${this.region}`;
}

const usEast = { region: "us-east-1" };
const euWest = { region: "eu-west-1" };

// ❌ COMMON BUG: Two .bind() calls create two separate function objects
const refA = getRegion.bind(usEast);
const refB = getRegion.bind(usEast);
console.log("Same reference?:", refA === refB); // Same reference?: false

// ❌ COMMON BUG: Second .bind() or .call() cannot override the first .bind()
const boundToUs = getRegion.bind(usEast);
console.log("Chained bind:", boundToUs.bind(euWest)("app")); // Chained bind: app:us-east-1
console.log("Call on bound:", boundToUs.call(euWest, "app")); // Call on bound: app:us-east-1

// ✅ CORRECT: Bind the original function and pre-fill leading arguments if needed
const boundEu = getRegion.bind(euWest, "edge");
console.log("Original bound:", boundEu()); // Original bound: edge:eu-west-1
```

Strict vs. sloppy `call(null)`:

```javascript
// Node.js code (strict vs. sloppy mode)
function strictCheck() {
  "use strict";
  return this;
}

function sloppyCheck() {
  return this === globalThis;
}

console.log("Strict call(null):", strictCheck.call(null)); // Strict call(null): null
console.log("Sloppy call(null):", sloppyCheck.call(null)); // Sloppy call(null): true
```

#### 3.3.6 Node.js APIs and `this`

Some Node.js APIs call regular callbacks with their own `this`:
- **`EventEmitter` (`bus.on`):** Regular listeners receive `this === bus`. Arrow function listeners ignore the binding and keep their outer lexical `this` (`this === bus` is `false`).
- **`setTimeout`:** Passing `worker.log` drops `worker`. In Node.js, `setTimeout` invokes regular callbacks with `this` set to the `Timeout` object (in browsers, `windows`), so `this.name` silently becomes `undefined` instead of throwing error. Wrap with `() => worker.log()` or `worker.log.bind(worker)`.

```javascript
// Node.js code (CommonJS)
"use strict";

const EventEmitter = require("events");
const bus = new EventEmitter();

// ✅ CORRECT: Regular listener receives 'this === bus'
bus.on("ready", function () {
  console.log("Regular listener === bus:", this === bus); // Regular listener === bus: true
});

// ❌ COMMON BUG: Arrow listener ignores Node's binding and keeps module 'this'
bus.on("ready", () => {
  console.log("Arrow listener === bus:", this === bus);   // Arrow listener === bus: false
});

bus.emit("ready");

const worker = {
  name: "InvoiceWorker",
  log(label) {
    console.log(label, "this === worker:", this === worker, "| name:", this.name);
  }
};

// ❌ COMMON BUG: Node sets 'this' to the Timeout object, so this.name is silently undefined
setTimeout(worker.log, 5, "Direct method:");
// Direct method: this === worker: false | name: undefined

// ✅ CORRECT: Arrow wrapper or .bind() preserves 'worker' as the receiver
setTimeout(() => worker.log("Arrow wrapper:"), 10);
// Arrow wrapper: this === worker: true | name: InvoiceWorker

setTimeout(worker.log.bind(worker, "Bound method:"), 15);
// Bound method: this === worker: true | name: InvoiceWorker
```

**Quick Trace Order:**
1. **Arrow function?** Uses enclosing lexical `this` (ignores `.call`, `.bind`, and dots).
2. **`new` call?** `this` is the new object (overrides `.bind()`).
3. **`.bind()`, `.call()`, or `.apply()`?** Uses the first bound object (or `thisArg`).
4. **Method call (`obj.fn()`)?** `this` is `obj`.
5. **Standalone call (`fn()`)?** `undefined` in strict mode, `globalThis` in sloppy mode (unless a host API like `EventEmitter` or `setTimeout` supplies `this`).

> [!NOTE]
> Self-check: Why does `emitter.off("tick", service.onTick.bind(service))` fail to remove the listener registered by `emitter.on("tick", service.onTick.bind(service))`?

---

## 4. Diagnostic Walkthroughs

### 4.1 Hands-On Bug Fix

#### Scenario

You are building an in-memory event hub (`createEventHub()`) for a Node.js service. Each hub must keep its listeners private, preserve the caller's `this` when needed, and clean up safely without leaking listeners.

#### Buggy Code

This starter version has four bugs:
1. All hubs share one outer `sharedSubscribers` object.
2. Calling `fn(data)` as a standalone call drops the subscriber's `this` context.
3. There is no safe way to unsubscribe a single bound listener.
4. There is no `.unsubscribeAll()` method to tear down the hub.

```javascript
// Node.js code
"use strict";

// ❌ Bug 1: Shared across every hub instance!
const sharedSubscribers = {};

function createBuggyEventHub() {
  return {
    on(event, handler) {
      if (!sharedSubscribers[event]) sharedSubscribers[event] = [];
      sharedSubscribers[event].push(handler);
    },
    emit(event, data) {
      const handlers = sharedSubscribers[event] || [];
      handlers.forEach((fn) => {
        // ❌ Bug 2: Standalone call loses subscriber's 'this'
        fn(data);
      });
    }
    // ❌ Bugs 3 & 4: No safe per-subscription unsubscribe and no unsubscribeAll()
  };
}

const buggyA = createBuggyEventHub();
const buggyB = createBuggyEventHub();
buggyA.on("PING", () => {});
console.log("Buggy isolation broken:", sharedSubscribers.PING.length); // Buggy isolation broken: 1 (visible everywhere!)
```

#### Acceptance Criteria

1. **Isolated State:** Each `createEventHub()` call keeps its own private listener store inside a closure.
2. **Safe Unsubscribe Token:** `hub.subscribe(event, handler, receiver)` returns an `unsubscribe()` function that can safely be called more than once.
3. **Preserved `this`:** If `receiver` is provided, call `handler` with `receiver` as `this`.
4. **Full Teardown:** `hub.unsubscribeAll()` clears every stored listener so nothing stays reachable.

#### Solution

```javascript
// Node.js code
"use strict";

function createEventHub() {
  // ✅ Private listener store isolated inside this closure
  let registry = Object.create(null);

  return {
    subscribe(event, handler, receiver = null) {
      if (typeof handler !== "function") {
        throw new TypeError("Handler must be a function");
      }

      if (!registry[event]) {
        registry[event] = [];
      }

      const entry = { handler, receiver };
      registry[event].push(entry);

      // ✅ Return a cleanup function safe to call more than once
      let active = true;
      return function unsubscribe() {
        if (!active) return;
        active = false;

        const list = registry[event];
        if (!list) return;

        const idx = list.indexOf(entry);
        if (idx !== -1) list.splice(idx, 1);
        if (list.length === 0) delete registry[event];
      };
    },

    emit(event, payload) {
      const list = registry[event];
      if (!list || list.length === 0) return;

      // Copy the list so an unsubscribe inside a handler does not skip items
      for (const entry of list.slice()) {
        if (entry.receiver !== null) {
          entry.handler.call(entry.receiver, payload);
        } else {
          entry.handler(payload);
        }
      }
    },

    listenerCount(event) {
      return registry[event] ? registry[event].length : 0;
    },

    unsubscribeAll() {
      registry = Object.create(null);
    }
  };
}

// --- Example runs ---
const hub1 = createEventHub();
const hub2 = createEventHub();

function MetricsTracker(name) {
  this.name = name;
  this.total = 0;
}
MetricsTracker.prototype.record = function (metric) {
  this.total += metric.value;
  console.log(`[${this.name}] +${metric.value} => ${this.total}`);
};

const tracker = new MetricsTracker("Billing");

// 1. Preserves 'this' even though tracker.record is passed as a callback
const unsubscribe = hub1.subscribe("METRIC", tracker.record, tracker);
hub1.emit("METRIC", { value: 10 }); // [Billing] +10 => 10
hub1.emit("METRIC", { value: 25 }); // [Billing] +25 => 35

// 2. Separate hubs do not share listeners
console.log("Hub 1 count:", hub1.listenerCount("METRIC")); // Hub 1 count: 1
console.log("Hub 2 count:", hub2.listenerCount("METRIC")); // Hub 2 count: 0

// 3. Safe unsubscribe (calling twice is harmless)
unsubscribe();
unsubscribe();
hub1.emit("METRIC", { value: 50 }); // (nothing printed)
console.log("After unsubscribe:", hub1.listenerCount("METRIC")); // After unsubscribe: 0

// 4. Full teardown with unsubscribeAll()
hub1.subscribe("METRIC", tracker.record, tracker);
hub1.unsubscribeAll();
console.log("After unsubscribeAll:", hub1.listenerCount("METRIC")); // After unsubscribeAll: 0
```

---

### 4.2 Middleware Factory Pattern in Node.js

Backend services use closures to inject configuration and loggers into request handlers without global variables.

```javascript
// Node.js code
"use strict";

function createAuthorizeMiddleware(allowedRoles, auditLogger) {
  if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) {
    throw new Error("allowedRoles must be a non-empty array");
  }
  if (!auditLogger || typeof auditLogger.log !== "function") {
    throw new Error("A valid auditLogger is required");
  }

  // Copy the array once at startup so callers cannot mutate it later
  const rolesCopy = allowedRoles.slice();

  // ✅ Returned middleware closes over private rolesCopy and auditLogger
  return function authorize(req, res, next) {
    const user = req.user;

    if (!user || !user.role) {
      auditLogger.log({ event: "AUTH_DENIED", reason: "MISSING_USER" });
      return res.status(401).json({ error: "Authentication required" });
    }

    if (!rolesCopy.includes(user.role)) {
      auditLogger.log({ event: "AUTH_DENIED", role: user.role });
      return res.status(403).json({ error: "Forbidden" });
    }

    auditLogger.log({ event: "AUTH_GRANTED", role: user.role });
    next();
  };
}

// ❌ COMMON BUG: Reading shared global config makes testing and multi-route setups brittle
let globalAllowedRole = "admin";
function brittleAuthorize(req, res, next) {
  if (req.user?.role !== globalAllowedRole) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

// --- Example runs ---
const testLogger = {
  entries: [],
  log(entry) {
    this.entries.push(entry);
  }
};

const configuredRoles = ["admin"];
const adminOnly = createAuthorizeMiddleware(configuredRoles, testLogger);
configuredRoles.push("guest"); // Mutating original array does NOT weaken middleware

const mockReq = { user: { id: "u1", role: "guest" } };
const mockRes = {
  statusCode: 200,
  body: null,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(payload) {
    this.body = payload;
    return this;
  }
};

adminOnly(mockReq, mockRes, () => {});
console.log("Status:", mockRes.statusCode, mockRes.body);       // Status: 403 { error: 'Forbidden' }
console.log("Logged event:", testLogger.entries[0].event);      // Logged event: AUTH_DENIED
```

---

## 5. Summary Cheat Sheet

- **Lexical Scope:** JavaScript finds normal variables by checking where the function was **written**, walking outward to the module or global scope.
- **Execution Context & Call Stack:** Each running function call gets a temporary work area on the stack, which is removed when the function returns.
- **Closures:** A function that can access and use variables from its outer function, even after that outer function has finished running. It reads the same variable each time it runs; it does not save a separate copy.
- **Loop Trap:** `var` shares one variable across all loop turns; `let` in a `for` header creates a fresh variable per turn.
- **Closure Leaks:** Long-lived callbacks keep referenced values alive; capture only small primitives and always remove listeners when done.
- **4 `this` Rules (strongest to weakest):** `new` binding → Explicit (`call`, `apply`, `bind`) → Implicit (`obj.fn()`) → Default (`undefined` in strict mode, `globalThis` in sloppy mode).
- **Top-Level `this` in Node.js:** Starts as `module.exports` (`{}`) in CommonJS (because of the module wrapper function) and `undefined` in ES Modules.
- **Arrow Functions:** Have no own `this`, ignore `.call`/`.apply`/`.bind()`, and cannot be called with `new`.

| Function Type | Where `this` comes from | Can use `new`? | Safe as object method? | Safe as callback? |
| :--- | :--- | :--- | :--- | :--- |
| **Regular function** | How it is called | Yes | Yes | No (loses receiver unless bound) |
| **Arrow function** | Outer lexical scope | No (`TypeError`) | No (ignores object before dot) | Yes (keeps outer `this`) |
| **Bound function (`.bind`)** | Fixed object passed to `.bind` | Yes (`new` overrides `.bind`) | Yes | Yes |

**Common Traps:**
- Extracting `const fn = obj.method` or destructuring `const { method } = obj` drops `obj`, making `this` become `undefined` in strict mode.
- Calling `obj.fn.bind(obj)` twice creates two different function objects, breaking `.off()` / `removeEventListener`.
- Chaining `fn.bind(a).bind(b)` keeps `a`; only the first `.bind()` sets `this`.
- Passing a regular method directly to `setTimeout(obj.method, 10)` in Node.js sets `this` to the `Timeout` object instead of `obj`.
- Using an arrow function on `emitter.on(...)` ignores the emitter instance and keeps the outer lexical `this`.
- Using `fn.call(null)` in sloppy mode silently turns `null` into `globalThis`.

---

## 6. Interview Questions and Practice

**45-Second Summary:**
> "In JavaScript, regular variables and `this` use two different systems. Variables use lexical scope, meaning a function looks for variables where it was written in the file. A closure happens when an inner function keeps a live link to those outer variables even after the outer function finishes and leaves the call stack, which powers private state and middleware factories in Node.js—as long as we remember to clean up long-lived listeners so captured data is not kept in memory. By contrast, `this` in a regular function is decided at call time by four rules in order: `new`, explicit `call`/`apply`/`bind`, implicit `obj.method()`, or default binding. Arrow functions skip those four rules and read `this` from their outer lexical scope."

### 1. How do lexical scope, closures, and `this` differ?

**Answer:**
1. **Lexical Scope:** Decides where variable names are found based on where the function was written in source code. It does not change when you pass the function around.
2. **Closure:** Keeps the outer variables used by an inner function alive in memory after the outer function returns. It links to the live variable, not a frozen copy.
3. **`this` in regular functions:** Decided when the function is called (`new`, `.call`/`.apply`/`.bind`, `obj.method()`, or standalone `fn()`).
4. **Arrow functions:** An exception that treats `this` lexically, reading `this` from the outer scope where the arrow was written.

### 2. What does this code print with regular and arrow callbacks?

```javascript
// Node.js code
"use strict";

const client = {
  name: "ApiClient",
  tags: ["auth", "billing"],

  printTagsRegular() {
    this.tags.forEach(function (tag) {
      console.log(`${this?.name || "none"}: ${tag}`);
    });
  },

  printTagsArrow() {
    this.tags.forEach((tag) => {
      console.log(`${this.name}: ${tag}`);
    });
  }
};

client.printTagsRegular();
client.printTagsArrow();
```

**Answer:**
```text
none: auth
none: billing
ApiClient: auth
ApiClient: billing
```

- Inside `printTagsRegular()`, `this` is `client`, **but** `forEach` calls the inner regular `function (tag)` as a plain standalone function (`callback(...)`). Under strict mode, default binding sets `this` to `undefined`, so `this?.name` falls back to `"none"`.
- Inside `printTagsArrow()`, the arrow callback has no own `this` and reads `this` from `printTagsArrow()`, which is `client`.

### 3. Why does this request listener leak memory and how do you fix it?

```javascript
// Node.js code
"use strict";

const registry = [];

function handleRequest(req) {
  const bigTrace = new Array(50000).fill(req.body);
  const requestId = req.id;

  registry.push(function checkHealth() {
    return `${requestId} (${bigTrace.length} items)`;
  });
}
```

**Answer:**
- Each request pushes a new `checkHealth` closure into the long-lived `registry` array and never removes it.
- Because `checkHealth` reads `bigTrace.length`, the closure holds a live reference to the entire `bigTrace` array on every request, so memory grows forever.
- **Fix:** Save only the number `const traceCount = bigTrace.length;` before creating the callback, and return/call a cleanup function that removes `checkHealth` from `registry` when the request ends.

### 4. How do you design a configurable middleware without global state?

**Answer:**
Use a factory function that takes dependencies (`allowedRoles`, `logger`) as parameters, validates them once at startup, and returns a middleware closure `(req, res, next) => ...`.
- **Trade-offs vs. global config:**
  - **Isolation:** Different routes can create separate middleware instances with different rules.
  - **Easy testing:** Unit tests can pass a fake `logger` directly into the factory without changing global variables.
  - **Startup work once:** Input checks and copying run once when building the route instead of on every incoming HTTP request.

---

### Practice Problems

#### 6.1 Independent Counter Reset - Easy / Warm-Up

Write `createStepCounter(start, step)` that returns an object with `next()` and `reset()` methods. Keep `current` private inside a closure.

- **Sample Input 1:** `const c = createStepCounter(10, 5); c.next(); c.next(); c.reset(); c.next();`
- **Expected Output 1:** `15`, `20`, reset back to `10`, then `15`
- **Sample Input 2:** Create two counters `c1 = createStepCounter(0, 1)` and `c2 = createStepCounter(100, 10)` and call `next()` on each.
- **Expected Output 2:** `c1.next()` returns `1`; `c2.next()` returns `110`
- **Hint 1:** Store `let current = start;` inside `createStepCounter`, not outside it.
- **Hint 2:** Both `next()` and `reset()` should share that same closed-over `current` variable.

#### 6.2 Safe Delayed Logger - Medium

Write `scheduleLog(service, delayMs)` where `service` has `{ name: "Orders", getLabel() { return this.name; } }`. Call `service.getLabel` inside `setTimeout` without losing `this`, and ensure changing `service.name` before the timer fires prints the updated name.

- **Sample Input 1:** `service.name = "Orders"; scheduleLog(service, 20); service.name = "Payments";`
- **Expected Output 1:** `"Payments"` after ~20ms
- **Sample Input 2:** Pass `scheduleLog(service, 0)` without mutating `service.name`.
- **Expected Output 2:** `"Orders"`
- **Hint 1:** Do not pass `service.getLabel` directly to `setTimeout(service.getLabel, delayMs)` because `setTimeout` calls it as a standalone function.
- **Hint 2:** Either wrap it in `() => service.getLabel()` or bind it with `service.getLabel.bind(service)`.

#### 6.3 Closure-Based Rate Window - Hard / Advanced

Write `createRateLimiter(maxCalls)` that returns a function `allowCall(timestampMs)` tracking timestamps of recent calls in a private array inside a closure. Allow a call only if fewer than `maxCalls` calls happened in the last `1000` milliseconds (`timestampMs - 1000 < prev`).

- **Sample Input 1:** `const allow = createRateLimiter(2); allow(100); allow(500); allow(900);`
- **Expected Output 1:** `true`, `true`, `false`
- **Sample Input 2:** Continuing from above: `allow(1200);` (call at `100` is now older than 1000ms)
- **Expected Output 2:** `true`
- **Hint 1:** Keep `let timestamps = [];` private inside `createRateLimiter`.
- **Hint 2:** At the start of `allowCall(timestampMs)`, remove expired timestamps older than or equal to `timestampMs - 1000` so the private array never grows without bound.
- **Hint 3:** Check `timestamps.length < maxCalls` before pushing the new `timestampMs`.

---

<nav aria-label="Lecture navigation">

[← Day 07: Errors and Exception Flow](day-07-errors-and-exception-flow.md) | [Roadmap](../javascript-roadmap.md) | [Day 09: Objects and Property Access →](day-09-objects-and-property-access.md)

</nav>
