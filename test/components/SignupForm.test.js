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

jest.unstable_mockModule('@/services/hook/auth/signupFormService.js', () => ({
  signupFormService: jest.fn(() => ({
    formData: { username: '', firstname: '', lastname: '', email: '', password: '', confirmPassword: '' },
    handleSubmit: jest.fn(),
    handleChange: jest.fn(),
    handleLoginClick: jest.fn(),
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

const { signupFormService } = await import('@/services/hook/auth/signupFormService.js');
const { SignupFormPresenter } = await import('@/components/auth/signup-form/SignupFormPresenter.js');

describe('SignupFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    signupFormService.mockClear();
  });

  it('calls signupFormService on init', () => {
    const presenter = new SignupFormPresenter(mockView);
    presenter.injectServices({ signupFormService });
    presenter.onInit({ setAuthState: jest.fn(), authState: {} });

    expect(signupFormService).toHaveBeenCalled();
    expect(mockView.setFormData).toHaveBeenCalled();
    presenter.destroy();
  });
});
