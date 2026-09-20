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
| **Event dictionary export** (`DOMAIN_EVENTS`, `DOMAIN_EVENT_PAYLOADS`) | Architecture test |

---

### Domain Facade Event Dictionaries (Typed Events)

Each domain facade exports its own frozen event contract, enabling domain-owned payload validation and eliminating central `DomainEvents.js` bottleneck.

```javascript
// src/domains/chat/index.js
export const CHAT_EVENTS = Object.freeze({
  MESSAGE: 'chat:message',
  MESSAGE_SEEN: 'chat:message:seen',
  UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
  TYPING_START: 'chat:typing:start',
  TYPING_STOP: 'chat:typing:stop',
  PRESENCE_CHANGED: 'chat:presence:changed',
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
  [CHAT_EVENTS.MESSAGE_SEEN]: /** @type {{ messageId: string; chatId: string }} */ ({}),
  // ...
});

// Typed helpers scoped to domain
export function emitChat(eventName, payload) { emitTyped(eventName, payload); }
export function onChat(eventName, handler) { return onTyped(eventName, handler); }
```

**Cross-domain consumption:**
```javascript
import { CHAT_EVENTS, onChat } from '@/domains/chat';
onChat(CHAT_EVENTS.MESSAGE, handleMessage);
```

**DomainModule lifecycle includes event dictionary validation (dev mode):**
```javascript
async mount(registry) {
  // ...
  if (process.env.NODE_ENV === 'development') {
    validateEventPayloads(CHAT_EVENTS, CHAT_EVENT_PAYLOADS);
  }
}
```

### Benefits

- **Domain-owned contracts** — each domain controls its event surface
- **No central bottleneck** — eliminates `DomainEvents.js` as single point of contention
- **Tree-shakable** — unused domain events excluded from bundle
- **IDE support** — JSDoc typedefs provide autocomplete per domain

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

### Mechanism C: Router Coordinator (Navigation & Domain Lifecycle)

**Required:** Route transitions managed via Router Coordinator pattern. Route guards handle auth checks and domain lifecycle (`initializeDomains`/`unmountDomains`). Navigation intents dispatched via `RouterService.navigate()` — never `window.location.href`.

> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle.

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
   - **Call `unmountDomains(toUnmount)` — unmounts departed domains BEFORE mounting new ones** (cascading unmount)
   - Call `initializeDomains(requiredDomains)` — mounts new domains
   - Update `currentDomains` tracking set

2. **On sign-out**:
   - `EVENT.USER_SIGNED_OUT` triggers `resetAllDomains(ServiceRegistry)`
   - Calls `reset()` on all initialized domains → clears stores, disconnects sockets, clears caches

### Cascading Unmount with AbortSignal Integration

Router middleware executes top-down `unmount()` across active domain facades with AbortSignal integration for immediate cancellation of in-flight operations.

```javascript
// src/App.js — Router middleware with cascading unmount
router = RouterService.createRouter({
  routes,
  middleware: [
    async (ctx, next) => {
      const requiredDomains = getDomainsForPath(ctx.pathname);
      
      // 1. Unmount departed domains BEFORE mounting new ones
      const previousDomains = Array.from(currentDomains).filter(d => d !== 'core');
      const requiredDomainSet = new Set(requiredDomains);
      const toUnmount = previousDomains.filter(d => !requiredDomainSet.has(d));
      
      if (toUnmount.length > 0) {
        await unmountDomains(toUnmount, ServiceRegistry); // Cascading unmount
      }
      
      // 2. Mount new domains
      await initializeDomains(requiredDomains, ServiceRegistry);
      
      currentDomains = new Set(['core', ...requiredDomains]);
      next();
    },
  ],
  outlet,
  onNotFound: (outletEl) => { /* ... */ },
});

// src/bootstrap.js — Cascading unmount with AbortSignal
export async function unmountDomains(domainNames, registry) {
  for (const domainName of domainNames) {
    const facade = await import(`@/domains/${domainName}`);
    if (facade.default?.unmount) {
      await facade.default.unmount(registry);
    }
    // Abort any in-flight L2 service calls for this domain
    const abortController = registry.get(`${domainName}:abort`);
    abortController?.abort();
  }
}
```

### Implementation Example (Chat Domain) with AbortSignal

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
    
    // 1. Abort domain-specific STOMP subscriptions
    stomp.unsubscribeAll('chat'); // Scoped unsubscribe
    
    // 2. Clear domain timers/intervals
    if (this._typingCleanupInterval) {
      clearInterval(this._typingCleanupInterval);
    }
    
    // 3. Abort in-flight L2 service calls via AbortSignal
    const services = ['chat', 'chatMessaging', 'chatQuery'];
    for (const svcName of services) {
      const svc = registry.get(svcName);
      svc?.abort?.(); // L2 services implement abort()
    }
    
    // 4. Clear ephemeral cache only (preserve persistent)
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

## 6. Data Flow & Synchronization Patterns (Chat Feature Example)

This section illustrates the complete data flow and synchronization patterns using the **Chat** feature as a canonical example. These patterns apply across all domains.

### 6.1 Initial Load: Navigating to Chat Section

When a user navigates to the Chat section (`/chat`), the following sequence occurs:

```mermaid
sequenceDiagram
    participant Router
    participant App
    participant Bootstrap
    participant ChatDomain
    participant ChatRepository
    participant ChatService
    participant NetworkService
    participant ChatStore
    participant EventBus
    participant StompService

    User->>Router: Navigate to /chat
    Router->>App: matchRoute('/chat')
    Router->>App: initializeDomains(['auth', 'chat'])
    App->>Bootstrap: initializeDomains(['auth', 'chat'])
    Bootstrap->>ChatDomain: domainModule.mount(registry)
    ChatDomain->>ChatRepository: .mount() → connect STOMP, subscribe
    Bootstrap->>ChatService: initStompService(getSignedUser)
    StompService->>WebSocketService: connect() → subscribe('/user/queue/chat')
    StompService->>EventBus: on(CONNECTED) → subscribe()
    Bootstrap->>App: initializeServices(['chat'])
    App->>Router: render('/chat')
    Router->>ChatPage: render()
    ChatPage->>ChatContainer: mount()
    ChatContainer->>ChatPanel: mount()
    ChatPanel->>ChatCard: mount()
    ChatCard->>ChatCardPresenter: onInit()
    ChatCardPresenter->>ChatService: getChats(userId)
    ChatService->>ChatRepository: getChats(userId)
    ChatRepository->>NetworkService: fetchChatByUserId(userId)
    NetworkService-->>ChatRepository: { chats }
    ChatRepository->>ChatRepository.setChats(data)
    ChatRepository-->>ChatService: { success, data: chats }
    ChatService-->>ChatCardPresenter: { success, data: chats }
    ChatCardPresenter->>ChatCardPresenter.setState({ chats })
    ChatCardPresenter->>ChatCardView: setChats(chats)
    ChatCardView->>DOM: render chat list
```

#### Detailed Flow:

1. **Route Resolution & Domain Initialization**
   - User navigates to `/chat`
   - Router middleware `getDomainsForPath('/chat')` → `['auth', 'chat']`
   - Router middleware calls `initializeDomains(['auth', 'chat'])`
   - `lazy-bootstrap.js`:
     - `initializeDomain('chat')` → dynamic import `@/domains/chat`
     - `chatDomainModule.init(registry)` → `registerChatServices(registry)`
     - `chatDomainModule.mount(registry)`:
       - Gets `stomp` and `connectivity` from registry
       - `stomp.connect()` → WebSocket connection
       - Subscribes to `/user/queue/chat` and `/topic/chat/presence`
       - Starts typing cleanup interval (30s)
       - `chatRepository.hydrateFromPersistence()` (if implemented)

2. **Chat List Loading**
```
ChatCardPresenter.onInit(props)
  → this.services.chat.getChats(userId)
    → ChatService.getChats(userId)
      → ChatRepository.getChats(userId)
        → fetchChatByUserId(userId)  // NetworkService.get('/chats')
        → chatRepository.setChats(data)  // setQueryData(['chats'], data)
        → return { success: true, data: chats }
      → return { success: true, data: chats }
    → this.setState({ chats: data })
    → onStateChange → view.setChats(chats)
```

3. **Opening a Specific Chat**
```
User clicks chat card
  → ChatCardPresenter.onOpenChat(chatId)
    → this.services.navigatePath?.(`/chat/${chatId}`)
      → Router.navigate(`/chat/${chatId}`)
        → Router middleware: getDomainsForPath('/chat/123') → ['auth', 'chat']
        → Already initialized, no new domain init
        → Router renders ChatPage with params { chatId: '123' }
        → ChatPage → ChatContainer → ChatPanel → ChatPanelPresenter.onInit({ chatId })
        → ChatPanelPresenter.onInit({ chatId })
          → this.services.chat.getMessagesByChatId(chatId)
            → ChatService.getMessagesByChatId(chatId, 0)
              → ChatRepository.getMessagesByChatId(chatId, 0)
                → fetchMessages(chatId, pageParams)
                → chatRepository.setMessages(chatId, data)
                → return { success: true, data: messages }
              → this.setState({ messages, activeChatId: chatId })
              → onStateChange → view.setMessages(messages)
```

---

### 6.2 Receiving a Message

When a message is received via WebSocket, the following flow occurs:

```mermaid
sequenceDiagram
    participant Backend
    participant WebSocketService
    participant StompService
    participant EventBus
    participant ChatRepository
    participant ChatStore
    participant ChatPresenter
    participant ChatView

    Backend->>WebSocketService: STOMP frame to /user/queue/chat
    WebSocketService->>StompService: onMessage(frame)
    StompService->>StompService: parsePayload(frame.body)
    StompService->>EventBus: emit(EVENT.CHAT_MESSAGE, parsedMessage)
    EventBus->>ChatRepository: on(EVENT.CHAT_MESSAGE, handler)
    ChatRepository->>ChatRepository: insertMessage(messageBody)
    ChatRepository->>ChatRepository.setMessages(chatId, data)
    ChatRepository->>ChatStore: setMessages(chatId, data) via cache
    ChatStore->>ChatStore: setState({ messages: updated })
    ChatStore-->>ChatPresenter: subscribers notified
    ChatPresenter->>ChatPresenter: deriveFromStore('messages', ...)
    ChatPresenter->>ChatPresenter: setState({ messages })
    ChatPresenter->>ChatView: view.updateMessages(messages)
```

#### Detailed Flow:

**1. WebSocket Message Reception**
```
WebSocketService.onMessage(frame)
  → StompService.onMessage(frame)
    → parsePayload(frame.body) → { parsed: message, results }
    → if results.chatMessageEvent?.success:
         emit(EVENT.CHAT_MESSAGE, parsed)
      else if results.chatEvent?.success:
         // handle other chat events (DELETE_MESSAGE, SEEN_MESSAGE, etc.)
```

**2. EventBus Emission**
```javascript
// StompService.js - NO direct repository call
emit(EVENT.CHAT_MESSAGE, parsedMessage)
// EVENT.CHAT_MESSAGE = 'chat:message'
```

**3. ChatDomainModule.mount() registers EventBus listener**
```javascript
// src/domains/chat/index.js
async mount(registry) {
  // ...
  this._unsubscribers = [
    on(EVENT.chat.MESSAGE_RECEIVED, ({ detail }) => {
      if (detail?.message) chatRepository.insertMessage(detail.message);
    }),
    on(EVENT.chat.MESSAGE_DELETED, ({ detail }) => {
      if (detail?.chatId && detail?.messageId) chatRepository.deleteMessage(detail.chatId, detail.messageId);
    }),
    on(EVENT.chat.MESSAGE_SEEN, ({ detail }) => {
      if (detail?.chatId && detail?.messageId) chatRepository.setMessageSeen(detail.chatId, detail.messageId);
    }),
    // ...
  ];
}
```

**4. Repository Updates Cache & Store**
```javascript
// ChatRepository.insertMessage(messageBody)
insertMessage(messageBody) {
  const chatId = messageBody.chatId;
  const queryKey = this.#keys.messages(chatId);
  const data = getQueryData(queryKey);
  
  if (data !== undefined) {
    const lastPageNumber = data.pages[0]?.page?.number;
    const predicate = (page) => page.page.number === lastPageNumber;
    setQueryData(queryKey, DataUtils.pushToPageContent(data, messageBody, predicate));
  } else {
    setQueryData(queryKey, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [messageBody]));
  }
}
```

**5. Store Notification & Presenter Reaction**
```
Cache.setQueryData(['chats', chatId, 'messages'], newData)
  → Cache subscribers notified
  → ChatStore subscribers notified (via subscribe)
  → useChatStore subscribers notified
    → ChatPresenter.deriveFromStore('messages', () => useChatStore.getState().messages[chatId])
    → Presenter.setState({ messages: newMessages })
    → Presenter.onStateChange() → view.setMessages(newMessages)
```

**Layer Boundary Compliance:** StompService (Tier 2 infrastructure) emits pure domain events via EventBus. ChatDomainModule (domain composition root) wires EventBus listeners to ChatRepository (Tier 1 domain). This eliminates the direct StompService → ChatRepository call that violated layer hierarchy.

---

### 6.3 Sending a Message

```mermaid
sequenceDiagram
    participant User
    participant ChatPresenter
    participant ChatMessagingService
    participant ChatRepository
    participant OfflineQueue
    participant NetworkService
    participant ChatStore
    participant StompService

    User->>ChatView: Type message + press Send
    ChatView->>ChatPresenter: onSendMessage(content)
    ChatPresenter->>ChatMessagingService: sendMessage({chatId, content})
    ChatMessagingService->>ChatMessagingService: findOrCreateChat(recipientId, text)
    ChatMessagingService->>ChatRepository: sendMessage({chatId, content, tempId})
    ChatRepository->>ChatRepository: isOnline?
    alt Offline
        ChatRepository->>OfflineQueue: enqueue(mutation)
        ChatRepository->>ChatRepository: insertMessage(optimisticMessage)
        ChatRepository-->>ChatMessagingService: {success: true, data: {status: 'pending'}}
    else Online
        ChatRepository->>NetworkService: POST /chat/messages
        NetworkService-->>ChatRepository: {success, data}
        ChatRepository->>ChatRepository: insertMessage(serverResponse)
        ChatRepository-->>ChatMessagingService: {success: true, data}
    end
    ChatMessagingService-->>ChatPresenter: {success, data}
    ChatPresenter->>ChatStore: setState({messages: updated})
    ChatPresenter->>ChatView: view.updateMessages(messages)
```

---

### 6.3 Editing/Deleting a Message

### Edit Message Flow

```javascript
// Repository - synchronous cache update (optimistic)
updateMessageText(chatId, messageId, newText) {
  const queryKey = this.#keys.messages(chatId);
  const data = getQueryData(queryKey);
  if (data) {
    setQueryData(
      queryKey,
      DataUtils.transformInfinitePages(
        data,
        messageId,
        DataUtils.isPageIncludesEntity,
        (page) => page.content.map(msg => 
          msg.id === messageId ? { ...msg, text: newText, edited: true } : msg
        )
      )
    );
  }
}

// Async version with offline support
async editMessageAsync(chatId, messageId, newText) {
  const isOnline = this.#connectivity.isOnline();
  const mutation = {
    type: 'chat:editMessage',
    payload: { chatId, messageId, text: newText },
    idempotentKey: `chat:editMessage:${messageId}`,
    clientTimestamp: Date.now(),
    mutationId: crypto.randomUUID(),
  };

  if (!isOnline) {
    await this.#outbox.enqueue(mutation);
    this.updateMessageText(chatId, messageId, newText); // optimistic
    return { success: true, data: { status: 'pending' } };
  }
  // ... online path with network call
}
```

### Delete Message Flow

```mermaid
sequenceDiagram
    participant User
    participant ChatPresenter
    participant ChatRepository
    participant NetworkService
    participant OfflineQueue
    participant ChatStore

    User->>ChatView: Click delete on message
    ChatView->>ChatPresenter: onDeleteMessage(messageId)
    ChatPresenter->>ChatRepository: deleteMessageAsync(chatId, messageId)
    ChatRepository->>ChatRepository: deleteMessage(chatId, messageId)  // optimistic
    ChatRepository->>ChatRepository: setQueryData (remove from cache)
    ChatRepository-->>ChatService: { success: true }
    ChatService-->>ChatPresenter: { success: true }
    ChatPresenter->>ChatPresenter: setState({ messages: filtered })
    ChatPresenter->>ChatView: view.updateMessages(filtered)
    ChatView->>DOM: Remove message element
    
    alt Online
        ChatRepository->>NetworkService: DELETE /chat/messages/:id
        NetworkService-->>ChatRepository: success
    else Offline
        ChatRepository->>OfflineQueue: enqueue(deleteMessage mutation)
        OfflineQueue->>IndexedDB: put mutation
        OfflineQueue-->>ChatRepository: { success: true, data: { status: 'pending' } }
        alt Reconnect
            OfflineQueue->>OfflineQueue: flush()
            OfflineQueue->>NetworkService: DELETE /chat/messages/:id
        end
    end
```

---

### 6.4 Conflict Resolution & Offline Queue Details

#### Mutation Structure
```javascript
{
  type: 'chat:sendMessage',           // domain:action
  payload: { chatId, content, tempId },
  idempotentKey: 'chat:sendMessage:temp-123',  // deduplication key
  clientTimestamp: Date.now(),         // for conflict resolution
  mutationId: crypto.randomUUID(),     // unique ID
  domainName: 'chat',
  createdAt: Date.now(),
  retryCount: 0
}
```

#### Deduplication Logic
```javascript
async deduplicate(idempotentKey, dedupWindowMs = 5000) {
  const mutations = await db.getAllFromIndex(storeName, 'idempotentKey', idempotentKey);
  if (mutations.length <= 1) return;
  
  const cutoff = Date.now() - dedupWindowMs;
  const recent = mutations.filter(m => m.createdAt > cutoff);
  if (recent.length <= 1) return;
  
  // Keep only the most recent
  recent.sort((a, b) => b.createdAt - a.createdAt);
  for (let i = 1; i < recent.length; i++) {
    await db.delete(storeName, recent[i].id);
  }
}
```

#### Conflict Resolution Strategies
```javascript
// In Repository flushOutbox()
async _executeMutation(mutation) {
  switch (mutation.type) {
    case 'chat:sendMessage':
      await this._sendChatMessage(mutation.payload);
      break;
    // ...
  }
}

// Conflict resolution in #executeMutation():
if (mutation.type === 'chat:sendMessage') {
  const serverMessage = response.data;
  const strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP; // default
  
  if (strategy === CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
    if (serverMessage.timestamp > mutation.payload.clientTimestamp) {
      // Server version wins — discard local mutation
      EventBus.emit(EVENT.CHAT_MESSAGE, serverMessage);
      return; // Mutation discarded
    }
  }
  // Local mutation wins — confirm in store
  EventBus.emit(`${mutation.type}:confirmed`, { idempotentKey: mutation.idempotentKey });
}
```

#### Conflict Resolution Strategies
| Strategy | Behavior | Use Case |
|----------|----------|----------|
| `SERVER_TIMESTAMP` | Server wins if `serverTimestamp > clientTimestamp` | Default — safe for most mutations |
| `CLIENT_OVERRIDE` | Client always wins | Critical user actions (e.g., payment) |
| `LAST_WRITE` | Latest timestamp wins | Collaborative editing |

---

### 6.5 Cross-Domain Synchronization

When a message is received, multiple domains may need to react:

| Source Domain | Event | Consumer Domain | Handler |
|---------------|-------|-----------------|---------|
| `auth` | `USER_SIGNED_OUT` | `chat`, `feed`, `notification` | `resetAllDomains()`, clear stores |
| `chat` | `CHAT_MESSAGE` | `notification` | Update badge count |
| `feed` | `POST_CREATED` | `notification` | Create notification |
| `chat` | `MESSAGE_SEEN` | `notification` | Mark notification read |
| `profile` | `AVATAR_CHANGED` | `chat`, `feed` | Update avatar in caches |

The EventBus enables **loose cross-domain coupling** without direct imports.
---

## 7. Adding a New Domain (Step-by-Step)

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
| Pattern B Repository | `docs/patterns/data/repositories.md` |
| Error Boundaries | `docs/patterns/ui/error-boundaries.md` |
| Router Coordinator | `docs/patterns/ui/router-coordinator-pattern.md` |
| Service Worker Caching | `docs/patterns/infrastructure/service-worker-caching.md` |
| Dynamic Import Registry | `docs/patterns/infrastructure/dynamic-import-registry.md` |
| Telemetry Logger Facade | `docs/patterns/infrastructure/telemetry-logger-facade.md` |
| Enforceable DDD Rules | `docs/rules/domain-architecture-rules.md` |