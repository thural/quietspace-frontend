import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/feed/createPostFormService', () => ({
  createPostFormService: jest.fn(),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: { FORM_CLOSED: 'app:form:closed' },
}));

jest.unstable_mockModule('@/components/shared/CloseButtonStyled', () => ({
  CloseButtonStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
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

jest.unstable_mockModule('@/components/feed/fragments/ComboMenu', () => ({
  ComboMenuView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/form/PollForm', () => ({
  PollFormView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { createPostFormService } = await import('@/services/hook/feed/createPostFormService');
const { emit } = await import('@/core/EventBus');
const { CreatePostFormPresenter } = await import('@/components/feed/create-post-form/CreatePostFormPresenter.js');

describe('CreatePostFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    createPostFormService.mockClear();
    emit.mockClear();
  });

  it('calls createPostFormService on init', () => {
    const mockFormData = { postData: { userId: 'u1' }, handleChange: jest.fn(), handleSubmit: jest.fn() };
    createPostFormService.mockReturnValue(mockFormData);

    const presenter = new CreatePostFormPresenter(mockView);
    presenter.injectServices({ createPostForm: createPostFormService });
    presenter.onInit();

    expect(createPostFormService).toHaveBeenCalled();
    expect(mockView.setFormData).toHaveBeenCalledWith(mockFormData);
    presenter.destroy();
  });

  it('sets error when service throws', () => {
    createPostFormService.mockImplementation(() => { throw new Error('service error'); });

    const presenter = new CreatePostFormPresenter(mockView);
    presenter.injectServices({ createPostForm: createPostFormService });
    presenter.onInit();

    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });

  it('onClose emits FORM_CLOSED event', () => {
    const presenter = new CreatePostFormPresenter(mockView);
    presenter.injectServices({ createPostForm: createPostFormService });
    presenter.onClose();
    expect(emit).toHaveBeenCalledWith('app:form:closed', { formType: 'createPost' });
    presenter.destroy();
  });

  it('onTogglePoll calls togglePoll on formData', () => {
    const mockToggle = jest.fn();
    const mockFormData = { togglePoll: mockToggle };
    createPostFormService.mockReturnValue(mockFormData);

    const presenter = new CreatePostFormPresenter(mockView);
    presenter.injectServices({ createPostForm: createPostFormService });
    presenter.onInit();
    presenter.onTogglePoll();

    expect(mockToggle).toHaveBeenCalled();
    presenter.destroy();
  });
});
