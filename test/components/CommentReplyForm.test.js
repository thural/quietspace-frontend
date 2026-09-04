import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/replyFormService', () => ({
  replyFormService: jest.fn(),
}));

jest.unstable_mockModule('@/components/shared/user-avatar-photo/UserAvatarPhoto', () => ({
  UserAvatarPhotoView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/EmojiInput', () => ({
  EmojiInputView: class {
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

const { replyFormService } = await import('@/services/hook/feed/replyFormService');
const { CommentReplyFormPresenter } = await import('@/components/feed/comment-reply-form/CommentReplyFormPresenter.js');

describe('CommentReplyFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    replyFormService.mockClear();
  });

  it('calls replyFormService on init', () => {
    const mockFormData = { user: { id: 'u1' }, commentInput: { text: '' }, handleSubmit: jest.fn(), handleEmojiInput: jest.fn() };
    replyFormService.mockReturnValue(mockFormData);

    const presenter = new CommentReplyFormPresenter(mockView);
    presenter.injectServices({ replyForm: replyFormService });
    presenter.onInit({ postId: 'p1', parentId: 'c1', toggleView: jest.fn() });

    expect(replyFormService).toHaveBeenCalledWith('p1', 'c1', expect.any(Function));
    expect(mockView.setFormData).toHaveBeenCalledWith(mockFormData);
    presenter.destroy();
  });
});
