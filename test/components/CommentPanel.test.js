import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const scopedSubs = [];

jest.unstable_mockModule('@/services/comment/CommentService.js', () => ({
  commentService: {
    getCommentsByPostId: jest.fn(async () => ({ success: true, data: { page: { totalElements: 0 } } })),
    postComment: jest.fn(),
    deleteComment: jest.fn(),
    destroy: jest.fn(),
  },
  createMockCommentService: jest.fn(() => ({
    getCommentsByPostId: jest.fn(async () => ({ success: true, data: { page: { totalElements: 0 } } })),
    postComment: jest.fn(),
    deleteComment: jest.fn(),
    destroy: jest.fn(),
  })),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(),
  emit: jest.fn(),
  EVENT: {
    COMMENT_CREATED: 'app:comment:created',
    COMMENT_DELETED: 'app:comment:deleted',
  },
  createScopedEmitter: () => ({
    on: (event, handler) => { scopedSubs.push({ event, handler }); return jest.fn(); },
    destroy: jest.fn(),
  }),
}));

jest.unstable_mockModule('@/core/BasePresenter', () => ({
  BasePresenter: class BasePresenter {
    constructor(view, _options = {}) {
      this.view = view;
      this.services = {};
      this.state = {};
      this.disposers = [];
      this._stateSources = {};
    }
    injectServices(services) { this.services = { ...this.services, ...services }; }
    setState(partialState) {
      const prevState = { ...this.state };
      Object.assign(this.state, partialState);
      this.onStateChange(prevState, this.state);
    }
    deriveFromStore(key, deriveFn, defaultValue = undefined) {
      try {
        const value = deriveFn();
        this._stateSources[key] = 'store';
        this.setState({ [key]: value });
        return value;
      } catch (error) {
        console.warn(`[BasePresenter] Failed to derive state for "${key}" from store:`, error);
        this._stateSources[key] = 'store-fallback';
        this.setState({ [key]: defaultValue });
        return defaultValue;
      }
    }
    isStateDerivedFromStore(key) { return this._stateSources[key] === 'store'; }
    getStateSource(key) { return this._stateSources[key] || 'local'; }
    onStateChange(_prevState, _nextState) {}
    autoDispose(cleanupFn) { this.disposers.push(cleanupFn); }
    destroy() { this.disposers.forEach(fn => fn()); this.disposers = []; }
  }
}));

const { commentService } = await import('@/services/comment/CommentService.js');
const { EVENT } = await import('@/core/EventBus');
const { CommentPanelPresenter } = await import('@/components/feed/comment-panel/CommentPanelPresenter.js');

describe('CommentPanelPresenter EventBus subscriptions', () => {
  let mockView;

  beforeEach(() => {
    scopedSubs.length = 0;
    commentService.getCommentsByPostId.mockClear();
    commentService.postComment.mockClear();
    commentService.deleteComment.mockClear();
    mockView = {
      setComments: jest.fn(),
      setError: jest.fn(),
      refresh: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
  });

  it('re-fetches comments when a COMMENT_CREATED event matches the post', async () => {
    const presenter = new CommentPanelPresenter(mockView);
    presenter.injectServices({ comments: commentService });
    await presenter.onInit({ postId: 'p1' });
    const initialCalls = commentService.getCommentsByPostId.mock.calls.length;

    const createdHandler = scopedSubs.find(s => s.event === EVENT.COMMENT_CREATED)?.handler;
    expect(createdHandler).toBeDefined();
    await createdHandler({ detail: { postId: 'p1', comment: { id: 'c1' } } });

    expect(commentService.getCommentsByPostId.mock.calls.length).toBeGreaterThan(initialCalls);
    presenter.destroy();
  });

  it('ignores COMMENT_CREATED events for a different post', async () => {
    const presenter = new CommentPanelPresenter(mockView);
    presenter.injectServices({ comments: commentService });
    await presenter.onInit({ postId: 'p1' });
    const initialCalls = commentService.getCommentsByPostId.mock.calls.length;

    const createdHandler = scopedSubs.find(s => s.event === EVENT.COMMENT_CREATED)?.handler;
    await createdHandler({ detail: { postId: 'other', comment: { id: 'c2' } } });

    expect(commentService.getCommentsByPostId.mock.calls.length).toBe(initialCalls);
    presenter.destroy();
  });

  it('re-fetches comments when a COMMENT_DELETED event matches the post', async () => {
    const presenter = new CommentPanelPresenter(mockView);
    presenter.injectServices({ comments: commentService });
    await presenter.onInit({ postId: 'p1' });
    const initialCalls = commentService.getCommentsByPostId.mock.calls.length;

    const deletedHandler = scopedSubs.find(s => s.event === EVENT.COMMENT_DELETED)?.handler;
    expect(deletedHandler).toBeDefined();
    await deletedHandler({ detail: { postId: 'p1', commentId: 'c1' } });

    expect(commentService.getCommentsByPostId.mock.calls.length).toBeGreaterThan(initialCalls);
    presenter.destroy();
  });
});