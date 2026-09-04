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
  useThemeStore: {
    getState: jest.fn(() => ({ isDarkMode: false, setThemeMode: jest.fn() })),
  },
}));

jest.unstable_mockModule('@/components/shared/ListMenu.js', () => ({
  ListMenuView: class {
    constructor(props) { this.props = props || {}; }
    render() {
      this.element = document.createElement('div');
      (this.props.children || []).forEach((child) => this.element.appendChild(child));
      return this.element;
    }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(),
  emit: jest.fn(),
  EVENT: { THEME_CHANGE: 'app:theme:change', ROUTE_AFTER_ENTER: 'app:route:afterEnter' },
  createScopedEmitter: () => ({
    on: jest.fn(),
    destroy: jest.fn(),
  }),
}));

const { useThemeStore } = await import('@/services/store/zustand.js');
const { NavMenuPresenter } = await import('@/components/navbar/nav-menu/NavMenuPresenter.js');

describe('NavMenuPresenter theme broadcast', () => {
  it('exposes menu links', () => {
    const presenter = new NavMenuPresenter({});
    presenter.injectServices({ themeStore: useThemeStore });
    const links = presenter.getMenuLinks();
    expect(links.length).toBe(4);
    expect(links[0].getAttribute('data-path')).toBe('/saved');
    presenter.destroy();
  });

  it('exposes theme toggle', () => {
    const presenter = new NavMenuPresenter({});
    presenter.injectServices({ themeStore: useThemeStore });
    const toggle = presenter.getThemeToggle();
    expect(toggle).toBeDefined();
    const switchEl = toggle.querySelector('input[type="checkbox"]');
    expect(switchEl).not.toBeNull();
    presenter.destroy();
  });
});
