# React.js Mastery Roadmap

A 28-day course that starts with React basics and builds toward production-ready apps. It follows the day-wise structure of the [JavaScript roadmap](../Javascript/javascript-roadmap.md), with lessons focused on React and browser UI.

**Primary references:** [React Learn](https://react.dev/learn) and the [React API Reference](https://react.dev/reference/react).

## How to Use This Roadmap

- Study the lecture files in order. Each day lists the knowledge it needs from earlier days.
- Use a current React setup tool or framework when building exercises. Tooling changes over time; do not treat one starter command as a permanent React requirement.
- Keep React core behavior separate from browser APIs and third-party libraries. Routing, forms, and testing tools are not built into React itself.
- Work through each practice task before reading external solutions. Build a small feature that uses the day’s concepts.
- This course teaches React for browser applications. It does not replace the separate [JavaScript](../Javascript/javascript-roadmap.md), [Node.js](../Node/node-roadmap.md), or system-design tracks.

## How Each Lecture Builds Interview Skill

Each day explains the concept in plain words, traces what React and the browser do, and shows a correct approach beside a common mistake. Then it gives a practical task, tricky cases, and answered questions that move from the core idea to debugging and design tradeoffs.

Use the 45-second answer as a starting point, not a script to memorize. Practice explaining the reason behind the choice and what could fail at scale.

## Course Goals

By the end of the course, the learner should be able to:

- Explain how React turns component code into a screen, and why rendering should not change outside data.
- Build components with clear inputs, state ownership, keyboard support, and stable list keys.
- Choose state, reducers, context, refs, and Effects for the right job.
- Build forms, routes, and server requests with clear loading, success, empty, and error screens.
- Test what users see and investigate slow, broken, or mismatched screens.
- Know when React is enough and when a framework or library is needed.
- Explain a feature's design and the tradeoffs behind it in clear everyday words.

## Course Shape

| Phase | Days | Focus |
| --- | --- | --- |
| Browser UI foundations | 01–06 | React's model, setup, JSX, components, props, lists, events, and state |
| State and hooks | 07–12 | Immutable updates, state ownership, reducers, context, refs, and Effects |
| Application features | 13–18 | Async data, forms, accessibility, routing, component boundaries, and styling |
| Quality and rendering | 19–24 | Testing, failure states, performance, server rendering, hydration, and frameworks |
| Production mastery | 25–28 | Security, TypeScript, deployment diagnostics, and capstone integration |

## Phase 1: Browser UI Foundations

### Day 01: React's UI Model and Project Setup
- **Topics:** React versus the browser DOM; declarative UI; component tree; render and commit at a high level; choosing a maintained starter setup; development server and browser tools
- **Lecture:** [day-01-react-ui-model-and-setup.md](react-lectures/day-01-react-ui-model-and-setup.md)
- **Prerequisites:** Basic JavaScript, HTML, and CSS
- **Practice:** Start a small app, locate its entry point, render a root component, and trace a change from source to visible UI.
- **References:** [Quick Start](https://react.dev/learn), [Creating a React App](https://react.dev/learn/creating-a-react-app), [Render and Commit](https://react.dev/learn/render-and-commit)

### Day 02: JSX and JavaScript Expressions
- **Topics:** JSX as syntax transformed by tooling; expressions in braces; attributes; fragments; escaping; JSX versus HTML; readable markup
- **Lecture:** [day-02-jsx-and-expressions.md](react-lectures/day-02-jsx-and-expressions.md)
- **Prerequisites:** Day 01; JavaScript functions and expressions
- **Practice:** Convert a static profile page into JSX and explain which parts are JavaScript expressions.
- **References:** [Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx)

### Day 03: Components and Composition
- **Topics:** Function components; naming; component boundaries; children; composition; pure rendering; component identity
- **Lecture:** [day-03-components-and-composition.md](react-lectures/day-03-components-and-composition.md)
- **Prerequisites:** Days 01–02
- **Practice:** Break a page into a small component tree without creating components inside other component functions.
- **References:** [Your First Component](https://react.dev/learn/your-first-component), [Importing and Exporting Components](https://react.dev/learn/importing-and-exporting-components), [Keeping Components Pure](https://react.dev/learn/keeping-components-pure)

### Day 04: Props and UI Composition
- **Topics:** Passing data and callbacks; read-only props; defaults; children; composition instead of deeply configurable components
- **Lecture:** [day-04-props-and-ui-composition.md](react-lectures/day-04-props-and-ui-composition.md)
- **Prerequisites:** Days 02–03
- **Practice:** Build reusable card and button components and keep data ownership in the parent.
- **References:** [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component), [Passing JSX as Children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children)

### Day 05: Conditional UI and Lists
- **Topics:** Conditional expressions; empty states; mapping data to UI; stable keys; preserving or resetting child state
- **Lecture:** [day-05-conditional-ui-and-lists.md](react-lectures/day-05-conditional-ui-and-lists.md)
- **Prerequisites:** Days 02–04; JavaScript arrays
- **Practice:** Render a searchable list with loading, empty, and populated states using stable record IDs.
- **References:** [Conditional Rendering](https://react.dev/learn/conditional-rendering), [Rendering Lists](https://react.dev/learn/rendering-lists), [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state)

### Day 06: Events and State Snapshots
- **Topics:** Event handlers; passing functions; state as a render snapshot; setter queues; functional state updates; batching as an implementation detail of React updates
- **Lecture:** [day-06-events-and-state-snapshots.md](react-lectures/day-06-events-and-state-snapshots.md)
- **Prerequisites:** Days 03–05; JavaScript functions
- **Practice:** Build a counter and a toggle, then trace what each handler sees before and after queued updates.
- **References:** [Responding to Events](https://react.dev/learn/responding-to-events), [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot), [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates)

## Phase 2: State and Hooks

### Day 07: Updating Objects and Arrays
- **Topics:** State as immutable snapshots; copying objects and arrays; nested updates; avoiding mutation; deriving values during render
- **Lecture:** [day-07-immutable-state-and-derived-values.md](react-lectures/day-07-immutable-state-and-derived-values.md)
- **Prerequisites:** Day 06; JavaScript references and array methods
- **Practice:** Add, edit, and remove items from state without mutating existing values or storing redundant derived state.
- **References:** [Updating Objects in State](https://react.dev/learn/updating-objects-in-state), [Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state), [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)

### Day 08: State Ownership and Lifting State
- **Topics:** Single source of truth; lifting state to a common parent; controlled child props; state colocation; reset boundaries
- **Lecture:** [day-08-state-ownership-and-lifting.md](react-lectures/day-08-state-ownership-and-lifting.md)
- **Prerequisites:** Days 04, 06, and 07
- **Practice:** Make two sibling views stay in sync by moving only their shared state to the nearest common owner.
- **References:** [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)

### Day 09: Reducers, Context, and External Stores
- **Topics:** `useReducer`; action-driven updates; reducer purity; context for distant consumers; provider boundaries; `useSyncExternalStore`; avoiding unnecessary global state
- **Lecture:** [day-09-reducers-and-context.md](react-lectures/day-09-reducers-and-context.md)
- **Prerequisites:** Days 07–08; JavaScript switch statements and pure functions
- **Practice:** Model a small task list with a reducer and expose it to a subtree only if prop passing becomes difficult.
- **References:** [Extracting State Logic into a Reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer), [Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)

### Day 10: Hook Rules and Custom Hooks
- **Topics:** Hook call order; top-level hook calls; component and custom-hook boundaries; sharing stateful logic without sharing state itself
- **Lecture:** [day-10-hook-rules-and-custom-hooks.md](react-lectures/day-10-hook-rules-and-custom-hooks.md)
- **Prerequisites:** Days 06–09
- **Practice:** Extract duplicated browser behavior into a custom hook and verify each caller still owns its own state.
- **References:** [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks), [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)

### Day 11: Refs and DOM Interaction
- **Topics:** `useRef`; mutable values that do not trigger renders; DOM refs; focus and measurement; `useImperativeHandle`; portals; when declarative state is a better fit
- **Lecture:** [day-11-refs-and-dom-interaction.md](react-lectures/day-11-refs-and-dom-interaction.md)
- **Prerequisites:** Days 06 and 10; basic DOM concepts
- **Practice:** Focus an input after a user action and hold a timer ID without putting it in render state.
- **References:** [Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs), [Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs)

### Day 12: Effects and External Systems
- **Topics:** Effects as synchronization; dependencies; cleanup; subscriptions and timers; Strict Mode checks; avoiding Effects for derived data or event-driven work
- **Lecture:** [day-12-effects-and-synchronization.md](react-lectures/day-12-effects-and-synchronization.md)
- **Prerequisites:** Days 06 and 10–11
- **Practice:** Synchronize a component with a browser event listener, then prove cleanup on dependency change and unmount.
- **References:** [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects), [Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)

## Phase 3: Application Features

### Day 13: Async Data and Request Lifecycles
- **Topics:** Loading, success, empty, and error states; request cancellation; stale responses; race conditions; keeping fetch logic at a clear boundary
- **Lecture:** [day-13-async-data-and-request-lifecycles.md](react-lectures/day-13-async-data-and-request-lifecycles.md)
- **Prerequisites:** Days 07, 10, and 12; JavaScript promises
- **Practice:** Load a record by ID and prevent an older response from replacing newer screen data.
- **References:** [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)

### Day 14: Forms and Validation
- **Topics:** Controlled and uncontrolled inputs; form submission; browser and server validation; field errors; React 19 Actions with `useActionState`, `useFormStatus`, and `useOptimistic`
- **Lecture:** [day-14-forms-and-validation.md](react-lectures/day-14-forms-and-validation.md)
- **Prerequisites:** Days 06–08 and 11
- **Practice:** Build a sign-up form with accessible labels, validation feedback, and a clear submit lifecycle.
- **References:** [React Input](https://react.dev/reference/react-dom/components/input), [React Form](https://react.dev/reference/react-dom/components/form)

### Day 15: Accessibility and Semantic UI
- **Topics:** Semantic HTML; labels and names; keyboard access; focus order; status and error announcements; accessible component contracts
- **Lecture:** [day-15-accessibility-and-semantic-ui.md](react-lectures/day-15-accessibility-and-semantic-ui.md)
- **Prerequisites:** Days 02–05 and 14; basic HTML
- **Practice:** Audit a dialog and form using keyboard-only navigation and meaningful accessible names.
- **References:** [React DOM Components](https://react.dev/reference/react-dom/components), [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

### Day 16: Routing and Navigation
- **Topics:** URL as navigable application state; route matching; links versus imperative navigation; route parameters; nested layouts; loading and not-found routes
- **Lecture:** [day-16-routing-and-navigation.md](react-lectures/day-16-routing-and-navigation.md)
- **Prerequisites:** Days 08 and 13–15; browser URL basics
- **Practice:** Add list, detail, and not-found routes using one chosen router and its current documentation.
- **References:** [React's Creating a React App guide](https://react.dev/learn/creating-a-react-app); [React Router documentation](https://reactrouter.com/start/framework/installation)

### Day 17: Component Architecture and Data Boundaries
- **Topics:** Feature folders; presentational and stateful responsibilities; module boundaries; API client separation; avoiding giant components and premature abstraction
- **Lecture:** [day-17-component-architecture-and-data-boundaries.md](react-lectures/day-17-component-architecture-and-data-boundaries.md)
- **Prerequisites:** Days 03–16; JavaScript modules
- **Practice:** Refactor a single-file screen into feature modules while keeping data flow visible.
- **References:** [Thinking in React](https://react.dev/learn/thinking-in-react), [Importing and Exporting Components](https://react.dev/learn/importing-and-exporting-components)

### Day 18: Styling and Design Systems
- **Topics:** CSS and component boundaries; CSS modules and utility approaches; design tokens; responsive states; styling tradeoffs; avoiding styling assumptions in component logic
- **Lecture:** [day-18-styling-and-design-systems.md](react-lectures/day-18-styling-and-design-systems.md)
- **Prerequisites:** Days 02–04 and 17; CSS basics
- **Practice:** Style a reusable form and card set with responsive behavior and shared design tokens.
- **References:** [Adding Styles](https://react.dev/learn#adding-styles)

## Phase 4: Quality and Rendering

### Day 19: Testing React Applications
- **Topics:** Testing user-visible behavior; component tests; accessible queries; async assertions; integration boundaries; avoiding tests coupled to implementation details
- **Lecture:** [day-19-testing-react-applications.md](react-lectures/day-19-testing-react-applications.md)
- **Prerequisites:** Days 13–18; JavaScript testing basics
- **Practice:** Test a form submission and async result by interacting as a user would.
- **References:** [React's Testing guidance](https://react.dev/learn), [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

### Day 20: Error, Loading, and Suspense Boundaries
- **Topics:** Explicit async UI states; error boundaries; fallback UI; Suspense; lazy loading and code splitting; choosing framework-supported data loading where appropriate
- **Lecture:** [day-20-error-loading-and-suspense-boundaries.md](react-lectures/day-20-error-loading-and-suspense-boundaries.md)
- **Prerequisites:** Days 12–13 and 16–19
- **Practice:** Design an error and retry path for a failing screen without hiding the failure.
- **References:** [Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary), [Suspense](https://react.dev/reference/react/Suspense)

### Day 21: Render Behavior and Performance
- **Topics:** What triggers renders; render versus commit; state placement; memoization APIs; React Compiler overview; profiling; expensive work and large lists
- **Lecture:** [day-21-render-behavior-and-performance.md](react-lectures/day-21-render-behavior-and-performance.md)
- **Prerequisites:** Days 03, 06–09, and 17
- **Practice:** Find a measured slow interaction, identify its cause, and compare the smallest effective fixes.
- **References:** [Render and Commit](https://react.dev/learn/render-and-commit), [React Developer Tools](https://react.dev/learn/react-developer-tools), [memo](https://react.dev/reference/react/memo), [useMemo](https://react.dev/reference/react/useMemo), [useCallback](https://react.dev/reference/react/useCallback)

### Day 22: Concurrent Rendering Concepts
- **Topics:** Interruptible rendering as a React capability; transitions; urgent versus non-urgent updates; Suspense coordination; avoiding assumptions about exact render counts
- **Lecture:** [day-22-concurrent-rendering-concepts.md](react-lectures/day-22-concurrent-rendering-concepts.md)
- **Prerequisites:** Days 06, 12, 20, and 21
- **Practice:** Keep typing responsive while a non-urgent results view updates, then compare behavior with and without a transition.
- **References:** [useTransition](https://react.dev/reference/react/useTransition), [Suspense](https://react.dev/reference/react/Suspense)

### Day 23: Server Rendering, Hydration, and Server Components
- **Topics:** Server-rendered HTML; client hydration; matching initial output; browser-only APIs; streaming; React Server Components; React 19 `use` API; SEO and time-to-content tradeoffs
- **Lecture:** [day-23-server-rendering-and-hydration.md](react-lectures/day-23-server-rendering-and-hydration.md)
- **Prerequisites:** Days 01, 12, and 20–22
- **Practice:** Trace HTML from server response through hydration and find a mismatch caused by environment-dependent output.
- **References:** [React DOM Server APIs](https://react.dev/reference/react-dom/server), [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot)

### Day 24: React Frameworks and Data Loading
- **Topics:** Why frameworks exist; routing and server/client boundaries; data loading and mutations; build and deployment integration; choosing framework versus client-only setup
- **Lecture:** [day-24-react-frameworks-and-data-loading.md](react-lectures/day-24-react-frameworks-and-data-loading.md)
- **Prerequisites:** Days 13, 16, 17, and 23
- **Practice:** Compare a client-rendered feature with a framework-managed route and write down the operational tradeoffs.
- **References:** [Creating a React App](https://react.dev/learn/creating-a-react-app), [React Router Framework](https://reactrouter.com/start/framework/installation)

## Phase 5: Production Mastery

### Day 25: Security and Trust Boundaries
- **Topics:** Text escaping; unsafe HTML injection; URL validation; secrets and client bundles; authorization must be enforced by the server; safe API error display
- **Lecture:** [day-25-security-and-trust-boundaries.md](react-lectures/day-25-security-and-trust-boundaries.md)
- **Prerequisites:** Days 13–18 and 24; basic web security
- **Practice:** Review a user-generated content feature and list the client and server controls it needs.
- **References:** [React DOM `dangerouslySetInnerHTML`](https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html), [OWASP Cross Site Scripting Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

### Day 26: TypeScript with React
- **Topics:** Typing props; event types; children; state and reducers; discriminated unions for UI states; typed component boundaries
- **Lecture:** [day-26-typescript-with-react.md](react-lectures/day-26-typescript-with-react.md)
- **Prerequisites:** Days 03–14; basic TypeScript types and unions
- **Practice:** Type a form and async result screen so impossible UI states are harder to represent.
- **References:** [React TypeScript Cheatsheet](https://react.dev/learn/typescript)

### Day 27: Production Readiness and Diagnostics
- **Topics:** Production builds; environment configuration; source maps; browser performance tools; logging and error reporting; bundle size; deployment and rollback concerns
- **Lecture:** [day-27-production-readiness-and-diagnostics.md](react-lectures/day-27-production-readiness-and-diagnostics.md)
- **Prerequisites:** Days 19–26; basic HTTP and deployment concepts
- **Practice:** Prepare a release checklist for a React feature and diagnose a simulated production-only failure.
- **References:** [React Developer Tools](https://react.dev/learn/react-developer-tools), [React documentation](https://react.dev/)

### Day 28: Capstone and Mastery Review
- **Topics:** Feature decomposition; state and data flow; accessibility; async failure handling; tests; performance evidence; architecture tradeoffs; technical explanation
- **Lecture:** [day-28-react-capstone-and-mastery-review.md](react-lectures/day-28-react-capstone-and-mastery-review.md)
- **Prerequisites:** Days 01–27
- **Practice:** Deliver a small searchable, editable data application with routes, form validation, loading/error states, keyboard access, and focused tests.
- **References:** [Thinking in React](https://react.dev/learn/thinking-in-react), [React Quick Start](https://react.dev/learn)

## Course Boundary

This track covers React core concepts and their use in browser applications. Keep these boundaries clear:

- React does not include a router, a server API, a database, or a required state-management library.
- The browser DOM and browser APIs are host features. JSX is syntax handled by the build toolchain; it is not HTML parsed directly by the browser.
- React frameworks and third-party packages change independently. Follow their own current documentation and version requirements.
- A React client is not a security boundary. The server must validate input and enforce authorization.
- The existing [seven-day React quick-prep track](../Quick-prep/react/react-quick-prep.md) remains a separate short revision course.

## Coverage Map

- Browser model, setup, JSX, components, props, and keys: Days 01–05
- Events, state updates, immutable data, ownership, reducers, and context: Days 06–09
- Hooks, external stores, refs, portals, Effects, and async data: Days 09–13
- Forms, accessibility, routing, architecture, and styling: Days 14–18
- Testing, boundaries, lazy loading, performance, concurrency, SSR, Server Components, and frameworks: Days 19–24
- Security, TypeScript, production operation, and integration: Days 25–28

## Source Policy

- Use the official [React documentation](https://react.dev/) for React APIs and behavior.
- Use the browser platform documentation and accessibility standards when teaching browser or HTML behavior.
- Use original explanations. Do not copy external documentation prose.
- State when a behavior belongs to a library, build tool, browser, or framework rather than React itself.
- React behavior and recommended tooling evolve. Link to current documentation and avoid claims tied to an unspecified version.
