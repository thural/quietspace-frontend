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

jest.unstable_mockModule('@/services/hook/auth/loginFormService.js', () => ({
  loginFormService: jest.fn(() => ({
    formData: { email: '', password: '' },
    handleLoginForm: jest.fn(),
    handleFormChange: jest.fn(),
    handleSignupBtn: jest.fn(),
  })),
}));

jest.unstable_mockModule('@/components/shared/Typography', () => ({
  TypographyView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/FormStyled', () => ({
  FormStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/TextInputStyled', () => ({
  TextInputStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/PassInput', () => ({
  PassInputView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/buttons/GradientButton', () => ({
  GradientButtonView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/buttons/OutlineButton', () => ({
  OutlineButtonView: class {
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

const { loginFormService } = await import('@/services/hook/auth/loginFormService.js');
const { LoginFormPresenter } = await import('@/components/auth/login-form/LoginFormPresenter.js');

describe('LoginFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    loginFormService.mockClear();
  });

  it('calls loginFormService on init', () => {
    const presenter = new LoginFormPresenter(mockView);
    presenter.injectServices({ loginFormService });
    presenter.onInit({ setAuthState: jest.fn(), authState: {} });

    expect(loginFormService).toHaveBeenCalled();
    expect(mockView.setFormData).toHaveBeenCalled();
    presenter.destroy();
  });
});
