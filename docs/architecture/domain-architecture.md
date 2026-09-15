# Domain-Driven Design Architecture (Vertical Slices)

This document defines the **Domain-Driven Design** (DDD) vertical architecture for the QuietSpace frontend. It complements the horizontal layering defined in `layered-architecture.md` by specifying how bounded contexts (domains) are structured, bounded, and composed.

> **Relationship to Other Docs:**
> - Horizontal layers (L0–L5): See [`layered-architecture.md`](./layered-architecture.md)
> - L2 Service contracts: See [`service-layer-architecture.md`](./service-layer-architecture.md)
> - L3 Component contracts: See [`component-architecture.md`](./component-architecture.md)
> - Module facades (Tier 1–3): See [`modules-architecture.md`](./modules-architecture.md)

---

## 1. Bounded Contexts as Vertical Slices

Each domain represents a **Bounded Context** — a self-contained feature area with its own ubiquitous language, state, services, and UI components. Domains are physically isolated in the filesystem to enforce architectural boundaries.

### Directory Structure (Enforced)

```
src/domains/
├── auth/                    # Authentication & Authorization
│   ├── stores/              # L1: Zustand stores (useAuthStore)
│   ├── services/            # L2: Domain services (AuthService, LoginFormService)
│   ├── repository/          # L2: Pattern B Repositories (AuthRepository)
│   ├── components/          # L3: MVP components (LoginForm, SignupForm)
│   │   ├── LoginForm/
│   │   │   ├── LoginFormView.js
│   │   │   ├── LoginFormPresenter.js
│   │   │   ├── LoginFormFactory.js
│   │   │   └── index.js
│   └── index.js             # DOMAIN FACADE (public API)
├── chat/                    # Real-time Messaging
│   ├── stores/
│   ├── services/
│   ├── repository/
│   ├── components/
│   └── index.js
├── feed/                    # Social Feed / Posts
│   ├── stores/
│   ├── services/
│   ├── repository/
│   ├── components/
│   └── index.js
├── notification/            # Notifications & Badges
├── profile/                 # User Profiles & Settings
├── search/                  # Search & Discovery
└── index.js                 # Optional: root domain registry
```

### Mandatory Subdirectories

| Subdirectory | Layer | Purpose |
|-------------|-------|---------|
| `stores/` | L1 | Co-located domain state (Zustand stores using `createStore` primitives) |
| `services/` | L2 | Domain Feature Services, Form Orchestration Services |
| `repository/` | L2 | Pattern B Repositories (cache/persistence encapsulation) |
| `components/` | L3 | MVP triads (View + Presenter + Factory) |
| `index.js` | — | **Domain Facade** — single public export point |

> **Forbidden**: Creating arbitrary subdirectories (e.g., `utils/`, `hooks/`, `helpers/`) inside a domain. Cross-cutting utilities live in `src/modules/utils/*` (Tier 1). Shared infrastructure lives in `src/modules/*` (Tier 2/3).

---

## 2. Domain Facade Contract (`domains/{domain}/index.js`)

Every domain **must** expose a single barrel file (`index.js`) as its public API. This is the **only** entry point for external consumers (other domains, `bootstrap.js`, pages, Router).

### Required Exports

```javascript
// src/domains/chat/index.js

// 1. Domain Module Lifecycle (for lazy bootstrapping)
/** @type {DomainModule} */
export const chatDomainModule = {
  init(registry) { registerChatServices(registry); },
  async mount(registry) { /* connect sockets, start timers */ },
  async unmount(registry) { /* disconnect sockets, clear caches */ },
  async reset(registry) { /* full cleanup for sign-out */ },
};
export default chatDomainModule; // Default export for dynamic import()

// 2. Named exports for direct consumption
export { chatService } from './services/ChatService.js';
export { chatMessagingService } from './services/ChatMessagingService.js';
export { chatQueryService } from './services/ChatQueryService.js';
export { useChatStore } from './stores/chatStore.js';

// 3. Registration function (for bootstrap.js)
export function registerChatServices(registry) {
  registry.register('chat', chatService);
  registry.register('chatMessaging', chatMessagingService);
  registry.register('chatQuery', chatQueryService);
}

// 4. Internal exports (repository, components) are NOT re-exported here
//    They are consumed internally or via DI only
```

### Facade Rules

| Rule | Enforcement |
|------|-------------|
| Single `index.js` per domain | File system convention |
| Default export = `DomainModule` | Architecture test |
| Named exports = public API only | Code review / ESLint |
| Internal structure hidden | `.dependency-cruiser.js` blocks deep imports |
| Registration function named `register<Domain>Services` | Convention + bootstrap wiring |

### Consumption Rules

```javascript
// ✅ ALLOWED: Import from domain facade
import { chatService, useChatStore } from '@/domains/chat';
import { registerChatServices } from '@/domains/chat';

// ✅ ALLOWED: Dynamic import for lazy loading
const { default: chatDomainModule } = await import('@/domains/chat');

// ❌ FORBIDDEN: Deep imports (blocked by depcruise)
import { chatService } from '@/domains/chat/services/ChatService.js';
import { useChatStore } from '@/domains/chat/stores/chatStore.js';
import { ChatRepository } from '@/domains/chat/repository/ChatRepository.js';
```

---

## 3. Cross-Domain Communication

Since **static cross-domain imports are forbidden** (enforced by `.dependency-cruiser.js:31` back-reference rule), domains communicate exclusively through two mechanisms:

### A. L0 EventBus (Decoupled, Reactive)

Domains emit and subscribe to **domain events** defined in the centralized **Domain Event Catalog** (`src/core/events/DomainEvents.js`).

```javascript
// Producer: Auth domain emits on sign-out
import { EVENT, emitTyped } from '@/core/events/DomainEvents.js';
emitTyped(EVENT.USER_SIGNED_OUT, { userId: '123', timestamp: Date.now() });

// Consumer: Chat domain listens for sign-out
import { EVENT, onTyped } from '@/core/events/DomainEvents.js';
onTyped(EVENT.USER_SIGNED_OUT, ({ userId }) => {
  chatService.handleUserSignedOut(userId);
});
```

**Rules:**
- All event names are constants from `EVENT.*` — **no raw strings**
- Payload shapes defined via JSDoc `@typedef` in `DomainEvents.js`
- Use `emitTyped()` / `onTyped()` helpers for type safety
- EventBus limited to transient, app-wide signals (see `layered-architecture.md`)

### B. Service Registry / Dependency Injection (Explicit Dependencies)

A domain may **explicitly depend** on another domain's public service by requesting it from the `ServiceRegistry`. This creates a **declared dependency** visible in `bootstrap.js` wiring.

```javascript
// bootstrap.js — explicit cross-domain wiring
import { registerChatServices } from '@/domains/chat';
import { registerAuthServices } from '@/domains/auth';

// 1. Register both domains
registerAuthServices(ServiceRegistry);
registerChatServices(ServiceRegistry);

// 2. Wire cross-domain dependency (Chat needs Auth's userService)
const authService = ServiceRegistry.get('auth');
const chatService = ServiceRegistry.get('chat');
chatService.setAuthService(authService); // Constructor/setter injection
```

**Rules:**
- Cross-domain service dependencies are **wired in `bootstrap.js` only**
- Domains declare dependencies via constructor/setter injection (L2–L2 injection)
- **Never** `import` another domain's service directly
- Dependency graph must remain acyclic (enforced by architecture tests)

---

## 4. Domain Lifecycle Management (`DomainModule`)

To support **lazy-loaded domain bootstrapping** (PWA performance) and deterministic cleanup (sign-out, route transitions), every domain implements the `DomainModule` contract.

### Contract Interface

```javascript
/**
 * @typedef {Object} DomainModule
 * @property {function(ServiceRegistry): void} init
 *   Register all domain services in ServiceRegistry.
 *   Called once at app initialization (or on-demand for lazy domains).
 * @property {function(ServiceRegistry): Promise<void>} mount
 *   Connect sockets, start timers, hydrate caches from persistence.
 *   Called by Router when entering a route requiring this domain.
 * @property {function(ServiceRegistry): Promise<void>} unmount
 *   Disconnect sockets, stop timers, clear ephemeral caches.
 *   Called by Router when leaving a route (optional, for memory).
 * @property {function(ServiceRegistry): Promise<void>} reset
 *   Full cleanup for sign-out: unmount + clear all domain stores.
 *   Called on `EVENT.USER_SIGNED_OUT`.
 */
```

### Lifecycle Flow

```
App Start                          Route Enter                    Route Leave                   Sign Out
─────────────────────────────────────────────────────────────────────────────────────────────────────
bootstrap.js                       Router                         Router                        Auth
   │                                 │                               │                            │
   ▼                                 ▼                               ▼                            ▼
┌─────────────┐                ┌─────────────┐                ┌─────────────┐              ┌─────────────┐
│ initialize  │                │ domainModule│                │ domainModule│              │ resetAll    │
│ CoreServices│                │ .mount()    │                │ .unmount()  │              │ Domains()   │
└─────────────┘                └─────────────┘                └─────────────┘              └─────────────┘
   │                                 │                               │                            │
   ▼                                 ▼                               ▼                            ▼
┌─────────────┐                ┌─────────────┐                ┌─────────────┐              ┌─────────────┐
│ initialize  │                │  Connect    │                │  Disconnect │              │  Unmount    │
│ Domain()    │                │  STOMP,     │                │  STOMP,     │              │  + Clear    │
│ (lazy)      │                │  timers,    │                │  timers,    │              │  Stores     │
│             │                │  hydrate    │                │  clear      │              │             │
└─────────────┘                └─────────────┘                └─────────────┘              └─────────────┘
```

### 4a. Router Guard for Domain Lifecycle (Lazy Loading)

The Router uses a **middleware** to manage domain lifecycles on route transitions. This enables **route-driven lazy loading** — domains initialize only when their routes are accessed, optimizing PWA first-contentful-paint (FCP).

### Route-to-Domain Mapping

Routes declare their required domains via a mapping object. This mapping is used by the router middleware to determine which domains to initialize/unmount on navigation.

```javascript
// src/App.js — Route-to-Domain mapping
const routeDomains = {
  '/': ['auth', 'feed'],
  '/feed': ['auth', 'feed'],
  '/search': ['auth', 'feed', 'search'],
  '/chat': ['auth', 'chat'],
  '/profile': ['auth', 'profile'],
  '/notification': ['auth', 'notification', 'chat'], // chat for unread counts
  '/settings': ['auth', 'settings'],
  '/signin': ['auth'],
  '/signout': ['auth'],
};
```

### Router Middleware for Domain Lifecycle

The router's `middleware` array is used to implement async domain initialization before navigation and optional cleanup on route leave.

```javascript
// src/App.js — Router with domain lifecycle middleware
const { RouterService } = await import('./modules/router/index.js');
let currentDomains = new Set(['core']);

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

### Domain Resolution Logic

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

### Lifecycle on Navigation

1. **Before navigation** (`onBeforeNavigate` / middleware):
   - Resolve required domains for target path
   - Call `initializeDomains(requiredDomains)` — mounts new domains
   - Call `unmountDomains(toUnmount)` — unmounts departed domains (optional, for memory)
   - Update `currentDomains` tracking set

2. **On sign-out**:
   - `EVENT.USER_SIGNED_OUT` triggers `resetAllDomains(ServiceRegistry)`
   - Calls `reset()` on all initialized domains → clears stores, disconnects sockets, clears caches

### Implementation Example (Chat Domain)

```javascript
// src/domains/chat/index.js
import { registerChatServices } from './services/index.js';
import { chatRepository } from './repository/ChatRepository.js';
import { useChatStore } from './stores/chatStore.js';

/** @type {DomainModule} */
export const chatDomainModule = {
  init(registry) {
    registerChatServices(registry); // Register services only — NO side effects
  },

  async mount(registry) {
    const stomp = registry.get('stomp');
    const connectivity = registry.get('connectivity');
    
    if (connectivity.isOnline()) {
      await stomp.connect();
    }
    
    // Subscribe to chat-specific destinations
    stomp.subscribe('/user/queue/chat', handleChatEvent);
    stomp.subscribe('/topic/chat/presence', handlePresenceEvent);
    
    // Start domain timers
    this._typingCleanupInterval = setInterval(cleanupStaleTyping, 30000);
    
    // Hydrate from persistence (offline queue, draft messages)
    await chatRepository.hydrateFromPersistence();
  },

  async unmount(registry) {
    const stomp = registry.get('stomp');
    
    stomp.unsubscribe('/user/queue/chat');
    stomp.unsubscribe('/topic/chat/presence');
    
    if (this._typingCleanupInterval) {
      clearInterval(this._typingCleanupInterval);
    }
    
    await chatRepository.clearEphemeralCache();
  },

  async reset(registry) {
    await this.unmount(registry);
    useChatStore.getState().reset(); // Clear messages, activeChat, unreadCounts
  },
};

export default chatDomainModule;
```

### Bootstrap Integration

```javascript
// src/bootstrap.js
const domainRegistrations = new Map([
  ['auth', () => import('@/domains/auth').then(m => m.registerAuthServices)],
  ['chat', () => import('@/domains/chat').then(m => m.registerChatServices)],
  // ...
]);

let initializedDomains = new Set(['core']);

export async function initializeDomain(domainName, registry) {
  if (initializedDomains.has(domainName)) return;
  const loader = domainRegistrations.get(domainName);
  if (!loader) throw new Error(`Unknown domain: ${domainName}`);
  
  const registerFn = await loader();
  registerFn(registry);
  initializedDomains.add(domainName);
  
  // Mount if facade provides DomainModule
  const facade = await import(`@/domains/${domainName}`);
  if (facade.default?.mount) {
    await facade.default.mount(registry);
  }
}

export async function unmountDomain(domainName, registry) {
  const facade = await import(`@/domains/${domainName}`);
  if (facade.default?.unmount) {
    await facade.default.unmount(registry);
  }
  initializedDomains.delete(domainName);
}

export async function resetAllDomains(registry) {
  for (const domain of initializedDomains) {
    if (domain !== 'core') await unmountDomain(domain, registry);
  }
}
```

---

## 5. Ubiquitous Language & Aggregates

Each domain owns its **Ubiquitous Language** — the terminology used consistently across code, tests, and documentation within that bounded context.

### Naming Conventions

| Artifact | Convention | Example (Chat Domain) |
|----------|------------|----------------------|
| Domain name | kebab-case, singular | `chat` |
| Store | `use<Domain>Store` | `useChatStore` |
| Service | `<Domain>Service` | `ChatService` |
| Form Service | `<Action>FormService` | `CreateChatFormService` |
| Repository | `<Domain>Repository` | `ChatRepository` |
| Event | `EVENT.<DOMAIN>_<ACTION>` | `EVENT.CHAT_MESSAGE` |
| STOMP Destination | `/topic/<domain>/...`, `/user/queue/<domain>/...` | `/user/queue/chat` |
| Cache Keys | `['<domain>', ...]` | `['chat', chatId, 'messages']` |

### L1 Stores as Aggregate Roots

The domain store (`useChatStore`, `useFeedStore`, etc.) acts as the **Aggregate Root** for its bounded context:

- **Encapsulates invariants**: Business rules enforced in store actions
- **Single source of truth**: All domain state reads go through store selectors
- **Controls mutations**: Services delegate persistence to Repositories; stores expose actions

```javascript
// src/domains/chat/stores/chatStore.js
export const useChatStore = createStore(
  (set, get) => ({
    // State
    activeChatId: null,
    messages: {},
    unreadCounts: {},
    draftMessages: {},
    
    // Actions (Aggregate Root operations)
    setActiveChat: (chatId) => set({ activeChatId: chatId }),
    addMessage: (chatId, message) => set(state => ({
      messages: { ...state.messages, [chatId]: [...(state.messages[chatId]||[]), message] }
    })),
    markAsRead: (chatId) => set(state => ({
      unreadCounts: { ...state.unreadCounts, [chatId]: 0 }
    })),
    setDraft: (chatId, draft) => set(state => ({
      draftMessages: { ...state.draftMessages, [chatId]: draft }
    })),
    
    // Reset (called by DomainModule.reset)
    reset: () => set({ activeChatId: null, messages: {}, unreadCounts: {}, draftMessages: {} }),
  }),
  { name: 'chat' }
);
```

### Domain Services as Use Case Orchestrators

Services orchestrate **use cases** (application-specific business rules) by coordinating Repositories, Stores, and Infrastructure modules.

```javascript
// src/domains/chat/services/ChatMessagingService.js
export class ChatMessagingService {
  constructor(
    repo = chatRepository,
    authService = null, // Injected via bootstrap
    stompService = null // Injected via bootstrap
  ) {
    this.#repo = repo;
    this.#auth = authService;
    this.#stomp = stompService;
  }

  async sendMessage({ chatId, content, tempId }) {
    // 1. Authorization (cross-domain via injected service)
    const user = this.#auth.getCurrentUser();
    if (!user) return { success: false, code: 'UNAUTHORIZED' };
    
    // 2. Delegate to Repository (handles offline queuing)
    return this.#repo.sendMessage({ chatId, content, tempId, clientTimestamp: Date.now() });
  }
}
```

---

## 6. Domain Scaffolding Checklist

When creating a new domain, verify all items:

```
Domain: ________________ (e.g., "payment", "ecommerce", "moderation")

Structure:
☐ src/domains/<domain>/stores/use<Domain>Store.js
☐ src/domains/<domain>/services/<Domain>Service.js
☐ src/domains/<domain>/services/<Action>FormService.js (as needed)
☐ src/domains/<domain>/repository/<Domain>Repository.js
☐ src/domains/<domain>/components/<ComponentName>/ (MVP triads)
☐ src/domains/<domain>/index.js (Domain Facade)

Facade Contract:
☐ Default export: DomainModule { init, mount, unmount, reset }
☐ Named exports: public services, store hooks, register<Domain>Services()
☐ NO re-export of repositories, components, internal utilities

Cross-Domain:
☐ Events defined in src/core/events/DomainEvents.js
☐ EventBus communication via EVENT.* constants
☐ Service dependencies wired in bootstrap.js (constructor/setter injection)
☐ Zero static imports from other domains

Lifecycle:
☐ init() registers services only (no side effects)
☐ mount() connects sockets, starts timers, hydrates caches
☐ unmount() disconnects sockets, stops timers, clears ephemeral cache
☐ reset() calls unmount() + clears store state

Testing:
☐ DomainModule lifecycle unit tested with mocked ServiceRegistry
☐ Repository outbox pattern tested (offline → online flush)
☐ Service mock factories exported (createMock<Domain>Service)
```

---

## 7. Domain vs. Feature: Decision Heuristics

When evaluating whether to scaffold a new domain (e.g., `src/domains/moderation/`) or add a feature to an existing domain (e.g., `src/domains/feed/services/ModerationService.js`), apply these three boundary tests:

### 1. Aggregate Root Boundary (State Ownership)

| Independent Domain | Feature Within Existing Domain |
|--------------------|--------------------------------|
| Data requires its own **distinct lifecycle**, **caching strategy**, and **primary store** (e.g., `usePaymentStore`, `useEcommerceOrderStore`) | Data is **inextricably linked** to an existing Aggregate Root (e.g., "Post Likes," "Comments" cannot exist without a "Post") |
| Deleting the parent domain should **not** cascade-delete this data | Data lifecycle is **coupled** to parent aggregate (deleting Post → deletes its Comments/Likes) |
| Store exposes its own `reset()` action independent of other domains | State managed within parent domain's store (`useFeedStore` owns `posts`, `comments`, `reactions`) |

**Test Question:** *Can this data exist independently if the parent domain is unmounted?*

### 2. Lifecycle Boundary (Lazy Loading)

| Independent Domain | Feature Within Existing Domain |
|--------------------|--------------------------------|
| Logic, WebSockets, and components are **only needed on specific, isolated routes** (e.g., `/payments`, `/moderation`) | Logic **must be actively running** whenever the parent domain is mounted (e.g., "Read Receipts," "Typing Indicators" in `chat`) |
| User may never visit the route → domain `mount()` should never execute | Feature is **always active** when parent domain is active |
| `DomainModule.mount()` / `unmount()` have meaningful, isolated side effects | No separate `mount()`/`unmount()` needed — initialized with parent |

**Test Question:** *Does this feature need to be running when the user is on a completely different part of the app?*

### 3. Ubiquitous Language Boundary

| Independent Domain | Feature Within Existing Domain |
|--------------------|--------------------------------|
| **Terminology diverges** — same term means different things in different contexts | Terminology is **universally shared** and unambiguous within the context |
| Example: "User" in `auth` = credentials/session/tokens; "User" in `feed` = avatar/display-name/followers | Example: "Post," "Comment," "Like" all share the same meaning within `feed` |
| Requires separate **Glossary/README** to define context-specific terms | No glossary needed — terms are self-evident within the domain |

**Test Question:** *Would a new developer be confused by the meaning of key terms if they only read this domain's code?*

### Decision Matrix

| Criteria | Score: New Domain | Score: Feature |
|----------|-------------------|----------------|
| Separate Aggregate Root? | ✅ Yes | ❌ No |
| Independent Lazy-Load Lifecycle? | ✅ Yes | ❌ No |
| Divergent Ubiquitous Language? | ✅ Yes | ❌ No |
| **2+ Yes → New Domain** | | |
| **2+ No → Feature** | | |

> **Note:** If the decision is ambiguous, **start as a feature** within the existing domain. It is easier to extract a domain later (via `src/domains/new-domain/`) than to merge prematurely split domains. The `DomainModule` contract and facade pattern make extraction straightforward.

---

## 8. Adding a New Domain (Step-by-Step)

1. **Create directory structure** per §1
2. **Define ubiquitous language** — document key terms in domain README
3. **Implement L1 Store** using `createStore` primitives (Tier 1 purity)
4. **Implement Pattern B Repository** — encapsulate cache/persistence
5. **Implement Domain Services** — orchestrate use cases, inject dependencies
6. **Implement L3 MVP Components** — consume services via DI
7. **Create Domain Facade** (`index.js`) with `DomainModule` + public API
8. **Register in `bootstrap.js`** — add to `domainRegistrations` map
9. **Add route in `App.js`** — specify required domains
10. **Run architecture tests** — `npm run test:arch` (depcruise, lint, unit)

---

## 9. Related Documentation

| Concern | Document |
|---------|----------|
| Horizontal Layers (L0–L5) | `docs/architecture/layered-architecture.md` |
| L2 Service Contracts | `docs/architecture/service-layer-architecture.md` |
| L3 MVP Component Contracts | `docs/architecture/component-architecture.md` |
| Module Facades (Tier 1–3) | `docs/architecture/modules-architecture.md` |
| Event Catalog | `docs/architecture/layered-architecture.md#domain-event-catalog` |
| Lazy Bootstrapping | `docs/architecture/layered-architecture.md#lazy-domain-bootstrapping` |
| Pattern B Repository | `docs/architecture/service-layer-architecture.md#pattern-b-offline-outbox` |
| Enforceable DDD Rules | `docs/rules/domain-architecture-rules.md` |