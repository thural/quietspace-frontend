# Architecture Violations Remediation Plan

## Overview

Systematic remediation of ~80+ violations found across 8 layered architecture rules.
Each step is self-contained: fix + test + commit.

## Steps

### Step 1: Fix L2 StompService — duplicate methods + lazy init
**Files:** `src/modules/websocket/stomp.js`
**Violations:** 5 duplicate method definitions; eager instantiation instead of lazy
**Fix:** Remove duplicate methods (lines 336-395 shadow lines 82-106); wrap singleton in lazy getter
**Test:** Verify singleton behavior, no duplicate methods, lazy initialization

### Step 2: Fix L2 alert() calls and DOM API leaks in services
**Files:** `src/services/hook/auth/signupFormService.js`, `activationFormService.js`, `src/services/hook/chat/chatMessagingService.js`, `chatQueryService.js`
**Violations:** `alert()` in services; `window.location.href` navigation in services
**Fix:** Replace `alert()` with `emit(EVENT.ERROR, ...)` or return error results; replace `window.location.href` with `RouterService.navigatePath()`
**Test:** Verify services emit events instead of showing alerts, use RouterService for navigation

### Step 3: Fix L2 duplicate service registrations in bootstrap.js
**Files:** `src/bootstrap.js`
**Violations:** `connectivity`, `persistence`, `config` registered twice
**Fix:** Remove duplicate `ServiceRegistry.register()` calls at lines 169-171
**Test:** Verify each service is registered exactly once

### Step 4: Fix L3 Presenters with DOM/browser access
**Files:** `NavMenuPresenter.js`, `ChatPanelPresenter.js`, `ChatCardPresenter.js`, `UserCardPresenter.js`, `UserQueryItemPresenter.js`, `ProfilePhotoModifierPresenter.js`
**Violations:** `document.createElement`, `window.location.pathname`, `window.history.pushState`
**Fix:** Move DOM creation to Views; inject route state via props/DI; use RouterService for navigation
**Test:** Verify Presenters have zero DOM/browser API access

### Step 5: Fix L3 Presenters importing Views
**Files:** `NavbarPresenter.js`, `NotificationListPresenter.js`
**Violations:** Presenters import and instantiate View classes
**Fix:** Move View creation to Factories; pass View references via DI or props
**Test:** Verify Presenters do not import from `src/components/`

### Step 6: Fix L5 ViewPresenterFactory try/catch + SignoutPage
**Files:** `src/core/ViewPresenterFactory.js`, `src/pages/auth/signout/SignoutPage.js`, `src/pages/auth/signout/hooks/useSignout.js`
**Violations:** `onInit` not wrapped in try/catch; business logic in page
**Fix:** Wrap `presenter.onInit()` in try/catch with fallback; extract signout logic to L2 service
**Test:** Verify error boundary catches onInit failures; verify signout page delegates to service

### Step 7: Fix L3 View event listener leaks (autoDispose)
**Files:** `EmojiInput.js`, `ListMenu.js`, `InputStyled.js`, `UserQueryItem.js`, `UserCard.js`, `NavItem.js`, `VirtualList.js`
**Violations:** `addEventListener` without `autoDispose`
**Fix:** Wrap all raw addEventListener calls with `this.autoDispose()`
**Test:** Verify destroy() cleans up all listeners

### Step 8: Fix L1 usePostData alert() calls
**Files:** `src/services/data/usePostData.js`
**Violations:** `alert()` on lines 116, 133
**Fix:** Replace with error result returns
**Test:** Verify functions return error results instead of showing alerts

### Step 9: Fix Animation violations
**Files:** `src/styles/shared.css`
**Violations:** `skeleton-pulse` animates `background-position`; missing `will-change`
**Fix:** Replace with `transform: translateX()` animation; add `will-change` hints
**Test:** Verify CSS uses only transform/opacity for animations

### Step 10: Fix L3 View-to-View cross-imports (systemic)
**Files:** ~20 View files that import sibling Views
**Violations:** Views import other Views directly
**Fix:** Refactor to use composition via Factories/props; this is the largest change
**Test:** Verify Views do not import sibling Views

### Step 11: Add Web Worker for STOMP payload parsing
**Files:** New worker file + `chatSocketService.js`, `notificationManager.js`
**Violations:** JSON.parse + Zod validation on main thread
**Fix:** Create parsing worker; offload payload validation
**Test:** Verify worker handles messages, main thread stays unblocked

### Step 12: Fix virtualization gaps
**Files:** `MessageList.js`, `NotificationList.js`
**Violations:** Rendering all items without virtualization
**Fix:** Wrap in VirtualListView or add DOM node limits
**Test:** Verify lists limit rendered DOM nodes

### Step 13: Fix Module Facades
**Files:** `src/modules/router/router.js`, `src/modules/utils/index.js`
**Violations:** Cross-module import in router; utils not unified
**Fix:** Remove router's ErrorService import (use local error handling); create unified UtilsService facade
**Test:** Verify router module has no cross-module imports; verify unified facade export

## Execution Order

Steps 1-3 (L2 fixes) → Steps 4-5 (L3 Presenter fixes) → Step 6 (L5 fixes) → Step 7 (event cleanup) → Steps 8-9 (L1/animation) → Steps 10-13 (larger refactors)
