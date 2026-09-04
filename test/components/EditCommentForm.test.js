import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/editCommentFormService', () => ({
  editCommentFormService: jest.fn(),
}));

jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({
  LoaderStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/TextAreaStyled', () => ({
  TextAreaStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/buttons/DarkButton', () => ({
  DarkButtonView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { editCommentFormService } = await import('@/services/hook/feed/editCommentFormService');
const { EditCommentFormPresenter } = await import('@/components/feed/edit-comment-form/EditCommentFormPresenter.js');

describe('EditCommentFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    editCommentFormService.mockClear();
  });

  it('calls editCommentFormService on init with postId', () => {
    const mockFormData = { postData: { text: 'test' }, handleSubmit: jest.fn(), handleChange: jest.fn() };
    editCommentFormService.mockReturnValue(mockFormData);

    const presenter = new EditCommentFormPresenter(mockView);
    presenter.injectServices({ editCommentForm: editCommentFormService });
    presenter.onInit({ postId: 'c1' });

    expect(editCommentFormService).toHaveBeenCalledWith('c1');
    expect(mockView.setFormData).toHaveBeenCalledWith(mockFormData);
    presenter.destroy();
  });

  it('sets error when service throws', () => {
    editCommentFormService.mockImplementation(() => { throw new Error('service error'); });

    const presenter = new EditCommentFormPresenter(mockView);
    presenter.injectServices({ editCommentForm: editCommentFormService });
    presenter.onInit({ postId: 'c1' });

    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });
});
