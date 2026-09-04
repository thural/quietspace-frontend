# Single Responsibility Principle (SRP)

## Overview
The Single Responsibility Principle states that a class should have only one reason to change — meaning it should have only one job or responsibility. In the MVP decoupling refactoring, this principle is fundamental to achieving a clean separation between Views and Presenters.

## Application in Vanilla JS MVP

### View Class (SRP Compliance)
The View class should **only** handle DOM rendering and nothing else:

```javascript
// ✅ SRP-Compliant View
export class PostCardView extends BaseView {
  constructor(props) {
    super(props);
    // ❌ No business logic, no service calls, no EventBus subscriptions
  }

  template() {
    return `<div class="post-card" data-action="post-card"></div>`;
  }

  render() {
    // ✅ Only DOM rendering
    this.element = document.createElement('div');
    // ... render children
    return this.element;
  }

  bindEvents() {
    // ✅ Only event delegation, no business logic
    this.delegate({ like: ... });
  }
}
```

### Presenter Class (SRP Compliance)
The Presenter class handles **all business logic**, keeping the View dumb:

```javascript
// ✅ SRP-Compliant Presenter
export class PostCardPresenter extends BasePresenter {
  constructor(view, { props }) {
    super(view, { props });
    this.state = {
      postData: null,
      showEditForm: false,
    };
  }

  onInit(props) {
    // ✅ All business logic here
    this._postData = this.services.post(props.post);
    this.setState({ postData: this._postData });

    // ✅ Event subscriptions
    this._onLikeClick = (event) => {
      if (event.detail.postId !== props.post.id) return;
      const handleReaction = this.services.reaction(props.post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, this._onLikeClick));
  }
}
```

## Violation Example (Anti-Pattern)
```javascript
// ❌ SRP Violation - View has multiple responsibilities
export class PostCardView extends BaseView {
  constructor({ post }) {
    super({ post });
    this._postData = postService(post);           // ❌ Business logic in constructor
    this._handleLikeClick = (event) => {          // ❌ Business logic
      const handleReaction = reactionService(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
  }

  bindEvents() {
    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, this._handleLikeClick));  // ❌ EventBus sub in View
  }
}
```

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Maintainability** | Each component has one reason to change — Views only change for UI/UX, Presenters only change for business logic |
| **Testability** | Views can be tested in isolation with mock DOM; Presenters can be tested with mocked Views |
| **Reusability** | Views can be reused with different Presenters; Presenters can be swapped without affecting View DOM structure |
| **Clear Ownership** | Team members know exactly where to make changes — UI goes to Views, logic goes to Presenters |

## In The Codebase

### Files Following SRP
- `src/core/BaseView.js` — Foundation with lifecycle hooks only, no business logic
- `src/core/BasePresenter.js` — Foundation for state management and service injection only
- `src/components/feed/post/PostCard.js` — View only renders HTML, delegates events to props
- `src/components/feed/post/PostCardPresenter.js` — Handles likes, forms, reactions, EventBus subscriptions

### Violations (Known Deferred)
- Some Views still have constructor side effects (data fetching, EventBus subscriptions)
- These are tracked as known deviations and planned for future fixes

## Verification

```bash
# Run tests to verify SRP compliance (Views have no service imports)
npm test

# Check for service imports in View files
grep -r "import.*Service" src/components/*/**.js | grep -v Presenter | grep -v Factory
```