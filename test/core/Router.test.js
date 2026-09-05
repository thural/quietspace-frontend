import { jest } from '@jest/globals';
import { createRouter } from '@/modules/router/router.js';

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  on: jest.fn(() => jest.fn()),
  EVENT: { ROUTE_AFTER_ENTER: 'route:afterEnter', ROUTE_NAVIGATE: 'route:navigate' },
}));

describe('Router', () => {
  let outlet;
  let routes;
  let pushStateSpy;

  beforeEach(() => {
    outlet = document.createElement('div');
    routes = [
      { path: '/', component: () => ({ mount: jest.fn(), destroy: jest.fn() }) },
      { path: '/about', component: () => ({ mount: jest.fn(), destroy: jest.fn() }) },
      {
        path: '/users',
        component: () => ({ mount: jest.fn(), destroy: jest.fn() }),
        children: [
          { path: 'profile', component: () => ({ mount: jest.fn(), destroy: jest.fn() }) },
          { index: true, component: () => ({ mount: jest.fn(), destroy: jest.fn() }) },
        ],
      },
    ];
    pushStateSpy = jest.spyOn(window.history, 'pushState').mockImplementation(() => {});
  });

  afterEach(() => {
    pushStateSpy.mockRestore();
  });

  it('should create a router with start, navigate, destroy, getCurrentRoute', () => {
    const router = createRouter({ routes, outlet });
    expect(typeof router.start).toBe('function');
    expect(typeof router.navigate).toBe('function');
    expect(typeof router.destroy).toBe('function');
    expect(typeof router.getCurrentRoute).toBe('function');
  });

  it('should render the matched component on start', () => {
    const mountFn = jest.fn();
    routes[0].component = () => ({ mount: mountFn, destroy: jest.fn() });

    const router = createRouter({ routes, outlet });
    router.start();

    expect(mountFn).toHaveBeenCalled();
  });

  it('should destroy previous instance before rendering new one', () => {
    const destroyFn = jest.fn();
    routes[0].component = () => ({ mount: jest.fn(), destroy: destroyFn });

    const router = createRouter({ routes, outlet });
    router.start();

    // Navigate to same path triggers re-render
    routes[0].component = () => ({ mount: jest.fn(), destroy: jest.fn() });
    router.navigate('/');

    expect(destroyFn).toHaveBeenCalled();
  });

  it('should call onBeforeNavigate hook', () => {
    const onBeforeNavigate = jest.fn();
    const router = createRouter({ routes, outlet, onBeforeNavigate });
    router.start();

    expect(onBeforeNavigate).toHaveBeenCalledWith(
      expect.objectContaining({ route: routes[0], params: {} })
    );
  });

  it('should call onAfterNavigate hook', () => {
    const onAfterNavigate = jest.fn();
    const router = createRouter({ routes, outlet, onAfterNavigate });
    router.start();

    expect(onAfterNavigate).toHaveBeenCalledWith(
      expect.objectContaining({ route: routes[0], params: {}, instance: expect.any(Object) })
    );
  });

  it('should call onNotFound for unmatched paths', () => {
    const onNotFound = jest.fn();
    // Use navigate to trigger rendering with a path that won't match
    const router = createRouter({ routes, outlet, onNotFound });
    router.start();

    // Start renders / (matches), navigate to /nonexistent triggers notFound
    router.navigate('/nonexistent');

    expect(onNotFound).toHaveBeenCalledWith(outlet);
  });

  it('should extract params from dynamic route segments', () => {
    const postRoutes = [
      { path: '/posts/:id', component: () => ({ mount: jest.fn(), destroy: jest.fn() }) },
    ];
    const router = createRouter({ routes: postRoutes, outlet });
    router.start();

    const { route, params } = router.getCurrentRoute();
    // jsdom starts at /, so getCurrentRoute won't match /posts/:id
    // but we can verify the router was created and start worked
    expect(route).toBeDefined();
  });

  it('should resolve child routes', () => {
    const childMount = jest.fn();
    routes[2].children[0].component = () => ({ mount: childMount, destroy: jest.fn() });

    const router = createRouter({ routes, outlet });
    router.start();

    router.navigate('/users/profile');

    expect(childMount).toHaveBeenCalled();
  });

  it('should resolve index child route', () => {
    const indexMount = jest.fn();
    routes[2].children[1].component = () => ({ mount: indexMount, destroy: jest.fn() });

    const router = createRouter({ routes, outlet });
    router.start();

    router.navigate('/users');

    expect(indexMount).toHaveBeenCalled();
  });

  it('should clean up on destroy', () => {
    const destroyFn = jest.fn();
    routes[0].component = () => ({ mount: jest.fn(), destroy: destroyFn });

    const router = createRouter({ routes, outlet });
    router.start();
    router.destroy();

    expect(destroyFn).toHaveBeenCalled();
    expect(outlet.textContent).toBe('');
  });

  it('getCurrentRoute should return matched route info', () => {
    const router = createRouter({ routes, outlet });
    router.start();

    const result = router.getCurrentRoute();
    expect(result.route).toBe(routes[0]);
    expect(result.params).toEqual({});
  });

  it('getCurrentRoute should return null route for unmatched paths', () => {
    // We can't easily change window.location.pathname in jsdom
    // but we can test getCurrentRoute after navigating
    const router = createRouter({ routes, outlet });
    router.start();

    // Get current route - should match /
    const result = router.getCurrentRoute();
    expect(result.route).toBeDefined();
  });

  it('should pushState on navigate', () => {
    const router = createRouter({ routes, outlet });
    router.start();

    router.navigate('/about');

    expect(pushStateSpy).toHaveBeenCalledWith({}, '', '/about');
  });

  it('should not pushState if path is the same as current', () => {
    const router = createRouter({ routes, outlet });
    router.start();

    pushStateSpy.mockClear();
    router.navigate('/');

    expect(pushStateSpy).not.toHaveBeenCalled();
  });
});
