# Light View Classes Migration Plan

## Goal

Migrate the UI component layer from factory functions (`function Comp() { return { mount, destroy } }`) to Light View Classes (`class Comp extends BaseView { template(), render(), bindEvents(), destroy() }`).

**Expected gains:**
- ~30-40% less boilerplate per component (automatic cleanup via `this.children` and `this.disposers`)
- ~20-35% less memory per instance (prototype methods vs closure allocations)
- Consistent lifecycle: `constructor → render → mountChildren → bindEvents → destroy`
- Event delegation by default (single listener on `this.element`)
- Foundation for composition, mixins, and TypeScript migration

**Scope:** 132 component files across 8 directories.

---

## Architecture

### BaseView (replaces BaseComponent.js)

```js
export class BaseView {
  constructor(props = {}) {
    this.props = props;
    this.element = null;
    this.children = [];
    this.disposers = [];
  }

  template() { return '<div></div>'; }

  render() {
    const t = document.createElement('template');
    t.innerHTML = this.template().trim();
    this.element = t.content.firstElementChild;
    this.mountChildren();
    this.bindEvents();
    return this.element;
  }

  mountChildren() {}
  bindEvents() {}

  autoDispose(cleanupFn) { this.disposers.push(cleanupFn); }

  destroy() {
    this.children.forEach(c => c.destroy());
    this.children = [];
    this.disposers.forEach(fn => fn());
    this.disposers = [];
    if (this.element?.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    this.element = null;
  }
}
```

### Migration Rules

1. **Each factory function → class extends BaseView**
2. **Closure state → `this.*` properties**
3. **`mount(container)` → `render()` + `container.appendChild(this.element)`**
4. **Individual `addEventListener` → `this.element.addEventListener` + delegation via `data-action`**
5. **Manual child tracking → `this.children.push(child)`**
6. **Manual listener cleanup → `this.autoDispose(unsubFn)`**
7. **No Shadow DOM, no Custom Elements registry** — pure DOM, scoped via `this.element.querySelector`

---

## Phase 0: Foundation (BaseView + Router Integration)

### Step 0.1: Create `src/core/BaseView.js`

- New file with the BaseView class above
- Add `escapeHtml()` as a static or instance method (move from `escapeHtml.js`)
- Add `$(selector)` / `$$(selector)` shorthand for scoped queries on `this.element`

### Step 0.2: Create adapter for backward compatibility

- Export a `toFactory(Class, props)` helper that wraps a BaseView subclass into the old `{ mount, destroy }` interface
- This allows incremental migration: new classes can be used inside old factory parents and vice versa

### Step 0.3: Integrate BaseView with Router

- Update `Router.js` to support both old factory functions and new BaseView classes
- In `render()`, detect if `Component` is a class (via `Component.prototype?.render`) or factory, and call accordingly

### Step 0.4: Update tests

- Add tests for BaseView: render, mountChildren, bindEvents, destroy, autoDispose, children cleanup

### Commit: `feat(core): add BaseView class and backward-compatible adapter`

---

## Phase 1: Shared Leaf Components (26 components)

Leaf components have 0 children. Lowest risk, highest repetition — ideal for establishing the migration pattern.

### Step 1.1: Styled primitives (8 files)

These are pure render, no events, no children. Simplest possible migration.

| File | Current | Change |
|------|---------|--------|
| `LoaderStyled.js` | Factory → `return div` | `class extends BaseView { template() }` |
| `DefaultContainer.js` | Factory → wraps children | `mountChildren()` appends children |
| `FlexStyled.js` | Factory → flex div | `template()` returns flex div |
| `NavStyled.js` | Factory → nav element | `template()` returns `<nav>` |
| `FormStyled.js` | Factory → form element | `template()` returns `<form>`, `bindEvents()` for submit |
| `InputBoxStyled.js` | Factory → styled input wrapper | `mountChildren()` |
| `InputBoxStyledWrapper.js` | Factory → wrapper div | `template()` |
| `BoxStyled.js` | Factory → styled div | `template()` |

### Step 1.2: Input components (5 files)

| File | Current | Change |
|------|---------|--------|
| `TextInputStyled.js` | Factory, value prop, onChange callback | `bindEvents()` delegates input event |
| `TextAreaStyled.js` | Factory, value prop, onChange callback | `bindEvents()` delegates input event |
| `PassInput.js` | Factory, password input | `bindEvents()` for input |
| `SwitchStyled.js` | Factory, checkbox toggle | `bindEvents()` on checkbox change |
| `CheckBox.js` | Factory, checkbox | `bindEvents()` on change |

### Step 1.3: Button components (5 files)

| File | Current | Change |
|------|---------|--------|
| `GradientButton.js` | Factory, onClick | `bindEvents()` click delegation |
| `OutlineButton.js` | Factory, onClick | Same |
| `DarkButton.js` | Factory, onClick | Same |
| `LightButton.js` | Factory, onClick | Same |
| `CustomButton.js` | Factory, onClick | Same |

### Step 1.4: UI primitives (8 files)

| File | Current | Change |
|------|---------|--------|
| `Clickable.js` | Factory, children, onClick | `mountChildren()`, `bindEvents()` |
| `Conditional.js` | Factory, conditional render | `mountChildren()` with conditional |
| `Typography.js` | Factory, text + tag | `template()` with dynamic tag |
| `CloseButtonStyled.js` | Factory, onClick | `bindEvents()` click |
| `PrivateBlock.js` | Factory, private content | `template()` |
| `FullLoadingOverlay.js` | Factory, loading overlay | `template()` |
| `OverlayWithStore.js` | Factory, reads theme store | `bindEvents()` subscribe via `autoDispose` |
| `HiddenFileInput.js` | Factory, file input | `bindEvents()` for file change |

### Step 1.5: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(shared-leaf): migrate 26 leaf components to BaseView classes`

---

## Phase 2: Shared Composite Components (25 components)

Components with 1-6 children. Requires `mountChildren()` pattern and parent-child lifecycle.

### Step 2.1: Avatar and user components (5 files)

| File | Current | Change |
|------|---------|--------|
| `UserAvatar.js` | Factory, 0 children | `template()` |
| `UserAvatarPhoto.js` | Factory, 0 children | `template()` |
| `UserDetails.js` | Factory, 0 children | `template()` |
| `UserCard.js` | Factory, 2 children (UserAvatarPhoto + UserDetails) | `mountChildren()` creates + tracks both |
| `UserQueryItem.js` | Factory, 1 child (UserCard) | `mountChildren()` |

### Step 2.2: Overlay and modal components (3 files)

| File | Current | Change |
|------|---------|--------|
| `Overlay.js` | Factory, backdrop + content + close btn, 2 listeners | `template()` with `data-action="close"`, `bindEvents()` delegation |
| `ModalStyled.js` | Factory, backdrop + modal + children | `template()`, `mountChildren()` |
| `ListMenu.js` | Factory, 3 listeners (menu open/close/click outside) | `bindEvents()` delegation with `data-action` |

### Step 2.3: Error and skeleton components (6 files)

| File | Current | Change |
|------|---------|--------|
| `ErrorComponent.js` | Factory | `template()` |
| `ErrorMessage.js` | Factory | `template()` |
| `ErrorContainer.js` | Factory | `template()` |
| `PostSkeleton.js` | Factory | `template()` |
| `PostMessageSkeleton.js` | Factory | `template()` |
| `NotificationSkeleton.js` | Factory | `template()` |

### Step 2.4: Utility composites (5 files)

| File | Current | Change |
|------|---------|--------|
| `EmojiText.js` | Factory, 0 children | `template()` |
| `PhotoDisplay.js` | Factory, 0 children | `template()` |
| `EmojiInput.js` | Factory, 2 elements, 2 listeners | `bindEvents()` delegation |
| `CountdownTimer.js` | Factory, timer via `autoDispose` | `bindEvents()`, `autoDispose(() => clearInterval(...))` |
| `CustomLink.js` | Factory, click listener | `bindEvents()` |

### Step 2.5: Virtual scrolling (3 files)

| File | Current | Change |
|------|---------|--------|
| `VirtualList.js` | Factory, IntersectionObserver + scroll listener | `bindEvents()`, `autoDispose` for observer disconnect |
| `InfinateScrollContainer.js` | Factory, IntersectionObserver | `bindEvents()`, `autoDispose` for observer |
| `ComponentList.js` | Factory, renders list of components | `mountChildren()` loop |

### Step 2.6: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(shared-composite): migrate 22 shared composite components to BaseView classes`

---

## Phase 3: Feed Components (40 files)

Highest complexity — 3-8 children per component, event delegation, real-time updates.

### Step 3.1: Feed fragments (13 files)

Leaf-level feed components used by PostCard and CommentBox.

| File | Current | Change |
|------|---------|--------|
| `PostHeader.js` | Factory, 1 child (UserCard) | `mountChildren()` |
| `PostContent.js` | Factory, 1 child (PhotoDisplay) | `mountChildren()` |
| `PostMenu.js` | Factory, 3 listeners (edit, delete, repost) | `bindEvents()` delegation `data-action` |
| `PostStats.js` | Factory | `template()` |
| `LikeToggle.js` | Factory, `data-action="like"` | `template()` with delegation-ready markup |
| `DislikeToggle.js` | Factory, `data-action="dislike"` | Same |
| `CommentToggle.js` | Factory, `data-action="comment"` | Same |
| `ShareMenu.js` | Factory, 1 child (ListMenu) | `mountChildren()` |
| `PostInteractions.js` | Factory, 5 children, delegation already exists | `mountChildren()` + delegated `bindEvents()` |
| `ReplyInput.js` | Factory | `template()` + `bindEvents()` |
| `ToggleFormSection.js` | Factory | `template()` + `bindEvents()` |
| `ComboMenu.js` | Factory | `template()` + `bindEvents()` |
| `FormControls.js` | Factory, 2 buttons | `bindEvents()` delegation |

### Step 3.2: Post card components (6 files)

| File | Current | Change |
|------|---------|--------|
| `PostCard.js` | Factory, 4-8 children, root click listener | `mountChildren()`, `bindEvents()` delegation |
| `PostCardBase.js` | Factory, base card variant | Same pattern |
| `PostMessageCard.js` | Factory, 3 children | `mountChildren()` |
| `PostReplyCard.js` | Factory, 4 children | `mountChildren()` |
| `PostLoader.js` | Factory, 1 child (PostSkeleton) | `mountChildren()` |
| `PostList.js` | Factory, uses VirtualList | `mountChildren()` creates VirtualList |

### Step 3.3: Comment components (7 files)

| File | Current | Change |
|------|---------|--------|
| `Comment.js` | Factory, 3 children | `mountChildren()` |
| `CommentReply.js` | Factory, 3 children | `mountChildren()` |
| `CommentPanel.js` | Factory, 1-N children (CommentList) | `mountChildren()` loop |
| `CommentList.js` | Factory, renders list | `mountChildren()` |
| `CommentControls.js` | Factory, 2-3 buttons | `bindEvents()` delegation |
| `CommentForm.js` | Factory, 2 children | `mountChildren()` |
| `CommentReplyForm.js` | Factory | `template()` + `bindEvents()` |

### Step 3.4: Form components (6 files)

| File | Current | Change |
|------|---------|--------|
| `CreatePostForm.js` | Factory, 6-8 children, modal overlay | `mountChildren()`, `bindEvents()` delegation |
| `CreateCommentForm.js` | Factory, 4-5 children | `mountChildren()` |
| `CreateRepostForm.js` | Factory, 3 children | `mountChildren()` |
| `EditPostForm.js` | Factory, 4-5 children | `mountChildren()` |
| `EditCommentForm.js` | Factory, 3 children | `mountChildren()` |
| `PollForm.js` | Factory | `template()` + `bindEvents()` |

### Step 3.5: Container components (3 files)

| File | Current | Change |
|------|---------|--------|
| `FeedContainer.js` | Factory, 3-5 children, async data loading | `mountChildren()`, `autoDispose` for subscriptions |
| `PostContainer.js` | Factory, wraps PostCard | `mountChildren()` |
| `RepostCard.js` | Factory, 3 children | `mountChildren()` |

### Step 3.6: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(feed): migrate 40 feed components to BaseView classes`

---

## Phase 4: Chat Components (14 files)

Real-time messaging — heavy event listener usage, WebSocket integration.

### Step 4.1: Chat sidebar (4 files)

| File | Current | Change |
|------|---------|--------|
| `ChatSidebar.js` | Factory, 2 children | `mountChildren()` |
| `ChatCard.js` | Factory, click listener | `bindEvents()` delegation |
| `ChatQuery.js` | Factory, 1 child | `mountChildren()` |
| `ChatQueryInput.js` | Factory, input listener | `bindEvents()` |

### Step 4.2: Chat message components (8 files)

| File | Current | Change |
|------|---------|--------|
| `ChatPanel.js` | Factory, 3-4 children, async data | `mountChildren()`, `autoDispose` |
| `MessageList.js` | Factory, 1-N children (MessageBox) | `mountChildren()` loop |
| `MessageBox.js` | Factory, 3 listeners (hover, delete) | `bindEvents()` delegation `data-action` |
| `MessageInput.js` | Factory, 2 listeners (input, send) | `bindEvents()` delegation |
| `ChatHeadline.js` | Factory, 1 child | `mountChildren()` |
| `ChatMenu.js` | Factory, 4 listeners (mute, remove, block, report) | `bindEvents()` delegation `data-action` |
| `ChatPlaceholder.js` | Factory | `template()` |
| `Placeholder.js` | Factory | `template()` |

### Step 4.3: Chat container and form (2 files)

| File | Current | Change |
|------|---------|--------|
| `ChatContainer.js` | Factory, 1-2 children | `mountChildren()` |
| `BatchSendForm.js` | Factory | `template()` + `bindEvents()` |

### Step 4.4: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(chat): migrate 14 chat components to BaseView classes`

---

## Phase 5: Auth, Navbar, Notification, Profile, Settings (27 files)

Page-level containers — highest child counts (7-10), async data loading, overlay management.

### Step 5.1: Auth components (4 files)

| File | Current | Change |
|------|---------|--------|
| `AuthContainer.js` | Factory, 4-6 children, form switching | `mountChildren()` with dynamic panel swap |
| `LoginForm.js` | Factory, 4-6 children, hook integration | `mountChildren()`, `autoDispose` for hook subscriptions |
| `SignupForm.js` | Factory, 4-6 children | Same pattern |
| `ActivationForm.js` | Factory, 3-4 children | `mountChildren()` |

### Step 5.2: Navbar components (3 files)

| File | Current | Change |
|------|---------|--------|
| `Navbar.js` | Factory, 6-7 children (5 NavItem + NavMenu) | `mountChildren()` |
| `NavMenu.js` | Factory, 1 child (ListMenu) | `mountChildren()` |
| `NavItem.js` | Factory, click listener | `bindEvents()` |

### Step 5.3: Notification components (6 files)

| File | Current | Change |
|------|---------|--------|
| `NotificationContainer.js` | Factory, 2-4 children, async data | `mountChildren()`, `autoDispose` |
| `NotificationList.js` | Factory, 1-N children | `mountChildren()` loop |
| `NotificationCard.js` | Factory, 1-2 children, IntersectionObserver | `mountChildren()`, `autoDispose` for observer |
| `FollowNotification.js` | Factory | `template()` + `bindEvents()` |
| `CommentNotification.js` | Factory | `template()` + `bindEvents()` |
| `PostNotification.js` | Factory | `template()` + `bindEvents()` |

### Step 5.4: Profile components (11 files)

| File | Current | Change |
|------|---------|--------|
| `ProfileContainer.js` | Factory, 7-10 children, async `Promise.all` | `mountChildren()`, `autoDispose` |
| `UserProfileContainer.js` | Factory, 7-9 children, async data | Same |
| `UserPostList.js` | Factory, 1 child (PostList) | `mountChildren()` |
| `FollowSection.js` | Factory, 2 listeners (followings, followers counts) | `bindEvents()` delegation |
| `UserConnections.js` | Factory, 1 child (UserQueryList) | `mountChildren()` |
| `UserQueryList.js` | Factory, N children | `mountChildren()` loop |
| `ProfileTabs.js` | Factory, tab switching with panel swap | `bindEvents()` delegation, `renderPanel()` destroys old |
| `UserProfileTabs.js` | Factory, tab switching | Same pattern |
| `SearchBar.js` | Factory, input listener | `bindEvents()` |
| `UserDetailsSection.js` | Factory, 1 child (UserCard) | `mountChildren()` |
| `ProfileControls.js` | Factory, 2 buttons | `bindEvents()` delegation |

### Step 5.5: Settings components (3 files)

| File | Current | Change |
|------|---------|--------|
| `SettingContainer.js` | Factory, 3-5 children, tab switching | `mountChildren()`, `bindEvents()` |
| `SettingsPanel.js` | Factory, form fields | `template()` + `bindEvents()` |
| `ProfilePhotoModifier.js` | Factory, file input + preview | `bindEvents()` delegation |

### Step 5.6: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(pages): migrate auth, navbar, notification, profile, settings components to BaseView classes`

---

## Phase 6: Cleanup and Dead Code Removal

### Step 6.1: Remove dead code

- Delete `src/core/BaseComponent.js` (replaced by BaseView)
- Delete `src/core/Signal.js` (unused)
- Delete `src/core/delegation.js` (delegation now built into BaseView pattern)
- Remove unused imports of old utilities

### Step 6.2: Remove the adapter

- Remove `toFactory()` adapter once all components are migrated
- Verify no factory-function components remain

### Step 6.3: Final audit

- Run `npm run build` — zero warnings
- Run `jest` — all tests pass
- Grep for remaining `export function` in `src/components/` — should be zero
- Grep for remaining `document.createElement` that should use `template()` — flag for review

### Step 6.4: Commit

- `refactor(cleanup): remove dead BaseComponent, Signal, delegation, and factory-function remnants`

---

## Migration Recipe (per component)

For each component, apply this transformation:

**Before (factory function):**
```js
export function MyComponent({ prop, onClick } = {}) {
  let root = null;
  let childInstance = null;
  let handler = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'my-component';

      const child = document.createElement('span');
      child.textContent = prop;
      root.appendChild(child);

      childInstance = SomeChild({ data: prop });
      childInstance.mount(root);

      handler = () => onClick?.(prop);
      root.addEventListener('click', handler);

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handler) root.removeEventListener('click', handler);
      childInstance?.destroy();
      root?.remove();
      root = null;
      handler = null;
      childInstance = null;
    }
  };
}
```

**After (BaseView class):**
```js
import { BaseView } from '@/core/BaseView';

export class MyComponent extends BaseView {
  constructor({ prop, onClick } = {}) {
    super({ prop, onClick });
  }

  template() {
    return `
      <div class="my-component">
        <span class="my-component__label"></span>
      </div>
    `;
  }

  mountChildren() {
    const label = this.element.querySelector('.my-component__label');
    label.textContent = this.props.prop;

    const child = new SomeChild({ data: this.props.prop });
    this.element.appendChild(child.render());
    this.children.push(child);
  }

  bindEvents() {
    this.element.addEventListener('click', (e) => {
      const action = e.target.closest('[data-action]');
      if (!action) return;
      if (action.dataset.action === 'select') {
        this.props.onClick?.(this.props.prop);
      }
    });
  }
}
```

**Key differences:**
- No manual `root` variable — `this.element` is the root
- No manual `handler` cleanup — `destroy()` handles it recursively
- No manual child tracking — `this.children.push(child)` does it
- `template()` returns HTML string (parsed once via `<template>` tag cloning)
- `bindEvents()` attaches to `this.element` (event delegation ready)

---

## Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| Breaking existing functionality | Each phase runs `npm run build` + `jest` before commit |
| Memory leaks from forgotten cleanup | BaseView's `destroy()` recursively cleans children + disposers |
| Performance regression from template parsing | `<template>` cloning is faster than `createElement` chains |
| Incomplete migration leaving mixed patterns | Phase 6 audit greps for remaining `export function` in components |
| Router breaking during migration | Phase 0 adds adapter for backward compatibility |

---

## File Count Summary

| Phase | Components | Risk | Est. Effort |
|-------|-----------|------|-------------|
| Phase 0: Foundation | 1 (BaseView) | Low | 1 step |
| Phase 1: Shared leaf | 26 | Low | 5 steps |
| Phase 2: Shared composite | 22 | Low-Med | 6 steps |
| Phase 3: Feed | 40 | Medium | 6 steps |
| Phase 4: Chat | 14 | Medium | 4 steps |
| Phase 5: Pages | 27 | Medium | 6 steps |
| Phase 6: Cleanup | — | Low | 4 steps |
| **Total** | **132** | | **32 steps** |

---

## Success Criteria

- [ ] All 132 components extend `BaseView`
- [ ] Zero `export function` in `src/components/`
- [ ] Zero manual `removeEventListener` calls in `src/components/`
- [ ] Zero manual `root = null` / `root?.remove()` in `src/components/`
- [ ] `npm run build` succeeds with zero warnings
- [ ] `jest` passes all tests
- [ ] `BaseComponent.js`, `Signal.js`, `delegation.js` deleted
- [ ] Memory usage measurable improvement on mobile (Lighthouse audit)
