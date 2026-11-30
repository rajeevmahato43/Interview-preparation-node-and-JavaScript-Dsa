# Day 4: Modern Syntax, Iterators, Regex, and Proxies

Fast recall notes for main-course lectures 13–16. Covers destructuring and modern operators, sync/async iterators and generators, regular expressions and ReDoS, and symbols, `Reflect`, and `Proxy`.

## Destructuring, spread, and modern operators

**1. Destructuring patterns and defaults**

- **1.1 Object and array patterns:** Extract by key (`const { host: h, port = 80 } = cfg`) or position (`const [first, , third, ...rest] = list`).
- **1.2 Defaults trigger only on `undefined`:** `null`, `0`, `false`, and `""` keep their value instead of using the default.
- **1.3 Nested patterns and evaluation order:** Left-to-right evaluation; destructuring `null` or `undefined` throws `TypeError`—guard inputs with `input ?? {}`.

**2. Spread (`...`) vs rest (`...`)**

Rest collects remaining items into a new array/object; spread expands items into a **shallow** copy (nested objects still share references, and spread drops prototypes/non-enumerables).

**3. Optional chaining, nullish coalescing, logical assignment, templates**

- **3.1 `?.` and `??`:** `obj?.a?.()` short-circuits to `undefined` if nullish; `?.` cannot sit on the left side of `=`. Pair with `??` for defaults (`cfg?.port ?? 3000`).
- **3.2 Logical assignment (`||=`, `&&=`, `??=`):** Short-circuits before writing! `a.x ??= 1` does **not** trigger a setter if `a.x` is already defined, unlike `a.x = a.x ?? 1`.
- **3.3 Template literals and tagged templates:** Interpolate expressions (`` `Hi ${name}` ``); tagged functions (`sql`SELECT * FROM u WHERE id=${id}``) receive raw/cooked string parts and values separately (useful for safe escaping).

**Full lecture:** [Destructuring, spread, and modern operators](../../Javascript/javascript-lectures/day-13-destructuring-spread-and-modern-operators.md)

## Iterables, iterators, and generators

**1. Sync iteration protocol**

- **1.1 Iterable:** Any object with `[Symbol.iterator]()` returning an iterator (`Array`, `String`, `Map`, `Set`, `TypedArray`; plain `{}` is not iterable).
- **1.2 Iterator:** An object with `.next()` returning `{ value, done }` (and optional `.return()` for cleanup on early `break` or `throw`).

**2. Generators (`function*`, `yield`, `yield*`)**

Calling a generator returns a paused iterator without running its body until `.next()` is called. Values compute lazily on demand; `yield* otherIterable` delegates to another iterable; `.next(input)` sends a value back into `yield`.

```js
function* range(start, end) {
  try {
    for (let i = start; i <= end; i++) yield i;
  } finally {
    // Runs on completion OR early `break` in `for...of`
  }
}
```

**3. Generator errors and cleanup**

`gen.throw(err)` injects an error at the suspended `yield`; `gen.return(v)` forces early exit and runs any active `finally` block (also called automatically on `break` in `for...of`).

**4. Async iterables (`Symbol.asyncIterator`) and `for await...of`**

Used for lazy async streams (chunks, paginated APIs). `async function*` can both `await` and `yield`; `for await (const chunk of stream)` awaits each `.next()` promise and runs `finally` cleanup on early `break`.

**Full lecture:** [Iterables, iterators, generators, and symbols](../../Javascript/javascript-lectures/day-14-iterables-iterators-generators-and-symbols.md)

## Regular expressions and text processing

**1. Core pattern building blocks**

- **1.1 Character classes and anchors:** `\d` (digit), `\w` (word char), `\s` (whitespace), `[^a-z]` (negated); `^` / `$` (start/end), `\b` (word boundary).
- **1.2 Groups:** `(abc)` captures match; `(?:abc)` groups without capturing; `(?<id>\d+)` named capture (`match.groups.id`).
- **1.3 Quantifiers:** `*` (0+), `+` (1+), `?` (0 or 1), `{m,n}`. Add `?` (`+?`, `*?`) to make them lazy instead of greedy.

**2. Flags and matching methods**

- **2.1 Key flags:** `g` (global), `i` (ignore case), `m` (`^`/`$` per line), `s` (`.` matches `\n`), `u` (full Unicode code points), `v` (Unicode sets), `y` (sticky at `lastIndex`).
- **2.2 Methods:** `re.test(s)` returns boolean; `re.exec(s)` returns match + captures; `s.matchAll(re)` (requires `g`) yields all matches with captures cleanly; `s.replace(re, fn)` transforms matches.

**3. Stateful `/g` trap and ReDoS**

A regex with `g` or `y` mutates `re.lastIndex` across calls, causing alternating `true`/`false` bugs when reused. Nested quantifiers like `/^(a+)+$/` cause **catastrophic backtracking** (exponential CPU freeze on non-matching input)—limit input length, avoid nested quantifiers, or use a parser for complex formats.

```js
const re = /\d+/g;
console.log(re.test("a1"), re.test("a1")); // ❌ true, then false! (lastIndex moved past end)
```

**Full lecture:** [Regular expressions and text processing](../../Javascript/javascript-lectures/day-15-regular-expressions-and-text-processing.md)

## Symbols, reflection, and proxies

**1. Symbols and well-known symbols**

- **1.1 Unique keys:** `Symbol("id") !== Symbol("id")`. Hidden from `Object.keys()`, `for...in`, and `JSON.stringify()`. `Symbol.for("k")` / `Symbol.keyFor(s)` share symbols in a global registry.
- **1.2 Well-known symbols:** Engine hooks such as `Symbol.iterator`, `Symbol.asyncIterator`, `Symbol.toStringTag` (customizes `Object.prototype.toString.call(x)`), and `Symbol.toPrimitive`.

**2. `Reflect` and `Proxy`**

`Proxy(target, handler)` intercepts operations (`get`, `set`, `has`, `deleteProperty`, `apply`, `construct`). Always forward via `Reflect` and pass `receiver` in `get`/`set` so getters/setters keep `this` pointing to the proxy. `Reflect` methods return booleans instead of throwing on failure.

```js
const target = { _v: 1, get v() { return this._v; } };
const proxy = new Proxy(target, {
  get(obj, prop, receiver) {
    return Reflect.get(obj, prop, receiver); // ✅ Preserves proxy `this` inside getters
  }
});
```

**3. Proxy invariants and limitations**

- **3.1 Invariants:** A proxy cannot lie about non-configurable or non-writable own properties on `target` (for example, returning a different value throws `TypeError`).
- **3.2 Limitations:** `proxy !== target` (breaks identity checks); accessing `#private` class fields through a proxy throws `TypeError` unless methods are bound to the real instance.

**Full lecture:** [Symbols, reflection, and proxies](../../Javascript/javascript-lectures/day-16-symbols-reflection-and-proxies.md)

## Quick summary

- **Modern syntax:** Destructuring defaults apply only on `undefined`; `...` spread is shallow; `??=`/`||=` skip writing when short-circuited.
- **Iteration:** `[Symbol.iterator]` powers `for...of` and spread; generators are lazy and run `finally` on `break`; `for await...of` drains async iterables.
- **Regex:** Watch `lastIndex` on `/g` and `/y` regexes; use `u`/`v` for Unicode; never use nested quantifiers on untrusted input (ReDoS).
- **Metaprogramming:** Symbols hide metadata from JSON/`Object.keys`; forward `Proxy` traps with `Reflect` and `receiver`; proxies break `#private` fields and strict `===` identity.

## Tricky points

1. **Destructuring and operators**
   - **1.1 Null destructure crash:** `const { a } = maybeNull` throws `TypeError` on `null`/`undefined`; use `maybeNull ?? {}`.
   - **1.2 Spread flattens getters:** `{ ...obj }` invokes getters once and stores static values, losing the getter and prototype.
2. **Iterators and generators**
   - **2.1 One-shot iterators vs iterables:** Generators are both iterable and iterator—once consumed by one `for...of`, a second loop yields nothing.
   - **2.2 No arrow generators:** `const g = *() => {}` is a `SyntaxError`.
3. **Regular expressions**
   - **3.1 Shared `/g` regex state:** Reusing a module-level `/pattern/g` with `.test()` skips matches or fails intermittently because `lastIndex` persists.
   - **3.2 Missing `u` flag on emoji:** `/^.$/.test("😀")` is `false` without `u` (counts two UTF-16 units); `/^.$/u.test("😀")` is `true`.
4. **Symbols and proxies**
   - **4.1 Private `#field` through `Proxy`:** Calling a method that reads `this.#secret` on a proxied class instance throws `TypeError`.
   - **4.2 Strict-mode `set` trap return:** Returning `undefined` or `false` from a Proxy `set` trap throws `TypeError` in strict mode.
