# Repository Pattern (Pattern B)

## Overview

The Repository Pattern (Pattern B) is the **single write path** to L1 stores and offline queue. Repositories exclusively encapsulate Tier 2 `cache` and `persistence` modules, own cache key definitions, handle infinite-page transformations, and implement the Outbox Pattern for mutations.

**Rule:** Domain Services MUST delegate all cache/persistence operations to injected Repositories. Direct `CacheService` or `PersistenceService` calls in Services are forbidden.

---

## Repository Responsibilities

### 1. Cache Key Ownership

Repositories own all cache key definitions as private `#keys` members:

```javascript
// src/domains/chat/repository/ChatRepository.js

export class ChatRepository {
  #keys = {
    messages: (chatId) => ['chat', 'messages', chatId],
    messagesInfinite: (chatId, page) => ['chat', 'messages', chatId, 'page', page],
    chats: () => ['chat', 'chats'],
    unreadCount: (chatId) => ['chat', 'unread', chatId],
  };

  // Public key builders for cross-repo invalidation
  get messagesKey() { return this.#keys.messages; }
  get chatsKey() { return this.#keys.chats; }
}
```

**Rules:**
- Cache keys are private `#keys` — never exposed directly
- Public key builders exported for cross-repo invalidation (e.g., `postCacheKeys.byUser(userId)`)
- Key structure: `['<domain>', <entity>, <id>?, <relation>?]`

---

### 2. Cache Operations

All cache reads/writes go through Repository methods:

```javascript
export class ChatRepository {
  constructor(cacheService, persistenceService) {
    this.#cache = cacheService;
    this.#persistence = persistenceService;
  }

  // Reads
  getMessages(chatId) {
    return this.#cache.getQueryData(this.#keys.messages(chatId));
  }

  getMessagesPage(chatId, page) {
    return this.#cache.getQueryData(this.#keys.messagesInfinite(chatId, page));
  }

  // Writes
  setMessages(chatId, messages) {
    this.#cache.setQueryData(this.#keys.messages(chatId), messages);
  }

  setMessagesPage(chatId, page, messages) {
    this.#cache.setQueryData(this.#keys.messagesInfinite(chatId, page), messages);
  }

  // Invalidation
  invalidateMessages(chatId) {
    this.#cache.invalidateQueries(this.#keys.messages(chatId));
  }
}
```

**Forbidden in Domain Services:**
```javascript
// ❌ FORBIDDEN
async sendMessage() {
  await CacheService.set(...); // Direct cache access
  await PersistenceService.put(...); // Direct persistence access
}
```

---

### 3. Infinite-Page Transformations

Repositories handle pagination logic and cache updates:

```javascript
export class ChatRepository {
  insertMessage(chatId, message) {
    // 1. Update first page (infinite scroll)
    const firstPage = this.getMessagesPage(chatId, 1);
    if (firstPage) {
      firstPage.items.unshift(message);
      this.setMessagesPage(chatId, 1, firstPage);
    }

    // 2. Update single message cache
    this.setMessage(chatId, message.id, message);

    // 3. Update unread count
    this.incrementUnreadCount(chatId);
  }

  deleteMessage(chatId, messageId) {
    // Remove from all cached pages
    this.invalidateMessages(chatId);
    // Or surgically remove from each page
  }
}
```

---

## Outbox Pattern (Offline Mutations)

Repositories implement the Outbox Pattern for offline-first mutations:

### Mutation Methods

```javascript
export class ChatRepository {
  // Async mutation with *Async suffix for offline support
  async sendMessageAsync(message) {
    const tempId = `temp-${Date.now()}`;
    
    // 1. Optimistic update for instant UI
    this.insertMessage({ ...message, id: tempId, status: 'pending' });
    
    // 2. Check connectivity
    if (!ConnectivityService.isOnline()) {
      await this.#outbox.enqueue({
        type: 'chat:sendMessage',
        payload: message,
        idempotentKey: `chat:sendMessage:${tempId}`,
        clientTimestamp: Date.now(),
        domainName: 'chat',
      });
      return { success: true, data: { status: 'pending' } };
    }

    try {
      // 3. Network request
      const response = await NetworkService.post('/chat/messages', message);
      
      // 4. Replace optimistic with server response
      this.replaceMessage(tempId, response.data);
      return { success: true, data: response.data };
    } catch (err) {
      // 5. Queue for retry
      await this.#outbox.enqueue({ ... });
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  // Sync version for optimistic UI only
  setMessageSeen(chatId, messageId) { ... }
}
```

### Offline Queue Integration

```javascript
export class ChatRepository {
  constructor(cacheService, persistenceService, outbox) {
    this.#cache = cacheService;
    this.#persistence = persistenceService;
    this.#outbox = outbox; // OfflineQueue instance
  }

  async flushOutbox() {
    const serverState = await this.#fetchServerState();
    await this.#outbox.flush(
      async (mutation) => {
        // Execute mutation against API
        await NetworkService.request(mutation);
      },
      serverState
    );
  }
}
```

**Mutation Schema (Enforced):**

```javascript
{
  type: 'chat:sendMessage',           // domain:action (required)
  payload: { chatId, content, tempId },
  idempotentKey: 'chat:sendMessage:temp-123',  // required
  domainName: 'chat',                  // required for DLQ routing
  clientTimestamp: Date.now(),         // required
  mutationId: crypto.randomUUID(),     // required
  createdAt: Date.now(),
  retryCount: 0,
  nextRetryAt: null
}
```

---

## Conflict Resolution

Repositories use `CONFLICT_STRATEGY` enum for deterministic offline sync:

```javascript
// src/services/conflict-strategy.js
export const CONFLICT_STRATEGY = Object.freeze({
  SERVER_TIMESTAMP: 'SERVER_TIMESTAMP',  // Default — server wins if newer
  CLIENT_OVERRIDE: 'CLIENT_OVERRIDE',    // Client always wins (payments)
  LAST_WRITE: 'LAST_WRITE',              // Latest timestamp wins (collaborative)
});

export function resolveConflict(mutation, serverResponse, strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
  const serverTimestamp = serverResponse?.timestamp || serverResponse?.updatedAt || 0;
  const clientTimestamp = mutation.clientTimestamp || 0;

  switch (strategy) {
    case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
      if (serverTimestamp > clientTimestamp) return { action: 'discard', reason: 'Server has newer data' };
      return { action: 'apply' };
    case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
      return { action: 'apply' };
    case CONFLICT_STRATEGY.LAST_WRITE:
      return clientTimestamp >= serverTimestamp ? { action: 'apply' } : { action: 'discard' };
    default:
      return { action: 'discard', reason: 'Unknown strategy' };
  }
}
```

**Default:** `CONFLICT_STRATEGY.SERVER_TIMESTAMP` — safe for most mutations.

---

## Dead Letter Queue (DLQ)

Non-retryable 4xx mutations route to DLQ:

```javascript
export class ChatRepository {
  async flushOutbox() {
    for (const mutation of pendingMutations) {
      try {
        await this.#executeMutation(mutation);
      } catch (err) {
        const code = mapErrorToCode(err);
        
        // Non-retryable: route to DLQ
        if (code === 'VALIDATION_FAILED' || code === 'UNAUTHORIZED') {
          await this.#deadLetterQueue.enqueue({
            ...mutation,
            errorCode: code,
            errorMessage: err.message,
          });
          
          emit(EVENT.system.DLQ_ENTRY_ADDED, {
            domain: mutation.domainName,
            mutation,
            error: err,
          });
          continue;
        }
        
        // Retryable: requeue with backoff
        await this.#outbox.requeue(mutation);
      }
    }
  }
}
```

**DLQ Store:** `dead-letter:{domainName}` in IndexedDB
**Event:** `EVENT.system.DLQ_ENTRY_ADDED` emitted with full context

---

## Cross-Repo Invalidation (Hybrid Approach)

### Intra-Domain (Same Bounded Context)

Use shared key builders exported from owning Repository:

```javascript
// PostRepository exports key builders for FeedService/PostService
export const postCacheKeys = {
  byUser: (userId) => ['post', 'byUser', userId],
  feed: () => ['post', 'feed'],
  detail: (postId) => ['post', 'detail', postId],
};

// FeedService uses PostRepository's key builders
feedService.invalidateUserPosts(userId) {
  cache.invalidateQueries(postCacheKeys.byUser(userId));
}
```

### Cross-Domain (Different Bounded Contexts)

Use EventBus-driven invalidation — **no foreign cache key imports**:

```javascript
// ReactionRepository subscribes to feed events
export class ReactionRepository {
  mount() {
    onTyped(EVENT.feed.POST_DELETED, (e) => {
      // Invalidate using OWN cache keys
      this.invalidateQueries(['reaction', 'post', e.detail.postId]);
    });
  }
}
```

**Rule:** Cross-domain invalidation via EventBus only. Never import foreign cache keys.

---

## Delegation Chain

```
L3c Factory → L3b Presenter → L2 Domain Service → L2 Repository → Tier 2 Cache/Persistence
```

**Example:**
```javascript
// PostCardPresenter → this.services.post.postComment()
//   → CommentService.postComment()
//     → commentRepository.insertComment()
//       → Tier 2 Cache (CacheService)
```

---

## Testing

### Mock Repository

```javascript
// src/domains/chat/repository/mock.js

export function createMockChatRepository(overrides = {}) {
  return {
    getMessages: vi.fn(() => []),
    getMessagesPage: vi.fn(() => null),
    insertMessage: vi.fn(),
    deleteMessage: vi.fn(),
    sendMessageAsync: vi.fn(() => Promise.resolve({ success: true })),
    flushOutbox: vi.fn(() => Promise.resolve()),
    invalidateMessages: vi.fn(),
    ...overrides,
  };
}
```

### Service Test with Mock Repository

```javascript
// test/services/ChatService.test.js

import { createMockChatRepository } from '@/domains/chat/repository/mock.js';

test('sendMessage delegates to repository', async () => {
  const mockRepo = createMockChatRepository({
    sendMessageAsync: vi.fn(() => Promise.resolve({ success: true, data: { id: '1' } })),
  });
  
  const service = new ChatService(mockRepo);
  const result = await service.sendMessage({ chatId: '1', content: 'hello' });
  
  expect(mockRepo.sendMessageAsync).toHaveBeenCalled();
  expect(result.success).toBe(true);
});
```

---

## Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Single Write Path** | Repositories are the ONLY write path to L1 stores and offline queue |
| **Cache Key Ownership** | Repositories own cache key definitions (private `#keys`) |
| **Cache Encapsulation** | Repositories encapsulate all Tier 2 `cache`/`persistence` access |
| **No Direct Cache in Services** | Domain Services MUST delegate to Repository — forbidden: `CacheService.set()` in Services |
| **Outbox Pattern** | All mutations use `*Async` methods, check connectivity, queue offline |
| **Conflict Resolution** | Use `CONFLICT_STRATEGY` enum — default `SERVER_TIMESTAMP` |
| **DLQ Routing** | Non-retryable 4xx (VALIDATION_FAILED, UNAUTHORIZED) → `dead-letter:{domain}` + `EVENT.system.DLQ_ENTRY_ADDED` |
| **Cross-Repo Invalidation** | Intra-domain: shared key builders. Cross-domain: EventBus only. |

---

## In The Codebase

| File | Role |
|------|------|
| `src/domains/chat/repository/ChatRepository.js` | Chat messages, unread counts, outbox |
| `src/domains/feed/repository/PostRepository.js` | Posts, feed, reactions, key builders |
| `src/domains/notification/repository/NotificationRepository.js` | Notifications, badges |
| `src/domains/profile/repository/ProfileRepository.js` | User profiles, followers |
| `src/services/conflict-strategy.js` | `CONFLICT_STRATEGY` enum, `resolveConflict()` |

---

## Verification

```bash
# Verify no direct CacheService in services
grep -rn "CacheService\|PersistenceService" src/domains/*/services/ --include="*.js" | grep -v "repository"

# Verify repositories own cache keys
grep -rn "#keys" src/domains/*/repository/

# Verify *Async mutation methods
grep -rn "Async" src/domains/*/repository/ --include="*.js"

# Verify outbox integration
grep -rn "outbox\|OfflineQueue" src/domains/*/repository/

# Verify conflict strategy usage
grep -rn "CONFLICT_STRATEGY\|resolveConflict" src/

# Verify DLQ handling
grep -rn "dead-letter\|DLQ_ENTRY_ADDED" src/

# Verify cross-repo invalidation (EventBus only)
grep -rn "invalidateQueries" src/domains/*/repository/
grep -rn "onTyped.*POST_DELETED\|onTyped.*POST_CREATED" src/domains/*/repository/
```