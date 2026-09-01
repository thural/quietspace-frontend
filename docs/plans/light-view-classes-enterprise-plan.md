# Light View Classes Enterprise Patterns — Implementation Plan

## Overview
This plan addresses the 5 Key Enterprise Patterns for Light View Classes as evaluated against the codebase. Each step targets a specific pattern weakness and includes test-driven implementation.

## Pattern 1: Preventing Memory Leaks
**Score: 7/10** — BaseView.destroy() is solid, but page-level cleanup is inconsistent.

### Step 1.1: Fix FeedPage.destroy() to recursively clean up children
- **Target**: `src/pages/feed/FeedPage.js`
- **Change**: Call `instance.destroy()` on the FeedContainerView instance instead of just removing root element
- **Rationale**: Ensures child views and their disposers are recursively torn down
- **Tests**: Run `npm test -- FeedPage` or relevant test suite; write unit test verifying recursive destroy on navigation

### Step 1.2: Fix AuthPage.destroy() consistency
- **Target**: `src/pages/auth/AuthPage.js`
- **Change**: Ensure `instance?.destroy()` properly chains BaseView.destroy() behavior
- **Rationale**: AuthPage already calls destroy correctly, verify consistency
- **Tests**: Verify existing tests pass

### Step 1.3: Verify Router destroy chain
- **Target**: `src/core/Router.js:106-109`
- **Change**: Confirm currentInstance.destroy() is called on route change (already present)
- **Tests**: Run router-related tests

## Pattern 2: Avoiding Heavy Repaints
**Score: 5/10** — FeedContainer._refresh() re-renders entirely; patchProps underutilized.

### Step 2.1: Implement incremental patchProps in FeedContainerView
- **Target**: `src/components/feed/FeedContainer.js`
- **Change**: Override `patchProps(prevProps, nextProps)` to update only changed DOM nodes instead of calling `this.render()` in `_refresh()`
- **Rationale**: Avoid full DOM reconstruction on feed data changes
- **Tests**: Write test verifying patchProps updates specific elements without full re-render

### Step 2.2: Add patchProps override to PostCardView for like count updates
- **Target**: `src/components/feed/post/PostCard.js`
- **Change**: Implement `patchProps()` to update only the interaction count display when props change
- **Rationale**: Targeted DOM updates instead of re-rendering entire post card
- **Tests**: Write test verifying like count updates without full re-render

### Step 2.3: Add patchProps override to NavbarView for auth state
- **Target**: `src/components/navbar/Navbar.js`
- **Change**: Implement `patchProps()` to toggle display state based on auth changes rather than using inline styles in mountChildren
- **Rationale**: Consistent pattern for state-driven DOM updates
- **Tests**: Write test verifying navbar display updates on auth state change without re-mount

## Pattern 3: Cross-Component Communication
**Score: 9/10** — Already well-implemented with EventBus and prop callbacks.

### Step 3.1: Verify no direct sibling view imports exist
- **Target**: Grep for sibling view imports across `src/components/`
- **Change**: Ensure all communication goes through EventBus or props (already compliant)
- **Tests**: Run existing communication pattern tests

### Step 3.2: Add typed EventBus event patterns
- **Target**: `src/core/EventBus.js` — Ensure all view event subscriptions use `on()` with proper cleanup via `autoDispose()`
- **Change**: Verify all event subscriptions in views follow the pattern: `this.autoDispose(on(EVENT.EVENT_NAME, handler))`
- **Tests**: Run EventBus integration tests

## Pattern 4: DOM Element Referencing
**Score: 10/10** — Fully compliant, no global `document.querySelector` found.

### Step 4.1: Maintain compliance — no changes needed
- **Target**: Verify all DOM queries use `this.element.querySelector()` or `this.$()`
- **Change**: Continue using BaseView.$() and $$() scoped methods
- **Tests**: Run DOM querying tests to confirm no regressions

## Pattern 5: Styling & CSS Separation
**Score: 7/10** — Good BEM naming but lacks CSS Modules, has inline styles.

### Step 5.1: Migrate inline styles to CSS classes
- **Target**: `src/components/feed/post/PostCardBase.js:23` — `textEl.style.cssText` inline styles
- **Change**: Create CSS class in `src/styles/feed.css` and apply via `className`
- **Rationale**: Separate styling from component logic
- **Tests**: Run visual regression or style tests

### Step 5.2: Enforce BEM naming convention across all CSS
- **Target**: All `src/styles/*.css` files
- **Change**: Review and standardize class names to BEM pattern (e.g., `.post-card__button--active` instead of `.post-interactions__btn--active` if inconsistent)
- **Rationale**: Strict naming convention enforcement
- **Tests**: Run CSS linting if available

### Step 5.3: Add CSS Modules configuration (Vite)
- **Target**: `vite.config.js`
- **Change**: Configure CSS Modules for scoped component styling
- **Rationale**: Modern CSS encapsulation
- **Tests**: Run build to verify CSS Modules compile correctly

### Step 5.4: Remove inline style attributes from templates
- **Target**: `src/components/navbar/Navbar.js` template inline styles, `src/components/feed/fragments/PostHeader.js` inline styles
- **Change**: Move all inline `style=` attributes to CSS classes
- **Rationale**: Full styling separation
- **Tests**: Verify styles apply correctly after removal