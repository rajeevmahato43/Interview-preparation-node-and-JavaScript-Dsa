# Day 28: Capstone and Mastery Review

<nav aria-label="Lecture navigation">

[Previous: Production Readiness and Diagnostics](day-27-production-readiness-and-diagnostics.md) | [Roadmap](../react-roadmap.md)

</nav>

## 1. How do you build and review a React feature?

A capstone combines course ideas in one complete feature. Start with the user's task, then choose components, state, tests, and tools that fit.

1. Define the user flow and the data each screen needs.
2. Sketch a component tree and choose state owners.
3. Implement one complete path from user action to saved result, including loading, empty, and error states.
4. Add keyboard support and accessible names.
5. Test the main user path and one important failure path.
6. Measure any slow interaction before optimizing it.
7. Explain tradeoffs, framework boundaries, and server responsibilities.

## 2. Capstone Requirements

Build a small searchable and editable record manager with:

- List and detail routes.
- Search and stable item keys.
- A validated form with field-level feedback.
- Loading, success, empty, and error states.
- Keyboard-accessible controls and focus behavior.
- Tests for one successful flow and one failure.
- A short production checklist.

## 3. Review Questions

- Which component owns each piece of state, and why?
- Which work belongs in an event handler, render, Effect, or server?
- How does the app avoid stale async responses?
- What can React protect by default, and what must the server enforce?
- What evidence would you gather before optimizing?

## 4. Summary

Strong React design keeps rendering pure, state ownership clear, side effects bounded, and user-visible states complete. Framework and library choices should solve named needs, not replace understanding.

## 5. Build in Slices

Do not build every screen before checking the data flow. Finish one small user path first, then extend it.

### 5.1 Plan the feature

1. Write down who uses the feature and what they need to do.
2. List the screens, URL state, and server data.
3. Draw the component tree and mark each state owner.
4. Mark which work belongs in an event, render, Effect, route loader, or server.
5. List loading, empty, error, and success states.
6. Add keyboard behavior and accessible names to the design.
7. Decide what to test and what evidence will show a performance problem.

### 5.2 Suggested feature boundaries

```text
RecordsRoute
├── SearchForm
├── RecordList
│   └── RecordRow
└── RecordEditor
```

The route owns selected record and loaded data. The search form may own temporary input state, unless the search needs to be shareable in the URL. Each row receives a stable record ID and callbacks.

### 5.3 Review before calling it done

- Can a user complete the main task with a keyboard?
- Does each user action show pending, success, and error feedback?
- Can an older request overwrite current data?
- Does the server validate and authorize every sensitive operation?
- Do tests verify visible behavior and important failures?
- Was performance measured before adding memoization?

## 6. Practice Review

Present the capstone in four parts:

1. **User need:** What problem does the feature solve?
2. **Data flow:** Which component owns state and where does server data enter?
3. **Failure and safety:** What happens on invalid input, network failure, and unauthorized access?
4. **Tradeoffs:** Why choose this routing, state, and rendering approach?

## 7. 45-Second Interview Answer

I start with the user's task and data needs, then draw the component tree and choose clear state owners. I keep rendering pure, handle user actions in events, and use Effects only to synchronize with external systems. I include loading and failure states, keyboard support, and tests for the main flow. I measure performance before optimizing and keep authorization on the server.

## 8. Interview Questions

### 8.1 How do you begin an unfamiliar React feature?

Start with what the user needs to do and what data the screen needs. Then sketch the component tree, decide state ownership, and add the main success and failure paths.

### 8.2 How do you decide between local state, context, and a reducer?

Use local state for one component. Lift state when nearby components share it, use a reducer for related transitions, and use context when distant components need the same value.

### 8.3 How do you make a React feature secure?

Treat browser code and input as public. Validate data and enforce permissions on the server; avoid unsafe HTML and keep secrets out of the client bundle.

### 8.4 How do you defend a performance change?

Show a profile or measurement from the slow interaction. Explain the cause, the change made, and the result after measuring again.

## 9. Mastery Checklist

You are ready to move on when you can:

- Explain render, commit, props, state snapshots, and keys in your own words.
- Choose state ownership and update state without mutation.
- Explain when an Effect is needed and how cleanup works.
- Build forms and async screens with clear accessible states.
- Test user-visible behavior and investigate errors with browser tools.
- Explain client/server boundaries, hydration, and framework choices.
- Defend an optimization with measurements rather than guesses.

<nav aria-label="Lecture navigation">

[Previous: Production Readiness and Diagnostics](day-27-production-readiness-and-diagnostics.md) | [Roadmap](../react-roadmap.md)

</nav>
