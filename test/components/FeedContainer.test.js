import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const scopedSubs = [];

jest.unstable_mockModule('@/services/hook/feed/feedService', () => ({
  feedService: jest.fn(() => ({
    user: { id: 'u1' },
    posts: { data: { pages: [] }, isLoading: false, isError: false },
  })),
}));

const mockChild = () => class {
  constructor() { this.element = document.createElement('div'); }
  render() { this.element = document.createElement('div'); return this.element; }
  destroy() {}
};

jest.unstable_mockModule('@/components/shared/DefaultContainer', () => ({ DefaultContainerView: mockChild() }));
jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({ ErrorComponentView: mockChild() }));
jest.unstable_mockModule('@/components/shared/overlay/Overlay', () => ({ OverlayView: mockChild() }));
jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({ LoaderStyledView: mockChild() }));
jest.unstable_mockModule('@/components/shared/InfinateScrollContainer', () => ({ InfinateScrollContainerView: mockChild() }));
jest.unstable_mockModule('@/components/feed/create-post-form/CreatePostForm', () => ({ CreatePostFormView: mockChild() }));
jest.unstable_mockModule('@/components/feed/fragments/ToggleFormSection', () => ({ ToggleFormSectionView: mockChild() }));
jest.unstable_mockModule('@/components/feed/post/PostList', () => ({ PostListBoxView: mockChild() }));

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(),
  emit: jest.fn(),
  EVENT: { POST_CREATED: 'app:post:created', POST_DELETED: 'app:post:deleted' },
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

const { feedService } = await import('@/services/hook/feed/feedService');
const { EVENT } = await import('@/core/EventBus');
const { FeedContainerPresenter } = await import('@/components/feed/feed-container/FeedContainerPresenter.js');

describe('FeedContainerPresenter EventBus refresh', () => {
  let mockView;

  beforeEach(() => {
    scopedSubs.length = 0;
    feedService.mockClear();
    mockView = {
      setData: jest.fn(),
      setError: jest.fn(),
      refresh: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
  });

  it('calls feedService on initialization', () => {
    const presenter = new FeedContainerPresenter(mockView);
    presenter.injectServices({ feed: feedService });
    presenter.onInit();
    expect(feedService).toHaveBeenCalled();
    presenter.destroy();
  });

  it('re-fetches the feed when POST_DELETED fires', () => {
    const presenter = new FeedContainerPresenter(mockView);
    presenter.injectServices({ feed: feedService });
    presenter.onInit();
    const initialCalls = feedService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.POST_DELETED)?.handler;
    expect(handler).toBeDefined();
    handler({ detail: { postId: 'p1' } });

    expect(feedService.mock.calls.length).toBeGreaterThan(initialCalls);
    presenter.destroy();
  });

  it('ignores POST_CREATED events with source self', () => {
    const presenter = new FeedContainerPresenter(mockView);
    presenter.injectServices({ feed: feedService });
    presenter.onInit();
    const initialCalls = feedService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.POST_CREATED)?.handler;
    handler({ detail: { source: 'self', post: {} } });

    expect(feedService.mock.calls.length).toBe(initialCalls);
    presenter.destroy();
  });

  it('re-fetches when POST_CREATED has source other', () => {
    const presenter = new FeedContainerPresenter(mockView);
    presenter.injectServices({ feed: feedService });
    presenter.onInit();
    const initialCalls = feedService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.POST_CREATED)?.handler;
    handler({ detail: { source: 'other', post: {} } });

    expect(feedService.mock.calls.length).toBeGreaterThan(initialCalls);
    presenter.destroy();
  });
});
