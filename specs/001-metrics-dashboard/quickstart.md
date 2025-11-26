# Quickstart Guide: Metrics Dashboard

**Date**: 2025-01-27  
**Feature**: Metrics Dashboard Frontend  
**Plan**: [plan.md](./plan.md)

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Backend API running and accessible
- Environment variable `VITE_API_BASE_URL` configured

## Setup Steps

1. **Install Dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Configure Environment**:
   ```bash
   cp .env.example .env
   # Edit .env and set VITE_API_BASE_URL=http://localhost:3000
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open Browser**:
   - Navigate to `http://localhost:5173` (default Vite port)
   - Dashboard should load and display KPI cards

## Testing Scenarios

### Scenario 1: Successful Dashboard Load

**Given** the backend API is running and accessible  
**When** the user opens the dashboard application  
**Then** they should see:
- 5-6 KPI cards displayed in a responsive grid
- Each card shows: title, value, unit (if present), trend indicator, change percentage
- Cards are arranged in a grid layout (1-4 columns depending on screen size)

**Test Steps**:
1. Start backend API server
2. Set `VITE_API_BASE_URL` to backend URL
3. Start frontend dev server
4. Open browser to dashboard URL
5. Verify cards render with data

### Scenario 2: Loading State

**Given** the backend API is slow to respond  
**When** the user opens the dashboard application  
**Then** they should see:
- Skeleton placeholders or loading indicators for each card position
- Loading indicators appear within 100ms of page load
- Grid layout structure is maintained during loading

**Test Steps**:
1. Use browser DevTools to throttle network to "Slow 3G"
2. Reload dashboard page
3. Verify loading skeletons appear immediately
4. Verify skeletons match card layout structure

### Scenario 3: Error State with Retry

**Given** the backend API is unavailable or returns an error  
**When** the user opens the dashboard application  
**Then** they should see:
- Inline error message explaining the failure
- Retry button is visible and clickable
- Clicking retry initiates a new API request

**Test Steps**:
1. Stop backend API server or set incorrect `VITE_API_BASE_URL`
2. Reload dashboard page
3. Verify error message appears
4. Click retry button
5. Verify loading state appears
6. Start backend API server
7. Verify cards appear after retry succeeds

### Scenario 4: Responsive Layout

**Given** the dashboard is displayed  
**When** the user resizes the browser window  
**Then** the grid layout should adapt:
- Mobile (< 640px): 1 column
- Tablet (640px - 1024px): 2 columns
- Desktop (1024px - 1536px): 3 columns
- Large Desktop (> 1536px): 4 columns

**Test Steps**:
1. Open dashboard in browser
2. Open DevTools responsive design mode
3. Test at breakpoints: 320px, 640px, 1024px, 1536px, 2560px
4. Verify column count changes appropriately

### Scenario 5: Edge Cases

**Given** the API returns edge case data  
**When** the dashboard renders  
**Then** it should handle gracefully:
- Empty array: Show "No metrics available" message
- 1 metric: Display single card (layout still works)
- 10+ metrics: Display first 10 (or handle gracefully)
- Missing unit: Display value without unit
- Zero change: Display "0%" or "No change"
- Negative change: Display with minus sign

**Test Steps**:
1. Mock API responses with edge case data
2. Verify dashboard handles each case without errors
3. Verify UI remains readable and functional

## Manual Testing Checklist

- [ ] Dashboard loads successfully with valid API
- [ ] Loading skeletons appear during fetch
- [ ] Error message appears when API fails
- [ ] Retry button works and refetches data
- [ ] Grid layout is responsive (test all breakpoints)
- [ ] Cards display all required information (title, value, unit, trend, change)
- [ ] Trend indicators are visually distinct (up/down/neutral)
- [ ] Keyboard navigation works (Tab to retry button, Enter to activate)
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA standards
- [ ] Dashboard handles 1-10 metrics gracefully

## Development Workflow

1. **Make Changes**: Edit files in `src/features/dashboard/`
2. **See Updates**: Vite HMR automatically refreshes browser
3. **Check Types**: TypeScript compiler shows errors in terminal
4. **Test**: Use browser DevTools to test scenarios above

## Debugging

**RTK Query DevTools**:
- Install Redux DevTools browser extension
- Inspect RTK Query cache and request states
- View API request/response details

**Network Tab**:
- Check API request URL (should use `VITE_API_BASE_URL`)
- Verify request/response format matches contract
- Check for CORS errors if API is on different origin

**Console Errors**:
- TypeScript errors appear in terminal (not browser console)
- Runtime errors appear in browser console
- RTK Query errors include request details

## Common Issues

**Issue**: API requests fail with CORS error  
**Solution**: Ensure backend API allows requests from frontend origin

**Issue**: Environment variable not working  
**Solution**: Restart dev server after changing `.env` file (Vite requires restart)

**Issue**: Types don't match API response  
**Solution**: Update `DashboardStat` type in `src/features/dashboard/types.ts` to match API

**Issue**: Grid layout not responsive  
**Solution**: Check CSS Grid media queries in `StatsGrid.module.css`

