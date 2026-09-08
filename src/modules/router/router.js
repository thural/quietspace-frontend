import { emit, on as eventOn, EVENT } from '@/core/EventBus';

/**
 * Standalone History API router.
 *
 * @param {{
 *   routes: Array<{ path: string, component: Function, children?: Array, requiresAuth?: boolean }>,
 *   outlet: HTMLElement,
 *   middleware?: Array<(ctx, next) => void>,
 *   onBeforeNavigate?: (ctx: { pathname, route, params }) => void,
 *   onAfterNavigate?: (ctx: { pathname, route, params, instance }) => void,
 *   onNotFound?: (outlet: HTMLElement) => void,
 * }} options
 * @returns {{ start: Function, navigate: Function, destroy: Function, getCurrentRoute: Function, use: Function }}
 */
export function createRouter({ routes, outlet, middleware: initialMiddleware = [], onBeforeNavigate, onAfterNavigate, onNotFound }) {
  let currentInstance = null;
  let started = false;
  let middlewareList = [...initialMiddleware];
  let unsubNavigate = null;
  let currentPath = null;

  /**
   * Match a pathname against the route table.
   * @param {string} pathname
   * @returns {{ route: object, params: object } | null}
   */
  function matchRoute(pathname) {
    for (const route of routes) {
      if (pathname === route.path || pathname.startsWith(route.path + '/')) {
        const params = extractParams(route.path, pathname);
        return { route, params };
      }
    }
    return null;
  }

  /**
   * Extract named params from a route pattern against a pathname.
   * @param {string} routePath
   * @param {string} pathname
   * @returns {object}
   */
  function extractParams(routePath, pathname) {
    const routeParts = routePath.split('/');
    const pathParts = pathname.split('/');
    const params = {};
    routeParts.forEach((part, i) => {
      if (part.startsWith(':')) params[part.slice(1)] = pathParts[i];
    });
    return params;
  }

  /**
   * Resolve the component to render for a matched route.
   * Handles children: if the route has children and the path continues, match the child.
   */
  function resolveComponent(route, pathname) {
    // Check for child route match
    if (route.children) {
      const baseLen = route.path.length;
      const subPath = pathname.slice(baseLen) || '/';

      for (const child of route.children) {
        const childPath = child.path ? `/${child.path}` : '/';
        if (subPath === childPath || (child.index && subPath === '/')) {
          return child.component;
        }
      }

      // Default to index child
      const indexChild = route.children.find(c => c.index);
      if (indexChild) return indexChild.component;
    }

    return route.component;
  }

  /**
   * Run middleware pipeline.
   * Each middleware receives (ctx, next) — calling next() continues the chain.
   * If a middleware does not call next(), the pipeline stops.
   */
  function runMiddleware(ctx, finalFn) {
    let index = 0;
    const chain = [...middlewareList];

    function next() {
      if (index < chain.length) {
        const mw = chain[index++];
        mw(ctx, next);
      } else {
        finalFn();
      }
    }

    next();
  }

  /**
   * Render a pathname.
   * @param {string} pathname
   */
  function render(pathname) {
    // Destroy previous instance
    if (currentInstance) {
      currentInstance.destroy();
      currentInstance = null;
    }

    currentPath = pathname;

    // Clear outlet
    outlet.textContent = '';

    // Match route
    const match = matchRoute(pathname);
    if (!match) {
      if (onNotFound) {
        onNotFound(outlet);
      }
      return;
    }

    const { route, params } = match;

    const ctx = { pathname, route, params, outlet };

    runMiddleware(ctx, () => {
      // Before navigation hook
      if (onBeforeNavigate) {
        onBeforeNavigate({ pathname, route, params });
      }

      // Resolve component
      const Component = resolveComponent(route, pathname);
      if (!Component) {
        if (onNotFound) onNotFound(outlet);
        return;
      }

      // Mount component with error boundary protection
      try {
        // Mount component — detect BaseView class vs factory function
        if (typeof Component === 'function' && Component.prototype?.render) {
          // BaseView class: instantiate, render, append
          currentInstance = new Component();
          outlet.appendChild(currentInstance.render());
        } else {
          // Factory function: call to get { mount, destroy }
          currentInstance = Component();
          currentInstance.mount(outlet);
        }
      } catch (error) {
        console.error(`[Router] Failed to mount component:`, error);

        // Clean up failed instance
        if (currentInstance?.destroy) {
          currentInstance.destroy();
        }
        currentInstance = null;

        // Mount inline fallback UI
        outlet.textContent = '';
        const fallback = document.createElement('div');
        fallback.className = 'router-error-fallback';
        fallback.innerHTML = `
          <p>Failed to load ${route.path}</p>
          <button class="retry-btn">Retry</button>
        `;
        fallback.querySelector('.retry-btn').addEventListener('click', () => render(pathname));
        outlet.appendChild(fallback);

        // Emit error event for higher-layer error handlers
        emit(EVENT.APP_ERROR, {
          route: route.path,
          error: error.message,
          stack: error.stack,
        });
      }

      // After navigation hook
      if (onAfterNavigate) {
        onAfterNavigate({ pathname, route, params, instance: currentInstance });
      }

      // Emit route event
      emit(EVENT.ROUTE_AFTER_ENTER, { pathname, route, params });
    });
  }

  /**
   * Navigate to a new path.
   * @param {string} path
   */
  function navigate(path) {
    if (window.location.pathname === path) {
      render(path);
      return;
    }
    window.history.pushState({}, '', path);
    render(path);
  }

  /**
   * Start listening for popstate.
   */
  function start() {
    if (started) return;
    started = true;

    window.addEventListener('popstate', () => {
      render(window.location.pathname);
    });

    // Subscribe to EventBus ROUTE_NAVIGATE so non-Router callers (services,
    // views) can trigger navigation purely through the EventBus.
    unsubNavigate = eventOn(EVENT.ROUTE_NAVIGATE, (e) => {
      const path = typeof e.detail === 'string' ? e.detail : e.detail?.path;
      if (path && path !== currentPath) {
        if (window.location.pathname !== path) {
          window.history.pushState({}, '', path);
        }
        render(path);
      }
    });

    render(window.location.pathname);
  }

  /**
   * Stop listening and destroy current view.
   */
  function destroy() {
    if (currentInstance) {
      currentInstance.destroy();
      currentInstance = null;
    }
    window.removeEventListener('popstate', render);
    if (unsubNavigate) {
      unsubNavigate();
      unsubNavigate = null;
    }
    started = false;
  }

  /**
   * Get the currently matched route and params.
   * @returns {{ route: object|null, params: object }}
   */
  function getCurrentRoute() {
    const match = matchRoute(window.location.pathname);
    return match || { route: null, params: {} };
  }

  /**
   * Register a middleware function.
   * Middleware receives (ctx, next) — call next() to continue the chain.
   * @param {(ctx, next) => void} mw
   */
  function use(mw) {
    middlewareList.push(mw);
  }

  return { start, navigate, destroy, getCurrentRoute, use };
}