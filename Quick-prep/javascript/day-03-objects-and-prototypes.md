# Day 3: Objects, Prototypes, Classes, and Built-In Data

Fast recall notes for main-course lectures 9–12. Covers object access, prototypes and classes, property descriptors, arrays, strings, `Map`/`Set`, JSON, `structuredClone`, `Date`/`Intl`, and binary data.

## Objects and property access

**1. Keys, access, and computed properties**

- **1.1 Keys:** Property keys are always strings or `Symbol`s (numbers like `0` convert to `"0"`).
- **1.2 Dot vs bracket:** `obj.key` reads a fixed name; `obj[expr]` evaluates dynamic keys (`{ [dynamicKey]: 1 }`).
- **1.3 Shorthand, getters, setters:** `{ name, run() {} }` defines data/methods; `get prop()` / `set prop(v)` run logic on read/write.

**2. Own vs inherited, and missing vs `undefined`**

- **2.1 `Object.hasOwn(obj, k)` vs `k in obj`:** `in` searches the whole prototype chain; `Object.hasOwn` checks only direct properties (and works on `Object.create(null)`).
- **2.2 Missing vs explicit `undefined`:** Reading `obj.x` returns `undefined` in both `{}` and `{ x: undefined }`; use `Object.hasOwn(obj, "x")` to tell them apart.

**3. Spread and destructuring basics**

`const copy = { ...obj }` and `const { a = 1 } = obj` copy own enumerable properties one level deep; defaults apply only when the value is `undefined`.

**Full lecture:** [Objects and property access](../../Javascript/javascript-lectures/day-09-objects-and-property-access.md)

## Prototypes, classes, and inheritance

**1. Prototype chain (`[[Prototype]]`) and `Object.create`**

When reading `obj.prop`, JavaScript checks `obj`, then walks up `Object.getPrototypeOf(obj)` until found or `null`. `Object.create(null)` creates a clean dictionary with no `Object.prototype` (`toString` is `undefined`).

**2. Constructor functions and `new`**

Calling `new Fn()` does 4 steps: (1) creates a new object linked to `Fn.prototype`, (2) runs `Fn` with `this` set to that object, (3) if `Fn` returns an object, returns that object, (4) otherwise returns `this`.

**3. ES6 `class`, private fields, and `super`**

- **3.1 Class guarantees:** Always strict mode, throws `TypeError` if called without `new`, prototype methods are non-enumerable.
- **3.2 `static` and `#private`:** `static` belongs to the class constructor; `#field` is enforced by the engine and inaccessible outside the class body.
- **3.3 `extends` and `super`:** Subclass constructors must call `super(...)` before reading `this`. Subclasses override parent methods by name.
- **3.4 Composition vs inheritance:** Prefer composition (injecting helper objects) over deep class trees to avoid tight coupling.

```js
class Account {
  #balance = 0; // Private field: Account.#balance outside throws SyntaxError
  constructor(owner) { this.owner = owner; }
  deposit(n) { this.#balance += n; }
  get balance() { return this.#balance; }
}
```

**Full lecture:** [Prototypes, classes, and inheritance](../../Javascript/javascript-lectures/day-10-prototypes-classes-and-inheritance.md)

## Property descriptors and immutability

**1. Descriptor attributes**

Every property has metadata inspected via `Object.getOwnPropertyDescriptor(obj, key)`:
- **Data:** `value`, `writable` (can change value), `enumerable` (shows in `for...in`, `Object.keys`, spread, `JSON.stringify`), `configurable` (can delete or change descriptor).
- **Accessor:** `get`, `set`, `enumerable`, `configurable`.

> **Note:** `Object.defineProperty(obj, "k", { value: 1 })` sets `writable`, `enumerable`, and `configurable` to **`false` by default** (unlike `{ k: 1 }` where all three are `true`).

**2. Shallow immutability modes**

| Method | Add new keys | Delete / reconfigure | Edit existing writable keys | Depth |
| --- | --- | --- | --- | --- |
| `Object.preventExtensions(obj)` | No | Yes | Yes | Shallow |
| `Object.seal(obj)` | No | No | Yes | Shallow |
| `Object.freeze(obj)` | No | No | No | Shallow |

Use defensive copying (`structuredClone` or recursive copy) when protecting nested state across boundaries.

**3. Property iteration order**

`Object.keys` and `Reflect.ownKeys` iterate in fixed spec order: (1) non-negative integer indices (`"0"`, `"1"`, `"10"`) sorted numerically, (2) other string keys in insertion order, (3) `Symbol` keys in insertion order.

**Full lecture:** [Property descriptors and immutability](../../Javascript/javascript-lectures/day-11-property-descriptors-and-immutability.md)

## Arrays, strings, collections, and serialization

**1. Arrays and memory behavior**

- **1.1 Indexing and `length`:** `push`/`pop` at the end are $O(1)$ amortized; `shift`/`unshift`/`splice` at the front shift elements in $O(n)$. Setting `arr.length = k` truncates the array.
- **1.2 Sparse arrays:** `[1, , 3]` has an empty hole at index 1 (`1 in arr === false`); `map`, `filter`, `forEach` skip holes while `find` and `for...of` treat holes as `undefined`.
- **1.3 Mutating vs ES2023 copying:** `sort`, `reverse`, `splice` mutate in place; `toSorted`, `toReversed`, `toSpliced`, `with` return a shallow copy.
- **1.4 `.sort()` trap:** Default `.sort()` converts elements to UTF-16 strings (`[10, 2].sort()` gives `[10, 2]`). Always pass `(a, b) => a - b` for numbers.

**2. Strings, Unicode, numbers, and `BigInt`**

- **2.1 UTF-16 strings:** Strings are immutable. `.length` counts 16-bit code units, not visual characters (`"😀".length === 2`); iterate code points with `for...of` or `codePointAt(0)`.
- **2.2 Numeric precision:** Use `Number.isSafeInteger` for IDs (`MAX_SAFE_INTEGER`), `Number.isNaN` for `NaN`, and `BigInt` (`10n`) for exact large integers.

**3. `Map`, `Set`, and weak collections**

- **3.1 `Map` vs `{}`:** `Map` accepts any key type (objects, functions), keeps exact insertion order, has `.size`, and has no prototype keys.
- **3.2 `Set`:** Stores unique values with expected $O(1)$ `.has()`. Both `Map` and `Set` use `SameValueZero` (`NaN` matches `NaN`; `+0` matches `-0`).
- **3.3 `WeakMap` / `WeakSet`:** Hold weak object/unregistered-symbol keys so entries are garbage-collected when keys become unreachable; not iterable and no `.size`.

**4. JSON, `structuredClone`, `Date`, `Intl`, and binary data**

- **4.1 `JSON.stringify` / `JSON.parse`:** Drops `undefined`, functions, and symbols; calls `.toJSON()` if present; turns `NaN`/`Infinity` into `null`; throws on `BigInt` and circular references.
- **4.2 `structuredClone(val)`:** Deep-clones objects, arrays, circular refs, `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, typed arrays; throws on functions, symbols, and class prototypes (loses prototype chain).
- **4.3 `Date` and `Intl`:** `Date` stores UTC epoch milliseconds; serialize with `.toISOString()` and format for users with `Intl.DateTimeFormat` / `Intl.NumberFormat`.
- **4.4 Binary data:** `ArrayBuffer` holds raw fixed-size bytes; read/write bytes via typed views (`Uint8Array`) or mixed-endian `DataView`; convert UTF-8 text with `TextEncoder` / `TextDecoder`.

```js
const raw = { id: 1, empty: undefined, created: new Date("2026-01-01T00:00:00Z") };
JSON.stringify(raw); // '{"id":1,"created":"2026-01-01T00:00:00.000Z"}' — drops `empty`
```

**Full lecture:** [Built-in data structures and serialization](../../Javascript/javascript-lectures/day-12-built-in-data-structures-and-serialization.md)

## Quick summary

- **Objects & Prototypes:** Check own keys with `Object.hasOwn`; use `Object.create(null)` or `Map` for safe dictionaries; `class` enforces strict mode, `new`, and `#private` fields.
- **Descriptors & Immutability:** `defineProperty` defaults flags to `false`; `freeze`/`seal` are only shallow; numeric string keys always iterate before string keys.
- **Arrays & Strings:** Pass a comparator to `.sort()`; prefer ES2023 `toSorted`/`toSpliced`; `str.length` counts UTF-16 units, not emoji count.
- **Data & Serialization:** `Map`/`Set` match `NaN`; `JSON` drops `undefined` and throws on `BigInt`/cycles; `structuredClone` handles cycles and `Map`/`Set` but drops functions and prototypes.

## Tricky points

1. **Objects and descriptors**
   - **1.1 Shallow `freeze`:** `Object.freeze(cfg)` leaves `cfg.nested.port` writable.
   - **1.2 `defineProperty` defaults:** Missing flags in `Object.defineProperty` default to `false` (read-only, hidden, locked).
   - **1.3 `in` vs `hasOwn`:** `"toString" in {}` is `true` via `Object.prototype`; check `Object.hasOwn(obj, key)` for own properties.
2. **Prototypes and classes**
   - **2.1 Calling class without `new`:** Throws `TypeError` immediately; constructor returning an object replaces `this`.
   - **2.2 Derived `super()`:** Reading or writing `this` before `super()` in a subclass constructor throws `ReferenceError`.
3. **Arrays, strings, and collections**
   - **3.1 Sparse holes:** `[1, , 3].map(x => x * 2)` skips the hole; `delete arr[1]` creates a hole instead of shrinking `length`.
   - **3.2 Numeric sort:** `[10, 2, 1].sort()` returns `[1, 10, 2]` because elements are sorted as strings.
   - **3.3 Emoji length:** `"🚀".length` is `2` (two UTF-16 code units), so `.slice(0, 1)` produces broken text.
4. **Serialization and cloning**
   - **4.1 `JSON.stringify` losses:** Silently strips `undefined`, functions, and symbols; throws `TypeError` on `BigInt` and circular structures.
   - **4.2 `structuredClone` limits:** Throws `DataCloneError` on functions or `Symbol` values, and flattens custom class instances to plain objects.
