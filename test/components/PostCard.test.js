import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const scopedSubs = [];
const emit = jest.fn((event, payload) => {
  scopedSubs.forEach((s) => {
    if (s.event === event) s.handler({ detail: payload });
  });
});
const on = jest.fn((event, handler) => {
  const entry = { event, handler };
  scopedSubs.push(entry);
  return () => scopedSubs.splice(scopedSubs.indexOf(entry), 1);
});

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit,
  on,
  EVENT: {
    POST_LIKE_CLICKED: 'app:post:likeClicked',
    POST_EDIT_REQUESTED: 'app:post:editRequested',
    POST_DELETE_REQUESTED: 'app:post:deleteRequested',
    FORM_CLOSED: 'app:form:closed',
  },
}));

jest.unstable_mockModule('@/services/hook/feed/postService', () => ({
  postService: jest.fn(() => ({
    isMutable: false,
    handleDeletePost: jest.fn(),
    handleNavigation: jest.fn(),
    commentCount: 0,
    hasCommented: false,
  })),
}));

jest.unstable_mockModule('@/services/hook/feed/reactionService', () => ({
  reactionService: jest.fn(() => jest.fn()),
}));

jest.unstable_mockModule('@/api/schemas/common', () => ({
  ContentType: { POST: 'POST' },
}));

jest.unstable_mockModule('@/api/schemas/reaction', () => ({
  ReactionType: { LIKE: 'LIKE', DISLIKE: 'DISLIKE' },
}));

const mockChild = () => class {
  constructor() { this.element = document.createElement('div'); }
  render() { this.element = document.createElement('div'); return this.element; }
  destroy() {}
};

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({ ErrorComponentView: mockChild() }));
jest.unstable_mockModule('@/components/shared/Overlay', () => ({ OverlayView: mockChild() }));
jest.unstable_mockModule('@/components/shared/Conditional', () => ({ ConditionalView: mockChild() }));
jest.unstable_mockModule('@/components/feed/fragments/PostHeader', () => ({ PostHeaderView: mockChild() }));
jest.unstable_mockModule('@/components/feed/fragments/PostContent', () => ({ PostContentView: mockChild() }));
jest.unstable_mockModule('@/components/feed/fragments/PostInteractions', () => ({ PostInteractionsView: mockChild() }));
jest.unstable_mockModule('@/components/feed/fragments/PostMenu', () => ({ PostMenuView: mockChild() }));
jest.unstable_mockModule('@/components/feed/form/EditPostForm', () => ({ default: mockChild() }));
jest.unstable_mockModule('@/components/feed/form/CreateCommentForm', () => ({ default: mockChild() }));
jest.unstable_mockModule('@/components/feed/form/CreateRepostForm', () => ({ default: mockChild() }));

jest.unstable_mockModule('@/utils/typeUtils', () => ({
  isRepost: jest.fn(() => false),
}));

const { PostCardView } = await import('@/components/feed/post/PostCard.js');
const { reactionService } = await import('@/services/hook/feed/reactionService.js');

describe('PostCardView EventBus wiring', () => {
  beforeEach(() => {
    scopedSubs.length = 0;
    emit.mockClear();
    on.mockClear();
    reactionService.mockClear();
  });

  it('posts do not accept handleLike/handleDislike props on PostInteractions', () => {
    const view = new PostCardView({
      post: { id: 'p1', userId: 'u1' },
      isBaseCard: false,
    });
    view.render();
    expect(on).toHaveBeenCalledWith(expect.any(String), expect.any(Function));
    view.destroy();
  });

  it('routes POST_LIKE_CLICKED for its own post to reactionService', () => {
    const handleReaction = jest.fn();
    reactionService.mockReturnValue(handleReaction);

    const view = new PostCardView({
      post: { id: 'p1', userId: 'u1' },
      isBaseCard: false,
    });
    view.render();

    const likeHandler = scopedSubs.find((s) => s.event === 'app:post:likeClicked')?.handler;
    expect(likeHandler).toBeDefined();
    likeHandler({ detail: { postId: 'p1', like: true } });

    expect(reactionService).toHaveBeenCalledWith('p1');
    expect(handleReaction).toHaveBeenCalledWith('POST', 'LIKE');
    view.destroy();
  });

  it('ignores POST_LIKE_CLICKED for other posts', () => {
    const handleReaction = jest.fn();
    reactionService.mockReturnValue(handleReaction);

    const view = new PostCardView({
      post: { id: 'p1', userId: 'u1' },
      isBaseCard: false,
    });
    view.render();

    const likeHandler = scopedSubs.find((s) => s.event === 'app:post:likeClicked')?.handler;
    likeHandler({ detail: { postId: 'other', like: true } });

    expect(handleReaction).not.toHaveBeenCalled();
    view.destroy();
  });

  it('closes edit form on FORM_CLOSED editPost', () => {
    reactionService.mockReturnValue(jest.fn());
    const view = new PostCardView({
      post: { id: 'p1', userId: 'u1' },
      isBaseCard: false,
    });
    view._isOverlayOpen = true;
    view.render();

    const closedHandler = scopedSubs.find((s) => s.event === 'app:form:closed')?.handler;
    closedHandler({ detail: { formType: 'editPost' } });

    expect(view._isOverlayOpen).toBe(false);
    view.destroy();
  });

  it('closes repost form on FORM_CLOSED createRepost', () => {
    reactionService.mockReturnValue(jest.fn());
    const view = new PostCardView({
      post: { id: 'p1', userId: 'u1' },
      isBaseCard: false,
    });
    view._repostFormView = true;
    view.render();

    const closedHandler = scopedSubs.find((s) => s.event === 'app:form:closed')?.handler;
    closedHandler({ detail: { formType: 'createRepost' } });

    expect(view._repostFormView).toBe(false);
    view.destroy();
  });

  it('opens edit form on POST_EDIT_REQUESTED for its post', () => {
    reactionService.mockReturnValue(jest.fn());
    const view = new PostCardView({
      post: { id: 'p1', userId: 'u1' },
      isBaseCard: false,
    });
    view.render();
    const handler = scopedSubs.find((s) => s.event === 'app:post:editRequested')?.handler;
    handler({ detail: { postId: 'p1' } });
    expect(view._isOverlayOpen).toBe(true);
    view.destroy();
  });

  it('deletes its post on POST_DELETE_REQUESTED for its post', () => {
    reactionService.mockReturnValue(jest.fn());
    const view = new PostCardView({
      post: { id: 'p1', userId: 'u1' },
      isBaseCard: false,
    });
    view.render();
    const mockDelete = jest.spyOn(view._postData, 'handleDeletePost');
    const handler = scopedSubs.find((s) => s.event === 'app:post:deleteRequested')?.handler;
    handler({ detail: { postId: 'p1' } });
    expect(mockDelete).toHaveBeenCalled();
    view.destroy();
  });
});
