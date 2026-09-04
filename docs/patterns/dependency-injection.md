# Dependency Inversion Principle (DIP)

## Overview
The Dependency Inversion Principle states that:
1. **High-level modules should not depend on low-level modules**. Both should depend on abstractions.
2. **Abstractions should not depend on details**. Details (concrete classes) should depend on abstractions.

In the MVP decoupling refactoring, this principle is achieved through the Service Registry and factory pattern, where Views depend on abstract services injected via Presenters, rather than importing concrete services directly.

## Application in Vanilla JS MVP

### The Inversion Pattern

#### Before (Violation — View depends on concrete service)
```javascript
// ❌ DIP Violation — View imports concrete service directly
export class PostCardView extends BaseView {
  constructor({ post }) {
    super({ post });
    this._postData = postService(post);           // ✗ View depends on concrete postService
    this._handleLikeClick = (event) => {
      const handleReaction = reactionService(post.id);  // ✗ View depends on concrete reactionService
    };
  }
}
```

#### After (Compliant — Dependencies inverted via abstraction)
```javascript
// ✅ DIP Compliant — Dependencies inverted via this.services abstraction
export class PostCardView extends BaseView {
  constructor(props = {}) {
    super(props);
    // ✅ No service imports — zero concrete dependencies in View
  }
}

// ✅ DIP Compliant — Presenter inverts dependencies
export class PostCardPresenter extends BasePresenter {
  constructor(view, { props }) {
    super(view, { props });
    // ✅ Services inverted —Presenter depends on abstraction (this.services),
    //    not on concrete service class names
  }
}
```

### Service Inversion via Factory Pattern

```javascript
// ✅ DIP Compliant — Factory inverts control
export function createPostCardFactory() {
  return createViewPresenterFactory(
    PostCardView,
    PostCardPresenter,
    { post: postService, reaction: reactionService }  // ✅ Abstraction: service names/keys
  );
}
```

### Service Inversion via Service Registry

```javascript
// ✅ DIP Compliant — Service Registry inverts dependencies
ServiceRegistry.register('post', postService);
ServiceRegistry.register('reaction', reactionService);

// In factory:
const services = {
  post: ServiceRegistry.get('post'),
  reaction: ServiceRegistry.get('reaction'),
};

return createViewPresenterFactory(PostCardView, PostCardPresenter, services);
```

## Dependency Inversion via `this.services`

### The Abstraction Layer
```javascript
// BasePresenter provides the abstraction
export class BasePresenter {
  constructor(view, _options = {}) {
    this.view = view;
    this.services = {};            // ✅ Abstraction: services map with string keys
    this.state = {};
    this.disposers = [];
  }

  injectServices(services) {
    this.services = { ...this.services, ...services };  // ✅ Details depend on abstraction
  }
}
```

### Presenter Using Inverted Dependencies
```javascript
export class PostCardPresenter extends BasePresenter {
  onInit(props) {
    // ✅ Uses abstraction — this.services, not import postService
    const postData = this.services.post(props.post);
    this.setState({ postData: postData });

    // ✅ Uses abstraction — this.services, not import reactionService
    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, (event) => {
      if (event.detail.postId !== props.post.id) return;
      this.services.reaction(props.post.id)(
        ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE
      );
    }));
  }
}
```

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Loose Coupling** | Views/Presenters depend on abstractions (service names/keys), not concrete implementations |
| **Testability** | Mock services can be injected via `presenter.injectServices({ mock: true })` without mocking import paths |
| **Swappable Implementations** | Replace `postService` with `enhancedPostService` without touching Presenter or View code |
| **Decoupled Development** | View/Presenter teams can work independently; services can be injected at runtime |
| **Improved Maintainability** | Service changes are localized to bootstrap.js and factories, not scattered across all View files |

## In The Codebase

### DIP-Compliant Presenters (All 6 Presenters Fixed)
| Presenter | Services Injected | Status |
|-----------|-------------------|--------|
| **FeedContainerPresenter** | `{ feed: feedService }` | ✅ Fixed — uses `this.services.feed()` |
| **PostCardPresenter** | `{ post: postService, reaction: reactionService }` | ✅ Fixed — uses `this.services.post()`, `this.services.reaction()` |
| **ChatPanelPresenter** | `{ chat: chatService }` | ✅ Fixed — uses `this.services.chat()` |
| **ChatContainerPresenter** | `{ getUser, getChats }` | ✅ Fixed — uses `this.services.getUser()`, `this.services.getChats()` |
| **CommentPanelPresenter** | `{ comments: useGetComments }` | ✅ Fixed — uses `this.services.comments()` |
| **NotificationContainerPresenter** | `{ notifications: getNotifications }` | ✅ Fixed — uses `this.services.notifications()` |

### Non-Compliant (Pre-Fix)
All 6 presenters previously imported services directly:
```javascript
// ❌ Pre-fix: Direct import (DIP violation)
import { postService } from '@/services/hook/feed/postService';

// ❌ Pre-fix: Direct import (DIP violation)
import { chatService } from '@/services/hook/chat/chatService.js';
```

### Infrastructure Supporting DIP
- `src/core/ServiceRegistry.js` — Central registry for service abstraction
- `src/bootstrap.js` — Registers all services into ServiceRegistry
- `src/core/ViewPresenterFactory.js` — Factory that inverts DI via `injectServices()`
- `test/components/FeedContainer.test.js` — Tests Presenter with `presenter.injectServices({ feed: mock })`

### Files Demonstrating DIP
- `src/components/feed/FeedContainerPresenter.js` — Post-fix: `this.services.feed()`
- `src/components/feed/post/PostCardPresenter.js` — Post-fix: `this.services.post()`, `this.services.reaction()`
- `test/components/FeedContainer.test.js` — Test injects mock: `presenter.injectServices({ feed: feedService })`

## Verification

```bash
# Verify all Presenters use this.services.* (not direct imports)
grep -rn "import.*service" src/components/feed/ src/components/chat/ src/components/notification/ --include="*Presenter.js" | grep -v "this.services"

# Verify test injects services via abstraction
grep -rn "injectServices" test/components/ --include="*.js"

# Run full test suite
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage
```