# Axios Migration and TanStack Query Integration Plan

## Overview
This document outlines the strategy for migrating the project from the current `fetch`-based API layer (`fetchApiUtils.ts`) to an Axios-based HTTP transport layer integrated with TanStack Query (React Query) for state management.

## Objectives
- Replace manual `fetch` calls with an Axios instance.
- Implement interceptors for centralized auth and error handling.
- Leverage TanStack Query to manage server state (caching, loading, error handling).
- Improve code maintainability and modularity.

## Phase 1: HTTP Transport Layer (Axios)
1.  **Setup Axios Client**: Create `src/api/client.ts` to configure the Axios instance (base URL, timeout, headers).
2.  **Interceptors**: Implement request interceptors to attach Authorization headers and response interceptors to handle global errors (e.g., 401 Unauthorized redirect).

## Phase 2: Service / API Layer Refactoring
1.  **Refactor Request Files**: Update `src/api/requests/*.ts` files to use the new `apiClient` instead of `fetchApiUtils.ts`.
2.  **Type Safety**: Ensure TypeScript types are preserved or improved during migration.
3.  **Removal**: Deprecate `fetchApiUtils.ts` and `getWrappedApiResponse`.

## Phase 3: State & Caching Layer (TanStack Query)
1.  **Provider Setup**: Wrap the application with `QueryClientProvider` in `main.tsx` (or `App.tsx`).
2.  **Hooks Implementation**:
    - For GET requests: Replace direct function calls with `useQuery` hooks.
    - For POST/PUT/DELETE requests: Replace direct function calls with `useMutation` hooks.
3.  **Refactor Components**: Update UI components to consume the new query hooks instead of manual fetching in `useEffect`.

## Timeline
- **Step 1**: Configure Axios Client.
- **Step 2**: Refactor `authRequests.ts` as a proof of concept.
- **Step 3**: Migrate other request files.
- **Step 4**: Implement Global `QueryClient` provider.
- **Step 5**: Migrate UI components to use Query Hooks.

## Verification
- Ensure API calls are correctly intercepted (auth header attached).
- Verify data caching behavior.
- Validate loading/error states in the UI.
