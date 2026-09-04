import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/createRepostFormService', () => ({
  createRepostFormService: jest.fn(),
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

jest.unstable_mockModule('@/components/feed/post/PostCardBase', () => ({
  PostCardBaseView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { createRepostFormService } = await import('@/services/hook/feed/createRepostFormService');
const { CreateRepostFormPresenter } = await import('@/components/feed/create-repost-form/CreateRepostFormPresenter.js');

describe('CreateRepostFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    createRepostFormService.mockClear();
  });

  it('calls createRepostFormService on init with post', () => {
    const mockPost = { id: 'p1', text: 'test' };
    const mockFormData = { signedUser: { id: 'u1' }, repostData: { text: '' }, handleSubmit: jest.fn(), handleChange: jest.fn(), addRepost: { isPending: false } };
    createRepostFormService.mockReturnValue(mockFormData);

    const presenter = new CreateRepostFormPresenter(mockView);
    presenter.injectServices({ createRepostForm: createRepostFormService });
    presenter.onInit({ post: mockPost });

    expect(createRepostFormService).toHaveBeenCalledWith(mockPost);
    expect(mockView.setFormData).toHaveBeenCalledWith(mockFormData);
    presenter.destroy();
  });

  it('sets error when service throws', () => {
    createRepostFormService.mockImplementation(() => { throw new Error('service error'); });

    const presenter = new CreateRepostFormPresenter(mockView);
    presenter.injectServices({ createRepostForm: createRepostFormService });
    presenter.onInit({ post: { id: 'p1' } });

    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });
});
