/**
 * Factory function to create View + Presenter pairs.
 * Ensures clean lifecycle management with error boundaries.
 *
 * @param {Function} ViewClass - The View class
 * @param {Function} PresenterClass - The Presenter class
 * @param {Object} services - Services to inject into Presenter
 * @param {Object} options - Factory options
 * @param {Function} [options.onError] - Error handler for Tier 1 boundary
 * @returns {Function} Factory function returning { mount, destroy }
 */

// Utility: Safe teardown of presenter/view pair
export function destroyComponentPair(presenter, view) {
  try { presenter?.destroy(); } catch { /* noop */ }
  try { view?.destroy(); } catch { /* noop */ }
}

export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}, options = {}) {
  const { onError } = options;
  
  return function factory(props) {
    // Create shared AbortController for cascading cleanup
    const abortController = new AbortController();
    const signal = abortController.signal;

    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props, signal });

    presenter.injectServices(services);

    if (presenter.onInit) {
      try {
        presenter.onInit(props);
      } catch (error) {
        console.error(`[ErrorBoundary Tier 1] Presenter onInit failed:`, error);
        destroyComponentPair(presenter, view);
        if (onError) onError(error, { view, presenter, props });
        throw error;
      }
    }

    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        presenter.destroy();
        view.destroy();
      }
    };
  };
}

/**
 * Tier 2 Error Boundary: Presenter-level error boundary.
 * Wraps onInit with error handling and calls view.renderError() or onFallback() for inline UI.
 *
 * @param {Object} presenter - The Presenter instance
 * @param {Function} onInit - The original onInit function
 * @param {Function} [options.onError] - Called when error occurs
 * @param {Function} [options.onFallback] - Called to render fallback UI
 * @returns {Function} Wrapped onInit function
 */
export function createPresenterErrorBoundary(presenter, onInit, options = {}) {
  const { onError, onFallback } = options;
  
  return async function wrappedOnInit(props) {
    try {
      await onInit.call(presenter, props);
    } catch (error) {
      console.error(`[ErrorBoundary Tier 2] Presenter onInit failed:`, error);
      
      // Try to render inline error via view
      if (presenter.view?.renderError) {
        try {
          presenter.view.renderError({
            message: error.message || 'An error occurred',
            retryFn: onFallback ? () => onInit.call(presenter, props) : undefined,
          });
        } catch (viewError) {
          console.error('[ErrorBoundary Tier 2] View renderError failed:', viewError);
        }
      }
      
      // Call error handler
      if (onError) {
        onError(error, { presenter, props });
      }
      
      // Re-throw to allow Tier 1 to handle cleanup if needed
      throw error;
    };
  }
};

/**
 * Tier 3 Error Boundary: Router-level fallback UI.
 * Renders inline fallback with retry button.
 *
 * @param {Object} options
 * @param {HTMLElement} options.container - Container element
 * @param {string} options.message - Error message
 * @param {Function} options.onRetry - Retry callback
 * @returns {HTMLElement} The fallback element
 */
export function mountFallbackUI({ container, message, onRetry }) {
  container.textContent = '';
  
  const fallback = document.createElement('div');
  fallback.className = 'router-error-fallback';
  fallback.innerHTML = `
    <p>${message}</p>
    <button class="retry-btn">Retry</button>
  `;
  
  const btn = fallback.querySelector('.retry-btn');
  if (btn && onRetry) {
    btn.addEventListener('click', onRetry);
  }
  
  container.appendChild(fallback);
  return fallback;
}

// Export utilities
export { createViewPresenterFactory as ViewPresenterFactory };
export default createViewPresenterFactory;