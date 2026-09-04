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

jest.unstable_mockModule('@/services/hook/profile/profileSettingsService.js', () => ({
  createProfileSettings: jest.fn(() => ({
    settings: { bio: 'test', isPrivateAccount: false },
    isPending: false,
    handleChange: jest.fn(),
    handleSwitchChange: jest.fn(),
    handleSubmit: jest.fn(),
  })),
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/Typography', () => ({
  TypographyView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/settings/SettingsPanel', () => ({
  SettingsPanelView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/settings/profile-photo-modifier/ProfilePhotoModifier', () => ({
  ProfilePhotoModifierView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/SwitchStyled', () => ({
  SwitchStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { createProfileSettings } = await import('@/services/hook/profile/profileSettingsService.js');
const { SettingContainerPresenter } = await import('@/components/settings/setting-container/SettingContainerPresenter.js');

describe('SettingContainerPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setSettingsData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    createProfileSettings.mockClear();
  });

  it('calls createProfileSettings on init', () => {
    const presenter = new SettingContainerPresenter(mockView);
    presenter.injectServices({ profileSettings: createProfileSettings });
    presenter.onInit();

    expect(createProfileSettings).toHaveBeenCalled();
    expect(mockView.setSettingsData).toHaveBeenCalled();
    presenter.destroy();
  });
});
