import { describe, it, expect, jest } from '@jest/globals';
import { createRouter } from '@/core/Router';
import { emit, EVENT } from '@/core/EventBus';
import { navigatePath } from '@/services/hook/shared/navigationService.js';

describe('Router <-> EventBus navigation bridge', () => {
  it('navigatePath triggers Router render through ROUTE_NAVIGATE', () => {
    const outlet = document.createElement('div');
    const homeMount = jest.fn();
    const aboutMount = jest.fn();

    const routes = [
      { path: '/', component: () => ({ mount: homeMount, destroy: jest.fn() }) },
      { path: '/about', component: () => ({ mount: aboutMount, destroy: jest.fn() }) },
    ];

    const router = createRouter({ routes, outlet });
    router.start();

    expect(homeMount).toHaveBeenCalledTimes(1);

    // navigatePath emits ROUTE_NAVIGATE; the Router is subscribed to it.
    navigatePath('/about');

    expect(aboutMount).toHaveBeenCalledTimes(1);
    expect(window.location.pathname).toBe('/about');

    router.destroy();
  });

  it('Router re-renders when ROUTE_NAVIGATE is emitted directly', () => {
    const outlet = document.createElement('div');
    const aboutMount = jest.fn();

    const routes = [
      { path: '/', component: () => ({ mount: jest.fn(), destroy: jest.fn() }) },
      { path: '/about', component: () => ({ mount: aboutMount, destroy: jest.fn() }) },
    ];

    const router = createRouter({ routes, outlet });
    router.start();

    emit(EVENT.ROUTE_NAVIGATE, '/about');

    expect(aboutMount).toHaveBeenCalledTimes(1);

    router.destroy();
  });
});
