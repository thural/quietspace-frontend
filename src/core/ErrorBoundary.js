/**
 * L3 Error Boundary Utility
 *
 * Wraps Presenter onInit and data parsing in try/catch to catch localized failures.
 * Destroys the broken component pair and mounts a fallback UI without crashing the entire routing layer.
 *
 * Layer: L3 (Component Infrastructure)
 * Pattern: Wrapper function for Presenters
 */

import { EVENT, emit } from './EventBus';

/**
 * Creates an error boundary wrapper for a Presenter's onInit method
 * @param {Object} options
 * @param {Function} options.onError - Called when an error is caught
 * @param {Function} options.onFallback - Called to mount fallback UI
 * @returns {Function} Wrapper function
 */
export function createPresenterErrorBoundary({ onError, onFallback } = {}) {
  return function withErrorBoundary(presenter, onInitFn) {
    const originalOnInit = onInitFn || presenter.onInit;

    presenter.onInit = function wrappedOnInit(...args) {
      try {
        return originalOnInit.apply(this, args);
      } catch (error) {
        console.error(`[ErrorBoundary] Presenter onInit failed:`, error);

        // Notify error service
        onError?.(error, presenter);

        // Emit error event for logging
        emit(EVENT.APP_ERROR, {
          presenter: presenter.constructor?.name || 'UnknownPresenter',
          error: error.message,
          stack: error.stack,
        });

        // Mount fallback UI if view is available
        if (presenter.view?.setError) {
          presenter.view.setError(error);
        } else if (onFallback) {
          onFallback(error, presenter);
        }

        return undefined;
      }
    };

    return presenter;
  };
}

/**
 * Wraps a service call with error boundary protection
 * @param {Function} serviceFn - The service function to wrap
 * @param {Object} options
 * @param {*} options.defaultValue - Value to return on error
 * @param {Function} options.onError - Called when an error is caught
 * @returns {Function} Wrapped service function
 */
export function withServiceBoundary(serviceFn, { defaultValue = null, onError } = {}) {
  return async function protectedServiceCall(...args) {
    try {
      return await serviceFn(...args);
    } catch (error) {
      console.error(`[ErrorBoundary] Service call failed:`, error);

      onError?.(error, serviceFn, args);

      emit(EVENT.APP_ERROR, {
        service: serviceFn.name || 'UnknownService',
        error: error.message,
        args: args.map(a => typeof a),
      });

      return defaultValue;
    }
  };
}

/**
 * Creates a try/catch wrapper for async operations
 * @param {Object} options
 * @param {*} options.defaultValue - Value to return on error
 * @param {Function} options.onError - Called when an error is caught
 * @returns {Function} Try/catch wrapper
 */
export function tryCatch({ defaultValue = null, onError } = {}) {
  return async function tryCatchWrapper(fn) {
    try {
      return await fn();
    } catch (error) {
      console.error(`[ErrorBoundary] Operation failed:`, error);
      onError?.(error);
      return defaultValue;
    }
  };
}

/**
 * Destroys a component pair (Presenter + View) safely
 * @param {Object} presenter
 * @param {Object} [view]
 */
export function destroyComponentPair(presenter, view) {
  try {
    presenter?.destroy?.();
  } catch (error) {
    console.error(`[ErrorBoundary] Failed to destroy presenter:`, error);
  }

  try {
    view?.destroy?.();
  } catch (error) {
    console.error(`[ErrorBoundary] Failed to destroy view:`, error);
  }
}

/**
 * Mounts a fallback UI component
 * @param {Object} options
 * @param {HTMLElement} options.container - Container to mount fallback in
 * @param {string} [options.message] - Error message to display
 * @param {Function} [options.onRetry] - Callback when retry is attempted
 */
export function mountFallbackUI({ container, message = 'Something went wrong', onRetry } = {}) {
  if (!container) return null;

  const fallback = document.createElement('div');
  fallback.className = 'error-boundary-fallback';
  fallback.innerHTML = `
    <div style="padding: 20px; text-align: center; color: #666;">
      <h3 style="color: #d32f2f;">${message}</h3>
      <p>Please try again or refresh the page.</p>
      ${onRetry ? '<button class="retry-btn" style="margin-top: 10px; padding: 8px 16px;">Retry</button>' : ''}
    </div>
  `;

  if (onRetry) {
    const retryBtn = fallback.querySelector('.retry-btn');
    retryBtn?.addEventListener('click', () => {
      fallback.remove();
      onRetry();
    });
  }

  container.appendChild(fallback);
  return {
    destroy: () => fallback.remove(),
  };
}

export default {
  createPresenterErrorBoundary,
  withServiceBoundary,
  tryCatch,
  destroyComponentPair,
  mountFallbackUI,
};
