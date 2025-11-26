# Data Model: Metrics Dashboard

**Date**: 2025-01-27  
**Feature**: Metrics Dashboard Frontend  
**Plan**: [plan.md](./plan.md)

## Entities

### DashboardStat

Represents a single KPI/metric displayed in a dashboard card.

**Attributes**:
- `id` (string, required): Unique identifier for the metric
- `label` (string, required): Display title for the metric (e.g., "Monthly revenue")
- `value` (number, required): The main numeric value to display
- `unit` (string, optional): Unit of measurement (e.g., "€", "%", "users")
- `trend` (enum, required): Direction indicator - one of: "up", "down", "neutral"
- `change` (number, required): Percentage change value (can be positive, negative, or zero)

**Validation Rules**:
- `id` must be non-empty string
- `label` must be non-empty string
- `value` must be a valid number (can be negative, zero, or positive)
- `unit` is optional; if provided, must be non-empty string
- `trend` must be exactly one of: "up", "down", "neutral"
- `change` must be a valid number (typically represents percentage)

**Edge Cases**:
- If `value` is null/undefined: Display "N/A" or "—" placeholder
- If `change` is zero: Display as "0%" or "No change"
- If `change` is negative: Display with minus sign (e.g., "-5.2%")
- If `unit` is missing: Display value without unit
- If `trend` is invalid: Default to "neutral"

### DashboardStatsResponse

Represents the API response containing all dashboard metrics.

**Attributes**:
- `stats` (array of DashboardStat, required): Array of 1-10 metric objects

**Validation Rules**:
- `stats` must be an array
- Array length must be between 1 and 10 (per FR-010)
- Each element must be a valid DashboardStat object

**Edge Cases**:
- Empty array: Display message "No metrics available"
- More than 10 items: Display first 10 items (or handle gracefully per FR-010)
- Null/undefined response: Treat as error state

## State Management

### RTK Query Cache State

RTK Query automatically manages the following states:

**Loading State**:
- `isLoading`: true when initial request is in progress
- `isFetching`: true when any request (initial or refetch) is in progress

**Success State**:
- `data`: DashboardStatsResponse object containing stats array
- `isSuccess`: true when data is available

**Error State**:
- `error`: Error object with details about the failure
- `isError`: true when request failed

**Cache State**:
- RTK Query automatically caches successful responses
- Cache key: `getStats(undefined)` (no parameters)
- Cache duration: Default RTK Query behavior (can be configured)

### Component State

**StatsGrid Component**:
- No local state required (uses RTK Query hooks)
- Receives data from `useGetStatsQuery()` hook

**StatCard Component**:
- No local state (pure presentational component)
- Receives all data via props

**ErrorMessage Component**:
- No local state
- Receives error object and refetch function via props

## Data Flow

1. **Application Load**:
   - `StatsGrid` component mounts
   - `useGetStatsQuery()` hook triggers API request
   - RTK Query sets `isLoading: true`

2. **API Request Success**:
   - RTK Query receives `DashboardStatsResponse`
   - Cache is updated
   - `isLoading: false`, `isSuccess: true`
   - `StatsGrid` receives `data.stats` array
   - `StatsGrid` maps over array, renders `StatCard` for each metric

3. **API Request Failure**:
   - RTK Query sets `isError: true`
   - `StatsGrid` receives `error` object
   - `ErrorMessage` component displays error with retry button

4. **Retry Action**:
   - User clicks retry button
   - `refetch()` function called (provided by RTK Query)
   - New API request initiated
   - Loading state shown again

## Type Definitions

```typescript
// Core entity types
type DashboardStat = {
  id: string;
  label: string;
  value: number;
  unit?: string;
  trend: "up" | "down" | "neutral";
  change: number;
};

type DashboardStatsResponse = {
  stats: DashboardStat[];
};

// RTK Query hook return type (simplified)
type UseGetStatsQueryResult = {
  data?: DashboardStatsResponse;
  error?: Error;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  isSuccess: boolean;
  refetch: () => void;
};
```

## Relationships

- **DashboardStatsResponse** contains multiple **DashboardStat** entities (1-to-many)
- No relationships to other entities (dashboard is standalone feature)

## Data Transformations

**None required**: API response structure matches component needs directly.

If API response format differs, transformation would occur in RTK Query `transformResponse` callback.

