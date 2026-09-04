import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

const scopedSubs = [];
const emit = jest.fn();
const on = jest.fn((event, handler) => {
  scopedSubs.push({ event, handler });
  return jest.fn();
});
const off = jest.fn();

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit,
  on,
  off,
  EVENT: {
    COMMENT_LIKE_CLICKED: 'app:comment:likeClicked',
    COMMENT_REPLY_REQUESTED: 'app:comment:replyRequested',
    COMMENT_DELETE_REQUESTED: 'app:comment:deleteRequested',
    FORM_CLOSED: 'app:form:closed',
  },
}));

jest.unstable_mockModule('@/services/hook/feed/reactionService', () => ({
  reactionService: jest.fn(() => jest.fn()),
}));

jest.unstable_mockModule('@/api/schemas/common', () => ({
  ContentType: { COMMENT: 'COMMENT' },
}));

jest.unstable_mockModule('@/api/schemas/reaction', () => ({
  ReactionType: { LIKE: 'LIKE' },
}));

const mockChild = () => class {
  constructor() { this.element = document.createElement('div'); }
  render() { this.element = document.createElement('div'); return this.element; }
  destroy() {}
};

jest.unstable_mockModule('@/components/shared/user-avatar-photo/UserAvatarPhoto', () => ({ UserAvatarPhotoView: mockChild() }));
jest.unstable_mockModule('@/components/shared/EmojiText', () => ({ EmojiTextView: mockChild() }));
jest.unstable_mockModule('@/components/feed/create-comment-form/CreateCommentForm', () => ({ default: mockChild() }));

jest.unstable_mockModule('@/services/hook/feed/commentService', () => ({
  commentService: jest.fn(() => ({
    user: { id: 'u1', username: 'alice' },
    isOwner: true,
    isLiked: false,
    handleDeleteComment: jest.fn(),
  })),
}));

const { CommentControlsView } = await import('@/components/feed/comment/CommentControls.js');

describe('CommentControlsView EventBus wiring', () => {
  beforeEach(() => {
    emit.mockClear();
    on.mockClear();
    scopedSubs.length = 0;
  });

  it('no longer accepts a handleLike prop', () => {
    const view = new CommentControlsView({ handleLike: jest.fn(), commentId: 'c1' });
    expect(view.props.handleLike).toBeUndefined();
    expect(view.props.commentId).toBe('c1');
  });

  it('emits COMMENT_LIKE_CLICKED with commentId on like click', () => {
    const view = new CommentControlsView({ commentId: 'c1' });
    view.render();
    view.element.querySelector('.comment-like').click();
    expect(emit).toHaveBeenCalledWith('app:comment:likeClicked', { commentId: 'c1' });
  });

  it('emits COMMENT_REPLY_REQUESTED on reply click', () => {
    const view = new CommentControlsView({ commentId: 'c1' });
    view.render();
    view.element.querySelector('.comment-reply').click();
    expect(emit).toHaveBeenCalledWith('app:comment:replyRequested', { commentId: 'c1' });
  });

  it('emits COMMENT_DELETE_REQUESTED on delete click when owner', () => {
    const view = new CommentControlsView({ commentId: 'c1', isOwner: true });
    view.render();
    view.element.querySelector('.comment-delete').click();
    expect(emit).toHaveBeenCalledWith('app:comment:deleteRequested', { commentId: 'c1' });
  });

  it('does not render a delete control when not owner', () => {
    const view = new CommentControlsView({ commentId: 'c1', isOwner: false });
    view.render();
    expect(view.element.querySelector('.comment-delete')).toBeNull();
  });
});
