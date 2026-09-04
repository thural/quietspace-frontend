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
const { CommentReplyPresenter } = await import('@/components/feed/comment-reply/CommentReplyPresenter.js');

describe('CommentReplyPresenter', () => {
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
    const mockComment = { id: 'c1', userId: 'u1', text: 'test', repliedComment: { text: 'parent' } };
    const mockCommentData = { isOwner: true, isLiked: false, handleDeleteComment: jest.fn() };
    commentService.mockReturnValue(mockCommentData);

    const presenter = new CommentReplyPresenter(mockView);
    presenter.injectServices({ comment: commentService });
    presenter.onInit({ comment: mockComment });

    expect(commentService).toHaveBeenCalledWith(mockComment);
    presenter.destroy();
  });
});
