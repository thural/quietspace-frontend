# Domain-Driven Design Architecture Rules (Enforceable)

> **Reference:** For domain design philosophy, directory structure rationale, and lifecycle patterns, see [`docs/architecture/domain-architecture.md`](./../architecture/domain-architecture.md).
>
> **Horizontal Layer Rules:** See [`layered-architecture-rules.md`](./layered-architecture-rules.md), [`service-layer-architecture-rules.md`](./service-layer-architecture-rules.md), [`component-architecture-rules.md`](./component-architecture-rules.md).
>
> **Module Rules:** See [`modules-architecture-rules.md`](./modules-architecture-rules.md) for Tier 1–3 consumption.

---

## Overview

This document contains **enforceable rules** for Domain-Driven Design vertical slices. All contributions adding or modifying domains must comply.

---

## Rule 1: Domain Directory Structure

### Required Subdirectories

Every domain under `src/domains/` **must** contain exactly these subdirectories:

| Subdirectory | Layer | Required | Purpose |
|-------------|-------|----------|---------|
| `stores/` | L1 | ✅ Yes | Co-located domain state (Zustand stores) |
| `services/` | L2 | ✅ Yes | Domain Feature Services, Form Orchestration Services |
| `repository/` | L2 | ✅ Yes | Pattern B Repositories (cache/persistence) |
| `components/` | L3 | ✅ Yes | MVP triads (View + Presenter + Factory) |
| `index.js` | — | ✅ Yes | Domain Facade (public API) |

### Forbidden Subdirectories

- ❌ `utils/`, `helpers/`, `hooks/`, `constants/`, `types/` — Use `src/modules/utils/*` (Tier 1) or domain store for domain-specific types
- ❌ `api/` — API calls belong in L2 Services or Repositories
- ❌ `workers/` — Web Workers belong in `src/workers/` (L2 Infrastructure Glue)

### File Naming Conventions

| Artifact | Pattern | Example |
|----------|---------|---------|
| Store hook | `use<Domain>Store.js` | `useChatStore.js` |
| Domain Service | `<Domain>Service.js` | `ChatService.js` |
| Form Service | `<Action>FormService.js` | `CreateChatFormService.js` |
| Repository | `<Domain>Repository.js` | `ChatRepository.js` |
| Component View | `<Component>View.js` | `ChatPanelView.js` |
| Component Presenter | `<Component>Presenter.js` | `ChatPanelPresenter.js` |
| Component Factory | `create<Component>Factory.js` | `createChatPanelFactory.js` |

---

## Rule 2: Domain Facade Contract (`domains/{domain}/index.js`)

### Required Exports

```javascript
// src/domains/<domain>/index.js — MUST provide all of the following:

// 1. DomainModule lifecycle (default export for lazy loading)
/** @type {DomainModule} */
export const <domain>DomainModule = {
  init(registry) { /* register services */ },
  async mount(registry) { /* connect sockets, start timers */ },
  async unmount(registry) { /* disconnect sockets, clear caches */ },
  async reset(registry) { /* full cleanup for sign-out */ },
};
export default <domain>DomainModule;

// 2. Public API (named exports only)
export { <domain>Service } from './services/<Domain>Service.js';
export { <action>FormService } from './services/<Action>FormService.js';
export { use<Domain>Store } from './stores/use<Domain>Store.js';

// 3. Registration function (for bootstrap.js)
export function register<Domain>Services(registry) {
  registry.register('<domain>', <domain>Service);
  registry.register('<action>Form', <action>FormService);
  // ...
}
```

### Forbidden Exports

- ❌ Repositories (`ChatRepository`, etc.) — Internal implementation detail
- ❌ Components (Views, Presenters, Factories) — Consumed via DI/Factories only
- ❌ Internal utilities, types, constants — Keep private to domain

### Enforcement

- **Architecture Test**: Verifies default export implements `DomainModule` interface
- **Dependency Cruiser**: Blocks deep imports (`pathNot: '^src/domains/$1/'`)
- **ESLint**: Flags named exports not in allowlist

---

## Rule 3: Cross-Domain Communication

### Mechanism A: L0 EventBus (Decoupled)

**Required:**
- All `EventBus.emit()` / `EventBus.on()` use constants from `src/core/events/DomainEvents.js`
- Import: `import { EVENT, emitTyped, onTyped } from '@/core/events/DomainEvents.js'`
- Use typed helpers: `emitTyped(EVENT.CHAT_MESSAGE, payload)`, `onTyped(EVENT.CHAT_MESSAGE, handler)`

**Forbidden:**
- ❌ Raw string literals: `EventBus.emit('chat:message', ...)`
- ❌ Direct `EventBus` import outside `DomainEvents.js` (except in `DomainEvents.js` itself)

### Mechanism B: Service Registry / DI (Explicit Dependencies)

**Required:**
- Cross-domain service dependencies declared via constructor/setter injection
- Wiring performed **only in `bootstrap.js`** after all services registered
- Dependencies flow one direction (no cycles)

### Mechanism C: Router Coordinator (Navigation & Domain Lifecycle)

**Required:** Route transitions managed via Router Coordinator pattern. Route guards handle auth checks and domain lifecycle (`initializeDomains`/`unmountDomains`). Navigation intents dispatched via `RouterService.navigate()` — never `window.location.href`.

> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle.

```javascript
// bootstrap.js — ONLY place for cross-domain wiring
import { registerChatServices } from '@/domains/chat';
import { registerAuthServices } from '@/domains/auth';

registerAuthServices(ServiceRegistry);
registerChatServices(ServiceRegistry);

// Explicit wiring
const authService = ServiceRegistry.get('auth');
const chatService = ServiceRegistry.get('chat');
chatService.setAuthService(authService); // Setter injection
```

**Forbidden:**
- ❌ Static imports from other domains: `import { authService } from '@/domains/auth'`
- ❌ Dynamic `await import('@/domains/...')` for service access (only for lazy loading facade)
- ❌ Direct `ServiceRegistry.get()` inside domain module scope (only in `bootstrap.js` or `DomainModule.mount`)

---

## Rule 4: Domain Module Lifecycle (`DomainModule`)

### Contract

Every domain facade **must** export a default object implementing:

```typescript
interface DomainModule {
  init(registry: ServiceRegistry): void;           // Register services (NO side effects)
  mount(registry: ServiceRegistry): Promise<void>; // Connect sockets, start timers, hydrate
  unmount(registry: ServiceRegistry): Promise<void>; // Disconnect sockets, stop timers, clear ephemeral
  reset(registry: ServiceRegistry): Promise<void>;   // Full cleanup: unmount + clear stores
}
```

### Method Rules

| Method | Called By | Side Effects Allowed | Must Not |
|--------|-----------|---------------------|----------|
| `init(registry)` | `bootstrap.js` (app start or lazy) | Register services only | Connect sockets, start timers, access stores |
| `mount(registry)` | Router (route enter) | Connect STOMP, start intervals, hydrate caches | Register services (already done) |
| `unmount(registry)` | Router (route leave, optional) | Disconnect STOMP subs, clear intervals, clear ephemeral cache | Clear persistent stores |
| `reset(registry)` | Auth (on `USER_SIGNED_OUT`) | Call `unmount()` + clear all domain stores | Leave any listeners/timers active |

### Bootstrap Integration

- `bootstrap.js` provides `initializeDomain(domainName, registry)` for lazy loading
- Router calls `mount()`/`unmount()` on route transitions
- `EVENT.USER_SIGNED_OUT` triggers `resetAllDomains(registry)`

### Forbidden Patterns

- ❌ Auto-connecting STOMP in `register<Domain>Services()` or module scope
- ❌ Starting timers/intervals in `init()` or module scope
- ❌ Accessing `ServiceRegistry` in module scope (only via `init`/`mount` params)

---

## Rule 5: Ubiquitous Language & Naming

### Event Names (Defined in DomainEventCatalog)

Format: `<domain>:<entity>:<action>` (lowercase, colon-separated)

| Domain | Examples |
|--------|----------|
| `auth` | `auth:user:signed-in`, `auth:session:expired` |
| `chat` | `chat:message`, `chat:unread-count-changed`, `chat:typing:start` |
| `feed` | `feed:post:created`, `feed:post:liked`, `feed:post:deleted` |
| `notification` | `notification:received`, `notification:read` |

### Cache Key Structure

```
['<domain>', <entity>, <id>?, <relation>?]
```

Examples:
- `['chat', 'messages', chatId]`
- `['feed', 'posts', 'feed']`
- `['profile', 'user', userId, 'followers']`

### STOMP Destinations

- User-specific: `/user/queue/<domain>/<action>` (e.g., `/user/queue/chat/events`)
- Broadcast: `/topic/<domain>/<action>` (e.g., `/topic/feed/posts`)

---

## Rule 6: L1 Store as Aggregate Root

### Store Requirements

- Created using `createStore` from `src/modules/store` (Tier 1 primitives only)
- Exposes **actions** (not raw setters) that encapsulate domain invariants
- Provides `reset()` action for `DomainModule.reset()`
- Selectors for derived state (e.g., `getActiveChat`, `getUnreadCount`)

### Forbidden in Stores

- ❌ Direct `fetch()` / API calls — Use Services/Repositories
- ❌ STOMP subscriptions — Use Services
- ❌ Importing other domain stores — Cross-domain reads via selectors or EventBus only
- ❌ Side effects in store definition (no `onMount`, `persist` middleware with side effects)

---

## Rule 7: Pattern B Repository Ownership

### Repository Responsibilities

- **Exclusively** encapsulates Tier 2 `cache` and `persistence` modules
- Owns cache key definitions (private `#keys` members)
- Implements infinite-page transformations
- Implements **Outbox Pattern** for mutations (see `service-layer-architecture.md`)

> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Repository Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.

### Service → Repository Delegation

```javascript
// ✅ CORRECT: Service delegates to Repository
class ChatService {
  constructor(repo = chatRepository) { this.#repo = repo; }
  async sendMessage(msg) { return this.#repo.sendMessage(msg); }
}

// ❌ FORBIDDEN: Service uses cache/persistence directly
class ChatService {
  async sendMessage(msg) {
    await CacheService.set(...); // Forbidden
    await PersistenceService.put(...); // Forbidden
  }
}
```

---

## Rule 8: Domain Scaffolding Compliance

Before committing a new domain, verify:

### Structure
- [ ] `src/domains/<domain>/stores/use<Domain>Store.js` exists
- [ ] `src/domains/<domain>/services/<Domain>Service.js` exists
- [ ] `src/domains/<domain>/repository/<Domain>Repository.js` exists
- [ ] `src/domains/<domain>/components/` contains MVP triads
- [ ] `src/domains/<domain>/index.js` exists with all required exports

### Facade
- [ ] Default export = `DomainModule` with `init`, `mount`, `unmount`, `reset`
- [ ] Named exports = public services, store hooks, `register<Domain>Services`
- [ ] No re-export of repositories, components, internal utils

### Cross-Domain
- [ ] Events defined in `src/core/events/DomainEvents.js`
- [ ] EventBus usage via `EVENT.*` constants and `emitTyped`/`onTyped`
- [ ] Service dependencies wired in `bootstrap.js` only
- [ ] Zero static imports from other domains (depcruise passes)

### Lifecycle
- [ ] `init()` registers services only (no side effects)
- [ ] `mount()` connects sockets, starts timers, hydrates caches
- [ ] `unmount()` disconnects sockets, stops timers, clears ephemeral cache
- [ ] `reset()` calls `unmount()` + clears store state via `use<Domain>Store.getState().reset()`

### Testing
- [ ] `DomainModule` lifecycle unit tested with mocked `ServiceRegistry`
- [ ] Repository outbox pattern tested (offline enqueue → online flush)
- [ ] Service mock factories exported (`createMock<Domain>Service`)

---

## Rule 9: Dependency Cruiser Rules (Reference)

The following rules in `.dependency-cruiser.js` enforce domain boundaries:

```javascript
// Forbidden: Cross-domain static imports
{
  name: 'no-cross-domain-imports',
  severity: 'error',
  from: { path: '^src/domains/([^/]+)/' },
  to: { path: '^src/domains/([^/]+)/', pathNot: '^src/domains/$1/' }
}

// Forbidden: L3 components importing L2 services directly
{
  name: 'no-import-L3-to-L2',
  severity: 'error',
  from: { path: '^src/domains/([^/]+)/components' },
  to: { path: '^src/domains/([^/]+)/services' }
}

// Forbidden: L2 services importing L3 components
{
  name: 'no-import-L2-to-L3',
  severity: 'error',
  from: { path: '^src/domains/([^/]+)/services' },
  to: { path: '^src/domains/([^/]+)/components' }
}

// Pattern B: Only repositories consume cache/persistence
{
  name: 'pattern-b-repositories-only',
  severity: 'error',
  from: { path: '^src/domains/([^/]+)/services', pathNot: 'repository' },
  to: { path: ['^src/modules/cache', '^src/modules/persistence'] }
}
```

---

## Rule 9a: ESLint Plugin Boundaries (Tier & Domain Enforcement)

Tier and domain import rules are codified as ESLint rules for IDE feedback and CI enforcement.

### Required ESLint Configuration

```javascript
// .eslintrc.cjs — boundaries plugin config
module.exports = {
  plugins: ['boundaries'],
  rules: {
    // Tier 1 (utils) cannot import Tier 2/3
    'boundaries/element-types': [
      'error',
      {
        default: 'disallow',
        rules: [
          { from: 'tier1', allow: ['tier1'] },
          { from: 'tier2', allow: ['tier1', 'tier2'] },
          { from: 'tier3', allow: ['tier1', 'tier2', 'tier3'] },
          { from: 'domain', allow: ['tier1', 'domain:same'] },
        ],
      },
    ],
    
    // Cross-domain imports forbidden
    'boundaries/entry-points': [
      'error',
      {
        default: 'disallow',
        rules: [
          { from: 'src/domains/*', allow: ['src/domains/*/index.js', 'src/core/*', 'src/modules/*'] },
        ],
      },
    ],
  },
  settings: {
    'boundaries/elements': [
      { type: 'tier1', pattern: 'src/modules/utils/**' },
      { type: 'tier2', pattern: 'src/modules/{network,websocket,cache,store,persistence,pwa}' },
      { type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },
      { type: 'domain', pattern: 'src/domains/**' },
      { type: 'core', pattern: 'src/core/**' },
    ],
  },
};
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Tier 1 Isolation** | `src/modules/utils/*` must not import from Tier 2/3 modules or domain code |
| **Tier 2 Encapsulation** | `network`, `websocket`, `cache`, `persistence` only importable by Repositories (L2) |
| **Tier 3 Facade Access** | `validation`, `router`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error` accessible by L2 Services and L3 Presenters |
| **Cross-Domain Block** | `src/domains/{A}/**` cannot import `src/domains/{B}/**` for A ≠ B |
| **Facade-Only Imports** | Cross-domain access only via `@/domains/{domain}` barrel (facade) |

### CI Integration

```bash
# package.json
"lint:boundaries": "eslint --rule 'boundaries/element-types: error' --rule 'boundaries/entry-points: error' src/"
```

---

## Rule 9b: Domain Facade Event Dictionaries (Typed Events)

Each domain facade MUST export its own frozen event contract for domain-owned payload validation.

### Required Domain Facade Exports

```javascript
// src/domains/chat/index.js — MUST export
export const CHAT_EVENTS = Object.freeze({
  MESSAGE: 'chat:message',
  MESSAGE_SEEN: 'chat:message:seen',
  UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
  // ...
});

/** @typedef {Object} ChatMessagePayload
 *  @property {string} messageId
 *  @property {string} chatId
 *  @property {string} senderId
 *  @property {string} content
 *  @property {number} timestamp
 *  @property {boolean} isOptimistic
 */

export const CHAT_EVENT_PAYLOADS = Object.freeze({
  [CHAT_EVENTS.MESSAGE]: /** @type {ChatMessagePayload} */ ({}),
  // ...
});

// Domain-scoped typed helpers
export function emitChat(eventName, payload) { emitTyped(eventName, payload); }
export function onChat(eventName, handler) { return onTyped(eventName, handler); }
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Event Dictionary Export** | Each domain facade MUST export `DOMAIN_EVENTS` and `DOMAIN_EVENT_PAYLOADS` |
| **Payload Typedefs** | All event payloads MUST have JSDoc `@typedef` in the facade |
| **Domain Helpers** | Facade MUST export `emitDomain()` and `onDomain()` helpers |
| **Cross-Domain Usage** | Consumers MUST import from `@/domains/{domain}` facade, not central `DomainEvents.js` |
| **Architecture Test** | CI verifies all domain facades export event dictionaries |

### Facade Checklist Additions

- [ ] Domain facade exports `DOMAIN_EVENTS` frozen object (`Rule 9b`)
- [ ] Domain facade exports `DOMAIN_EVENT_PAYLOADS` with JSDoc typedefs (`Rule 9b`)
- [ ] Domain facade exports `emitDomain()` and `onDomain()` helpers (`Rule 9b`)
- [ ] Architecture test verifies event dictionary exports (`Rule 9b`)

---

## Rule 10: Domain vs. Feature Classification

When creating new functionality, **you must classify it as either a new domain or a feature within an existing domain** before implementation. Apply the three boundary tests from `domain-architecture.md §7`:

### Mandatory Classification

| Boundary Test | New Domain (Create `src/domains/<new>/`) | Feature (Add to existing domain) |
|---------------|------------------------------------------|----------------------------------|
| **Aggregate Root** | Data has independent lifecycle, cache, store | Data coupled to existing Aggregate Root |
| **Lazy-Load Lifecycle** | Only needed on isolated routes | Must run whenever parent domain mounts |
| **Ubiquitous Language** | Terms diverge significantly | Terms shared and unambiguous |

### Decision Rule

- **2+ "New Domain" signals → Scaffold new domain**
- **2+ "Feature" signals → Add to existing domain**
- **Ambiguous → Start as feature; extract later if needed**

### Enforcement

- **Architecture Review**: PRs introducing significant new functionality must include classification justification
- **Scaffolding Checklist**: `domain-architecture.md §6` must be completed for new domains

---

## Rule 11: Router Guard for Domain Lifecycle (Lazy Loading)

The Router uses middleware to manage domain lifecycles on route transitions. This enables **route-driven lazy loading** — domains initialize only when their routes are accessed, optimizing PWA first-contentful-paint (FCP).

> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle.

### Route-to-Domain Mapping (Enforced)

Routes **must** declare their required domains via a mapping object in `App.js`. This mapping is used by the router middleware to determine which domains to initialize/unmount on navigation.

```javascript
// src/App.js — Route-to-Domain mapping (required)
const routeDomains = {
  '/': ['auth', 'feed'],
  '/feed': ['auth', 'feed'],
  '/search': ['auth', 'feed', 'search'],
  '/chat': ['auth', 'chat'],
  '/profile': ['auth', 'profile'],
  '/notification': ['auth', 'notification', 'chat'],
  '/settings': ['auth', 'settings'],
  '/signin': ['auth'],
  '/signout': ['auth'],
};
```

### Router Middleware for Domain Lifecycle (Enforced)

The router's `middleware` array **must** be used to implement async domain initialization before navigation and optional cleanup on route leave.

```javascript
// src/App.js — Router with domain lifecycle middleware
router = RouterService.createRouter({
  routes,
  middleware: [
    // Middleware for async domain initialization before navigation
    async (ctx, next) => {
      const requiredDomains = getDomainsForPath(ctx.pathname);
      await initializeDomains(requiredDomains);
      
      // Optionally unmount domains not needed
      const previousDomains = Array.from(currentDomains).filter(d => d !== 'core');
      const requiredDomainSet = new Set(requiredDomains);
      const toUnmount = previousDomains.filter(d => !requiredDomainSet.has(d));
      
      if (toUnmount.length > 0) {
        await unmountDomains(toUnmount);
      }
      
      currentDomains = new Set(['core', ...requiredDomains]);
      next();
    },
  ],
  outlet,
  onNotFound: (outletEl) => { /* ... */ },
});
router.start();
```

### Domain Resolution Logic (Enforced)

```javascript
/**
 * Get required domains for a route path
 * @param {string} pathname
 * @returns {string[]}
 */
function getDomainsForPath(pathname) {
  // Exact match first
  if (routeDomains[pathname]) return routeDomains[pathname];
  
  // Prefix match for nested routes
  for (const [route, domains] of Object.entries(routeDomains)) {
    if (pathname.startsWith(route + '/') || pathname === route) {
      return domains;
    }
  }
  
  // Default: auth only
  return ['auth'];
}
```

### Lifecycle on Navigation (Enforced)

1. **Before navigation** (via router middleware):
   - Resolve required domains for target path via `getDomainsForPath()`
   - Call `initializeDomains(requiredDomains)` — mounts new domains
   - Call `unmountDomains(toUnmount)` — unmounts departed domains (optional, for memory)
   - Update `currentDomains` tracking set

2. **On sign-out**:
   - `EVENT.USER_SIGNED_OUT` triggers `resetAllDomains(ServiceRegistry)`
   - Calls `reset()` on all initialized domains → clears stores, disconnects sockets, clears caches

### Router Guard Rules (Enforced)

- **Required**: Router middleware **must** call `initializeDomains(requiredDomains)` before navigation
- **Required**: Router middleware **should** call `unmountDomains(toUnmount)` for departed domains (memory optimization)
- **Required**: On `EVENT.USER_SIGNED_OUT`, `resetAllDomains(ServiceRegistry)` **must** be called
- **Forbidden**: Direct `initializeDomain()` calls outside router middleware or bootstrap
- **Required**: `initializeServices(initialDomains)` in `App.js` mount for initial route

---

## Rule 12: Offline Queue Schema & Conflict Resolution

### Offline Queue Mutation Schema (Enforced)

Every mutation enqueued via `OfflineQueue` **must** include the following properties:

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `type` | `string` | ✅ | Domain-prefixed type (e.g., `'chat:sendMessage'`) |
| `payload` | `Object` | ✅ | Mutation payload data |
| `idempotentKey` | `string` | ✅ | Format: `'type:key'` (e.g., `'chat:sendMessage:temp-123'`) |
| `mutationId` | `string` | ✅ | Unique `crypto.randomUUID()` |
| `clientTimestamp` | `number` | ✅ | `Date.now()` for ordering |
| `retryCount` | `number` | ❌ | Auto-managed by `OfflineQueue` |
| `domainName` | `string` | ✅ | Domain prefix (e.g., `'chat'`) |

### Forbidden in Offline Queue Mutations

- ❌ Missing `idempotentKey` — required for deduplication
- ❌ Missing `clientTimestamp` — required for conflict resolution ordering
- ❌ Missing `mutationId` — required for unique identification
- ❌ Non-domain-prefixed `type` — must follow `<domain>:<action>` format

### Conflict Resolution Strategies (Enforced)

The `CONFLICT_STRATEGY` enum defines three explicit resolution paths for handling conflicts between queued mutations and server state during auto-flush:

| Strategy | Behavior | Use Case |
|----------|----------|----------|
| `SERVER_TIMESTAMP` | Server state wins if `serverTimestamp > clientTimestamp` | Default — safe for most mutations |
| `CLIENT_OVERRIDE` | Local mutation always wins | Critical user actions (e.g., payment) |
| `LAST_WRITE` | Latest timestamp wins | Collaborative editing |

**Required**: All repositories implementing outbox pattern **must** use `CONFLICT_STRATEGY.SERVER_TIMESTAMP` as default.

```javascript
// In Repository flush logic
const resolution = resolveConflict(mutation, serverResponse, CONFLICT_STRATEGY.SERVER_TIMESTAMP);
if (resolution.action === 'discard') {
  // Server state wins — discard local mutation
  return;
}
// Apply mutation
```

### Offline Queue Rules (Enforced)

- **Required**: All repositories implementing mutations **must** use `OfflineQueue`
- **Required**: `OfflineQueue` **must** auto-flush on `ConnectivityService.onChange(isOnline => true)`
- **Required**: Mutations **must** be sorted by `clientTimestamp` before flush
- **Required**: Failed mutations **must** be requeued with exponential backoff (`retryCount`)
- **Forbidden**: Direct `fetch`/`network` calls for mutations — must delegate to Repository → OfflineQueue

---

## Enforcement Checklist

- [ ] Domain follows mandatory directory structure (`Rule 1`)
- [ ] Domain facade implements `DomainModule` contract (`Rule 2`, `Rule 4`)
- [ ] All cross-domain communication via EventBus or DI (`Rule 3`)
- [ ] EventBus uses `EVENT.*` constants from `DomainEvents.js` (`Rule 3`)
- [ ] No deep imports from other domains (`Rule 2`, `Rule 3`)
- [ ] L1 store acts as Aggregate Root with `reset()` action (`Rule 6`)
- [ ] Repository encapsulates all cache/persistence (`Rule 7`)
- [ ] Naming follows ubiquitous language conventions (`Rule 5`)
- [ ] Architecture tests pass: `npm run test:arch`
- [ ] Dependency Cruiser passes: `npx depcruise src --config .dependency-cruiser.js`

---

## Related Documentation

| Document | Purpose |
|----------|---------|
| `docs/architecture/domain-architecture.md` | Design philosophy, patterns, scaffolding guide |
| `docs/architecture/layered-architecture.md` | Horizontal layers (L0–L5) |
| `docs/architecture/service-layer-architecture.md` | L2 Service contracts, Pattern B, Offline Outbox |
| `docs/architecture/component-architecture.md` | L3 MVP component contracts |
| `docs/architecture/modules-architecture.md` | Module facade tiers (Tier 1–3) |
| `docs/rules/layered-architecture-rules.md` | Horizontal layer rules |
| `docs/rules/service-layer-architecture-rules.md` | L2 Service rules |
| `docs/rules/component-architecture-rules.md` | L3 Component rules |
| `docs/rules/modules-architecture-rules.md` | Module consumption rules |
| `docs/patterns/data/repositories.md` | Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ) |
| `docs/patterns/ui/router-coordinator-pattern.md` | Router Coordinator pattern for navigation and domain lifecycle |
| `docs/patterns/ui/error-boundaries.md` | Three-tier error boundary implementation |
| `docs/patterns/infrastructure/service-worker-caching.md` | SW caching strategies, background sync, push notifications |
| `docs/patterns/infrastructure/dynamic-import-registry.md` | Route-based code splitting, preloading strategies |
| `docs/patterns/infrastructure/telemetry-logger-facade.md` | LoggerService facade for crash reporting and structured logging |