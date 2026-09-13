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

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useThemeStore: {
    getState: jest.fn(() => ({ isDarkMode: false, setThemeMode: jest.fn() })),
  },
}));

jest.unstable_mockModule('@/modules/ui/components/ListMenu.js', () => ({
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

jest.unstable_mockModule('@/modules/router/index.js', () => ({
  navigatePath: jest.fn(),
  RouterService: { navigatePath: jest.fn() },
}));

const { useThemeStore } = await import('@/modules/store/stores.js');
const { NavMenuPresenter } = await import('@/components/navbar/nav-menu/NavMenuPresenter.js');

describe('NavMenuPresenter theme broadcast', () => {
  it('exposes menu links as data objects', () => {
    const presenter = new NavMenuPresenter({});
    presenter.injectServices({ themeStore: useThemeStore });
    const links = presenter.getMenuLinks();
    expect(links.length).toBe(4);
    expect(links[0]).toEqual({ to: '/saved', text: 'Saved' });
    expect(links[1]).toEqual({ to: '/activity', text: 'Activity' });
    expect(links[2]).toEqual({ to: '/settings', text: 'Settings' });
    expect(links[3]).toEqual({ to: '/signout', text: 'Logout' });
    presenter.destroy();
  });

  it('exposes theme toggle as config object', () => {
    const presenter = new NavMenuPresenter({});
    presenter.injectServices({ themeStore: useThemeStore });
    const toggle = presenter.getThemeToggle();
    expect(toggle).toBeDefined();
    expect(toggle.isDarkMode).toBe(false);
    expect(typeof toggle.onToggle).toBe('function');
    presenter.destroy();
  });
});
