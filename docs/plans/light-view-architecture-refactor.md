# Light View Architecture Refactor Plan

## Context

The codebase uses **Light View Classes** extending a shared `BaseView` ([`src/core/BaseView.js`](src/core/BaseView.js)). The four core architectural concepts were analyzed:

| Concept | Adherence | Issue |
|---|---|---|
| 1. Explicit Lifecycle | Strong | None |
| 2. Event Delegation | Inconsistent | ~15 components attach listeners directly to inner elements instead of delegating from the root |
| 3. Automatic Cleanup | Strong (DOM) / Weak (listeners) | Raw `addEventListener` calls are not wrapped in `autoDispose` — no real leak today (DOM nuked on destroy), but fragile and not idiomatic |
| 4. Data-Driven Props & Re-rendering | Weak | No `setProps`/`update` path; re-renders destroy+rebuild entire subtrees |

This plan addresses Concepts 2, 3, and 4.

## Test Baseline

- Command: `NODE_OPTIONS=--experimental-vm-modules jest`
- Result: **112 suites, 1020 tests, all passing.**
- ESLint: `npm run lint` must stay green.

---

## Step 1 — Defense-in-depth: autoDispose all raw `addEventListener` calls

Make every `addEventListener` registered in `bindEvents()` cleanup-safe by wrapping it in `autoDispose`, so listeners are explicitly removed even if future code changes reuse elements.

### Files to change

Components whose `bindEvents()` (or constructor/mountChildren) call `this.element.addEventListener` / `this.$(selector).addEventListener` without `autoDispose`:

- [src/components/shared/Clickable.js](src/components/shared/Clickable.js) — `bindEvents` click on `this.element`
- [src/components/shared/Overlay.js](src/components/shared/Overlay.js) — `bindEvents` clicks on `$('.overlay__backdrop')` + `$('.overlay__close')`
- [src/components/shared/ModalStyled.js](src/components/shared/ModalStyled.js) — `bindEvents` click on `$('.modal__backdrop')`
- [src/components/shared/OverlayWithStore.js](src/components/shared/OverlayWithStore.js) — `bindEvents` click on `this.element`
- [src/components/shared/CheckBox.js](src/components/shared/CheckBox.js) — `bindEvents` change on inner `input`
- [src/components/shared/SwitchStyled.js](src/components/shared/SwitchStyled.js) — `bindEvents` change on inner `input`
- [src/components/shared/HiddenFileInput.js](src/components/shared/HiddenFileInput.js) — `bindEvents` change on inner `fileInput`
- [src/components/shared/FormStyled.js](src/components/shared/FormStyled.js) — `bindEvents` submit on `this.element`
- [src/components/shared/TextInputStyled.js](src/components/shared/TextInputStyled.js) — `bindEvents` change on `this.element`
- [src/components/shared/TextAreaStyled.js](src/components/shared/TextAreaStyled.js) — `bindEvents` change on `this.element`
- [src/components/shared/PassInput.js](src/components/shared/PassInput.js) — `bindEvents` change on `this.element`
- [src/components/shared/InputStyled.js](src/components/shared/InputStyled.js) — `bindEvents` focus/blur/change/keydown on inner `input`
- [src/components/shared/CloseButtonStyled.js](src/components/shared/CloseButtonStyled.js) — `bindEvents` click on `this.element`
- [src/components/shared/CustomLink.js](src/components/shared/CustomLink.js) — `bindEvents` click on `this.element`
- [src/components/shared/buttons/*.js](src/components/shared/buttons) (CustomButton, DarkButton, GradientButton, LightButton, OutlineButton) — `bindEvents` click on `this.element`
- [src/components/profile/follow-section/FollowSection.js](src/components/profile/follow-section/FollowSection.js) — click on `this.element`
- [src/components/notification/NotificationContainer.js](src/components/notification/NotificationContainer.js) — click on `this.element`
- [src/components/profile/tabs/ProfileTabs.js](src/components/profile/tabs/ProfileTabs.js) — click on `this.element`
- [src/components/profile/tabs/UserProfileTabs.js](src/components/profile/tabs/UserProfileTabs.js) — click on `this.element`
- [src/components/feed/fragments/PostInteractions.js](src/components/feed/fragments/PostInteractions.js) — click on `this.element`
- [src/components/feed/fragments/ReplyInput.js](src/components/feed/fragments/ReplyInput.js) — click on `this.element`
- [src/components/feed/fragments/PostHeader.js](src/components/feed/fragments/PostHeader.js) — click on `this.element`
- [src/components/feed/fragments/PostContent.js](src/components/feed/fragments/PostContent.js) — click on `this.element`
- [src/components/feed/form/*](src/components/feed/form) (EditPostForm, CreateRepostForm, CreatePostForm, CreateCommentForm) — `modal.addEventListener('click', stopPropagation)`
- [src/components/feed/fragments/ToggleFormSection.js](src/components/feed/fragments/ToggleFormSection.js) — click on `$(input)`
- [src/components/feed/poll/PollForm.js](src/components/feed/poll/PollForm.js) — `removeBtn.addEventListener('click')`
- [src/components/chat/form/BatchSendForm.js](src/components/chat/form/BatchSendForm.js) — click on `this.element`
- [src/components/chat/message/MessageBox.js](src/components/chat/message/MessageBox.js) — mouseover/mouseout on `this.element`
- [src/components/chat/sidebar/ChatQuery.js](src/components/chat/sidebar/ChatQuery.js) — focusin/focusout on `this.element`
- [src/components/chat/message/ChatMenu.js](src/components/chat/message/ChatMenu.js) — click on inner `el`
- [src/components/notification/base/NotificationCard.js](src/components/notification/base/NotificationCard.js) — click on `this.element`
- [src/components/profile/UserProfileContainer.js](src/components/profile/UserProfileContainer.js) — click on inner `signoutBtn`
- [src/components/profile/searchbar/SearchBar.js](src/components/profile/searchbar/SearchBar.js) — focus/input/blur on inner `input`
- [src/components/settings/SettingContainer.js](src/components/settings/SettingContainer.js) — change on inner `bioInput`, click on inner `btn`

### Implementation detail

Pattern to apply:

```js
// Before
bindEvents() {
  this.element.addEventListener('click', handler);
}

// After
bindEvents() {
  this.element.addEventListener('click', handler);
  this.autoDispose(() => this.element.removeEventListener('click', handler));
}
```

Where the listener is attached to a scoped inner element via `this.$(...)`, capture the reference in a variable so removeEventListener can use the same reference.

### Verification

- Write/extend a test in `test/core/BaseView.test.js` that asserts `autoDispose` is called for raw addEventListener in a representative subclass, OR verify via a new integration-style test that a view's disposers count increases after `bindEvents()`.
- Run `npm run lint` and `NODE_OPTIONS=--experimental-vm-modules jest`. Commit.

---

## Step 2 — Migrate direct delegation to `this.delegate()` / `createDelegationTracker`

Replace the manual `e.target.closest('[data-action]')` click handlers in `bindEvents()` with the shared `this.delegate()` / `createDelegationTracker` helper, so all delegation is centralized and cleanup is automatic.

### Files to change

- [src/components/feed/fragments/PostInteractions.js](src/components/feed/fragments/PostInteractions.js) — convert manual closest() block to `this.delegate({ like, dislike, comment })`.
- [src/components/profile/follow-section/FollowSection.js](src/components/profile/follow-section/FollowSection.js)
- [src/components/notification/NotificationContainer.js](src/components/notification/NotificationContainer.js)
- [src/components/profile/tabs/ProfileTabs.js](src/components/profile/tabs/ProfileTabs.js)
- [src/components/profile/tabs/UserProfileTabs.js](src/components/profile/tabs/UserProfileTabs.js)
- [src/components/feed/fragments/ReplyInput.js](src/components/feed/fragments/ReplyInput.js)
- [src/components/feed/fragments/PostHeader.js](src/components/feed/fragments/PostHeader.js)
- [src/components/feed/fragments/PostContent.js](src/components/feed/fragments/PostContent.js)

### Implementation detail

Convert:

```js
bindEvents() {
  this.element.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    ...
  });
}
```

to:

```js
bindEvents() {
  this.delegate({ like: (e, t) => ..., dislike: (e, t) => ..., comment: (e, t) => ... });
}
```

Keep `stopPropagation` behaviors intact.

### Verification

- `test/components/PostInteractions.test.js` — verify existing assertions still pass with the delegate-based handler.
- Run lint + tests. Commit.

---

## Step 3 — Add `setProps` to BaseView for incremental prop updates

Add a `setProps(partial)` method on `BaseView` that merges new props and calls an overridable `patchProps(prevProps, nextProps)` hook, so subclasses can update only the affected DOM nodes instead of rebuilding.

### Files to change

- [src/core/BaseView.js](src/core/BaseView.js) — add:
  - `setProps(partial)`: merges into `this.props`, calls `this.patchProps(prev, next)` if defined, returns `this`.
  - `patchProps()` no-op default hook (subclasses override).
  - Update class JSDoc to document the new lifecycle extension.
- [test/core/BaseView.test.js](test/core/BaseView.test.js) — add tests:
  - `setProps` merges partial into props.
  - `setProps` invokes `patchProps` with prev and next props.
  - `patchProps` default is a no-op.

### Verification

Run `NODE_OPTIONS=--experimental-vm-modules jest test/core/BaseView.test.js`. Commit.

---

## Step 4 — Implement `patchProps` / incremental update in representative components

Demonstrate the incremental-update pattern in a few real components so it is a working template for the codebase. Focus on components that (a) are re-rendered today via full destroy+rebuild, or (b) are simple enough to benefit clearly.

### Files to change

- [src/components/shared/PostStats.js](src/components/shared/PostStats.js) — implement `patchProps` to update the like/dislike/comment count text nodes in place.
- [src/components/shared/CountdownTimer.js](src/components/shared/CountdownTimer.js) — `patchProps` updates `timeUpMessage` / restarts timer; already uses `autoDispose` for the interval.
- [src/components/shared/UserAvatar.js](src/components/shared/UserAvatar.js) — `patchProps` updates `src`/`chars`/`size` styles in place.

### Implementation detail

```js
patchProps(prev, next) {
  if (next.commentCount !== prev.commentCount) {
    // update only the comment node
  }
}
```

### Verification

- Add/extend component tests asserting `setProps({ commentCount: ... })` updates the DOM without adding/removing nodes.
- Run lint + tests. Commit.

---

## Step 5 — Refactor `_rerender()` methods to use `setProps` where possible

Replace full destroy+rebuild re-rendering with incremental `setProps` in the components that currently use the heavyweight pattern. For state that genuinely requires structural change (toggling form visibility), keep destroy+rebuild but route through `setProps` so the public API is unified.

### Files to change

- [src/components/feed/post/PostCard.js](src/components/feed/post/PostCard.js) — `_toggleCommentForm`, `_toggleRepostForm`, `_toggleEditForm` set internal flags and call `setProps({ _commentFormView: ... })`; `patchProps` re-mounts only the changed child slot. (Full subtree rebuild kept as fallback for error→success transitions.)
- [src/components/feed/comment/Comment.js](src/components/feed/comment/Comment.js) — same pattern for `_toggleCommentForm`.
- [src/components/feed/FeedContainer.js](src/components/feed/FeedContainer.js) and [src/components/chat/message/ChatPanel.js](src/components/chat/message/ChatPanel.js) — keep `_refresh()` (data re-fetch triggers full re-render) but document that `setProps` is the preferred path for prop-only changes.

### Verification

- Extend `test/components/PostCard.test.js` to assert toggling the edit form via the new `setProps`-based path still emits/wires `FORM_CLOSED` and closes correctly, and that `destroy()` runs disposers.
- Run full test suite. Commit.

---

## Step 6 — (Optional) Lint + full suite green + README/docs note

- `npm run lint`
- `NODE_OPTIONS=--experimental-vm-modules jest` — full 1020 tests still green (plus new tests).
- Add a short note to `docs/` or README documenting the `setProps`/`patchProps` re-render pattern, so future components adopt it.

### Verification

Run lint + full suite. Commit final.

---

## Non-goals

- Not migrating form-input `focus`/`blur`/`change`/`keydown` (these are legitimately element-specific and stable).
- Not forcing every component onto `setProps` — introducing the pattern + 3 template components is sufficient to establish the convention.
- Not touching services (`StompService`, `useChatSocket`, `createProfileSettings`) unless a test fails — their subscriptions are managed via scoped emitters / store.destroy() already.

## Ordering & safety

Steps 1–2 harden cleanup/delegation first (no behavior change → low risk, protects against Step 5 refactors). Step 3 adds a non-breaking extension to BaseView. Steps 4–5 progressively adopt it in components with tests in place.
