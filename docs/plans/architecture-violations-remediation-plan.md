# Architecture Violations Remediation Plan

## Overview

Systematic remediation of ~80+ violations found across 8 layered architecture rules.
Each step is self-contained: fix + test + commit.

## Steps

### Step 1: Fix L2 StompService — duplicate methods + lazy init
**Files:** `src/modules/websocket/stomp.js`
**Status:** ✅ DONE
**Fix:** Removed 5 duplicate methods; replaced eager singleton with lazy Proxy-based singleton

### Step 2: Fix L2 alert() calls and DOM API leaks in services
**Files:** `src/services/hook/auth/signupFormService.js`, `activationFormService.js`, `src/services/hook/chat/chatMessagingService.js`, `chatQueryService.js`
**Status:** ✅ DONE
**Fix:** Replaced `alert()` with `emit(EVENT.ERROR, ...)` or error returns; replaced `window.location.href` with `RouterService.navigatePath()`

### Step 3: Fix L2 duplicate service registrations in bootstrap.js
**Files:** `src/bootstrap.js`
**Status:** ✅ DONE
**Fix:** Removed duplicate `ServiceRegistry.register()` calls for connectivity/persistence/config

### Step 4: Fix L3 Presenters with DOM/browser access
**Files:** `NavMenuPresenter.js`, `ChatPanelPresenter.js`, `ChatCardPresenter.js`, `UserCardPresenter.js`, `UserQueryItemPresenter.js`, `ProfilePhotoModifierPresenter.js`
**Status:** ✅ DONE
**Fix:** Moved DOM creation to Views; replaced `window.history.pushState`/`window.location.pathname` with props injection and RouterService

### Step 5: Fix L3 Presenters importing Views
**Files:** `NavbarPresenter.js`, `NotificationListPresenter.js`
**Status:** ✅ DONE
**Fix:** NavbarPresenter accepts `createBadge` via props; NotificationListPresenter returns card type strings instead of View instances; removed circular dependency in FollowNotification

### Step 6: Fix L5 ViewPresenterFactory try/catch + SignoutPage
**Files:** `src/core/ViewPresenterFactory.js`, `src/pages/auth/signout/SignoutPage.js`, `src/services/hook/auth/signoutService.js` (new)
**Status:** ✅ DONE
**Fix:** Wrapped `presenter.onInit()` in try/catch; extracted signout business logic to L2 signoutService

### Step 7: Fix L3 View event listener leaks (autoDispose)
**Files:** `EmojiInput.js`, `ListMenu.js`, `InputStyled.js`, `UserQueryItem.js`, `UserCard.js`, `NavItem.js`, `VirtualList.js`
**Status:** ✅ DONE
**Fix:** Wrapped all raw addEventListener calls with `this.autoDispose()`; added IntersectionObserver cleanup

### Step 8: Fix L1 usePostData alert() calls
**Files:** `src/services/data/usePostData.js`
**Status:** ✅ DONE
**Fix:** Replaced `alert()` with `{ error }` returns; replaced `navigate` parameter with `RouterService.navigatePath()`

### Step 9: Fix Animation violations
**Files:** `src/styles/shared.css`
**Status:** ✅ DONE
**Fix:** Replaced background-position animation with opacity-based skeleton pulse

### Step 10: Fix L3 View-to-View cross-imports (systemic)
**Status:** DEFERRED — ~20 Views import sibling Views; requires deep refactoring of component composition patterns

### Step 11: Add Web Worker for STOMP payload parsing
**Files:** `src/services/workers/payloadParser.worker.js` (new), `src/services/workers/payloadParserService.js` (new), `chatSocketService.js`, `notificationManager.js`
**Status:** ✅ DONE
**Fix:** Created web worker for JSON.parse + Zod validation; modified consumers to use async worker-based parsing

### Step 12: Fix virtualization gaps
**Files:** `src/components/shared/VirtualList.js`, `MessageList.js`, `NotificationList.js`
**Status:** ✅ DONE
**Fix:** Extended VirtualListView with infinite scroll props; replaced InfinateScrollContainer with VirtualListView in MessageList and NotificationList to limit DOM nodes

### Step 13: Fix Module Facades (router cross-module import, utils unified facade)
**Status:** ✅ DONE
**Fix:** Removed `ErrorService` import from router.js (cross-module violation); inlined fallback UI + event emission instead. Updated 13 files to import from `@/modules/utils` facade instead of direct sub-module paths.

## Execution Order

Steps 1-3 (L2 fixes) → Steps 4-5 (L3 Presenter fixes) → Step 6 (L5 fixes) → Step 7 (event cleanup) → Steps 8-9 (L1/animation) → Steps 11-13 (performance/module boundaries) → Step 10 (View-to-View cross-imports, deferred)
