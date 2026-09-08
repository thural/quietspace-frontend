# Service Layer Architecture (L2)

The Service Layer operates as the domain logic engine of the architecture, sitting between low-level state/modules and upper-level UI components. It transforms raw infrastructure primitives into domain workflows while remaining completely isolated from the DOM.

> **Why a Dedicated Service Layer Blueprint is Essential**
> Because Layer 2 binds raw infrastructure primitives (L0/Modules) to domain Presenters (L3), formalizing its rules prevents domain logic from leaking into UI components or becoming scattered across ad-hoc helpers.

| Architectural Concern | Without Dedicated Service Blueprint | With `service-layer-architecture.md` |
| --- | --- | --- |
| **Domain Logic Placement** | Presenters bloat with validation, retry logic, payload transformations, and STOMP parsing. | Presenters stay lightweight, delegating flow execution strictly to injected L2 Services. |
| **State Mutation Discipline** | Components or services mutate stores unpredictably, causing race conditions and UI drift. | Standardized unidirectional mutation flows through L1 Stores are strictly enforced. |
| **Error Handling Consistency** | Network failures cause unhandled promise rejections or raw HTTP error dumps to the UI. | Services normalize network, validation, and timeout errors into standard domain error schemas. |
| **Testing & Mockability** | Presenters import static service instances, making unit testing require complex module mocking. | Services follow standard IoC contracts, allowing instant unit test mocking via `createMockService()`. |

---

## 1. Boundaries of Responsibility

### What the Service Layer Owns

- **Domain Orchestration:** Coordinates multi-step API calls, payload normalization, and data validation.
- **Realtime Domain Handling:** Translates generic WebSocket/STOMP frames into domain events (e.g., `StompService` mapping `/topic/feed` to domain events).
- **Optimistic Updates & Resilience:** Manages optimistic store updates, error handling, and offline queueing (`OfflineQueue`) with conflict resolution (`serverTimestamp > clientTimestamp`).
- **Service Lifecycle:** Provides state cleanup, backoff reconnects, and socket heartbeat management.

### Forbidden Boundaries

- **No DOM Operations:** Never reference `document`, `window` UI elements, or touch component markup.
- **No Component Imports:** Strictly forbidden from importing Views, Presenters, Factories, or Router pages.
- **No UI Flow Logic:** Must not decide UI routing or modal states; return domain results/errors and let L3 Presenters decide how to update views.
- **Presenter Delegation Signal:** If a Presenter accumulates complex business orchestration, multi-step API retries, or heavy payload mapping, that logic belongs in an L2 Service — not in the Presenter or a separate UI logic file. See `component-architecture.md → "UI Logic Extraction Anti-Pattern → Delegate Domain Logic to L2 Services"`.

### L2/L3 Boundary: What Belongs Where

The boundary between Layer 2 Services and Layer 3b Presenters is defined by strictly separating **UI view state and presentation decisions** from **domain business orchestration and transport I/O**.

#### Code That Should NEVER Be in Service Files (L2)

Services must remain pure domain logic with zero UI coupling:

- **UI Component State:** Local display flags and component-specific UI state (e.g., `isModalOpen`, `isEditing`, active tab selections, dropdown toggles)
- **UI Navigation & Flow Decisions:** Code that decides page redirects, route navigation, or modal toggles based on workflow results
- **DOM Operations & Markup:** Any usage of `document`, `window`, direct element references, or HTML component markup
- **Component Layer Imports:** Imports of Views, Presenters, Factories, or Router pages
- **Direct View Updates:** Invocations that drive UI View updates (e.g., `view.updatePosts()`, `view.showEditForm()`)

#### Code That Should NEVER Be in Presenter Files (L3b) — Move to L2 Services

Presenters must not contain raw infrastructure or domain orchestration logic:

- **Raw Network I/O:** Direct `fetch()`, `axios`, or raw HTTP transport calls
- **Payload Normalization:** Logic that transforms raw server responses or JSON responses into clean domain objects before updating stores
- **Complex Domain & Multi-Entity Validation:** Multi-field business validation rules, session authorization checks, or cross-entity rules
- **Realtime Protocol Handling:** WebSocket connections, STOMP subscription management, frame parsing, and socket heartbeats
- **Offline Queuing & Conflict Resolution:** Enqueuing offline mutations (`OfflineQueue`), deduplication handling (`idempotentKey`), and conflict strategies (`serverTimestamp > clientTimestamp`)
- **Resilience & Retry Logic:** Network retry routines, backoff reconnection algorithms, and standard domain error mapping

---

## 2. Service Classification & Taxonomy

Services are categorized by their domain role to prevent monolithic helpers and enforce single-responsibility contracts.

| Classification | Examples | Primary Responsibilities |
| --- | --- | --- |
| **Domain Feature Services** | `feedService`, `chatService`, `postService` | Handle domain operations, optimistic store updates, payload mapping, and multi-step workflow coordination. |
| **Realtime Orchestrator** | `StompService` | Translates generic transport frames into domain events, manages connection lifecycles (connect/reconnect/heartbeat), and owns STOMP subscription routing. |
| **Infrastructure Glue Services** | `pwaService`, `OfflineQueue` | Interface with browser APIs (`navigator`, ServiceWorker), handle background synchronization (`sync-queue`), and manage persistence layers. |
| **Cross-Cutting Services** | `validationService`, `errorService`, `authService` | Enforce multi-entity business rules, structured error logging, session checks, and domain-level validation across features. |

---

## 3. Module Consumption Rules (3-Tier Matrix)

The Service Layer acts as the primary translator for Tier 2 infrastructure modules.

| Module Tier | Module Examples | Service Layer Consumption Pattern |
| --- | --- | --- |
| **Tier 1 (Utilities)** | `utils/date`, `utils/string`, `utils/type` | **Direct Static Import:** Used for pure data transformations and payload formatting within service methods. |
| **Tier 2 (Infrastructure)** | `websocket`, `network`, `cache`, `persistence`, `pwa` | **Exclusive Encapsulator:** Services are the primary consumers. `StompService` wraps `websocket` primitives; `feedService` wraps `network` and `cache`. Direct consumption of Tier 2 by L3 components is prohibited. |
| **Tier 3 (Facades)** | `validation`, `auth`, `logging`, `notification` | **Domain Logic Executor:** Services consume Tier 3 facades to run complex multi-entity validations, session checks, and structured error reporting. |

---

## 4. Standard Service Contract & Interface

Services must be implemented as clean, mockable units (singletons or class instances) with explicit initialization and destruction interfaces.

### Implementation Requirements

- **Pure JS Implementations:** Every service must be a concrete class or singleton object exportable without DOM dependencies.
- **Explicit Lifecycle Contracts:** Must expose `init()` or constructor initialization and `destroy()` for state cleanup, subscriber teardown, and socket disconnection.
- **Normalized Return Types:** Services must not return raw API responses. All async operations return standard domain result objects:
  - `{ success: true, data: <normalizedPayload> }`
  - `{ success: false, error: <DomainErrorSchema>, code: <errorCode> }`
- **Shared Domain Error Enum (`DomainErrorCode`):** The team exposes a standardized enum so Presenters handle normalized error responses deterministically. Supported codes include `NETWORK_ERROR`, `VALIDATION_FAILED`, `UNAUTHORIZED`, `TIMEOUT`, `OFFLINE`, and `SERVER_ERROR`. Every service error response must set `code` to one of these enum values.
- **Clean Mock Contract:** Every service file must export a mock factory (e.g., `createMockFeedService(overrides = {})`) for instant Presenter unit testing.

---

## 5. Service Implementation Architecture

- **Dependency Access:** Services access L1 Global Stores directly for reads/writes and consume Tier 2 modules for transport/I/O.
- **Error Isolation:** Network and validation errors must be caught, mapped to domain error schemas, and returned via normalized promises or signals.
- **Communication Rules:**
  - **Downward (to L1/Modules):** Mutates L1 Stores, triggers HTTP calls, or enqueues offline actions.
  - **Upward (to L3 Presenters):** Communicates strictly via async return values, subscription callbacks, or lightweight `EventBus` signals.

---

## 6. Data Flow & Store Interaction Matrix

Services sit at the intersection of infrastructure I/O and domain state. The matrix below defines allowed touchpoints to prevent unregulated mutations.

| Direction | Source / Target | Allowed Operation | Forbidden Operation |
| --- | --- | --- | --- |
| **Read** | L1 Global Stores | Derive domain state via store selectors; read current auth/session state. | Direct mutation of stores without domain validation. |
| **Write** | L1 Global Stores | Write normalized domain payloads through service actions; trigger optimistic updates. | Writing raw network responses without normalization. |
| **Consume** | Tier 2 Module Facades | Call `network.get/post`, `cache.get/set`, `websocket.subscribe/send`. | Direct `fetch()` or `XMLHttpRequest` calls inside services. |
| **Consume** | Tier 3 Facades | Execute `validation.validateAsync`, `auth.checkSession`, `logging.error`. | Skipping cross-cutting checks (e.g., calling APIs without session validation). |
| **Return** | L3 Presenters | Return `{ success, data }` or `{ success, error }`; emit via `EventBus` for realtime events. | Returning raw HTTP bodies, DOM nodes, or unstructured primitives. |

---

## 7. Offline & Realtime Processing Engine

### Offline Queue (`OfflineQueue`)

The `OfflineQueue` manages mutation persistence when the client is disconnected from the transport layer.

- **Deduplication Protocol:** Each enqueued mutation carries `mutationId` (unique) and `idempotentKey` (`type:key`) for safe replay.
- **Idempotent Window:** `OfflineQueue.deduplicate()` drops duplicate mutations within `dedupWindowMs`, keeping only the most recent mutation per `idempotentKey`.
- **Flush Ordering:** Mutations are sorted by `clientTimestamp` before being replayed against the server.

### Realtime Domain Translation (`StompService`)

`StompService` is the sole manager translating generic STOMP frames into domain events.

- Subscribes to domain-specific destinations (`STOMP_DESTINATIONS.SUB_CHAT_EVENT`, `/topic/feed`).
- Parses domain event schemas (`ChatEventSchema`, `NotificationEventSchema`).
- Emits structured domain events (`EVENT.CHAT_MESSAGE`, `EVENT.NOTIFICATION_RECEIVED`) that Presenters subscribe to via `EventBus`.
- Never exposes raw STOMP frames to L3.

### Conflict Resolution (`OfflineQueue.flush()`)

When reconnecting, queued mutations may conflict with concurrent server updates delivered via STOMP.

- **Deterministic Precedence:** `CONFLICT_STRATEGY` enum defines strict rules: `SERVER_TIMESTAMP`, `CLIENT_OVERRIDE`, `LAST_WRITE`.
- **Resolution Strategy:** Default strategy is `SERVER_TIMESTAMP`. If `serverTimestamp > clientTimestamp`, the server state prevails and queued mutations for that entity are discarded.
- **Idempotent Replay:** Before applying queued mutations, `OfflineQueue` verifies `idempotentKey` against server state to avoid double application.

---

## 8. Service Consumption & Dependency Injection Pipeline

To maintain complete decoupling, L2 Services are registered centrally and injected into L3 Presenters through Dependency Injection (IoC).

```text
L5 Bootstrap                     L0 ServiceRegistry                 L3c Component Factory               L3b Presenter
+------------------------+       +------------------------+         +--------------------------+       +------------------------+
| Registers L2 Services  | ----> | Stores instances in    | ------> | Retrieves via            | ----> | Receives services via  |
| in ServiceRegistry     |       | IoC Container          |         | ServiceRegistry.getAll() |       | injectServices()       |
+------------------------+       +------------------------+         +--------------------------+       +------------------------+
```

1. **Registration (L5):** During app initialization (`bootstrap.js`), services are instantiated and registered once in the `ServiceRegistry`.
2. **Factory Wiring (L3c):** Component Factories pull required services from `ServiceRegistry.getAll()`.
3. **Presenter Injection (L3b):** The Factory passes services to the Presenter via `presenter.injectServices(services)` before executing `onInit()`.
4. **Presenter Usage:** Presenters access operations exclusively via `this.services.<serviceName>`. Direct static imports of L2 Services inside Presenters or Views are strictly forbidden.

---

## 9. Testing & Mocking Specification

Every L2 service must provide a standardized mock contract to ensure Presenters and Factories can be unit-tested without complex module stubbing.

### Mock Factory Requirements

Each service module must export:

- `createMock<ServiceName>(overrides = {})`: Returns a fully functional mock instance that respects the service contract (same method names, same normalized return types).
- Default behavior: Mock instances return successful empty results (`{ success: true, data: null }`) unless overridden.
- Error simulation: Overrides must allow injecting failure states (`{ success: false, error: ... }`) for error-boundary testing.

### Example Mock Contract

```javascript
// In feedService module
export function createMockFeedService(overrides = {}) {
  return {
    load: async () => ({ success: true, data: [] }),
    post: async () => ({ success: true, data: null }),
    destroy: () => {},
    ...overrides,
  };
}
```

### Testing Rules

- **Presenter Tests:** Must inject mock services via `presenter.injectServices({ feed: createMockFeedService() })`. Never import real service instances.
- **Service Tests:** Must test domain logic in isolation by mocking Tier 2 modules (`network`, `cache`) via their own facade mocks, not by mocking global state directly.
- **Integration Tests:** End-to-end flows must verify the full pipeline (`bootstrap` → `ServiceRegistry` → `Factory` → `Presenter`) to ensure DI contracts are preserved.
