# Day 1: Execution Model, Scope, Values, and Coercion

Fast recall notes for main-course lectures 1–4. Covers every core topic in plain Basic English with minimal examples only where behavior is easy to miss.

## Language and grammar

**1. Runtime layers**

- **1.1 ECMAScript:** The language rulebook (syntax, types, promises, `Map`, `Set`).
- **1.2 Engine:** Runs JavaScript code (for example, V8 in Node.js and Chrome).
- **1.3 Host environment:** Adds outside tools like timers (`setTimeout`), `node:fs`, or browser `document`.

> **Note:** `Promise` is ECMAScript; `setTimeout` and `node:fs` are host tools, not language guarantees.

**2. Source text and tokens**

- **2.1 Source text and Unicode:** Code is read as Unicode text; look-alike characters can still be different names.
- **2.2 Identifiers and reserved words:** Case-sensitive variable/function names (`userId !== userid`); keywords like `return` or `class` cannot be variable names.
- **2.3 Comments and literals:** Comments (`//`, `/* */`) are skipped; literals write values directly (`42`, `"hi"`, `{}`, `[]`, `/a+/`).

**3. Expressions, statements, and blocks**

- **3.1 Expression:** Produces a value (`2 + 3`, `user?.name`, `fn()`).
- **3.2 Statement:** Performs an action (`if (...) {}`, `return x;`, `throw err;`).
- **3.3 Declaration and block:** A declaration creates a name (`const`, `let`, `function`, `class`); `{ ... }` groups statements.

**4. Scripts, modules, and strict mode**

- **4.1 Scripts vs modules:** Classic scripts share global scope and default to sloppy mode. Modules (ESM) have file-local scope, allow `import`/`export`, and are always strict.
- **4.2 Strict mode:** Blocks silent mistakes (accidental globals throw `ReferenceError`; duplicate parameter names fail; `this` in plain calls is `undefined`).

**5. Automatic semicolon insertion (ASI)**

The parser inserts missing semicolons only at specific line breaks, so a newline after `return`, `throw`, or before `[` / `(` can break code.

```js
// ❌ Returns undefined because ASI ends the line after `return`
function bad() {
  return
  { ok: true };
}
```

**6. Error categories**

- **6.1 Syntax / early errors:** Caught before any line runs (invalid grammar, duplicate `let x`).
- **6.2 Runtime errors:** Happen while code runs (`ReferenceError`, `TypeError`, `JSON.parse("{")`).
- **6.3 Logic errors:** Code runs with no error, but produces the wrong answer.

**Full lecture:** [Execution model and grammar](../../Javascript/javascript-lectures/day-01-execution-model-and-syntax.md)

## Variables, scope, and hoisting

**1. Binding lifecycle**

Declaration creates the name in scope; initialization gives it its first value (`undefined` for `var` or uninitialized `let`); assignment/reassignment updates it later.

**2. `var` vs `let` vs `const`**

| Keyword | Scope | Hoisted value | Reassignable | Redeclarable |
| --- | --- | --- | --- | --- |
| `var` | Function / global | `undefined` | Yes | Yes |
| `let` | Nearest `{ ... }` block | Uninitialized (TDZ) | Yes | No |
| `const` | Nearest `{ ... }` block | Uninitialized (TDZ) | No (binding fixed) | No |

> **Note:** `const` locks the variable link, not the object inside. `const u = {}; u.name = "A";` works; `u = {}` throws `TypeError`.

**3. Scope types and `globalThis`**

- **3.1 Global scope and `globalThis`:** Top-level environment visible everywhere; `globalThis` is the standard way to reference the global object across Node and browsers.
- **3.2 Function scope:** Variables declared inside a function stay inside it (`var` leaks out of `if`/`for` blocks, not functions).
- **3.3 Block scope:** `let` and `const` stay inside the nearest `{ ... }`.
- **3.4 Module scope:** Top-level variables in ESM and CommonJS stay private to that file unless exported or attached to `globalThis`.

**4. Scope chain and shadowing**

Lookup walks from the inner lexical scope outward until found. A same-named inner variable hides (shadows) the outer one.

**5. Hoisting and Temporal Dead Zone (TDZ)**

Declarations are registered before execution starts. `var` starts as `undefined`; `let`/`const` sit in the TDZ from block start until their declaration line and throw `ReferenceError` if read early.

```js
const x = "outer";
{
  // console.log(x); // ❌ ReferenceError: inner `x` shadows outer `x` and is in TDZ
  let x = "inner";
}
```

**6. Function declarations vs expressions**

Function declarations (`function run() {}`) are hoisted with their body and can be called above their line; function expressions (`const run = () => {}`) follow `var`/`let`/`const` rules.

**Full lecture:** [Variables, scope, and hoisting](../../Javascript/javascript-lectures/day-02-variables-scope-and-hoisting.md)

## Values, types, and literals

**1. Seven primitives vs objects**

- **Primitives (immutable, copied by value):** `undefined` (missing/uninitialized), `null` (intentional empty value), `boolean`, `number` (IEEE-754 64-bit float), `bigint` (exact big integers like `10n`), `string` (immutable UTF-16 text), `symbol` (unique key).
- **Objects (mutable, copied by reference):** Plain objects, arrays, functions (callable objects), `RegExp`, `Date`, `Map`, `Set`.

> **Note:** Every literal `{}` or `[]` creates a new object in memory (`{} === {}` is `false`). Copying an object variable copies the reference, not the data.

**2. Numbers, `BigInt`, and special numeric values**

- **2.1 Float precision and safe integers:** `0.1 + 0.2 !== 0.3`; integers stay exact only up to `Number.MAX_SAFE_INTEGER` ($2^{53} - 1$). Store 64-bit database IDs as strings or `BigInt`.
- **2.2 `BigInt`:** Exact whole numbers of any size (`9007199254740993n`). Cannot mix directly with `number` (`1n + 1` throws `TypeError`) and `JSON.stringify(1n)` throws.
- **2.3 `NaN`, infinities, and `-0`:** `NaN` means "invalid number" and `NaN !== NaN` (use `Number.isNaN(v)`). `+0 === -0` is `true`, while `Object.is(+0, -0)` is `false`.

**3. Type inspection**

- **3.1 `typeof`:** Good for primitives except `typeof null === "object"` (legacy bug) and `typeof fn === "function"`.
- **3.2 `Array.isArray(val)`:** Reliable array check, even across realms.
- **3.3 `instanceof`:** Checks the prototype chain; can return `false` across different realms (`vm`, iframes).
- **3.4 Runtime validation:** `typeof x === "object"` does not prove fields exist; always check shape on external payloads.

**Full lecture:** [Values, types, and literals](../../Javascript/javascript-lectures/day-03-values-types-and-literals.md)

## Coercion, truthiness, equality, and operators

**1. Explicit vs implicit conversion**

- **1.1 Explicit:** `Number("12")` $\to$ `12`, `Number("12px")` $\to$ `NaN`, `parseInt("12px", 10)` $\to$ `12`, `String(v)`, `Boolean(v)`.
- **1.2 Implicit and `ToPrimitive`:** Operators convert objects to primitives via `[Symbol.toPrimitive]`, `valueOf()`, or `toString()`.
- **1.3 Arithmetic:** `+` joins strings if either side converts to a string (`"2" + 3 === "23"`); `-`, `*`, `/`, `%` always coerce to numbers (`"6" - 2 === 4`).

**2. Truthy, falsy, and nullish**

- **8 falsy values:** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else (including `[]`, `{}`, `"0"`, `"false"`) is truthy.
- **2 nullish values:** Only `null` and `undefined`.

**3. Logical operators, nullish coalescing, optional chaining, ternary**

- **3.1 `&&` and `||`:** Short-circuit and return one of the actual operands (not always a boolean). `||` replaces valid falsy values like `0`, `""`, or `false`.
- **3.2 `??` (nullish coalescing):** Falls back only on `null` or `undefined`, keeping `0`, `""`, and `false`.
- **3.3 `?.` (optional chaining):** Returns `undefined` early if the left side is `null` or `undefined` (`user?.profile?.email`).
- **3.4 Ternary (`cond ? a : b`):** Evaluates only the chosen branch.

**4. Equality and relational comparison**

- **4.1 `===` (strict):** Compares type and value with no coercion (`0 === false` is `false`; `NaN === NaN` is `false`).
- **4.2 `==` (loose):** Coerces mismatched types (`0 == false`, `"" == 0`, `null == undefined` are `true`; `null == 0` is `false`).
- **4.3 `Object.is(a, b)`:** Like `===`, except `Object.is(NaN, NaN)` is `true` and `Object.is(+0, -0)` is `false`.
- **4.4 Relational (`<`, `>`):** Two strings compare alphabetically by UTF-16 (`"20" < "3"` is `true`). Parse numbers before comparing query params or env vars.

```js
// ✅ Keeps 0 and "" as valid values; only falls back on null/undefined
const limit = reqQuery.limit ?? 20;

// ❌ Replaces 0 with 20
const badLimit = reqQuery.limit || 20;
```

**Full lecture:** [Coercion, truthiness, equality, and operators](../../Javascript/javascript-lectures/day-04-coercion-equality-and-operators.md)

## Quick summary

- **Language vs Host:** ECMAScript owns syntax, types, `Promise`; Node/browser hosts own timers, I/O, globals.
- **Bindings:** Prefer `const`, use `let` when rebinding, avoid `var`; `let`/`const` throw in TDZ before initialization.
- **Identity:** Primitives copy by value; objects copy by reference; check `null` and `Array.isArray` explicitly.
- **Coercion:** Use `===` and `??`; remember only `null`/`undefined` are nullish while `0`, `""`, `false`, `NaN` are falsy.

## Tricky points

1. **Language and parsing**
   - **1.1 ASI breaks `return`:** A line break right after `return` or `throw` inserts a semicolon and returns `undefined`.
   - **1.2 Script vs module globals:** Top-level `var`/`let` in ESM stays module-scoped, never attached to `globalThis`.
2. **Scope and hoisting**
   - **2.1 TDZ shadowing:** Declaring `let x` inside a block shadows outer `x` from the very top of the block, throwing `ReferenceError` if read before its line.
   - **2.2 `const` mutability:** `const` only stops variable reassignment; nested properties on objects/arrays can still change.
3. **Values and types**
   - **3.1 `typeof null === "object"`:** Always guard with `val !== null && typeof val === "object"`.
   - **3.2 `NaN` and precision:** `NaN === NaN` is `false` (use `Number.isNaN`); `0.1 + 0.2 !== 0.3`; numbers above `MAX_SAFE_INTEGER` silently lose low digits.
   - **3.3 `BigInt` boundaries:** Mixing `BigInt` with `number` or calling `JSON.stringify(1n)` throws `TypeError`.
4. **Coercion and operators**
   - **4.1 `||` vs `??`:** Using `||` for defaults silently overwrites `0`, `""`, and `false`.
   - **4.2 String comparison:** Comparing unparsed query/env strings (`"100" < "20"`) compares text order, not numbers.
   - **4.3 `null == undefined`:** Loose equality equates `null` and `undefined` only with each other, never with `0`, `false`, or `""`.
