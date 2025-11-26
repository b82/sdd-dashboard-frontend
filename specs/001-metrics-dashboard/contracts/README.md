# API Contracts

This directory contains API contract definitions for the Metrics Dashboard feature.

## Files

- `api-stats.yaml`: OpenAPI 3.0.3 specification for the `/api/stats` endpoint

## Contract Details

### Endpoint: GET /api/stats

**Purpose**: Fetch dashboard KPI metrics for display

**Request**: No parameters required

**Response**: 
- Success (200): `DashboardStatsResponse` containing array of `DashboardStat` objects
- Error (400/500/503): `ErrorResponse` with error details

**Response Schema**:
- `stats`: Array of 1-10 metric objects
- Each metric contains: `id`, `label`, `value`, `unit` (optional), `trend`, `change`

**Usage in Frontend**:
- RTK Query endpoint defined in `src/features/dashboard/api/dashboardApi.ts`
- Uses `fetchBaseQuery` with base URL from `VITE_API_BASE_URL` environment variable
- TypeScript types match the OpenAPI schema

## Validation

The frontend should validate:
- Response contains `stats` array
- Array length is between 1-10
- Each stat has required fields: `id`, `label`, `value`, `trend`, `change`
- `trend` is one of: "up", "down", "neutral"
- `unit` is optional string or null

