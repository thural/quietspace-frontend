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
8. **No backward-compatible adapters** — all components migrate fully before their parents

### Dependency Order (Bottom-Up)

Components must be migrated in strict dependency order: **children before parents**. This eliminates the need for any compatibility layers or adapters.

```
Phase 1: Shared leaf components (0 children)
    ↓
Phase 2: Shared composite components (children are Phase 1 classes)
    ↓
Phase 3: Feed fragments → feed cards → feed forms → feed containers
    ↓
Phase 4: Chat sidebar → chat messages → chat containers
    ↓
Phase 5: Auth, navbar, notification, profile, settings (children are Phase 1-4 classes)
    ↓
Phase 6: Cleanup dead code
```

When a parent component is migrated, **all its children are already BaseView classes**. No bridging needed.

---

## Phase 0: Foundation (BaseView + Router)

### Step 0.1: Create `src/core/BaseView.js`

- New file with the BaseView class above
- Add `escapeHtml()` as a static method (moved from `escapeHtml.js`)
- Add `$(selector)` / `$$(selector)` shorthand for scoped queries on `this.element`

### Step 0.2: Update Router to support BaseView classes

- In `Router.js`, the `render()` function currently calls `Component()` (factory) then `instance.mount(outlet)`
- Update to detect if `Component` is a class or factory:
  - If `Component.prototype?.render` is a function → it's a BaseView class: `instance = new Component(); outlet.appendChild(instance.render());`
  - Otherwise → it's a factory: `instance = Component(); instance.mount(outlet);`
- This allows the Router to work with both patterns during migration (not as an adapter, but as dual dispatch at the Router level only)

### Step 0.3: Add tests for BaseView

- Test `render()` creates element from template
- Test `mountChildren()` called during render
- Test `bindEvents()` called during render
- Test `autoDispose()` callbacks run on destroy
- Test `children` are destroyed recursively
- Test `element` is removed from DOM on destroy
- Test `$(selector)` and `$$(selector)` scope to `this.element`

### Commit: `feat(core): add BaseView class and update Router for dual dispatch`

---

## Phase 1: Shared Leaf Components (26 components)

Leaf components have 0 children. Lowest risk, highest repetition — establishes the migration pattern.

### Step 1.1: Styled primitives (8 files)

Pure render, no events, no children. Simplest possible migration.

| File | Current | Change |
|------|---------|--------|
| `LoaderStyled.js` | Factory → `return div` | `class extends BaseView { template() }` |
| `DefaultContainer.js` | Factory → wraps children | `mountChildren()` appends `this.props.children` |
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

## Phase 2: Shared Composite Components (22 components)

Components with 1-6 children. All children are already Phase 1 BaseView classes.

### Step 2.1: Avatar and user components (5 files)

| File | Children | Change |
|------|----------|--------|
| `UserAvatar.js` | 0 | `template()` |
| `UserAvatarPhoto.js` | 0 | `template()` |
| `UserDetails.js` | 0 | `template()` |
| `UserCard.js` | 2 (UserAvatarPhoto + UserDetails) | `mountChildren()` creates both via `new`, tracks via `this.children.push()` |
| `UserQueryItem.js` | 1 (UserCard) | `mountChildren()` |

### Step 2.2: Overlay and modal components (3 files)

| File | Children | Change |
|------|----------|--------|
| `Overlay.js` | 0, 2 listeners | `template()` with `data-action="close"`, `bindEvents()` delegation |
| `ModalStyled.js` | N children | `template()`, `mountChildren()` |
| `ListMenu.js` | N children, 3 listeners | `bindEvents()` delegation with `data-action` |

### Step 2.3: Error and skeleton components (6 files)

| File | Change |
|------|--------|
| `ErrorComponent.js` | `template()` |
| `ErrorMessage.js` | `template()` |
| `ErrorContainer.js` | `template()` |
| `PostSkeleton.js` | `template()` |
| `PostMessageSkeleton.js` | `template()` |
| `NotificationSkeleton.js` | `template()` |

### Step 2.4: Utility composites (5 files)

| File | Change |
|------|--------|
| `EmojiText.js` | `template()` |
| `PhotoDisplay.js` | `template()` |
| `EmojiInput.js` | `bindEvents()` delegation |
| `CountdownTimer.js` | `bindEvents()`, `autoDispose(() => clearInterval(...))` |
| `CustomLink.js` | `bindEvents()` |

### Step 2.5: Virtual scrolling (3 files)

| File | Change |
|------|--------|
| `VirtualList.js` | `bindEvents()`, `autoDispose` for observer disconnect |
| `InfinateScrollContainer.js` | `bindEvents()`, `autoDispose` for observer |
| `ComponentList.js` | `mountChildren()` loop |

### Step 2.6: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(shared-composite): migrate 22 shared composite components to BaseView classes`

---

## Phase 3: Feed Components (40 files)

Highest complexity. Migrated in strict dependency order: fragments → cards → forms → containers.

### Step 3.1: Feed fragments (13 files)

Leaf-level feed components. All children (UserCard, ListMenu, etc.) are already Phase 1-2 classes.

| File | Change |
|------|--------|
| `PostHeader.js` | `mountChildren()` — creates `new UserCard(...)`, tracks |
| `PostContent.js` | `mountChildren()` — creates `new PhotoDisplay(...)` |
| `PostMenu.js` | `bindEvents()` delegation `data-action` |
| `PostStats.js` | `template()` |
| `LikeToggle.js` | `template()` with `data-action="like"` |
| `DislikeToggle.js` | `template()` with `data-action="dislike"` |
| `CommentToggle.js` | `template()` with `data-action="comment"` |
| `ShareMenu.js` | `mountChildren()` — creates `new ListMenu(...)` |
| `PostInteractions.js` | `mountChildren()` (5 children), delegated `bindEvents()` |
| `ReplyInput.js` | `template()` + `bindEvents()` |
| `ToggleFormSection.js` | `template()` + `bindEvents()` |
| `ComboMenu.js` | `template()` + `bindEvents()` |
| `FormControls.js` | `bindEvents()` delegation |

### Step 3.2: Post card components (6 files)

All children are Phase 1-3.1 classes.

| File | Change |
|------|--------|
| `PostCard.js` | `mountChildren()` (4-8 children), `bindEvents()` delegation |
| `PostCardBase.js` | Same pattern |
| `PostMessageCard.js` | `mountChildren()` (3 children) |
| `PostReplyCard.js` | `mountChildren()` (4 children) |
| `PostLoader.js` | `mountChildren()` — creates `new PostSkeleton()` |
| `PostList.js` | `mountChildren()` — creates `new VirtualList(...)` |

### Step 3.3: Comment components (7 files)

| File | Change |
|------|--------|
| `Comment.js` | `mountChildren()` (3 children) |
| `CommentReply.js` | `mountChildren()` (3 children) |
| `CommentPanel.js` | `mountChildren()` loop (N CommentBox children) |
| `CommentList.js` | `mountChildren()` loop |
| `CommentControls.js` | `bindEvents()` delegation |
| `CommentForm.js` | `mountChildren()` (2 children) |
| `CommentReplyForm.js` | `template()` + `bindEvents()` |

### Step 3.4: Form components (6 files)

| File | Change |
|------|--------|
| `CreatePostForm.js` | `mountChildren()` (6-8 children), `bindEvents()` delegation |
| `CreateCommentForm.js` | `mountChildren()` (4-5 children) |
| `CreateRepostForm.js` | `mountChildren()` (3 children) |
| `EditPostForm.js` | `mountChildren()` (4-5 children) |
| `EditCommentForm.js` | `mountChildren()` (3 children) |
| `PollForm.js` | `template()` + `bindEvents()` |

### Step 3.5: Container components (3 files)

All children are now BaseView classes.

| File | Change |
|------|--------|
| `FeedContainer.js` | `mountChildren()` (3-5 children), `autoDispose` for subscriptions |
| `PostContainer.js` | `mountChildren()` — creates `new PostCard(...)` |
| `RepostCard.js` | `mountChildren()` (3 children) |

### Step 3.6: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(feed): migrate 40 feed components to BaseView classes`

---

## Phase 4: Chat Components (14 files)

### Step 4.1: Chat sidebar (4 files)

| File | Change |
|------|--------|
| `ChatSidebar.js` | `mountChildren()` (2 children) |
| `ChatCard.js` | `bindEvents()` delegation |
| `ChatQuery.js` | `mountChildren()` (1 child) |
| `ChatQueryInput.js` | `bindEvents()` |

### Step 4.2: Chat message components (8 files)

| File | Change |
|------|--------|
| `ChatPanel.js` | `mountChildren()` (3-4 children), `autoDispose` |
| `MessageList.js` | `mountChildren()` loop (N MessageBox children) |
| `MessageBox.js` | `bindEvents()` delegation `data-action` |
| `MessageInput.js` | `bindEvents()` delegation |
| `ChatHeadline.js` | `mountChildren()` (1 child) |
| `ChatMenu.js` | `bindEvents()` delegation `data-action` (mute, remove, block, report) |
| `ChatPlaceholder.js` | `template()` |
| `Placeholder.js` | `template()` |

### Step 4.3: Chat container and form (2 files)

| File | Change |
|------|--------|
| `ChatContainer.js` | `mountChildren()` (1-2 children) |
| `BatchSendForm.js` | `template()` + `bindEvents()` |

### Step 4.4: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(chat): migrate 14 chat components to BaseView classes`

---

## Phase 5: Auth, Navbar, Notification, Profile, Settings (27 files)

Page-level containers. All children are Phase 1-4 classes.

### Step 5.1: Auth components (4 files)

| File | Change |
|------|--------|
| `AuthContainer.js` | `mountChildren()` with dynamic panel swap (form switching via destroying old panel, creating new) |
| `LoginForm.js` | `mountChildren()` (4-6 children), `autoDispose` for hook subscriptions |
| `SignupForm.js` | Same pattern |
| `ActivationForm.js` | `mountChildren()` (3-4 children) |

### Step 5.2: Navbar components (3 files)

| File | Change |
|------|--------|
| `Navbar.js` | `mountChildren()` (5 NavItem + NavMenu) |
| `NavMenu.js` | `mountChildren()` (1 child ListMenu) |
| `NavItem.js` | `bindEvents()` |

### Step 5.3: Notification components (6 files)

| File | Change |
|------|--------|
| `NotificationContainer.js` | `mountChildren()` (2-4 children), `autoDispose` |
| `NotificationList.js` | `mountChildren()` loop (N notification children) |
| `NotificationCard.js` | `mountChildren()` (1-2 children), `autoDispose` for IntersectionObserver |
| `FollowNotification.js` | `template()` + `bindEvents()` |
| `CommentNotification.js` | `template()` + `bindEvents()` |
| `PostNotification.js` | `template()` + `bindEvents()` |

### Step 5.4: Profile components (11 files)

| File | Change |
|------|--------|
| `ProfileContainer.js` | `mountChildren()` (7-10 children), `autoDispose` for async data |
| `UserProfileContainer.js` | `mountChildren()` (7-9 children), `autoDispose` |
| `UserPostList.js` | `mountChildren()` — creates `new PostList(...)` |
| `FollowSection.js` | `bindEvents()` delegation (followings, followers counts) |
| `UserConnections.js` | `mountChildren()` — creates `new UserQueryList(...)` |
| `UserQueryList.js` | `mountChildren()` loop |
| `ProfileTabs.js` | `bindEvents()` delegation, `renderPanel()` destroys old / creates new |
| `UserProfileTabs.js` | Same pattern |
| `SearchBar.js` | `bindEvents()` |
| `UserDetailsSection.js` | `mountChildren()` — creates `new UserCard(...)` |
| `ProfileControls.js` | `bindEvents()` delegation |

### Step 5.5: Settings components (3 files)

| File | Change |
|------|--------|
| `SettingContainer.js` | `mountChildren()` (3-5 children), `bindEvents()` |
| `SettingsPanel.js` | `template()` + `bindEvents()` |
| `ProfilePhotoModifier.js` | `bindEvents()` delegation |

### Step 5.6: Run tests, commit

- `npm run build` + `jest`
- Commit: `refactor(pages): migrate auth, navbar, notification, profile, settings components to BaseView classes`

---

## Phase 6: Cleanup and Dead Code Removal

### Step 6.1: Remove dead code

- Delete `src/core/BaseComponent.js` (replaced by BaseView)
- Delete `src/core/Signal.js` (unused)
- Delete `src/core/delegation.js` (delegation now built into BaseView pattern via `bindEvents()`)
- Remove unused imports of old utilities

### Step 6.2: Final audit

- Run `npm run build` — zero warnings
- Run `jest` — all tests pass
- Grep for remaining `export function` in `src/components/` — should be zero
- Grep for remaining `document.createElement` that should use `template()` — flag for review
- Grep for remaining manual `root = null` / `root?.remove()` — should be zero

### Step 6.3: Commit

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
    const label = this.$('.my-component__label');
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
- No manual `removeEventListener` — `destroy()` cleans all listeners on `this.element`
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
| Parent migrated before child | Enforced by dependency order: phases go bottom-up, steps within each phase go leaf-first |

---

## File Count Summary

| Phase | Components | Risk | Est. Effort |
|-------|-----------|------|-------------|
| Phase 0: Foundation | 1 (BaseView) | Low | 3 steps |
| Phase 1: Shared leaf | 26 | Low | 5 steps |
| Phase 2: Shared composite | 22 | Low-Med | 6 steps |
| Phase 3: Feed | 40 | Medium | 6 steps |
| Phase 4: Chat | 14 | Medium | 4 steps |
| Phase 5: Pages | 27 | Medium | 6 steps |
| Phase 6: Cleanup | — | Low | 3 steps |
| **Total** | **132** | | **33 steps** |

---

## Success Criteria

- [ ] All 132 components extend `BaseView`
- [ ] Zero `export function` in `src/components/`
- [ ] Zero manual `removeEventListener` calls in `src/components/`
- [ ] Zero manual `root = null` / `root?.remove()` in `src/components/`
- [ ] Zero backward-compatible adapters or compatibility layers
- [ ] `npm run build` succeeds with zero warnings
- [ ] `jest` passes all tests
- [ ] `BaseComponent.js`, `Signal.js`, `delegation.js` deleted
- [ ] Memory usage measurable improvement on mobile (Lighthouse audit)
