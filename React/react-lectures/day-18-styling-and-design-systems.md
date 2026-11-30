# Day 18: Styling and Design Systems

<nav aria-label="Lecture navigation">

[Previous: Component Architecture and Data Boundaries](day-17-component-architecture-and-data-boundaries.md) | [Roadmap](../react-roadmap.md) | [Next: Testing React Applications](day-19-testing-react-applications.md)

</nav>

## 1. How does styling work in React?

Styling controls how screens look. React does not require one styling tool, so choose an approach the team can maintain.

- Keep visual rules in the styling layer rather than encoding them in data logic.
- Reuse shared color, spacing, and text choices when the product has a design system.
- Design focus, disabled, error, and responsive states as part of the component.
- Pick a styling approach the team can maintain; avoid mixing systems without a reason.

## 2. Practice

Style a small set of form controls and cards. Add responsive layout, focus, error, and disabled states. Confirm visual components remain reusable.

## 3. Tricky Points

- Inline styles are not a full replacement for stylesheet features such as pseudo-classes and media queries.
- Component libraries do not guarantee accessible behavior in every customization.
- Avoid making style-only state changes that alter component identity and reset UI state.

## 4. Summary

Styling is an application choice, not a React feature. Keep design tokens and interaction states consistent across reusable UI.

## 5. Choose a Styling Approach

React does not require one styling tool. Choose based on team skill, project size, server rendering needs, and how the design should be shared.

| Approach | Useful when | Watch for |
| --- | --- | --- |
| Plain CSS | Simple styles and direct browser features | Naming collisions in large projects |
| CSS Modules | Local class names per component file | Tool setup and shared design token choices |
| Utility classes | Fast composition from known style rules | Long class lists and consistent conventions |
| Component library | Shared controls and faster product work | Customization, accessibility, and bundle cost |

CSS Modules scope class names to a file, which helps avoid accidental name collisions. Utility classes apply small style rules directly in markup; shared naming and review rules help keep them readable.

### 5.1 Keep styles out of business logic

```css
/* account-card.css */
.accountCard {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
}

.accountCard:focus-within {
  outline: 2px solid var(--color-focus);
}
```

```jsx
function AccountCard({ children }) {
  return <section className="accountCard">{children}</section>;
}
```

The component describes structure. CSS describes layout and appearance.

### 5.2 Build a small token system

Design tokens are named choices such as colors, spacing, and type sizes. They help keep screens consistent and make broad visual updates safer.

```css
:root {
  --space-4: 1rem;
  --color-border: #b8c0cc;
  --color-focus: #174ea6;
  --radius-card: 0.5rem;
}
```

### 5.3 Include interaction states

Every control needs default, hover where useful, focus, disabled, and error states. Do not communicate status only through color; include text or another clear signal.

## 6. Tricky Points

- Inline styles do not cover every CSS feature, such as media queries and pseudo-classes.
- A component library still needs review for keyboard and screen-reader behavior.
- Responsive layouts need testing at real narrow widths, not only a wide desktop view.
- Avoid adding a styling package before the project has a need for it.

## 7. 45-Second Interview Answer

React does not choose how an app is styled. I pick CSS, modules, utilities, or a component library based on the team's needs and how styles should be shared. I keep visual rules out of business logic, use shared tokens when consistency matters, and include focus, error, disabled, and responsive states in the design.

## 8. Interview Questions

### 8.1 Does React require CSS-in-JS?

No. React works with regular CSS and many other styling approaches. The choice depends on the app's build tools, team, design system, and performance needs.

### 8.2 What is a design token?

A design token is a named value for a shared choice such as spacing, color, or type size. It helps keep the product consistent.

### 8.3 How do you make a focus state visible?

Use a clear outline or other indicator with enough contrast. Do not remove the browser outline unless a visible replacement is provided.

### 8.4 What should you review in a component library?

Check accessibility, keyboard behavior, theming, bundle size, update policy, and whether the controls fit the product's needs.

## 9. Practice

Style a form card that works on narrow and wide screens.

- Use a shared spacing and color token.
- Show focus, disabled, and error states.
- Keep labels and error text readable without color alone.
- Test the layout at a narrow viewport.
- Explain why the chosen styling approach fits the project.

<nav aria-label="Lecture navigation">

[Previous: Component Architecture and Data Boundaries](day-17-component-architecture-and-data-boundaries.md) | [Roadmap](../react-roadmap.md) | [Next: Testing React Applications](day-19-testing-react-applications.md)

</nav>
