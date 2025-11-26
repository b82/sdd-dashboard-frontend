# Tasks: Metrics Dashboard

**Input**: Design documents from `/specs/001-metrics-dashboard/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL and not requested in the feature specification, so no test tasks are included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `src/` at repository root
- Paths follow feature-based structure from plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project structure: `src/app/`, `src/features/dashboard/`, `src/shared/api/`, `src/shared/types/`, `src/styles/` directories
- [ ] T002 Initialize Vite project with React 18 and TypeScript dependencies in `package.json`
- [ ] T003 [P] Configure TypeScript compiler options in `tsconfig.json`
- [ ] T004 [P] Configure Vite build settings in `vite.config.ts`
- [ ] T005 [P] Create `.env.example` file with `VITE_API_BASE_URL` variable documented
- [ ] T006 [P] Create `.gitignore` file with standard Vite/React/Node.js ignores

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T007 Create base RTK Query API configuration in `src/shared/api/baseApi.ts` with `fetchBaseQuery` using `import.meta.env.VITE_API_BASE_URL`
- [ ] T008 Create Redux store configuration in `src/app/store.ts` with `configureStore` and base API reducer
- [ ] T009 Create shared API types in `src/shared/types/api.ts` for base error handling types
- [ ] T010 Create dashboard-specific TypeScript types in `src/features/dashboard/types.ts` with `DashboardStat` and `DashboardStatsResponse` types matching data-model.md
- [ ] T011 Create RTK Query dashboard API endpoint in `src/features/dashboard/api/dashboardApi.ts` with `getStats` query endpoint matching contracts/api-stats.yaml
- [ ] T012 Integrate dashboard API reducer into Redux store in `src/app/store.ts`
- [ ] T013 Create global CSS file in `src/styles/global.css` with CSS custom properties (variables) for theming, resets, and base styles
- [ ] T014 Create root App component in `src/app/App.tsx` that renders the dashboard
- [ ] T015 Create application entry point in `src/main.tsx` that renders App component with Redux Provider

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Dashboard Metrics (Priority: P1) 🎯 MVP

**Goal**: Display 5-6 KPI cards in a responsive grid layout with all required information (title, value, unit, trend, change)

**Independent Test**: Open the application and verify that all KPI cards render correctly with data from the API. Cards should display title, value, optional unit, trend indicator, and change label. Grid layout should adapt responsively to different screen sizes.

### Implementation for User Story 1

- [ ] T016 [P] [US1] Create StatCard presentational component in `src/features/dashboard/components/StatCard.tsx` that accepts DashboardStat props and renders card content
- [ ] T017 [P] [US1] Create StatCard styles in `src/features/dashboard/components/StatCard.module.css` with card styling, shadows, rounded corners, spacing, and trend indicator styles
- [ ] T018 [US1] Create StatsGrid container component in `src/features/dashboard/components/StatsGrid.tsx` that uses `useGetStatsQuery()` hook and maps stats array to StatCard components
- [ ] T019 [US1] Create StatsGrid responsive layout styles in `src/features/dashboard/components/StatsGrid.module.css` using CSS Grid with responsive breakpoints (1 column mobile, 2 tablet, 3 desktop, 4 large desktop)
- [ ] T020 [US1] Integrate StatsGrid component into App component in `src/app/App.tsx`
- [ ] T021 [US1] Add edge case handling in StatCard component for null/undefined values, missing units, zero change, and negative change values
- [ ] T022 [US1] Add edge case handling in StatsGrid component for empty array, 1 metric, and 10+ metrics scenarios

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Dashboard displays KPI cards with data from API in responsive grid layout.

---

## Phase 4: User Story 2 - Handle Loading State (Priority: P2)

**Goal**: Display skeleton placeholders or loading indicators while API data is being fetched, maintaining grid layout structure

**Independent Test**: Simulate a slow API response or network delay and verify that loading indicators appear within 100ms of page load. Loading skeletons should maintain the same grid layout structure as the final cards.

### Implementation for User Story 2

- [ ] T023 [P] [US2] Create StatCardSkeleton component in `src/features/dashboard/components/StatCardSkeleton.tsx` that renders skeleton placeholder matching StatCard dimensions
- [ ] T024 [US2] Update StatsGrid component in `src/features/dashboard/components/StatsGrid.tsx` to check `isLoading` or `isFetching` from RTK Query hook and render StatCardSkeleton components when loading
- [ ] T025 [US2] Add skeleton animation styles to StatCardSkeleton component using CSS-only animations (shimmer or pulse effect)
- [ ] T026 [US2] Ensure skeleton count matches expected card count (5-6 skeletons) in StatsGrid component

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Dashboard shows loading skeletons during fetch and replaces them with data when ready.

---

## Phase 5: User Story 3 - Handle Error State with Retry (Priority: P3)

**Goal**: Display inline error message with retry button when API request fails, allowing users to retry without page refresh

**Independent Test**: Simulate an API failure and verify that an error message appears with a retry button. Click retry button and verify that a new API request is initiated and loading indicators appear.

### Implementation for User Story 3

- [ ] T027 [P] [US3] Create ErrorMessage component in `src/features/dashboard/components/ErrorMessage.tsx` that accepts error object and refetch function props
- [ ] T028 [US3] Add error message styling in ErrorMessage component with clear, user-friendly error text and accessible retry button
- [ ] T029 [US3] Update StatsGrid component in `src/features/dashboard/components/StatsGrid.tsx` to check `isError` from RTK Query hook and render ErrorMessage component when error occurs
- [ ] T030 [US3] Implement retry functionality in ErrorMessage component by calling `refetch()` function from RTK Query hook
- [ ] T031 [US3] Add keyboard accessibility to retry button (Tab navigation, Enter/Space activation) in ErrorMessage component
- [ ] T032 [US3] Add focus indicators for retry button using CSS in ErrorMessage component styles
- [ ] T033 [US3] Handle different error types (network errors, HTTP errors) with appropriate error messages in ErrorMessage component

**Checkpoint**: At this point, all user stories should be independently functional. Dashboard handles errors gracefully with retry capability.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T034 [P] Add ARIA labels and semantic HTML elements throughout components for accessibility compliance
- [ ] T035 [P] Verify WCAG AA color contrast ratios in all components (text and UI elements)
- [ ] T036 [P] Add CSS transitions for hover and focus states in StatCard and ErrorMessage components
- [ ] T037 [P] Optimize CSS Grid layout performance and ensure smooth responsive transitions
- [ ] T038 [P] Add environment variable validation at application startup to ensure `VITE_API_BASE_URL` is set
- [ ] T039 [P] Add error boundary component in `src/app/ErrorBoundary.tsx` for React error handling
- [ ] T040 [P] Update global CSS with consistent spacing system, typography scale, and color palette
- [ ] T041 [P] Add CSS custom properties for light/dark theme support (theme-ready structure)
- [ ] T042 Run quickstart.md validation scenarios to ensure all acceptance criteria are met
- [ ] T043 Code cleanup: Remove unused imports, ensure consistent formatting, verify TypeScript strict mode compliance
- [ ] T044 Documentation: Update README.md with setup instructions, environment variables, and usage guide

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed sequentially in priority order (P1 → P2 → P3)
  - Or in parallel if multiple developers are available
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 StatCard component for skeleton matching
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Depends on US1 StatsGrid component for error display location

### Within Each User Story

- Components before integration
- Presentational components before container components
- Core implementation before edge cases
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T003-T006)
- All Foundational tasks marked [P] can run in parallel within Phase 2 (T009-T015)
- Once Foundational phase completes, user stories can start sequentially or in parallel
- Components within a story marked [P] can run in parallel (T016-T017, T023, T027)
- Polish tasks marked [P] can all run in parallel (T034-T044)

---

## Parallel Example: User Story 1

```bash
# Launch StatCard component and styles together:
Task: "Create StatCard presentational component in src/features/dashboard/components/StatCard.tsx"
Task: "Create StatCard styles in src/features/dashboard/components/StatCard.module.css"
```

---

## Parallel Example: Foundational Phase

```bash
# Launch all foundational setup tasks together:
Task: "Create shared API types in src/shared/types/api.ts"
Task: "Create dashboard-specific TypeScript types in src/features/dashboard/types.ts"
Task: "Create RTK Query dashboard API endpoint in src/features/dashboard/api/dashboardApi.ts"
Task: "Create global CSS file in src/styles/global.css"
Task: "Create root App component in src/app/App.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add Polish → Finalize → Deploy
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (StatCard + StatsGrid)
   - Developer B: User Story 2 (StatCardSkeleton) - can start after US1 StatCard exists
   - Developer C: User Story 3 (ErrorMessage) - can start after US1 StatsGrid exists
3. Stories complete and integrate independently

---

## Task Summary

**Total Tasks**: 44

**Tasks per Phase**:
- Phase 1 (Setup): 6 tasks
- Phase 2 (Foundational): 9 tasks
- Phase 3 (User Story 1): 7 tasks
- Phase 4 (User Story 2): 4 tasks
- Phase 5 (User Story 3): 7 tasks
- Phase 6 (Polish): 11 tasks

**Tasks per User Story**:
- User Story 1: 7 tasks
- User Story 2: 4 tasks
- User Story 3: 7 tasks

**Parallel Opportunities**: 
- 15 tasks marked [P] can run in parallel with other tasks
- Foundational phase has 5 parallel tasks
- User Story 1 has 2 parallel component tasks
- Polish phase has 11 parallel tasks

**Independent Test Criteria**:
- **US1**: Open application, verify KPI cards render with data in responsive grid
- **US2**: Simulate slow API, verify loading skeletons appear within 100ms
- **US3**: Simulate API failure, verify error message and retry functionality

**Suggested MVP Scope**: 
- Complete Phases 1-3 (Setup + Foundational + User Story 1)
- This delivers a fully functional dashboard displaying metrics
- Loading and error states can be added incrementally

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All file paths are relative to repository root
- TypeScript types must match data-model.md definitions
- CSS must follow Constitution Principle III (CSS-first, no JS layout logic)
- Accessibility requirements (Constitution Principle IV) must be met throughout

