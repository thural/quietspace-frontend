# Domain Stores Migration Plan

## Current State Assessment

### Verified Reality
**Phase A complete:** All 9 domain stores have been created and are functional:
- `src/domains/auth/stores/useAuthStore.js` ✅
- `src/domains/chat/stores/useChatStore.js` ✅
- `src/domains/feed/stores/useFeedStore.js` ✅
- `src/domains/notification/stores/useNotificationStore.js` ✅
- `src/domains/profile/stores/useProfileStore.js` ✅
- `src/domains/search/stores/useSearchStore.js` ✅
- `src/domains/settings/stores/useSettingsStore.js` ✅
- `src/domains/shared/stores/useSharedStore.js` ✅
- `src/domains/navigation/stores/useNavigationStore.js` ✅

**Phase B in progress:** Code imports updated to use domain stores:
- `src/App.js` → `@/domains/auth/stores/useAuthStore.js`
- `src/bootstrap.js` → `@/domains/auth/stores/useAuthStore.js`
- `src/domains/chat/services/StompService.js` → `@/domains/chat/stores/useChatStore.js` (primary) + `@/modules/store/stores.js` (fallback for `useStompStore`)

**What exists alongside domain stores:**
- **Old centralized store**: `src/modules/store/stores.js` continues as fallback during transition. All `@/modules/store/stores.js` imports have been removed from source code.

### Root Cause
The migration was previously incomplete - domain stores were planned but not created. Phase A has now created all 9 domain-scoped stores using `src/core/createStore` and `src/core/signal` primitives (L0 pure). Phase B is updating code imports to use these domain stores.

---

## Implementation Plan

### Phase A: Create Domain-Scoped Stores (Immediate — 1 week)

**Goal:** Create `useXStore.js` files in each domain's `stores/` directory, migrating state definitions from the central `src/modules/store/stores.js`.

**Tasks per domain:**

| Domain | Store File | State Scope |
|--------|-----------|-------------|
| auth | `useAuthStore.js` | Auth token, user profile, login state |
| chat | `useChatStore.js` | Chat sessions, unread counts, contacts |
| feed | `useFeedStore.js` | Posts, comments, reactions, pagination |
| notification | `useNotificationStore.js` | Notifications list, badges, preferences |
| profile | `useProfileStore.js` | Profile data, settings, privacy |
| search | `useSearchStore.js` | Search queries, results, history |
| settings | `useSettingsStore.js` | User settings, preferences |
| shared | `useSharedStore.js` | Shared state, caching |
| navigation | `useNavigationStore.js` | Route state, active page |

**Implementation pattern** (for each store):
```javascript
// src/domains/auth/stores/useAuthStore.js
import { createStore, signal } from '@/core';

const useAuthStore = createStore({
  state: {
    accessToken: null,
    refreshToken: null,
    user: null,
    isAuthenticated: false,
    loginStatus: 'idle',
  },
  signals: {
    setAccessToken: (token) => { /* ... */ },
    setUser: (user) => { /* ... */ },
    login: async (credentials) => { /* ... */ },
    logout: async () => { /* ... */ },
  },
  actions: {
    async signIn(credentials) { ... },
    async signOut() { ... },
  },
});

export { useAuthStore };
export default useAuthStore;
```

**Key requirements:**
- Use `src/core/createStore` and `src/core/signal` primitives (L0 pure)
- Each store owns ONLY its domain's state — no cross-domain data
- Expose `subscribe`, `getState`, `setState` APIs
- No service imports inside store definitions (state is pure, actions may call services)

**Migration of existing store definitions:**
- `useAuthStore` currently in `src/modules/store/stores.js` → move to `src/domains/auth/stores/useAuthStore.js`
- `useChatStore` currently in `src/modules/store/stores.js` → move to `src/domains/chat/stores/useChatStore.js`
- etc. for all 9 domains

---

### Phase B: Update Imports Across Codebase (1–2 weeks)

**Goal:** Update all imports to use domain stores instead of (or in addition to) the central store.

**Tasks:**

1. **Update bootstrap.js** — Replace `useAuthStore` import from `@/modules/store/stores.js` to `@/domains/auth/stores/useAuthStore`

2. **Update Presenters** — Replace `useAuthStore` imports in presenters to use domain stores:
   - `src/domains/auth/components/*/presenter.js` → import from `@/domains/auth/stores/useAuthStore`

3. **Update Views** — If views currently read store state directly, update to use presenter-provided update methods instead, or import from domain store

4. **Update Services** — If services need auth state, use `ServiceRegistry.getAll().auth` or import from domain store

5. **Update Pages** — Replace central store imports with domain store imports

6. **Keep backward compatibility** temporarily: Both central store AND domain stores can coexist during transition, with domain stores as the preferred source

**Import pattern:**
```javascript
// Before (central store)
import { useAuthStore } from '@/modules/store/stores.js';

// After (domain store)
import { useAuthStore } from '@/domains/auth/stores/useAuthStore';
```

---

### Phase C: Remove Central Store (2–3 weeks, optional)

**Goal:** Once all consumers have migrated to domain stores, remove or archive `src/modules/store/stores.js`.

**Tasks:**

1. **Audit all imports** — Ensure no remaining imports from `@/modules/store/stores.js`

2. **Remove store** — Delete or rename `src/modules/store/stores.js`

3. **Update module exports** — Adjust `@/modules/store/index.js` if needed

4. **Verify tests pass** — Run full test suite

5. **Update documentation** — Reflect that stores are now domain-scoped

**Note:** This step is optional for now. The central store can remain as a legacy compatibility layer while domain stores are gradually adopted. The architectural goal is co-location, not immediate removal.

---

### Phase D: Cross-Domain State Access (Optional — ongoing)

**Goal:** Define patterns for domains to read each other's state when needed, without breaking encapsulation.

**Patterns:**

1. **EventBus signals** — Publish state changes via L0 EventBus, other domains subscribe

2. **Selectors** — Expose specific selectors from domain stores for external reads

3. **Service-mediated access** — Services act as intermediaries for cross-domain state reads

**Forbidden:** Direct `import { useChatStore } from '@/domains/chat/stores/...'` from other domains — this violates the cross-domain guardrail. Use EventBus or selectors instead.

---

## Verification Checklist

### After Phase A:
- [ ] Each domain has `src/domains/<domain>/stores/use<Domain>Store.js`
- [ ] Stores use `src/core/createStore` and `src/core/signal` primitives
- [ ] Stores own only their domain's state (no cross-domain data)
- [ ] `npm test` passes (no regressions from store moves)

### After Phase B:
- [ ] All presenters/views importing from `@/modules/store/stores.js` updated to `@/domains/<domain>/stores/...`
- [ ] No new ESLint errors introduced
- [ ] depcruise: 0 new violations

### After Phase C (optional):
- [ ] No imports from `@/modules/store/stores.js` remain
- [ ] `npm test` → 1188 tests pass
- [ ] Architecture compliance verified

---

## Efficiency Notes

### Why This Order?
1. **Phase A first** — Creates the target structure. Without domain stores, subsequent phases have nowhere to migrate.
2. **Phase B second** — Updates code to use new stores. This is the "consumer" side of the migration.
3. **Phase C optional** — Only after all consumers have migrated. Removing the central store too early breaks the build.
4. **Phase D ongoing** — Cross-domain access patterns emerge naturally as domains interact.

### Risk Mitigation
- **Run tests after each domain** — Migrate one domain at a time (auth → chat → feed → ...), verify tests pass before moving to next
- **Keep central store as fallback** — During Phase B, both central and domain stores can coexist. Remove central store only after Phase B is complete for all domains.
- **Use codemods for import updates** — Script the import path changes from `@/modules/store/stores.js` to `@/domains/*/stores/...`
- **Update bootstrap.js last** — The entry point; changing it too early causes initialization errors

### Estimated Effort
| Phase | Duration | Key Deliverable |
|-------|----------|-----------------|
| A | 1 week | 9 domain stores created |
| B | 1–2 weeks | All imports updated to domain stores |
| C | 2–3 weeks (optional) | Central store removed |
| D | Ongoing | Cross-domain patterns documented |

**Total: 2–6 weeks** depending on whether central store removal is pursued.

---

## Git Strategy

```
# Before starting
git tag pre-domain-stores-migration

# After each domain migrated
git add src/domains/*/stores/*
git commit -m "feat: add use<Domain>Store to domains/<domain>/stores/"
git tag post-domain-<domain>-migration

# After all domains
git add docs/plans/domain-stores-migration-plan.md
git commit -m "docs: add domain stores migration plan"

# After central store removal (optional)
git tag pre-store-removal
# ... remove stores.js ...
git commit -m "doc: remove central store, all domains now own their state"
git tag post-store-removal
```

---

## Success Criteria

| Metric | Target |
|--------|--------|
| Domain stores created | 9/9 domains have `stores/use<Domain>Store.js` |
| Store test coverage | Existing tests pass with no regressions |
| Import updates | All `@/modules/store/stores.js` imports replaced or annotated |
| ESLint | 0 new errors |
| depcruise | 0 violations |
| Architecture compliance | L0/L1/L2 boundaries respected (stores use core primitives only) |

---