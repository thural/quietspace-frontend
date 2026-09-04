import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/commentService', () => ({
  commentService: jest.fn(),
}));

jest.unstable_mockModule('@/services/hook/feed/reactionService', () => ({
  reactionService: jest.fn(() => jest.fn()),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  EVENT: {
    COMMENT_LIKE_CLICKED: 'app:comment:like',
    COMMENT_REPLY_REQUESTED: 'app:comment:reply',
    COMMENT_DELETE_REQUESTED: 'app:comment:delete',
  },
  on: jest.fn(() => jest.fn()),
  emit: jest.fn(),
}));

jest.unstable_mockModule('@/components/shared/user-avatar-photo/UserAvatarPhoto', () => ({
  UserAvatarPhotoView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/EmojiText', () => ({
  EmojiTextView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/comment/CommentControls', () => ({
  CommentControlsView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { commentService } = await import('@/services/hook/feed/commentService');
const { CommentPresenter } = await import('@/components/feed/comment-item/CommentPresenter.js');

describe('CommentPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setError: jest.fn(),
      setCommentData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      refresh: jest.fn(),
      destroy: jest.fn(),
    };
    commentService.mockClear();
  });

  it('calls commentService on init', () => {
    const mockComment = { id: 'c1', userId: 'u1', text: 'test' };
    const mockCommentData = { user: { id: 'u1' }, isLiked: false, handleDeleteComment: jest.fn() };
    commentService.mockReturnValue(mockCommentData);

    const presenter = new CommentPresenter(mockView);
    presenter.injectServices({ comment: commentService });
    presenter.onInit({ comment: mockComment });

    expect(commentService).toHaveBeenCalledWith(mockComment);
    presenter.destroy();
  });

  it('sets error when commentService throws', () => {
    commentService.mockImplementation(() => { throw new Error('service error'); });

    const presenter = new CommentPresenter(mockView, { props: { comment: { id: 'c1' } } });
    presenter.injectServices({ comment: commentService });
    presenter.onInit({ comment: { id: 'c1' } });

    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });
});
