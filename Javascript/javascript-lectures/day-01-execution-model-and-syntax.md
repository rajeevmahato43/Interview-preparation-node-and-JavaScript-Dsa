# Day 01: JavaScript Execution Model and Grammar

<nav aria-label="Lecture navigation">

Previous | [Roadmap](../javascript-roadmap.md) | [Next: Variables, Declarations, and Scope Foundations](day-02-variables-scope-and-hoisting.md)

</nav>

## Core Concepts

### 1. ECMAScript, JavaScript Engine, and Host Environment

These three terms describe different parts of the JavaScript world:

- **ECMAScript** is the rule book. It defines what keywords (`const`, `if`, `class`) and grammar rules exist.
- A **JavaScript Engine** (like V8 in Node.js and Chrome) is the software that reads your code and executes it.
- A **Host Environment** is the program that wraps around the engine (like Node.js or a browser). It gives the engine real-world tools like timers (`setTimeout`), network calls (`fetch`), or files (`fs`).

> [!NOTE]
> `const a = 1;` is ECMAScript. `fs.readFile()` is from Node.js. `document.title` is from the browser. Never mistake host tools for JavaScript language rules.

### 2. Source Text and Case Sensitivity

JavaScript is case-sensitive:
- `total`, `Total`, and `TOTAL` are three completely different variables.
- Code text is read using Unicode, but using simple English ASCII names is best practice.

### 3. Scripts vs Modules

JavaScript runs code in one of two modes:

1. **Script:** The classic mode. Variables can leak into the global scope. It cannot use `import` or `export`.
2. **Module (ESM):** The modern standard. It is **always strict** by default. Variables stay private to the file. It uses `import` and `export`.

```javascript
// Node.js code (Module)
export const port = 3000; // ✅ Only valid inside a module!
```

> **Tricky Point:** In a module, top-level `this` is `undefined`. In a script, top-level `this` is the global object (`globalThis`).

### 4. Expressions, Statements, Declarations, and Blocks

- **Expression:** Any piece of code that produces a single value.
  ```javascript
  5 + 3           // produces 8
  "hello"         // produces "hello"
  user.name       // produces a value
  ```
- **Statement:** A full instruction that tells JavaScript to do an action.
  ```javascript
  if (isReady) { start(); }
  return result;
  ```
- **Declaration:** A statement that creates a new variable, function, or class name.
  ```javascript
  const port = 3000;
  function startServer() {}
  ```
- **Block (`{}`):** Curly braces that group statements together.

> [!WARNING]
> **The Block vs Object Ambiguity:**
> At the start of a statement, `{ status: "ok" }` is parsed as a **code block with a label**, NOT an object!
> - `() => { status: "ok" }` returns `undefined`!
> - `() => ({ status: "ok" })` returns the object `{ status: "ok" }` because parentheses force an expression context.

### 5. Literals

A **literal** is the exact syntax you type to create a value directly:

```javascript
// Node.js code
const count = 42;          // Number literal
const text = "hello";      // String literal
const isDone = true;       // Boolean literal
const items = [1, 2, 3];   // Array literal
const user = { id: 1 };    // Object literal
```

- **Primitives** with matching literals share values: `10 === 10` is `true`.
- **Objects** create a brand new memory slot every time: `{} === {}` is `false`!

### 6. Comments

- Line comment: `// Single line`
- Block comment: `/* Multi-line */`
- Comments act like whitespace. They do not separate code statements.
- Block comments cannot be nested: `/* outer /* inner */ outer */` causes a syntax error!

### 7. Automatic Semicolon Insertion (ASI)

**ASI** is a fallback parser rule. If a semicolon is missing, the engine tries to insert a virtual semicolon automatically.

However, ASI does **NOT** insert a semicolon at every line break. There are two major pitfalls you must remember:

#### Pitfall 1: Leading Tokens Continue Across Lines
If the next line begins with `(`, `[`, `+`, `-`, or `/`, JavaScript connects line 2 to line 1 instead of adding a semicolon:

```javascript
// Node.js code
// ❌ FAILS: Leading '[' treated as property lookup on previous line!
const items = [1, 2]
[3, 4].forEach(n => console.log(n))
// Engine reads: items[3, 4].forEach(...) -> items[4] -> TypeError!

// ✅ FIX: Use explicit semicolons
const safeItems = [1, 2];
[3, 4].forEach(n => console.log(n)); // Works!
```

#### Pitfall 2: Restricted Productions (Newline After Keyword)
If a newline appears immediately after `return`, `break`, `continue`, `yield`, or `throw`, JavaScript forces a semicolon right away:

```javascript
// Node.js code
// ❌ FAILS: Semicolon inserted after return!
function getConfig() {
  return
  {
    port: 8080
  };
}
console.log(getConfig()); // undefined! (silent logic bug)

// ✅ FIX: Keep opening brace on the same line as return
function getSafeConfig() {
  return {
    port: 8080
  };
}
console.log(getSafeConfig()); // { port: 8080 }
```

#### Where ASI NEVER Inserts Semicolons:
1. **Inside `for` loop headers:** `for (let i = 0; i < 3; i++)` strictly requires real semicolons. Omitting them throws `SyntaxError`.
2. **Empty statements:** ASI will never insert an empty semicolon after `if (condition)` or `while (condition)`.

### 8. Strict Mode (`"use strict"`)

**Strict mode** makes JavaScript catch mistakes early by throwing real errors instead of failing silently:

```javascript
// Node.js code
"use strict";

// ❌ Mistake 1: Assigning to undeclared variable
// count = 10; // Throws ReferenceError (prevents accidental global leaks)

// ❌ Mistake 2: Duplicate parameter names
// function sum(a, a) {} // Throws SyntaxError

// ❌ Mistake 3: 'this' in plain function call
function showThis() {
  return this;
}
console.log(showThis()); // undefined in strict mode (not globalThis!)
```

Modules are strict by default. In legacy scripts, add `"use strict";` at the very top.

### 9. Three Kinds of Errors

In technical interviews and debugging, always distinguish these three categories:

1. **Syntax Error (Parsing Phase):** The code violates language grammar rules. The engine rejects the file immediately. **Zero code runs.**
   ```javascript
   const = 10; // SyntaxError: Unexpected token '='
   ```
2. **Runtime Error (Execution Phase):** The code parses fine, but an illegal action happens while running. The engine stops and throws an exception.
   ```javascript
   const user = null;
   user.getName(); // TypeError: Cannot read properties of null
   ```
3. **Logical Bug (Wrong Result):** The code parses and runs cleanly without throwing, but produces the wrong answer.
   ```javascript
   function calc() {
     return
     100; // Returns undefined due to ASI!
   }
   ```

When diagnosing a failure, first ask whether the engine accepted the source. Then ask whether evaluation threw. Only after those questions should you inspect the resulting values and application logic.

### 10. Source references and accuracy boundaries

The main language references for this lecture are:

- [MDN: Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)
- [MDN: Lexical grammar](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar)
- [MDN: Statements and declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements)
- [MDN: Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators)
- [MDN: Strict mode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode)
- [ECMAScript specification](https://tc39.es/ecma262/)

## Compare & Recall

These concepts are easy to mix up. Full explanations are in the sections above; this table is for quick recall.

| Concept A | Concept B | Key difference |
|---|---|---|
| **Script** | **Module** | Script has no `import`/`export` and is not strict by default; module is always strict and uses `import`/`export`. |
| **Strict mode** | **Linter / TypeScript** | Strict mode is a language-level runtime rule; a linter/TS checker runs on source text before execution and enforces different things. |
| **Syntax error** | **Runtime error** | Syntax error stops parsing — no code runs. Runtime error happens during execution after parsing succeeded. |
| **Syntax error** | **Incorrect result** | An incorrect result is a program that runs fine but silently produces the wrong value (e.g. `return` on its own line). |
| **ECMAScript** | **Node.js / Browser** | ECMAScript defines the language; Node.js/browser are *host environments* that embed an engine and add their own APIs. |
| **Expression** | **Statement** | An expression produces a value; a statement is an instruction (often containing expressions). |

> **When studying other days:** Variables and scope live in [Day 02](day-02-variables-scope-and-hoisting.md). Types and values live in [Day 03](day-03-values-types-and-literals.md). Modules and `import`/`export` are covered deeply in [Day 17](day-17-modules-and-interoperability.md).

The ECMAScript specification is the authority for language-level guarantees. MDN is useful for organized explanations and compatibility notes. Node.js documentation becomes authoritative when the question concerns Node's module selection, executable-file handling, loader behavior, or runtime APIs.

## Examples and Execution Traces

### Example 1: Classifying a mixed source file

**Environment:** JavaScript source; classification is language-level.

```js
// A comment
const limit = 3;                 // declaration statement; 3 is a numeric literal
limit + 1;                       // expression statement
{
  console.log("inside block");   // block containing an expression statement
}
```

Classification:

- `// A comment`: comment, not executable code.
- `const limit = 3;`: declaration statement.
- `3`: numeric literal and initializer expression.
- `limit + 1;`: expression statement.
- `{ ... }`: standalone block statement.
- `console.log("inside block");`: expression statement inside the block. `console` itself is supplied by the host, so its availability is not an ECMAScript guarantee.

### Example 2: Block versus object literal

**Environment:** JavaScript source; the first form is intentionally surprising.

```js
{ status: "ready" }
```

At the beginning of a statement, this is parsed as a block containing a labeled statement. It does not create or return an object value.

To make an object expression unambiguous, place it in an expression context:

```js
const response = { status: "ready" };
```

Or return it with the opening brace on the same line as `return`:

```js
function createResponse() {
  return { status: "ready" };
}
```

### Example 3: ASI and a leading token

**Environment:** JavaScript source; manual trace.

```js
const number = 10
[1, 2, 3].forEach((item) => console.log(item))
```

Do not assume the newline ends the first statement. The next line begins with `[`, which can be interpreted as continuing the preceding expression. An explicit semicolon communicates the intended boundary:

```js
const number = 10;
[1, 2, 3].forEach((item) => console.log(item));
```

The general lesson is not "ASI is always wrong." The lesson is that a newline is not always a statement boundary.

### Example 4: Strict mode changes execution

**Environment:** JavaScript source; behavior is language-level.

```js
function sloppyCandidate() {
  accidentalName = "created by assignment";
}

function strictCandidate() {
  "use strict";
  accidentalName = "rejected by strict mode";
}
```

Both function bodies can be parsed. Calling `sloppyCandidate()` may create or modify an unintended global in a permissive script context, while calling `strictCandidate()` throws a `ReferenceError`. Exact global-object observations can vary by host, but strict mode rejects the undeclared assignment.

### Example 5: Script versus module syntax

**Environment:** host-dependent loading; grammar distinction is language-level.

```js
export const mode = "module";
```

When parsed as a module, this is valid module syntax. When parsed as a classic script, `export` is not valid there and parsing fails. Whether a file is loaded as a module is decided by the host or toolchain. Do not answer a Node interview question about a file's module type using only the source text; inspect the runtime's module configuration too.

### Example 6: Three kinds of failure

**Environment:** JavaScript source; expected behavior is determined by the selected grammar and runtime.

```js
// A. Syntax error: the parser cannot form a valid declaration.
const = 42;
```

The program is rejected before evaluation.

```js
// B. Runtime error: parsing succeeds, evaluation fails.
const service = null;
service.start();
```

The property access/call fails while the program runs.

```js
// C. Incorrect result: parsing and evaluation can succeed.
function getPayload() {
  return
  { ok: true };
}
```

The function returns `undefined`, not the intended object. This is a correctness bug rather than necessarily a syntax or runtime error.

## Common Mistakes and Interview Traps

1. **Calling ECMAScript an engine.** ECMAScript is a specification; V8 and other engines implement it.
2. **Treating all JavaScript APIs as language features.** `console`, `process`, `document`, and filesystem APIs come from hosts or runtimes.
3. **Saying every newline inserts a semicolon.** ASI is conditional and grammar-driven. When grammar allows continuation (such as a leading `(`, `[`, `+`, `-`, `/`, or `` ` ``), no semicolon is inserted, causing the parser to treat the next line as part of the current expression.
4. **Putting a returned object or restricted operand on the next line.** A line terminator after `return`, `break`, `continue`, or `yield` forces an immediate semicolon. This silently returns `undefined`, breaks/continues the inner loop instead of a labeled loop, or yields `undefined`. A line terminator after `throw` causes an immediate compile-time `SyntaxError`.
5. **Expecting ASI to insert semicolons in `for` loop headers.** The ECMAScript specification explicitly forbids ASI from inserting semicolons in `for (init; cond; step)` headers. Omitting them throws a fatal `SyntaxError`.
6. **Omitting the required semicolon in `do...while` loops.** Unlike block-based loops (`for`, `while`) that end with `}`, `do...while` ends with parentheses `while (condition)` and grammatically requires a terminating semicolon.
7. **Assuming braces always mean objects.** At statement start, braces usually begin a block.
8. **Using `export` in a source file without checking its grammar goal.** Module syntax requires module parsing.
9. **Calling strict mode a linter.** Strict mode changes ECMAScript parsing and execution semantics.
10. **Calling every failure a runtime error.** Syntax errors happen before evaluation; wrong results may not throw at all.
11. **Treating comments as statement separators.** Comments are generally whitespace and do not automatically terminate an expression.
12. **Assuming a hashbang is an ordinary portable comment.** Its support and placement are runtime/tooling-sensitive.
13. **Over-answering with later topics.** A Day 1 explanation of `const` should not become a full lecture on TDZ, closures, coercion, or prototypes.
14. **Claiming an example was executed without verification.** If it was not run in a stated environment, present a manual trace or a focused verification plan.

## Tricky Points

### A. Parsing context changes punctuation meaning

`{}` may be a block or an object literal. `/` may begin division or a regular-expression literal. `(` can group an expression or begin a call. Interview answers should describe the parser's context instead of assigning one meaning to punctuation everywhere.

### B. ASI can create valid but unintended programs

The most dangerous ASI bugs are not syntax errors—they are programs that parse and run cleanly while changing the intended value or control flow:
1. **Continuation across lines:** When a line begins with `(`, `[`, `+`, `-`, `/`, or `` ` ``, the engine treats it as part of the previous statement instead of inserting a semicolon. This turns array index lookups into property accesses on previous results (`items[3, 4]`) or converts parentheses into function invocations (`1(...) -> TypeError`).
2. **Restricted productions cutting off statements:** A line break after `return`, `break`, `continue`, or `yield` causes ASI to insert a virtual semicolon immediately, silently returning `undefined` or ignoring loop labels without throwing a runtime error.

Writing explicit semicolons, placing opening braces on the same line as `return`, and avoiding leading continuation tokens at the start of lines prevent these silent failures.

### C. Modules are strict, but strict scripts are not modules

Adding `"use strict"` to a script does not add import/export capability. Conversely, a module is strict without needing the directive. Strictness and module status are related but distinct concepts.

### D. Source support is not the same as host loading

A runtime may support module syntax but still load a particular file as a script because of project configuration. When debugging a module syntax error, inspect how the host classified the file before questioning the grammar itself.

### E. A syntax error may be reported far from its cause

An unmatched brace, unterminated string, or unterminated block comment can cause the parser to report an error at a later token. Read backward from the reported location and check lexical boundaries first.

### F. Unicode can make identifiers look alike

Unicode-aware identifiers are valid in the language, but visually similar characters can be different code points. Teams should use a clear naming policy and review unusual identifiers carefully, especially in security-sensitive code.

## Practical Exercise: Classify and Rewrite a Source File

### Goal

Classify a mixed JavaScript source file, predict whether each section parses and runs, identify ASI-sensitive boundaries, and rewrite ambiguous code explicitly.

### Input

Analyze the following source manually before testing it:

```js
// Section 1
const limit = 3
limit + 1

// Section 2
{
  status: "ready"
}

// Section 3
function getResult() {
  return
  {
    ok: true
  }
}

// Section 4
const count = 10
["a", "b"].forEach((value) => console.log(value))

// Section 5
function strictOnly() {
  "use strict"
  accidentalValue = 1
}

// Section 6
export const moduleName = "day-1"
```

### Required outputs

For each section:

1. Label each line or construct as a comment, literal, expression, statement, declaration, or block where applicable.
2. State whether the source is expected to parse as a script, a module, both, or neither.
3. Identify whether any failure is a syntax/early error, runtime error, or incorrect result.
4. Provide a manual trace for the `return` section and the leading-bracket section.
5. Rewrite every ambiguous or ASI-sensitive boundary using explicit semicolons and unambiguous braces.
6. Label behavior that depends on the host, such as `console` availability and module loading.

### Constraints and edge cases

- Do not solve the exercise by deleting the difficult lines.
- Explain why Section 2 is not automatically an object value.
- Preserve the intended return value in Section 3 when rewriting it.
- Consider both script parsing and module parsing for Section 6.
- Explain why Section 5 can parse but fail when the function is called.
- State that exact behavior of undeclared assignment outside strict mode depends on the host context; do not rely on creating a global as a test strategy.
- Include at least one example of a syntax error that is rejected before execution, such as an invalid declaration.

### Acceptance criteria

The exercise is complete when your answer:

- Correctly separates ECMAScript rules from host/tooling behavior.
- Distinguishes all four categories: comment, literal, expression, and statement, while identifying declarations and blocks where relevant.
- Correctly explains why ASI is conditional rather than line-based.
- Correctly identifies the `return` line-terminator behavior.
- Correctly identifies the object-literal/block ambiguity.
- Correctly classifies syntax/early errors, runtime errors, and incorrect results.
- Produces a rewrite that uses explicit statement boundaries and is understandable without relying on ASI.
- Includes a short verification plan using the target JavaScript runtime without claiming execution that was not performed.

### Hints

- Start by choosing the grammar goal: script or module.
- For each newline, ask whether the next token can continue the previous expression.
- For each brace, ask whether the parser is currently expecting a statement or an expression.
- Parse first, then evaluate. A source file rejected during parsing never reaches its later statements.

## Summary

JavaScript source is parsed according to ECMAScript grammar, then evaluated by an engine embedded in a host environment. ECMAScript defines language behavior; Node.js and browsers add loading rules, globals, and APIs.

Source text is Unicode-aware and case-sensitive. Lexical grammar turns characters into identifiers, keywords, literals, punctuators, whitespace, comments, and line terminators. Those elements form expressions, statements, declarations, blocks, scripts, and modules.

Expressions produce values. Statements represent executable instructions or control structures. Declarations introduce bindings or named constructs. Blocks group statements, and braces can mean a block or an object literal depending on parsing context.

Scripts and modules use different grammar goals. Module syntax such as `import` and `export` requires module parsing, and modules are strict by definition. The host decides how source files are loaded and interpreted.

Comments are not executable code and generally behave like whitespace. Hashbang handling is runtime/tooling-sensitive. ASI is conditional grammar behavior, not a rule that ends every line. `return`, `throw`, `break`, `continue`, and lines beginning with continuation-friendly tokens require special care.

Strict mode is an ECMAScript semantic mode. It can be enabled in scripts or function bodies with a directive, while modules are strict automatically. It is not a formatter, linter, type checker, or security sandbox.

A syntax or early error prevents normal evaluation. A runtime error occurs after parsing during execution. A valid program can also produce an incorrect result without throwing, as with an unintended `return` line break.

## Cheat Sheet

| Concept | Revision rule |
| --- | --- |
| ECMAScript | Language specification, not an engine or host |
| Engine | Parses and executes ECMAScript, such as V8 |
| Host | Embeds the engine and supplies APIs/loading behavior |
| Source text | Unicode-aware, case-sensitive input to the parser |
| Lexical element | Identifier, keyword, literal, punctuator, comment, whitespace, or line terminator |
| Expression | Syntax evaluated to produce a value |
| Statement | Execution-level grammatical form |
| Declaration | Introduces a binding or named construct |
| Block | `{ ... }` containing statements; context is important |
| Literal | Direct source notation for a value or structure |
| Script | Source parsed with the script grammar goal |
| Module | Source parsed with the module grammar goal; strict by definition |
| Comment | Non-executable source that generally behaves like whitespace |
| ASI | Conditional semicolon insertion during parsing, not newline termination |
| Strict mode | ECMAScript mode with stricter parsing/runtime rules |
| Syntax error | Source rejected before evaluation |
| Runtime error | Evaluation fails after parsing succeeds |
| Incorrect result | Valid code runs but does not produce intended behavior |

**vs. quick reference**

| vs. | Script | Module |
|---|---|---|
| `import`/`export` | ✗ Not allowed | ✓ Allowed |
| Strict by default | ✗ No | ✓ Yes |
| Top-level `this` | Global object (host-dependent) | `undefined` |

| Error type | When it happens |
|---|---|
| Syntax / early error | Before any code runs — engine rejected the source |
| Runtime error | During execution — source was valid, evaluation failed |
| Incorrect result | No error thrown — wrong value silently returned |

### When ASI Does NOT Apply (Quick Rules)

1. **Grammar allows continuation:** When a line starts with `(`, `[`, `+`, `-`, `/`, or `` ` ``, the parser treats it as continuing the previous statement. No semicolon is inserted (`TypeError` or arithmetic combination).
2. **Restricted productions:** Newlines after `return`, `break`, `continue`, `yield`, or `throw` force a virtual semicolon immediately, cutting off following operands.
3. **In `do...while` loops:** A semicolon is grammatically required after `while (condition);`.
4. **In `for` loop headers:** ASI is strictly forbidden by the ECMAScript spec from inserting semicolons in `for (init; cond; step)`. Missing them produces an immediate `SyntaxError`.
5. **Empty statements:** ASI is forbidden from creating an empty statement after `if`, `while`, or `for` condition headers.

### Common Pitfalls Checklist

- **Leading `(` or `[`:** Always precede IIFEs or array expressions with an explicit semicolon (or defensive `;(...)` / `;[...]`) if not using semicolons everywhere.
- **Object after `return`:** Always put the opening brace `{` on the same line as `return { ... }`.
- **Labels after `break` / `continue`:** Keep loop labels on the same line as `break label;` or `continue label;`.
- **Generator `yield`:** Keep yielded values on the same line as `yield value;`.
- **`do...while` loop termination:** Always terminate `do { ... } while (cond);` with a semicolon.
- **Transpilers & Bundlers:** Formatters and minifiers can alter whitespace; relying on explicit semicolons avoids parser surprises.

For Node.js questions, state:

1. The Node/runtime version family if relevant.
2. Whether the file is loaded as a script, CommonJS module, or ECMAScript module.
3. Which behavior is guaranteed by ECMAScript.
4. Which behavior is supplied by Node.js or another host.

## Interview Questions & Deep Dives

### 1. Explain the fundamental difference between ECMAScript, a JavaScript engine, and a host environment.

**Question:** How do ECMAScript, a JavaScript engine (like V8), and a host environment (like Node.js or Chrome) relate to each other? Provide concrete examples of APIs belonging to each layer.

**Answer:**
- **ECMAScript:** The formal language specification (ECMA-262) managed by TC39. It defines the grammar, syntax, core primitives, prototype inheritance, memory semantics, and standard built-in objects (`Object`, `Array`, `Promise`, `Map`, `Reflect`, `Proxy`, control flow keywords).
- **JavaScript Engine (e.g. V8, SpiderMonkey, JavaScriptCore):** The software that parses source code text, compiles it to bytecode (via Ignition in V8), executes it on a call stack, optimizes hot code to machine instructions (via TurboFan), and manages the memory heap and garbage collector.
- **Host Environment (e.g. Node.js, Chromium):** The embedding application providing the event loop, operating system interface, and platform-specific capabilities. 

**Categorization Examples:**
- *ECMAScript:* `const`, `class`, `async/await`, `Promise.all()`, `JSON.parse()`.
- *Node.js Host APIs:* `node:fs`, `node:http`, `process.nextTick()`, `setImmediate()`, `Buffer`.
- *Browser Host APIs:* `document.querySelector()`, `window.localStorage`, `fetch()` (historically), Web Workers.

---

### 2. What is Automatic Semicolon Insertion (ASI), when does it NOT apply, and what restricted productions cause silent logic bugs?

**Question:** What is ASI in JavaScript, in which specific scenarios does ASI NOT apply, which keywords form "restricted productions", and what silent bugs does ASI produce? Provide a code example.

**Answer:**
Automatic Semicolon Insertion (ASI) is an ECMAScript grammar mechanism where the parser automatically inserts virtual semicolons into the token stream when an unexpected token, newline, or end of input prevents normal parsing.

**1. When ASI Does NOT Apply:**
- **Grammar allows continuation:** If the next line begins with a token that can legally continue the expression (such as `(`, `[`, `+`, `-`, `/`, or `` ` ``), the parser continues the expression across the newline instead of inserting a semicolon. For example, `[1, 2] \n [3, 4].forEach(...)` attempts computed member access `[1, 2][3, 4]` and throws a `TypeError`.
- **`for` loop headers:** The ECMAScript specification explicitly forbids ASI from inserting either of the two required semicolons inside `for (init; test; update)`. Omitting them throws an immediate `SyntaxError`.
- **`do...while` loops:** The grammar production `do Statement while ( Expression ) ;` requires a terminating semicolon. Omitting it creates ambiguity in inline or minified scripts.
- **Empty statements:** ASI will never insert a semicolon if it would become an empty statement (e.g., `if (condition) \n doAction()` will not become `if (condition);`).

**2. Restricted Productions:**
Certain statements have a strict `[no LineTerminator here]` specification rule. If a newline appears immediately after the keyword, ASI forces a virtual semicolon right away:
- `return`: Semicolon inserted after `return;`. Returns `undefined`; any object on the next line is treated as an unreachable block.
- `break`: Semicolon inserted after `break;`. Breaks the inner loop, ignoring the outer label on the next line.
- `continue`: Semicolon inserted after `continue;`. Continues the inner loop, ignoring the outer label on the next line.
- `yield`: Semicolon inserted after `yield;`. Yields `{ value: undefined, done: false }`.
- `throw`: Throws an immediate `SyntaxError: Illegal newline after throw` because `throw;` is invalid syntax.

**Silent Bug Code Example:**

```javascript
// Node.js code
function getConfiguration() {
  return
  {
    status: "active"
  };
}
console.log(getConfiguration()); // undefined (silent logic bug!)
```

Trace:
1. The parser encounters `return` followed immediately by a newline.
2. Because `return` is a restricted production, ASI inserts a semicolon immediately: `return;`.
3. The function returns `undefined`.
4. The subsequent block `{ status: "active" };` is parsed as an isolated code block containing an unused statement label `status:` and expression statement `"active"`, which is never reached.

**Fix:** Keep the opening brace on the same line as `return`: `return { status: "active" };`.

---

### 3. How does ECMAScript distinguish scripts from modules at the parsing and execution level?

**Question:** How does an ECMAScript Module (ESM) differ from a classical Script in terms of lexical scoping, strict mode, and parser grammar goals?

**Answer:**
The ECMAScript specification parses source text according to distinct top-level **Grammar Goals**:
1. **Module Grammar Goal:**
   - **Strict Mode:** Executed in strict mode (`"use strict"`) automatically and permanently; cannot be disabled.
   - **Lexical Isolation:** Top-level declarations (`const`, `let`, `var`, `function`) are scoped strictly to the module file; they do NOT pollute the global object.
   - **Top-Level `this`:** Evaluates strictly to `undefined` (unlike scripts where `this` refers to `globalThis` or `window`).
   - **Keywords:** `import` and `export` statements are only syntactically valid in a Module grammar goal; using them in a Script throws a `SyntaxError: Cannot use import statement outside a module`.
2. **Script Grammar Goal:**
   - Defaults to sloppy mode unless `"use strict"` is explicitly declared.
   - Top-level `var` and `function` declarations pollute the global object (`window` or `global`).
   - Top-level `this` refers to the global object.

---

### 4. What is the difference between an Expression Statement and a Block statement in ambiguous grammar positions?

**Question:** Why does `{ test: 1 }` behave completely differently depending on whether it appears as a statement at the start of a line versus inside parentheses `({ test: 1 })`?

**Answer:**
JavaScript grammar is context-sensitive regarding curly braces `{}`:
- At the start of a statement, an opening brace `{` is parsed as a **Block statement**, not an object literal. In `{ test: 1 }`, `test:` is parsed as a statement label (like in a loop), and `1` is parsed as an expression statement.
- When enclosed in parentheses `({ test: 1 })`, the parentheses force an **Expression context**. Inside an expression context, `{ test: 1 }` is parsed as an object literal with key `test` and value `1`.

This ambiguity is the primary reason why arrow functions returning an object literal must wrap the object in parentheses:
- `() => { count: 1 }`: Parsed as a block with a label `count:`, returning `undefined`!
- `() => ({ count: 1 })`: Parsed as an expression returning an object `{ count: 1 }`.

---

<nav aria-label="Lecture navigation">

Previous | [Roadmap](../javascript-roadmap.md) | [Next: Variables, Declarations, and Scope Foundations](day-02-variables-scope-and-hoisting.md)

</nav>

