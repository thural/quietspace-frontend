# Service Worker Caching

## Overview

This document defines the Service Worker (SW) caching strategies and lifecycle for PWA offline-first support. The Service Worker handles **cache routing** and **queue flushing** only — it contains **no business logic**. All domain logic remains in L2 Services and Repositories.

**Rule:** Forbidden to house business logic in the Service Worker beyond cache routing and queue flushing (`layered-architecture-rules.md` line 113).

---

## Service Worker Role

```
┌─────────────────────────────────────────────────────────────┐
│                    SERVICE WORKER                            │
├─────────────────────────────────────────────────────────────┤
│  ✅ Cache Routing (Cache API)                               │
│  ✅ Background Sync: sync-queue (IndexedDB outbox flush)    │
│  ✅ Push Notification Display                               │
│  ❌ Business Logic (API orchestration, validation, etc.)    │
│  ❌ Domain State Management                                 │
│  ❌ Direct Store Access                                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Caching Strategies

### 1. Stale-While-Revalidate (Default for GET)

```javascript
// sw.js — Stale-While-Revalidate
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // Skip non-GET
  if (event.request.method !== 'GET') return;
  
  // Skip API mutations
  if (url.pathname.startsWith('/api/') && 
      !url.pathname.match(/^\/api\/(feed|posts|chats|notifications)\/?$/)) {
    return;
  }
  
  event.respondWith(
    caches.open('api-cache').then(async (cache) => {
      const cachedResponse = await cache.match(event.request);
      
      // Fetch fresh in background
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse.ok) {
          cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      }).catch(() => cachedResponse); // Offline fallback
      
      // Return cached immediately, update in background
      return cachedResponse || fetchPromise;
    })
  );
});
```

**Use for:** Feed, posts, chats, notifications, profiles — read-heavy resources.

---

### 2. Network-First (For Freshness-Critical)

```javascript
// Network-First with cache fallback
async function networkFirst(request, cacheName = 'api-cache') {
  const cache = await caches.open(cacheName);
  
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    const cachedResponse = await cache.match(request);
    if (cachedResponse) return cachedResponse;
    throw error; // No cache, no network
  }
}
```

**Use for:** Search, real-time status, user-specific data requiring freshness.

---

### 3. Cache-First (For Static Assets)

```javascript
// Cache-First for static assets
async function cacheFirst(request, cacheName = 'static-cache') {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) return cachedResponse;
  
  const networkResponse = await fetch(request);
  if (networkResponse.ok) {
    cache.put(request, networkResponse.clone());
  }
  return networkResponse;
}
```

**Use for:** JS, CSS, images, fonts — versioned static assets.

---

### 4. Cache-Only (For Offline-Only Resources)

```javascript
// Cache-Only for pre-cached resources
async function cacheOnly(request, cacheName = 'offline-cache') {
  const cache = await caches.open(cacheName);
  return cache.match(request);
}
```

**Use for:** Offline fallback page, critical app shell.

---

## Strategy Assignment

| Resource Type | Strategy | Cache Name |
|---------------|----------|------------|
| Feed/Posts/Chats | Stale-While-Revalidate | `api-cache` |
| Search Results | Network-First | `api-cache` |
| User Profile | Network-First | `api-cache` |
| Static Assets (JS/CSS) | Cache-First | `static-cache` |
| Images/Media | Cache-First | `media-cache` |
| Offline Fallback Page | Cache-Only | `offline-cache` |
| Outbox Mutations | Network-Only (skip SW) | N/A |

---

## Background Sync: `sync-queue`

The Service Worker flushes the offline mutation queue on reconnect:

```javascript
// sw.js — Background Sync
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-queue') {
    event.waitUntil(flushOutbox());
  }
});

async function flushOutbox() {
  // 1. Open outbox stores from IndexedDB
  const db = await openDB('quietspace', 1);
  
  // 2. Get pending mutations from all domain outboxes
  const domains = ['chat', 'feed', 'notification', 'profile'];
  
  for (const domain of domains) {
    const store = `outbox:${domain}`;
    const mutations = await db.getAll(store);
    
    for (const mutation of mutations) {
      try {
        // Execute mutation via Repository flush logic
        await executeMutation(mutation);
        await db.delete(store, mutation.id);
      } catch (error) {
        // Requeue with backoff handled by Repository
        console.warn(`SW sync failed for ${mutation.type}:`, error);
      }
    }
  }
}

// Also trigger on online event
self.addEventListener('online', () => {
  self.registration.sync.register('sync-queue');
});
```

**Trigger Points:**
- `ConnectivityService.onChange(isOnline => true)` → `navigator.serviceWorker.ready.then(reg => reg.sync.register('sync-queue'))`
- Periodic background sync (if supported)
- Manual trigger via `sync-queue` tag

---

## Push Notifications

```javascript
// sw.js — Push Event
self.addEventListener('push', (event) => {
  const data = event.data?.json() || {};
  
  const options = {
    body: data.body,
    icon: data.icon || '/icons/icon-192.png',
    badge: data.badge || '/icons/badge-72.png',
    vibrate: data.vibrate || [200, 100, 200],
    data: {
      url: data.url,
      notificationId: data.notificationId,
    },
    actions: data.actions || [],
    requireInteraction: data.requireInteraction || false,
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Notification Click
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  const { url, notificationId } = event.notification.data || {};
  
  if (url) {
    event.waitUntil(
      clients.matchAll({ type: 'window' }).then((clientList) => {
        // Focus existing window or open new
        for (const client of clientList) {
          if (client.url === url && 'focus' in client) {
            return client.focus();
          }
        }
        return clients.openWindow(url);
      })
    );
  }
  
  // Mark notification as read via Repository
  if (notificationId) {
    event.waitUntil(markNotificationRead(notificationId));
  }
});
```

**Notification Data Flow:**
1. Server pushes → SW receives → Shows notification
2. User clicks → SW focuses/opens URL → Marks read via Repository
3. Repository updates L1 store + emits `EVENT.notification.READ`

---

## Cache Versioning & Invalidation

### Version Strategy

```javascript
// sw.js — Versioned caches
const CACHE_VERSION = 'v1.2.3';
const CACHE_NAMES = {
  static: `static-${CACHE_VERSION}`,
  api: `api-${CACHE_VERSION}`,
  media: `media-${CACHE_VERSION}`,
  offline: `offline-${CACHE_VERSION}`,
};

// On install: precache app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAMES.static).then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/manifest.json',
        '/offline.html',
        // ... critical assets
      ]);
    })
  );
  self.skipWaiting();
});

// On activate: cleanup old versions
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => !Object.values(CACHE_NAMES).includes(name))
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});
```

### Invalidation on Deploy

1. **Version bump** in `sw.js` → new cache names created
2. **Old caches deleted** on `activate` event
3. **Clients notified** via `controllerchange` event → reload for new version

---

## IndexedDB Integration

The Service Worker accesses IndexedDB via `idb` for outbox operations:

```javascript
// sw.js — IndexedDB wrapper
import { openDB } from 'idb';

const DB_NAME = 'quietspace';
const DB_VERSION = 1;

async function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Outbox stores per domain
      ['chat', 'feed', 'notification', 'profile'].forEach((domain) => {
        const store = db.createObjectStore(`outbox:${domain}`, { keyPath: 'id' });
        store.createIndex('clientTimestamp', 'clientTimestamp');
        store.createIndex('idempotentKey', 'idempotentKey', { unique: true });
      });
      
      // DLQ stores
      ['chat', 'feed', 'notification', 'profile'].forEach((domain) => {
        db.createObjectStore(`dead-letter:${domain}`, { keyPath: 'id' });
      });
    },
  });
}
```

---

## Offline Fallback

```javascript
// sw.js — Offline fallback
self.addEventListener('fetch', (event) => {
  // Only for navigation requests
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => {
        return caches.match('/offline.html');
      })
    );
  }
});
```

**offline.html** contains minimal UI with retry button and cached data indicators.

---

## Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **No Business Logic** | SW only handles cache routing, queue flushing, push display |
| **Cache Strategies** | Assign strategy per resource type (table above) |
| **Background Sync** | `sync-queue` tag flushes outbox on reconnect |
| **Versioned Caches** | `CACHE_VERSION` in SW; old caches cleaned on activate |
| **IndexedDB via idb** | All IndexedDB operations async via `idb` v8+ |
| **Push Notifications** | Display only; mark-read delegated to Repository |
| **No Domain State** | SW never reads/writes L1 stores directly |

---

## In The Codebase

| File | Role |
|------|------|
| `public/sw.js` | Service Worker entry point |
| `src/modules/pwa/index.js` | `OfflineService` facade (SW registration, background sync) |
| `src/modules/pwa/background-sync.js` | `sync-queue` trigger via `ConnectivityService.onChange` |
| `src/modules/persistence/index.js` | `PersistenceService` facade (IndexedDB abstraction) |
| `src/modules/connectivity/index.js` | `ConnectivityService` (online/offline detection) |

---

## Verification

```bash
# Verify SW exists
ls -la public/sw.js

# Verify no business logic in SW
grep -rn "Service\|Store\|Repository" public/sw.js

# Verify cache strategies
grep -rn "stale-while-revalidate\|network-first\|cache-first" public/sw.js

# Verify background sync
grep -rn "sync-queue" public/sw.js src/modules/pwa/

# Verify push handling
grep -rn "push\|notificationclick" public/sw.js

# Verify versioning
grep -rn "CACHE_VERSION" public/sw.js

# Verify PWA module facade
grep -rn "OfflineService\|registerPWAService" src/modules/pwa/
```