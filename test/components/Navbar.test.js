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

jest.unstable_mockModule('@/services/store/zustand.js', () => ({
  useAuthStore: { getState: jest.fn(() => ({ isAuthenticated: true })) },
}));

jest.unstable_mockModule('@/components/navbar/base/NavItem.js', () => ({
  NavItemView: class {
    constructor(props) { this.props = props || {}; this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/navbar/nav-menu/NavMenu.js', () => ({
  NavMenuView: class {
    constructor(props) { this.props = props || {}; this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/services/hook/navbar/notificationService.js', () => ({
  default: jest.fn(() => ({})),
}));

jest.unstable_mockModule('@/components/shared/notification-badge/NotificationBadge.js', () => ({
  createNotificationBadge: () => ({ mount: () => document.createElement('span'), destroy: jest.fn() }),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(),
  emit: jest.fn(),
  EVENT: { USER_LOGIN: 'app:user:login', USER_LOGOUT: 'app:user:logout' },
  createScopedEmitter: () => ({
    on: jest.fn(),
    destroy: jest.fn(),
  }),
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { EVENT, createScopedEmitter } = await import('@/core/EventBus');
const { NavbarPresenter } = await import('@/components/navbar/navbar-layout/NavbarPresenter.js');

describe('NavbarPresenter auth-driven visibility', () => {
  let scopedSubs;

  beforeEach(() => {
    scopedSubs = [];
  });

  it('sets authenticated state from init', () => {
    const mockView = {
      setAuthenticated: jest.fn(),
      setError: jest.fn(),
      getBadge: jest.fn(() => ({ mount: jest.fn(), destroy: jest.fn() })),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };

    const presenter = new NavbarPresenter(mockView);
    presenter.onInit({ isAuthenticated: true });

    expect(mockView.setAuthenticated).toHaveBeenCalledWith(true);
    presenter.destroy();
  });

  it('_setAuthenticated updates state', () => {
    const mockView = {
      setAuthenticated: jest.fn(),
      getBadge: jest.fn(() => ({ mount: jest.fn(), destroy: jest.fn() })),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };

    const presenter = new NavbarPresenter(mockView);
    presenter.onInit({ isAuthenticated: false });
    presenter._setAuthenticated(true);

    expect(mockView.setAuthenticated).toHaveBeenCalledWith(true);
    presenter.destroy();
  });
});
