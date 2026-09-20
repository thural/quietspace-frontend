# Authentication System Improvement Plan

## Executive Summary

Based on the maturity assessment (Level 2.5/5), this plan addresses critical security gaps and architectural improvements for the authentication system across 4 phases.

---

## Phase 1: Critical Security & AuthZ Foundation (Sprint 1-2, 2 weeks)

### 1.1 AccessControlService (AuthZ) - L0 Module
**File:** `src/modules/access/AccessControlService.js`

```javascript
export class AccessControlService {
  #permissions = new Set();
  #roles = new Set();
  #userId = null;

  setClaims({ userId, roles = [], permissions = [] }) {
    this.#userId = userId;
    this.#roles = new Set(roles);
    this.#permissions = new Set(permissions);
  }

  clearClaims() {
    this.#userId = null;
    this.#roles.clear();
    this.#permissions.clear();
  }

  hasRole(role) { return this.#roles.has(role); }
  hasPermission(permission) { return this.#permissions.has(permission); }

  can(action, resource = null) {
    if (!this.hasPermission(action) && !this.hasRole('admin')) return false;
    if (resource && resource.ownerId) return this.#userId === resource.ownerId;
    return true;
  }
}
```

**Registration** (`src/modules/access/index.js`):
```javascript
import { EVENT, eventOn } from '@/core/events/DomainEvents.js';
import { AccessControlService } from './AccessControlService';

export function registerAccessModule(registry) {
  const accessControl = new AccessControlService();
  registry.register('accessControl', accessControl);

  eventOn(EVENT.USER_SIGNED_IN, (e) => accessControl.setClaims(e.detail));
  eventOn(EVENT.USER_SIGNED_OUT, () => accessControl.clearClaims());
}
```

**Injection into Presenters** (L3c Factory):
```javascript
export function createChatContainer(options) {
  const accessControl = options.registry.get('accessControl');
  return new ChatPresenter(new ChatView(), { ...options, accessControl });
}
```

---

### 1.1 Token Migration: HttpOnly Cookies (P0)
- Move tokens from `localStorage` → HttpOnly cookies (`Secure`, `SameSite=Strict`)
- Backend: Set-Cookie headers on `/authenticate` and `/refresh-token`
- Frontend: Remove manual `Authorization` header; cookies sent automatically
- Remove `localStorage` token logic from `src/modules/auth/store.js`

### 1.2 Refresh Token Rotation (P0)
- Backend: Invalidate previous refresh token on each use; issue new one
- Frontend: Remove 490s `setInterval` from `AuthService`
- Add 401 response interceptor in `NetworkService`:
  - Queue failed requests
  - Trigger silent `/refresh-token` call
  - Retry queued requests with new access token

### 1.3 Network Interceptor (replaces 490s timer)
**File:** `src/modules/network/client.js`

```javascript
// Response interceptor for 401 handling
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      // Re-run the request. With HttpOnly cookies, the browser handles the new token automatically.
      prom.resolve(NetworkService.request(prom.config)); 
    }
  });
  failedQueue = [];
};

NetworkService.interceptors.response.use(
  response => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue the request and wait for the current refresh to finish
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject, config: originalRequest });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await authService.fetchAndRefreshToken();
        processQueue(null);
        return NetworkService.request(originalRequest);
      } catch (err) {
        processQueue(err);
        authService.signout();
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);
```

### 1.4 Router Guards (AuthZ Integration)
**File:** `src/modules/router/guards.js`
```javascript
import { ServiceRegistry } from '@/core/ServiceRegistry';

export function requiresAuth(path) {
  const publicPaths = ['/signin', '/signup', '/activate', '/'];
  return !publicPaths.includes(path);
}

export function createAuthGuard(registry) {
  return async (ctx, next) => {
    const accessControl = registry.get('accessControl');
    if (requiresAuth(ctx.pathname) && !accessControl.hasRole('user')) {
      ctx.redirect('/signin');
      return;
    }
    next();
  }
};
```

### 1.5 Rate Limiting & Lockout
- Add rate limiting to `/authenticate`, `/register` endpoints
- Track failed attempts per IP + account
- Lockout after 5 failed attempts (exponential backoff)

### 1.6 Backend & CORS Adjustments for HttpOnly
Since you are driving the backend changes, ensure the following nuances are handled for the HttpOnly token migration to work seamlessly with the frontend interceptor:

* **No Payload Parsing:** `authService.fetchAndRefreshToken()` no longer needs to parse or store tokens in Zustand or `localStorage`. It simply awaits the 200 OK response from `POST /api/v1/auth/refresh-token`, as the `Set-Cookie` header does all the heavy lifting.
* **CORS Local Development:** While `Access-Control-Allow-Origin: [https://yourdomain.com](https://yourdomain.com)` is correct for production, local development requires dynamic origin echoing (e.g., matching `http://localhost:3000` or `http://localhost:5173`) because `Access-Control-Allow-Credentials: true` explicitly forbids the use of the `*` wildcard for origins.
* **Signout Cookie Clearing:** Ensure the `POST /auth/signout` endpoint returns headers that actively clear the cookies (e.g., `Set-Cookie: access=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; Path=/`).

---

## Phase 2: Session Management & Tab Synchronization (Sprint 3-4, 2 weeks)

### 2.1 Multi-Tab Session Sync (BroadcastChannel)
**File:** `src/modules/auth/services/AuthService.js` or new `SessionSyncService.js`
```javascript
#channel = new BroadcastChannel('auth:session');

constructor() {
  this.#channel = new BroadcastChannel('auth:session');
  this.#channel.onmessage = (e) => {
    if (e.data.type === 'LOGOUT') this.signout(false); // Pass false to prevent infinite broadcast loops
  }
}

broadcastLogout() {
  this.#channel.postMessage({ type: 'LOGOUT' });
  this.signout(false);
}

destroy() {
  this.#channel.close();
}
```

### 2.2 Session Management API
- `GET /api/v1/auth/sessions` - List active sessions
- `DELETE /api/v1/auth/sessions/:sessionId` - Revoke session
- `DELETE /api/v1/auth/sessions` - Revoke all (except current)

### 2.3 Concurrent Session Limits
- Configurable max sessions per user (default: 5)
- Oldest session evicted when limit exceeded

### 2.4 Session Invalidation on Password Change
- Invalidate all other sessions on password change

### 2.5 Device Fingerprinting / Trusted Devices
- FingerprintJS or similar for device identification
- Trusted device list in UI

---

## Phase 3: Account Recovery & Hardening (Sprint 5-6, 2 weeks)

| Task | Effort | Priority |
|------|--------|----------|
| Forgot password flow (email → reset token → new password) | M | P1 |
| Email verification enforcement | S | P1 |
| Account lockout after N failed attempts | S | P1 |
| Password strength meter + requirements | S | P2 |
| Password history (prevent last N reuse) | S | P2 |
| HaveIBeenPwned integration | S | P2 |

---

## Phase 4: Advanced Auth Features (Future)

| Feature | Effort | Priority |
|---------|--------|----------|
| MFA/TOTP | L | Future |
| WebAuthn / Passkeys | XL | Future |
| Magic Links / Passwordless | M | Future |
| Social Login (OAuth2) | M | Future |
| SSO / SAML / OIDC | XL | Future |
| Device Trust / Fingerprinting | M | Future |
| Geo/Anomaly Detection | M | Future |
| Audit Log | M | Future |

---

## Architecture Integration Points

### Updated Service Layer (`src/modules/auth/services/AuthService.js`)
- Remove 490s timer → use 401 interceptor
- Add `abort()` for `AbortController` integration
- Emit `EVENT.AUTH_TOKEN_REFRESHED` on successful refresh

### Updated Network Service (`src/modules/network/client.js`)
- Add 401 interceptor with request queue
- Automatic token refresh + retry logic
- Remove manual `Authorization` header injection (cookies handle it)

### Router Guards (`src/modules/router/guards.js`)
```javascript
export function createAuthGuard(registry) {
  return async (ctx, next) => {
    const accessControl = registry.get('accessControl');
    if (requiresAuth(ctx.pathname) && !accessControl.hasRole('user')) {
      ctx.redirect('/signin');
      return;
    }
    next();
  }
};
```

### AccessControlService Injection (L3c Factory)
```javascript
// src/domains/chat/ChatContainerFactory.js
export function createChatContainerFactory(registry) {
  return createViewPresenterFactory(
    ChatContainerView,
    ChatContainerPresenter,
    {
      chat: registry.get('chat'),
      accessControl: registry.get('accessControl'),  // NEW
    }
  );
}
```

---

## Testing Strategy

### Unit Tests
- `AccessControlService` - RBAC/ABAC logic
- `AuthService` - token refresh, rotation, signout
- `NetworkService` - 401 interceptor, queue/retry logic
- Router guards - auth/redirect logic

### Integration Tests
- Login → token refresh → signout flow
- Multi-tab sync (BroadcastChannel)
- Session revocation across tabs
- Route guard redirects

### E2E Scenarios
- Login → refresh → signout across tabs
- Token expiration → auto-refresh → retry
- Signout in one tab → other tabs sync logout
- Token rotation on refresh

---

## Backend Requirements (API Contract)

| Endpoint | Changes |
|----------|---------|
| `POST /auth/authenticate` | Return `Set-Cookie: access=...; HttpOnly; Secure; SameSite=Strict` + `refresh=...` |
| `POST /auth/refresh-token` | Invalidate old refresh token, issue new pair, set new cookies |
| `POST /auth/signout` | Clear cookies, invalidate refresh token in DB |
| `GET /auth/sessions` | List active sessions |
| `DELETE /auth/sessions/:id` | Revoke session |
| `DELETE /auth/sessions` | Revoke all sessions |

### CORS Configuration
```
Access-Control-Allow-Credentials: true
Access-Control-Allow-Origin: https://yourdomain.com (no wildcard with credentials)
```

---

## Updated Sprint Plan

### Sprint 1-2 (2 weeks): Critical Security & AuthZ Foundation
- [ ] HttpOnly cookies + token rotation
- [ ] 401 interceptor + retry queue
- [ ] Router guards with AccessControlService
- [ ] Rate limiting + lockout

### Sprint 3-4: Session Management & Tab Sync
- BroadcastChannel sync
- Session management API + UI
- Concurrent limits + password change invalidation

### Sprint 5-6: Account Recovery
- Forgot password + email verification
- Lockout + password strength

### Future: MFA, Passkeys, Social Login, SSO

---

## Questions for Alignment

1. **Backend readiness**: Can you implement cookie-based auth + token rotation in 2 weeks?
2. **MFA scope**: Keep in Phase 4 as planned?
3. **Social login**: Needed in next 3 months?
4. **Compliance**: Any specific requirements (GDPR, SOC2)?

---

## Acceptance Criteria (Phase 1 Done)

- [ ] Tokens in HttpOnly cookies, not localStorage
- [ ] Refresh token rotates on each use
- [ ] 401 interceptor queues + retries requests
- [ ] Router guards block unauthenticated routes
- [ ] Rate limiting on auth endpoints
- [ ] Multi-tab logout sync works
- [ ] All tests pass (unit + integration + e2e)

---

*Plan ready for your review. Let me know which items to prioritize or adjust.*