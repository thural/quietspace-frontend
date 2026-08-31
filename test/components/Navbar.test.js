import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const scopedSubs = [];

const authState = { isAuthenticated: true };

jest.unstable_mockModule('@/services/store/zustand.js', () => ({
  useAuthStore: { getState: jest.fn(() => authState) },
}));

jest.unstable_mockModule('@/components/navbar/base/NavItem.js', () => ({
  NavItemView: class { render() { this.element = document.createElement('div'); return this.element; } destroy() {} },
}));

jest.unstable_mockModule('@/components/navbar/menu/NavMenu.js', () => ({
  NavMenuView: class { render() { this.element = document.createElement('div'); return this.element; } destroy() {} },
}));

jest.unstable_mockModule('@/services/hook/navbar/notificationService.js', () => ({
  default: jest.fn(() => ({})),
}));

jest.unstable_mockModule('@/components/shared/NotificationBadge.js', () => ({
  createNotificationBadge: () => ({ mount: () => document.createElement('span'), destroy: jest.fn() }),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(),
  emit: jest.fn(),
  EVENT: { USER_LOGIN: 'app:user:login', USER_LOGOUT: 'app:user:logout' },
  createScopedEmitter: () => ({
    on: (event, handler) => { scopedSubs.push({ event, handler }); return jest.fn(); },
    destroy: jest.fn(),
  }),
}));

const { EVENT } = await import('@/core/EventBus');
const { NavbarView } = await import('@/components/navbar/Navbar.js');

describe('NavbarView auth-driven visibility', () => {
  beforeEach(() => { scopedSubs.length = 0; });

  it('hides on USER_LOGOUT', () => {
    const navbar = new NavbarView();
    navbar.render();
    const loginHandler = scopedSubs.find(s => s.event === EVENT.USER_LOGIN)?.handler;
    const logoutHandler = scopedSubs.find(s => s.event === EVENT.USER_LOGOUT)?.handler;
    expect(loginHandler).toBeDefined();
    expect(logoutHandler).toBeDefined();

    logoutHandler({ detail: {} });
    expect(navbar.element.style.display).toBe('none');

    loginHandler({ detail: {} });
    expect(navbar.element.style.display).toBe('flex');

    navbar.destroy();
  });
});
