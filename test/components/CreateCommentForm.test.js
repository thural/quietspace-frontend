import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/createCommentFormService', () => ({
  createCommentFormService: jest.fn(),
}));

jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({
  LoaderStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/user-avatar-photo/UserAvatarPhoto', () => ({
  UserAvatarPhotoView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/FormControls', () => ({
  FormControlsView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/ReplyInput', () => ({
  ReplyInputView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/TruncatedContent', () => ({
  TruncatedContentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { createCommentFormService } = await import('@/services/hook/feed/createCommentFormService');
const { CreateCommentFormPresenter } = await import('@/components/feed/create-comment-form/CreateCommentFormPresenter.js');

describe('CreateCommentFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    createCommentFormService.mockClear();
  });

  it('calls createCommentFormService on init with postItem', () => {
    const mockPostItem = { id: 'p1', text: 'test' };
    const mockFormData = { commentData: { text: '' }, handleSubmit: jest.fn(), handleChange: jest.fn() };
    createCommentFormService.mockReturnValue(mockFormData);

    const presenter = new CreateCommentFormPresenter(mockView);
    presenter.injectServices({ createCommentForm: createCommentFormService });
    presenter.onInit({ postItem: mockPostItem });

    expect(createCommentFormService).toHaveBeenCalledWith(mockPostItem);
    expect(mockView.setFormData).toHaveBeenCalledWith(mockFormData);
    presenter.destroy();
  });

  it('sets error when service throws', () => {
    createCommentFormService.mockImplementation(() => { throw new Error('service error'); });

    const presenter = new CreateCommentFormPresenter(mockView);
    presenter.injectServices({ createCommentForm: createCommentFormService });
    presenter.onInit({ postItem: { id: 'p1' } });

    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });
});
