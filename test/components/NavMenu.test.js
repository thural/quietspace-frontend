import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const scopedSubs = [];
const themeMethods = { isDarkMode: false, setThemeMode: jest.fn() };

jest.unstable_mockModule('@/services/store/zustand.js', () => ({
  useThemeStore: {
    getState: jest.fn(() => themeMethods),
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
    on: (event, handler) => { scopedSubs.push({ event, handler }); return jest.fn(); },
    destroy: jest.fn(),
  }),
}));

const { useThemeStore } = await import('@/services/store/zustand.js');
const { emit, EVENT } = await import('@/core/EventBus');
const { NavMenuView } = await import('@/components/navbar/menu/NavMenu.js');

describe('NavMenuView theme broadcast', () => {
  beforeEach(() => { emit.mockClear(); scopedSubs.length = 0; });

  it('emits THEME_CHANGE when the dark-mode switch is toggled', () => {
    const menu = new NavMenuView();
    menu.render();

    const themeSwitch = menu.element.querySelector('input[type="checkbox"]');
    expect(themeSwitch).not.toBeNull();
    themeSwitch.checked = true;
    themeSwitch.dispatchEvent(new Event('change'));

    expect(themeMethods.setThemeMode).toHaveBeenCalledWith(true);
    expect(emit).toHaveBeenCalledWith(EVENT.THEME_CHANGE, { theme: 'dark' });

    menu.destroy();
  });

  it('highlights the active link on ROUTE_AFTER_ENTER', () => {
    const menu = new NavMenuView();
    menu.render();

    const afterEnter = scopedSubs.find(s => s.event === EVENT.ROUTE_AFTER_ENTER)?.handler;
    expect(afterEnter).toBeDefined();

    afterEnter({ detail: { pathname: '/settings' } });

    const settingsLink = menu.element.querySelector('a[data-path="/settings"]');
    const savedLink = menu.element.querySelector('a[data-path="/saved"]');
    expect(settingsLink.classList.contains('active')).toBe(true);
    expect(savedLink.classList.contains('active')).toBe(false);

    menu.destroy();
  });
});
