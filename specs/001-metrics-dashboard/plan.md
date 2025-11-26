# Implementation Plan: Metrics Dashboard

**Branch**: `001-metrics-dashboard` | **Date**: 2025-01-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-metrics-dashboard/spec.md`

## Summary

Build a single-page metrics dashboard frontend that displays 5-6 KPI cards in a responsive grid layout. The dashboard fetches data from a NodeJS backend API endpoint (`GET /api/stats`) using RTK Query, displays loading skeletons during fetch, and provides error handling with retry capability. Technical approach uses React 18 with TypeScript, Vite for bundling, Redux Toolkit + RTK Query for state management, and CSS Modules with modern CSS features (Grid, Flexbox, custom properties) for styling.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18  
**Primary Dependencies**: React 18, Redux Toolkit, RTK Query, Vite, TypeScript  
**Storage**: N/A (client-side only, no persistence)  
**Testing**: Vitest (recommended for Vite projects), React Testing Library  
**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)  
**Project Type**: Web application (frontend only)  
**Performance Goals**: 
- Initial render within 2 seconds (per SC-001)
- Loading indicators appear within 100ms (per SC-003)
- Responsive layout adapts smoothly across 320px-2560px viewport widths (per SC-002)
- 60fps animations/transitions

**Constraints**: 
- No authentication required
- Single-page application (no routing)
- Read-only dashboard (no forms or editing)
- Must work without JavaScript framework overhead for critical rendering path
- CSS-only layout logic (no JavaScript-driven responsive behavior)

**Scale/Scope**: 
- 5-6 KPI cards per dashboard
- Handles 1-10 metrics gracefully (per FR-010)
- Single user view (no multi-user considerations)
- Single API endpoint integration

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### I. Clean, Readable Code ✓
- TypeScript provides type safety
- Feature-based structure ensures clear organization
- Single responsibility components (StatCard, StatsGrid)

### II. Feature-Based Structure ✓
- Dashboard feature module: `src/features/dashboard/`
- Components, API, types co-located within feature
- Shared code in `src/shared/` or `src/app/`

### III. Minimal Dependencies, CSS-First Styling ✓
- CSS Modules for component styling
- CSS Grid/Flexbox for layout (no JS layout logic)
- CSS custom properties for theming
- No UI component libraries required

### IV. Accessibility First (NON-NEGOTIABLE) ✓
- Semantic HTML elements
- Keyboard navigation for retry button
- WCAG AA contrast ratios
- ARIA labels where needed
- Focus indicators via CSS

### V. Redux Toolkit & RTK Query Patterns ✓
- RTK Query for all API calls (`dashboardApi.ts`)
- No manual fetch calls in components
- RTK Query handles loading/error states
- Server state managed by RTK Query cache

### VI. Environment-Based Configuration ✓
- API base URL from `VITE_API_BASE_URL` environment variable
- `.env.example` provided
- Validation at startup

**Constitution Compliance**: All principles satisfied. No violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-metrics-dashboard/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── store.ts                    # Redux store configuration
│   └── App.tsx                     # Root component
├── features/
│   └── dashboard/
│       ├── components/
│       │   ├── StatCard.tsx        # Individual KPI card component
│       │   ├── StatCard.module.css # StatCard styles
│       │   ├── StatsGrid.tsx       # Grid container component
│       │   ├── StatsGrid.module.css # Grid layout styles
│       │   ├── StatCardSkeleton.tsx # Loading skeleton component
│       │   └── ErrorMessage.tsx     # Error state component
│       ├── api/
│       │   └── dashboardApi.ts     # RTK Query API definition
│       └── types.ts                # Dashboard-specific TypeScript types
├── shared/
│   ├── api/
│   │   └── baseApi.ts             # Base RTK Query API configuration
│   └── types/
│       └── api.ts                  # Shared API types
├── styles/
│   └── global.css                 # Global styles, CSS variables, resets
└── main.tsx                       # Application entry point

public/
└── (static assets)

.env.example                       # Environment variable template
vite.config.ts                     # Vite configuration
tsconfig.json                      # TypeScript configuration
package.json                       # Dependencies
```

**Structure Decision**: Single frontend project structure following feature-based organization. Dashboard feature is self-contained with components, API, and types. Shared code (base API config) lives in `shared/` directory. Global styles in `styles/` directory. This structure aligns with Constitution Principle II (Feature-Based Structure) and keeps the codebase maintainable and scalable.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations. All constitution principles are satisfied.
