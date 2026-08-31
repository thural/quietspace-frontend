import { describe, it, expect, jest, beforeEach } from '@jest/globals';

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
  EVENT: { THEME_CHANGE: 'app:theme:change' },
}));

const { useThemeStore } = await import('@/services/store/zustand.js');
const { emit, EVENT } = await import('@/core/EventBus');
const { NavMenuView } = await import('@/components/navbar/menu/NavMenu.js');

describe('NavMenuView theme broadcast', () => {
  beforeEach(() => emit.mockClear());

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
});
