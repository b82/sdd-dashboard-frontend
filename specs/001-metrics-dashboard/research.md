# Research: Metrics Dashboard

**Date**: 2025-01-27  
**Feature**: Metrics Dashboard Frontend  
**Plan**: [plan.md](./plan.md)

## Technology Decisions

### Decision: React 18 with TypeScript
**Rationale**: 
- React 18 provides modern hooks API, concurrent features, and excellent TypeScript support
- TypeScript ensures type safety for API responses and component props
- Industry standard for modern web applications
- Strong ecosystem and community support

**Alternatives considered**:
- Vue 3: Similar capabilities but React has larger ecosystem for dashboard components
- Svelte: Simpler but less mature tooling ecosystem
- Vanilla JS: Would require significant boilerplate and lose type safety benefits

### Decision: Vite for Bundling
**Rationale**:
- Fast development server with HMR (Hot Module Replacement)
- Optimized production builds
- Native ES modules support
- Excellent TypeScript integration
- Minimal configuration required

**Alternatives considered**:
- Webpack: More complex configuration, slower dev server
- Parcel: Good but less mature ecosystem
- Create React App: Deprecated, slower, less flexible

### Decision: Redux Toolkit + RTK Query
**Rationale**:
- RTK Query eliminates need for manual fetch logic and state management for server data
- Automatic caching and cache invalidation
- Built-in loading and error states
- Reduces boilerplate compared to traditional Redux
- Aligns with Constitution Principle V

**Alternatives considered**:
- React Query (TanStack Query): Similar capabilities but RTK Query integrates with Redux ecosystem
- SWR: Simpler but less feature-rich
- Manual fetch + useState: More boilerplate, no automatic caching

### Decision: CSS Modules
**Rationale**:
- Scoped styles prevent naming conflicts
- Co-located with components (aligns with Constitution Principle III)
- No runtime overhead
- Works seamlessly with Vite
- Maintains CSS-first approach (no JS styling libraries)

**Alternatives considered**:
- Styled Components: Adds JS runtime overhead, violates CSS-first principle
- Tailwind CSS: Utility-first approach but adds build complexity
- Global CSS only: Risk of naming conflicts, harder to maintain

### Decision: CSS Grid for Layout
**Rationale**:
- Native CSS solution (no JS layout logic)
- Excellent responsive capabilities with `grid-template-columns` and media queries
- Handles 2D layouts efficiently
- Aligns with Constitution Principle III (CSS-first)

**Alternatives considered**:
- Flexbox: Better for 1D layouts, but Grid handles responsive columns better
- JavaScript-based grid: Violates CSS-first principle
- CSS frameworks: Adds unnecessary dependencies

### Decision: Environment Variables for API Configuration
**Rationale**:
- Allows different API URLs for dev/staging/production
- No hardcoded values (aligns with Constitution Principle VI)
- Standard practice for frontend applications
- Vite's `import.meta.env` provides type-safe access

**Alternatives considered**:
- Hardcoded URLs: Not flexible, violates constitution
- Config files: More complex, environment variables are standard

## API Integration Patterns

### Decision: RTK Query createApi Pattern
**Rationale**:
- Single API slice for all dashboard endpoints
- Automatic request deduplication
- Built-in cache management
- Type-safe endpoints with TypeScript

**Pattern**:
```typescript
export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_BASE_URL }),
  endpoints: (builder) => ({
    getStats: builder.query<DashboardStatsResponse, void>({
      query: () => '/api/stats',
    }),
  }),
});
```

## Component Architecture Patterns

### Decision: Presentational Components Pattern
**Rationale**:
- StatCard: Pure presentational component (receives data via props)
- StatsGrid: Container component (handles RTK Query hooks, passes data to StatCard)
- Separation of concerns: UI logic separate from data fetching

**Alternatives considered**:
- Container/Presenter pattern: More complex than needed for this feature
- Hooks pattern: StatCard doesn't need hooks, keeps it simple

## Responsive Design Strategy

### Decision: Mobile-First CSS with Breakpoints
**Rationale**:
- Start with mobile layout (1 column)
- Progressively enhance for larger screens
- CSS Grid `auto-fit` or media queries for breakpoints
- No JavaScript required for responsive behavior

**Breakpoint Strategy**:
- Mobile: < 640px (1 column)
- Tablet: 640px - 1024px (2 columns)
- Desktop: 1024px - 1536px (3 columns)
- Large Desktop: > 1536px (4 columns)

## Loading State Strategy

### Decision: Skeleton Components
**Rationale**:
- Maintains layout structure during loading
- Better UX than spinners (shows content structure)
- CSS-only animations (no JS overhead)
- Matches final card dimensions

**Alternatives considered**:
- Spinner: Less informative, doesn't show layout
- Shimmer effect: More complex, skeleton sufficient

## Error Handling Strategy

### Decision: Inline Error with Retry Button
**Rationale**:
- User-friendly error messages
- Retry allows recovery without page refresh
- RTK Query provides `refetch` function automatically
- Inline placement maintains layout context

**Error States**:
- Network errors: "Unable to connect to server"
- HTTP errors: "Failed to load dashboard data"
- Retry button triggers RTK Query `refetch()`

## Type Safety Strategy

### Decision: Strong TypeScript Types for API Response
**Rationale**:
- Prevents runtime errors from malformed API responses
- Provides IDE autocomplete
- Self-documenting code
- RTK Query integrates TypeScript types seamlessly

**Type Definition**:
```typescript
type DashboardStat = {
  id: string;
  label: string;
  value: number;
  unit?: string;
  trend: "up" | "down" | "neutral";
  change: number; // percentage
};
```

