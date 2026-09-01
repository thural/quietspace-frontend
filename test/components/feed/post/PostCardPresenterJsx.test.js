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

const { postService } = await import('@/services/hook/feed/postService.js');
const { reactionService } = await import('@/services/hook/feed/reactionService.js');
const { PostCardPresenter } = await import('@/components/feed/post/PostCardPresenter.jsx');

describe('PostCardPresenter JSX-based with surgical DOM updates', () => {
  let mockView;
  let mockLikeBtn;
  let mockLikeCount;
  let mockCommentCount;

  beforeEach(() => {
    scopedSubs.length = 0;
    emit.mockClear();
    on.mockClear();
    reactionService.mockClear();
    postService.mockClear();

    mockLikeBtn = { classList: { toggle: jest.fn() }, textContent: '' };
    mockLikeCount = { textContent: '0' };
    mockCommentCount = { textContent: '0' };

    mockView = {
      el: document.createElement('div'),
      nodes: {
        likeBtn: mockLikeBtn,
        likeCount: mockLikeCount,
        commentCount: mockCommentCount,
      },
    };
  });

  it('initializes with view.nodes pointers', () => {
    const presenter = new PostCardPresenter(mockView);
    presenter.initViewNodes();
    expect(presenter.element).toBe(mockView.el);
    expect(presenter.viewNodes).toBe(mockView.nodes);
    presenter.destroy();
  });

  it('getNode returns correct node pointer', () => {
    const presenter = new PostCardPresenter(mockView);
    presenter.initViewNodes();
    expect(presenter.getNode('likeBtn')).toBe(mockLikeBtn);
    expect(presenter.getNode('likeCount')).toBe(mockLikeCount);
    presenter.destroy();
  });

  it('routes POST_LIKE_CLICKED for its own post to reactionService', () => {
    const handleReaction = jest.fn();
    reactionService.mockReturnValue(handleReaction);

    const presenter = new PostCardPresenter(mockView);
    presenter.initViewNodes();
    presenter.onInit({ post: { id: 'p1', userId: 'u1', likesCount: 5, liked: false } });

    const likeHandler = scopedSubs.find((s) => s.event === 'app:post:likeClicked')?.handler;
    expect(likeHandler).toBeDefined();
    likeHandler({ detail: { postId: 'p1', like: true } });

    expect(reactionService).toHaveBeenCalledWith('p1');
    expect(handleReaction).toHaveBeenCalledWith('POST', 'LIKE');
    presenter.destroy();
  });

  it('ignores POST_LIKE_CLICKED for other posts', () => {
    const handleReaction = jest.fn();
    reactionService.mockReturnValue(handleReaction);

    const presenter = new PostCardPresenter(mockView);
    presenter.initViewNodes();
    presenter.onInit({ post: { id: 'p1', userId: 'u1' } });

    const likeHandler = scopedSubs.find((s) => s.event === 'app:post:likeClicked')?.handler;
    likeHandler({ detail: { postId: 'other', like: true } });

    expect(handleReaction).not.toHaveBeenCalled();
    presenter.destroy();
  });

  it('closes edit form on FORM_CLOSED editPost', () => {
    reactionService.mockReturnValue(jest.fn());
    const presenter = new PostCardPresenter(mockView);
    presenter.initViewNodes();
    presenter.onInit({ post: { id: 'p1', userId: 'u1' } });
    presenter.setState({ showEditForm: true });

    const closedHandler = scopedSubs.find((s) => s.event === 'app:form:closed')?.handler;
    closedHandler({ detail: { formType: 'editPost' } });

    expect(presenter.state.showEditForm).toBe(false);
    presenter.destroy();
  });

  it('opens edit form on POST_EDIT_REQUESTED for its post', () => {
    reactionService.mockReturnValue(jest.fn());
    const presenter = new PostCardPresenter(mockView);
    presenter.initViewNodes();
    presenter.onInit({ post: { id: 'p1', userId: 'u1' } });

    const handler = scopedSubs.find((s) => s.event === 'app:post:editRequested')?.handler;
    handler({ detail: { postId: 'p1' } });

    expect(presenter.state.showEditForm).toBe(true);
    presenter.destroy();
  });

  it('deletes its post on POST_DELETE_REQUESTED for its post', () => {
    reactionService.mockReturnValue(jest.fn());
    const mockDelete = jest.fn();
    postService.mockReturnValue({
      isMutable: false,
      handleDeletePost: mockDelete,
      handleNavigation: jest.fn(),
      commentCount: 0,
      hasCommented: false,
    });

    const presenter = new PostCardPresenter(mockView);
    presenter.initViewNodes();
    presenter.onInit({ post: { id: 'p1', userId: 'u1' } });

    const handler = scopedSubs.find((s) => s.event === 'app:post:deleteRequested')?.handler;
    handler({ detail: { postId: 'p1' } });

    expect(mockDelete).toHaveBeenCalled();
    presenter.destroy();
  });
});
