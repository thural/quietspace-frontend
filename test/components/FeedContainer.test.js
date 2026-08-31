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
jest.unstable_mockModule('@/components/shared/Overlay', () => ({ OverlayView: mockChild() }));
jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({ LoaderStyledView: mockChild() }));
jest.unstable_mockModule('@/components/shared/InfinateScrollContainer', () => ({ InfinateScrollContainerView: mockChild() }));
jest.unstable_mockModule('@/components/feed/form/CreatePostForm', () => ({ CreatePostFormView: mockChild() }));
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

const { feedService } = await import('@/services/hook/feed/feedService');
const { EVENT } = await import('@/core/EventBus');
const { FeedContainerView } = await import('@/components/feed/FeedContainer.js');

describe('FeedContainerView EventBus refresh', () => {
  beforeEach(() => {
    scopedSubs.length = 0;
    feedService.mockClear();
  });

  it('calls feedService on construction', () => {
    const panel = new FeedContainerView({});
    expect(feedService).toHaveBeenCalledTimes(1);
    panel.destroy();
  });

  it('re-fetches the feed when POST_DELETED fires', () => {
    const panel = new FeedContainerView({});
    panel.render();
    const initialCalls = feedService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.POST_DELETED)?.handler;
    expect(handler).toBeDefined();
    handler({ detail: { postId: 'p1' } });

    expect(feedService.mock.calls.length).toBeGreaterThan(initialCalls);
    panel.destroy();
  });

  it('ignores POST_CREATED events with source self', () => {
    const panel = new FeedContainerView({});
    panel.render();
    const initialCalls = feedService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.POST_CREATED)?.handler;
    handler({ detail: { source: 'self', post: {} } });

    expect(feedService.mock.calls.length).toBe(initialCalls);
    panel.destroy();
  });

  it('re-fetches when POST_CREATED has source other', () => {
    const panel = new FeedContainerView({});
    panel.render();
    const initialCalls = feedService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.POST_CREATED)?.handler;
    handler({ detail: { source: 'other', post: {} } });

    expect(feedService.mock.calls.length).toBeGreaterThan(initialCalls);
    panel.destroy();
  });
});
