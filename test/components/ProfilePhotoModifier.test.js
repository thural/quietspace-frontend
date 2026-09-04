import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/core/BasePresenter', () => ({
  BasePresenter: class BasePresenter {
    constructor(view, _options = {}) {
      this.view = view;
      this.services = {};
      this.state = {};
      this.disposers = [];
    }
    injectServices(services) { this.services = { ...this.services, ...services }; }
    setState(partialState) {
      const prevState = { ...this.state };
      Object.assign(this.state, partialState);
      this.onStateChange(prevState, this.state);
    }
    onStateChange(_prevState, _nextState) {}
    autoDispose(cleanupFn) { this.disposers.push(cleanupFn); }
    destroy() { this.disposers.forEach(fn => fn()); this.disposers = []; }
  },
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache.js', () => ({
  getSignedUserElseThrow: jest.fn(() => ({ id: 'u1', username: 'testuser' })),
}));

jest.unstable_mockModule('@/services/data/useUserData.js', () => ({
  uploadProfilePhoto: jest.fn(),
}));

jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({
  LoaderStyledView: class {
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

const { getSignedUserElseThrow } = await import('@/api/queries/useUserQueryCache.js');
const { uploadProfilePhoto } = await import('@/services/data/useUserData.js');
const { ProfilePhotoModifierPresenter } = await import('@/components/settings/profile-photo-modifier/ProfilePhotoModifierPresenter.js');

describe('ProfilePhotoModifierPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setSignedUser: jest.fn(),
      setLoading: jest.fn(),
      setError: jest.fn(),
      refreshOverlay: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    getSignedUserElseThrow.mockClear();
    uploadProfilePhoto.mockClear();
  });

  it('fetches signed user on init', () => {
    const presenter = new ProfilePhotoModifierPresenter(mockView);
    presenter.injectServices({ getUserElseThrow: getSignedUserElseThrow, uploadProfilePhoto });
    presenter.onInit();

    expect(getSignedUserElseThrow).toHaveBeenCalled();
    expect(mockView.setSignedUser).toHaveBeenCalled();
    presenter.destroy();
  });

  it('onToggleModal toggles state', () => {
    const presenter = new ProfilePhotoModifierPresenter(mockView);
    presenter.injectServices({ getUserElseThrow: getSignedUserElseThrow, uploadProfilePhoto });
    presenter.onInit();
    expect(presenter.isModalVisible()).toBe(false);

    presenter.onToggleModal();
    expect(presenter.isModalVisible()).toBe(true);

    presenter.onToggleModal();
    expect(presenter.isModalVisible()).toBe(false);
    presenter.destroy();
  });

  it('onFileChange calls uploadProfilePhoto', () => {
    const mockFile = { name: 'test.jpg' };
    const mockEvent = { target: { files: [mockFile] } };

    const presenter = new ProfilePhotoModifierPresenter(mockView);
    presenter.injectServices({ getUserElseThrow: getSignedUserElseThrow, uploadProfilePhoto });
    presenter.onInit();
    presenter.onFileChange(mockEvent);

    expect(uploadProfilePhoto).toHaveBeenCalled();
    presenter.destroy();
  });
});
