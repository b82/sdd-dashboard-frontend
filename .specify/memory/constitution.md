# Dashboard Frontend Constitution

## Core Principles

### I. Clean, Readable Code
Code must be self-documenting with clear naming conventions. Functions and components should have single responsibilities. Prefer explicit over implicit behavior. Use TypeScript for type safety. Write code that reads like prose—if a developer can't understand what code does without comments, refactor it. Comments should explain "why," not "what."

### II. Feature-Based Structure
Organize code by feature, not by file type. Each feature module contains its own components, hooks, Redux slices/queries, types, and utilities. Shared code lives in a `shared/` or `common/` directory. Avoid deep nesting—prefer flat structures within features. Example structure: `src/features/users/`, `src/features/dashboard/`, `src/shared/components/`.

### III. Minimal Dependencies, CSS-First Styling
Prefer native CSS/CSS Modules over JavaScript-based styling solutions. Avoid unnecessary UI libraries—use CSS Grid and Flexbox for layouts. Only add dependencies when they solve a real problem that CSS cannot. When styling is needed, use CSS Modules or plain CSS files co-located with components. Keep the dependency tree lean and auditable.

### IV. Accessibility First (NON-NEGOTIABLE)
All interactive elements must be keyboard navigable. Maintain WCAG AA contrast ratios (4.5:1 for text, 3:1 for UI components). Use semantic HTML elements. Add ARIA labels when semantic HTML isn't sufficient. Test with keyboard-only navigation and screen readers. Form inputs must have associated labels. Focus indicators must be visible and clear.

### V. Redux Toolkit & RTK Query Patterns
Use Redux Toolkit for all state management. RTK Query handles all API communication—no manual fetch calls in components. Keep slices focused and co-located with features. Use `createSlice` for synchronous state, `createApi` for async data fetching. Prefer RTK Query's caching and invalidation over manual state updates. Selectors should be memoized using `createSelector` when needed.

### VI. Environment-Based Configuration
API URLs and environment-specific values come from environment variables only. Use Vite's `import.meta.env` pattern. Never hardcode API endpoints or configuration values. Provide `.env.example` with all required variables documented. Validate required environment variables at application startup.

## Code Organization Standards

### Feature Module Structure
Each feature should follow this structure:
```
features/[feature-name]/
  ├── components/
  ├── hooks/
  ├── api/          # RTK Query endpoints
  ├── slice.ts      # Redux slice (if needed)
  ├── types.ts
  └── index.ts      # Public exports
```

### Shared Code Organization
```
shared/
  ├── components/   # Reusable UI components
  ├── hooks/        # Shared React hooks
  ├── utils/        # Pure utility functions
  ├── types/         # Shared TypeScript types
  └── api/          # Base API configuration
```

## State Management Rules

- **Global state**: Only for truly shared application state (auth, theme, etc.)
- **Feature state**: Keep state local to features when possible
- **Server state**: Always use RTK Query—never store server responses in Redux slices
- **Form state**: Use React state or form libraries—avoid Redux for transient form data
- **URL state**: Use React Router for route-based state

## API Integration Standards

- All API calls go through RTK Query endpoints defined in feature `api/` directories
- Base API configuration in `shared/api/baseApi.ts`
- Use TypeScript types for request/response shapes
- Handle loading and error states consistently using RTK Query hooks
- Implement proper cache invalidation strategies

## Styling Guidelines

- Use CSS Modules with `.module.css` extension
- Co-locate styles with components
- Use CSS custom properties (variables) for theming
- Prefer CSS Grid for 2D layouts, Flexbox for 1D layouts
- Mobile-first responsive design approach
- No inline styles except for dynamic values that can't be expressed in CSS

## Accessibility Checklist

- [ ] All images have alt text
- [ ] All form inputs have labels
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA standards
- [ ] ARIA labels used appropriately
- [ ] Semantic HTML elements used correctly
- [ ] Page has logical heading hierarchy

## Governance

This constitution supersedes all other coding practices and style guides. All pull requests must demonstrate compliance with these principles. When exceptions are necessary, they must be documented with clear justification. Use feature flags for experimental features, not code branches that violate these principles.

**Version**: 1.0.0 | **Ratified**: 2025-01-27 | **Last Amended**: 2025-01-27
