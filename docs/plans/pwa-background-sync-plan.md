# Real-Time WebSocket/STOMP & Offline PWA Sync Architecture

## Overview
Address the architectural gaps identified in the codebase analysis:
1. **Service Workers for PWA & Caching** — `pwaService.js` exists but `sw.js` is missing; no shell asset caching, no push notifications, no feed snapshot storage.
2. **Background Sync API** — `OfflineQueue` provides IndexedDB-backed mutation queue, but there is no `registration.sync.register()` integration or SW `sync` event listener to flush the queue on connectivity restore.

## Status: IN PROGRESS

---

## Step 1: Create Service Worker with Asset Caching and Background Sync Listener

**File:** `public/sw.js` (new file)

**Changes:**
- Implement `install` event with cache-first strategy for shell assets (HTML, CSS, JS bundles)
- Implement `activate` event to clean up old caches
- Implement `fetch` event with network-first for API calls and cache-first for static assets
- Implement `sync` event listener that registers on tag `sync-queue`
- Implement `push` event listener for push notifications
- Add `SKIP_WAITING` message handler for immediate activation

**Why:** The service worker script is the foundation for PWA caching and Background Sync. Without it, `pwaService.js` registration has no effect.

**Tests:** Create `test/sw.test.js` to verify:
- SW installs and caches shell assets
- SW activates and cleans old caches
- SW fetch event serves cached assets when offline
- SW sync event triggers queue flush
- SW push event shows notification

---

## Step 2: Enhance pwaService.js with Background Sync Registration

**File:** `src/services/pwaService.js`

**Changes:**
- After successful SW registration, check for `sync` API support
- Register background sync tag `sync-queue` if supported
- Add `registerBackgroundSync()` exported function
- Add `requestBackgroundSync()` helper that can be called from app code when mutations are queued

**Why:** The app needs to tell the SW when there are pending mutations to sync. The Background Sync API requires the app to call `registration.sync.register('sync-queue')` to trigger the SW `sync` event.

**Tests:** Update `test/services/pwaService.test.js` to verify:
- `registerBackgroundSync()` calls `registration.sync.register('sync-queue')`
- Graceful fallback when `sync` API is not supported
- `requestBackgroundSync()` works correctly

---

## Step 3: Integrate OfflineQueue with Background Sync

**File:** `src/services/socket/OfflineQueue.js`

**Changes:**
- After `enqueue()`, automatically call `pwaService.requestBackgroundSync()` to trigger SW sync
- Add `enqueueAndSync()` convenience method that enqueues and requests background sync
- Import `requestBackgroundSync` from `pwaService`

**Why:** When the app queues a mutation while offline, it should immediately tell the SW to prepare for background sync. When connectivity restores, the SW flushes the queue.

**Tests:** Update `test/services/OfflineQueue.test.js` to verify:
- `enqueue()` triggers background sync registration
- `enqueueAndSync()` works correctly
- Graceful fallback when SW/sync not available

---

## Step 4: Add PWA Manifest for Installability

**File:** `public/manifest.json` (new file)

**Changes:**
- Create web app manifest with app name, icons, theme color, display mode
- Reference icons in `public/assets/icons/` directory
- Set `start_url`, `background_color`, `display: standalone`

**Why:** A manifest is required for the browser to prompt "Add to Home Screen" and for the SW to have proper installability context.

**Tests:** Verify manifest is valid JSON and contains required fields.

---

## Step 5: Update index.html to Link Manifest and Theme Color

**File:** `public/index.html`

**Changes:**
- Add `<link rel="manifest" href="/manifest.json">`
- Add `<meta name="theme-color" content="#...">`
- Add `<link rel="apple-touch-icon" href="/assets/icons/icon-192.png">`

**Why:** Browsers need the manifest link and theme color meta tags for proper PWA behavior.

**Tests:** Verify HTML contains correct manifest link.

---

## Step 6: Run Full Test Suite and Fix Any Issues

**Actions:**
- Run `npm test` to execute all tests
- Fix any failing tests
- Ensure all new functionality is covered

---

## Commit Strategy

After each step:
1. Run relevant tests: `npm test -- --testPathPattern=<pattern>`
2. If tests pass, commit with descriptive message (no step/phase mention, no emojis)
3. Move to next step

Example commit messages:
- "Add service worker with asset caching and background sync listener"
- "Enhance PWA service with background sync registration"
- "Integrate offline queue with background sync API"
- "Add PWA manifest for installability"
