import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/commentFormService', () => ({
  commentFormService: jest.fn(),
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

const { commentFormService } = await import('@/services/hook/feed/commentFormService');
const { CommentFormPresenter } = await import('@/components/feed/comment-form/CommentFormPresenter.js');

describe('CommentFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    commentFormService.mockClear();
  });

  it('calls commentFormService on init', () => {
    const mockFormData = { commentInput: { text: '' }, handleSubmit: jest.fn(), handleEmojiInput: jest.fn() };
    commentFormService.mockReturnValue(mockFormData);

    const presenter = new CommentFormPresenter(mockView);
    presenter.injectServices({ commentForm: commentFormService });
    presenter.onInit({ postId: 'p1' });

    expect(commentFormService).toHaveBeenCalledWith('p1');
    expect(mockView.setFormData).toHaveBeenCalledWith(mockFormData);
    presenter.destroy();
  });
});
