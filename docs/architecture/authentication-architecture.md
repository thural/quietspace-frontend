# Authentication System Architecture

## Overview

The authentication system in QuietSpace is built on a **domain-driven architecture** with the Auth domain (`src/domains/auth/`) as a self-contained bounded context. It follows the MVP (Model-View-Presenter) pattern with clear separation between UI, business logic, and infrastructure.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        AUTHENTICATION ARCHITECTURE                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────────────────┐   │
│  │   L5 Pages   │     │  L3 MVP      │     │      L2 Services         │   │
│  │  AuthPage    │────▶│  AuthContainer│────▶│  AuthService             │   │
│  │  SignoutPage │     │  LoginForm   │     │  LoginFormService        │   │
│  │              │     │  SignupForm  │     │  SignupFormService       │   │
│  │              │     │  Activation  │     │  ActivationFormService   │   │
│  │              │     │              │     │  SignoutService          │   │
│  └──────────────┘     └──────────────┘     └──────────────────────────┘   │
│         │                     │                        │                   │
│         │                     │                        ▼                   │
│         │                     │            ┌──────────────────────────┐   │
│         │                     │            │      L1 Stores           │   │
│         │                     │            │  useAuthStore (Zustand)  │   │
│         │                     │            │  - isAuthenticated       │   │
│         │                     │            │  - data (tokens, user)   │   │
│         │                     │            │  - loginStatus           │   │
│         │                     │            └──────────────────────────┘   │
│         │                     │                        │                   │
│         │                     │                        ▼                   │
│         │                     │            ┌──────────────────────────┐   │
│         │                     │            │   L0 Core / Modules      │   │
│         │                     │            │  EventBus                │   │
│         │                     │            │  ServiceRegistry         │   │
│         │                     │            │  Auth Module (localStorage)│
│         │                     │            │  NetworkService          │   │
│         │                     │            │  ValidationService       │   │
│         │                     │            └──────────────────────────┘   │
│         │                     │                        │                   │
│         ▼                     ▼                        ▼                   │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                        Backend API (REST)                            │  │
│  │  POST /api/v1/auth/authenticate  │  POST /api/v1/auth/register      │  │
│  │  POST /api/v1/auth/signout       │  POST /api/v1/auth/refresh-token │  │
│  │  POST /api/v1/auth/activate-account │ POST /api/v1/auth/resend-code  │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Domain Structure

```
src/domains/auth/
├── components/
│   └── auth-container/
│       ├── AuthContainer.js       # View: orchestrates form switching
│       └── AuthContainerFactory.js
├── services/
│   ├── AuthService.js            # Core auth operations (login, signup, signout, token refresh)
│   ├── LoginFormService.js       # Login form validation & submission
│   ├── SignupFormService.js      # Signup form validation & submission
│   ├── ActivationFormService.js  # Account activation & code resend
│   └── SignoutService.js         # Signout orchestration
├── stores/
│   └── useAuthStore.js           # Zustand store (auth state, tokens, user)
├── index.js                       # Domain facade (public API + DomainModule)
├── types.js                       # JSDoc type definitions
└── mock.js                        # Test mocks
```

## Core Components

### 1. AuthService (`AuthService.js`)

**Core authentication operations:**
- `authenticate(formData)` - Login with credentials
- `signup(formData)` - User registration
- `activate(code)` - Account activation via email code
- `signout()` - Sign out with server notification
- `refreshAccessToken(refreshToken)` - Token refresh
- `startTokenAutoRefresh()` / `stopTokenAutoRefresh()` - Auto-refresh timer
- `fetchAndRefreshToken()` - Manual token refresh

**Token Management:**
- Access token: stored in `localStorage` (`accessToken`)
- Refresh token: stored in `localStorage` (`refreshToken`)
- Auto-refresh interval: 490 seconds (configurable)

### 2. Form Services

| Service | Responsibility |
|---------|----------------|
| `LoginFormService` | Email/password validation → `AuthService.authenticate()` |
| `SignupFormService` | Username/email/password validation + password match check → `AuthService.signup()` |
| `ActivationFormService` | Activation code validation → `AuthService.activate()`, code resend timer |
| `SignoutService` | Orchestrates signout: stops auto-refresh → calls `AuthService.signout()` → clears cache |

### 3. Auth Store (`useAuthStore.js`)

**State:**
```javascript
{
  isAuthenticated: boolean,
  isLoading: boolean,
  isError: boolean,
  error: string|null,
  data: { id, message, accessToken, userId },
  isActivationStage: boolean,
  loginStatus: 'idle'|'loading'|'success'|'error'
}
```

**Key Signals:**
- `setAccessToken(token)` - Updates access token
- `setUser(user)` - Sets user data
- `setIsAuthenticated(value)` - Auth state
- `setLoginStatus(status)` - Loading states
- `clearAuthData()` - Clears auth data

### 4. Domain Facade (`index.js`)

**Public API:**
- `authService`, `loginFormService`, `signupFormService`, `activationFormService`, `signoutService`
- `useAuthStore`
- `AUTH_EVENTS`, `AUTH_EVENT_PAYLOADS`
- `emitAuth()`, `onAuth()`

**DomainModule Lifecycle:**
```javascript
{
  init(registry)       // Register services
  async mount()        // Hydrate state, start token refresh
  async unmount()      // Stop timers, abort services
  async reset()        // Full cleanup on sign-out
}
```

## Token Flow

```
┌─────────────┐     ┌──────────────────┐     ┌──────────────────┐
│   Login     │────▶│  fetchLogin()    │────▶│  setRefreshToken() │
│  (email/    │     │  POST /auth/     │     │  localStorage.set  │
│  password)  │     │  authenticate    │     │  ('refreshToken')  │
└─────────────┘     └──────────────────┘     └────────────────────┘
                           │
                           ▼
              ┌────────────────────────┐
              │ setAccessToken()       │
              │ localStorage.setItem   │
              │ ('accessToken')        │
              └────────────────────────┘
                           │
                           ▼
              ┌────────────────────────┐
              │ startTokenAutoRefresh()│
              │ setInterval(490s)      │
              └────────────────────────┘
                           │
                           ▼ (every 490s)
              ┌────────────────────────┐
              │ fetchAndRefreshToken() │
              │ POST /refresh-token    │
              │ update tokens          │
              └────────────────────────┘
```

## Token Refresh Strategy

| Aspect | Implementation |
|--------|----------------|
| **Refresh Interval** | 490 seconds (8 min 10 sec) - before typical 15-min JWT expiry |
| **Storage** | `localStorage` (accessToken, refreshToken) |
| **Auto-refresh** | `setInterval` every 490s, starts on mount |
| **Manual refresh** | `fetchAndRefreshToken()` called on demand |
| **Failure handling** | On refresh failure → signout + clear tokens |

## Integration Points

### 1. Service Registry Registration (`bootstrap.js`)
```javascript
registerAuthServices(registry); // Registers auth, loginForm, signupForm, etc.
```

### 2. Domain Initialization (`lazy-bootstrap.js`)
```javascript
['auth', () => import('@/domains/auth').then(m => ({ 
  register: m.registerAuthServices, 
  module: m.default 
}))],
```
- `init()`: Registers services in ServiceRegistry
- `mount()`: Hydrates store, starts token auto-refresh
- `unmount()`: Stops auto-refresh, aborts services
- `reset()`: Full cleanup on sign-out

### 3. Cross-Service Wiring (`lazy-bootstrap.js`)
```javascript
// Auth store → Notification service
if (services.notification && services.store) {
  services.notification.setGetSignedUser(services.store.getSignedUser.bind(services.store));
}
```

### 4. Router Integration (`router.js`)
```javascript
// Navigation via EventBus
unsubNavigate = eventOn(EVENT.ROUTE_NAVIGATE, (e) => {
  const path = e.detail?.path || e.detail;
  if (path !== currentPath) render(path);
});
```

### 5. Router Guards (Planned)
```javascript
// src/modules/router/guards.js
export function requiresAuth(path) {
  // Returns true if path requires authentication
}
```

## Event Flow

### Auth Events (`AUTH_EVENTS`)
| Event | Payload | Consumers |
|-------|---------|-----------|
| `USER_SIGNED_IN` | `{userId, email, permissions}` | Notification badge, Chat |
| `USER_SIGNED_OUT` | `{userId}` | All domains (reset) |
| `SESSION_REFRESHED` | `{accessToken}` | WebSocket reconnection |
| `SESSION_EXPIRED` | `{userId}` | Redirect to login |

### Cross-Domain Events
| Source Domain | Event | Consumers |
|---------------|-------|-----------|
| `auth` | `USER_SIGNED_OUT` | `chat`, `feed`, `notification` → `resetAllDomains()` |
| `chat` | `CHAT_MESSAGE` | `notification` → badge update |
| `feed` | `POST_CREATED` | `notification` → create notification |

## Security Considerations

| Aspect | Implementation |
|--------|----------------|
| **Token Storage** | `localStorage` (access + refresh tokens) |
| **Token Transmission** | `Authorization: Bearer <token>` header |
| **Token Refresh** | Automatic via refresh token, 490s interval |
| **Logout** | Server signout + local token clearing + cache clear |
| **Token Validation** | `validateRefreshToken()` checks expiration |
| **Error Handling** | `DomainErrorCode` enum: `VALIDATION_FAILED`, `UNAUTHORIZED`, `SERVER_ERROR`, `NETWORK_ERROR` |

## Route Protection (Planned)

```javascript
// src/modules/router/guards.js
export function requiresAuth(path) {
  const publicPaths = ['/signin', '/signup', '/activate', '/'];
  return !publicPaths.includes(path);
}
```

**Planned Integration:**
```javascript
// In router middleware
router.use(async (ctx, next) => {
  if (requiresAuth(ctx.pathname) && !useAuthStore.getState().isAuthenticated) {
    ctx.redirect('/signin');
    return;
  }
  next();
});
```

## Testing Strategy

### Mock Services
```javascript
// src/modules/auth/mock.js
export function createMockAuthService(overrides = {}) {
  return {
    authenticate: async () => ({ success: true, data: {} }),
    signup: async () => ({ success: true, data: {} }),
    signout: async () => ({ success: true, data: null }),
    // ...
  };
}
```

### Testing Patterns
- **Presenter tests**: Inject mock services via `injectServices()`
- **Service tests**: Mock Tier 2 modules (`network`, `cache`) via facade mocks
- **Integration tests**: Verify full pipeline (bootstrap → registry → factory → presenter)

## Sequence Diagram: Login Flow

```
User          AuthPage          AuthContainer       LoginFormService     AuthService
  │               │                    │                      │                  │
  │───enter creds─▶│                    │                      │                  │
  │               │───submitLogin()───▶│                      │                  │
  │               │                    │───authenticate()────▶│                  │
  │               │                    │                      │───fetchLogin()──▶│
  │               │                    │◀───{success, data}───│                  │
  │               │◀───result──────────│                      │                  │
  │               │                    │                      │                  │
  │               │                    │    setRefreshToken() │                  │
  │               │                    │    setAccessToken()  │                  │
  │               │                    │    startAutoRefresh()│                  │
  │               │◀───setState()──────│                      │                  │
  │◀───render─────│                    │                      │                  │
```

## Error Handling

| Error Type | Code | Handling |
|------------|------|----------|
| Validation failed | `VALIDATION_FAILED` | Inline form errors |
| Invalid credentials | `VALIDATION_FAILED` | Generic "invalid credentials" |
| Expired session | `UNAUTHORIZED` | Auto-refresh → if fails → signout |
| Network error | `NETWORK_ERROR` | Retry with exponential backoff |
| Server error | `SERVER_ERROR` | Generic error message |

## Key Files Reference

| File | Purpose |
|------|---------|
| `src/domains/auth/index.js` | Domain facade, DomainModule, event dict |
| `src/domains/auth/services/AuthService.js` | Core auth logic, token management |
| `src/domains/auth/services/LoginFormService.js` | Login validation & orchestration |
| `src/domains/auth/services/SignupFormService.js` | Signup validation & orchestration |
| `src/domains/auth/services/ActivationFormService.js` | Activation code handling |
| `src/domains/auth/services/SignoutService.js` | Signout orchestration |
| `src/domains/auth/stores/useAuthStore.js` | Auth state management |
| `src/modules/auth/store.js` | Token localStorage utilities |
| `src/api/requests/authRequests.js` | API endpoint calls |
| `src/constants/apiPath.js` | Auth API endpoints |
| `src/bootstrap/lazy-bootstrap.js` | Domain lifecycle management |
| `src/modules/router/router.js` | Navigation with error boundaries |

## Related Documentation

| Document | Description |
|----------|-------------|
| `docs/architecture/layered-architecture.md` | Horizontal layering (L0-L5) |
| `docs/architecture/domain-architecture.md` | Domain-Driven Design vertical slices |
| `docs/architecture/component-architecture.md` | MVP component contracts |
| `docs/architecture/modules-architecture.md` | Module facade pattern |
| `docs/rules/component-architecture-rules.md` | L3 component rules |
| `docs/rules/layered-architecture-rules.md` | Layer separation rules |
| `docs/patterns/ui/error-boundaries.md` | Three-tier error boundaries |
| `docs/patterns/ui/router-coordinator-pattern.md` | Navigation & domain lifecycle |

---

*Generated from codebase analysis - Last updated: 2026*