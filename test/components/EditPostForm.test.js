import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/editPostFormService', () => ({
  editPostFormService: jest.fn(),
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

jest.unstable_mockModule('@/components/feed/fragments/TitleInput', () => ({
  TitleInputView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/fragments/TextInput', () => ({
  TextInputView: class {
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

const { editPostFormService } = await import('@/services/hook/feed/editPostFormService');
const { EditPostFormPresenter } = await import('@/components/feed/edit-post-form/EditPostFormPresenter.js');

describe('EditPostFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    editPostFormService.mockClear();
  });

  it('calls editPostFormService on init with postId', () => {
    const mockFormData = { isError: false, postData: { title: 'Test' } };
    editPostFormService.mockReturnValue(mockFormData);

    const presenter = new EditPostFormPresenter(mockView);
    presenter.injectServices({ editPostForm: editPostFormService });
    presenter.onInit({ postId: 'p1' });

    expect(editPostFormService).toHaveBeenCalledWith('p1');
    expect(mockView.setFormData).toHaveBeenCalledWith(mockFormData);
    presenter.destroy();
  });

  it('sets error when service throws', () => {
    editPostFormService.mockImplementation(() => { throw new Error('service error'); });

    const presenter = new EditPostFormPresenter(mockView);
    presenter.injectServices({ editPostForm: editPostFormService });
    presenter.onInit({ postId: 'p1' });

    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });
});
