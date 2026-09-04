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

jest.unstable_mockModule('@/services/hook/auth/activationFormService.js', () => ({
  activationFormService: jest.fn(() => ({
    handleSubmit: jest.fn(),
    handleResendCode: jest.fn(),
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

jest.unstable_mockModule('@/components/shared/CountdownTimer', () => ({
  CountdownTimerView: class {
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

const { activationFormService } = await import('@/services/hook/auth/activationFormService.js');
const { ActivationFormPresenter } = await import('@/components/auth/activation-form/ActivationFormPresenter.js');

describe('ActivationFormPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setError: jest.fn(),
      setFormData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    activationFormService.mockClear();
  });

  it('calls activationFormService on init', () => {
    const presenter = new ActivationFormPresenter(mockView);
    presenter.injectServices({ activationFormService });
    presenter.onInit({ setAuthState: jest.fn(), authState: {} });

    expect(activationFormService).toHaveBeenCalled();
    expect(mockView.setFormData).toHaveBeenCalled();
    presenter.destroy();
  });
});
