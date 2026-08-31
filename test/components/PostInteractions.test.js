import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const emit = jest.fn();
const on = jest.fn(() => jest.fn());

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit,
  on,
  EVENT: { POST_LIKE_CLICKED: 'app:post:likeClicked' },
}));

jest.unstable_mockModule('@/components/feed/fragments/LikeToggle', () => ({
  LikeToggleView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { this.element = document.createElement('div'); this.element.setAttribute('data-action', 'like'); return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/DislikeToggle', () => ({
  DislikeToggleView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { this.element = document.createElement('div'); this.element.setAttribute('data-action', 'dislike'); return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/CommentToggle', () => ({
  CommentToggleView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { this.element = document.createElement('div'); return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/ShareMenu', () => ({
  ShareMenuView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { this.element = document.createElement('div'); return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/PostStats', () => ({
  PostStatsView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { this.element = document.createElement('div'); return this.element; }
    destroy() {}
  },
}));

const { PostInteractionsView } = await import('@/components/feed/fragments/PostInteractions.js');
const { EVENT } = await import('@/core/EventBus');

describe('PostInteractionsView EventBus wiring', () => {
  beforeEach(() => {
    emit.mockClear();
    on.mockClear();
  });

  it('does not accept handleLike/handleDislike props', () => {
    const view = new PostInteractionsView({ post: { id: 'p1' }, handleLike: jest.fn(), handleDislike: jest.fn() });
    expect(view.props.handleLike).toBeUndefined();
    expect(view.props.handleDislike).toBeUndefined();
  });

  it('emits POST_LIKE_CLICKED with like=true on like click', () => {
    const view = new PostInteractionsView({ post: { id: 'p1' } });
    view.render();
    view.mountChildren();
    view.bindEvents();
    view.element.querySelector('[data-action="like"]').click();
    expect(emit).toHaveBeenCalledWith(EVENT.POST_LIKE_CLICKED, { postId: 'p1', like: true });
    view.destroy();
  });

  it('emits POST_LIKE_CLICKED with like=false on dislike click', () => {
    const view = new PostInteractionsView({ post: { id: 'p1' } });
    view.render();
    view.mountChildren();
    view.bindEvents();
    view.element.querySelector('[data-action="dislike"]').click();
    expect(emit).toHaveBeenCalledWith(EVENT.POST_LIKE_CLICKED, { postId: 'p1', like: false });
    view.destroy();
  });
});
