/**
 * BasePresenter - Foundation for all Presenters.
 * Pure JS object with no DOM access.
 * Manages state, business logic, and service subscriptions.
 */
export class BasePresenter {
  constructor(view, _options = {}) {
    this.view = view;
    this.services = {};
    this.state = {};
    this.disposers = [];
  }

  /**
   * Inject services via Dependency Injection.
   * @param {Object} services - Map of service name to service instance
   */
  injectServices(services) {
    this.services = { ...this.services, ...services };
  }

  /**
   * Update component state and trigger view update.
   * @param {Object} partialState - Partial state to merge
   */
  setState(partialState) {
    const prevState = { ...this.state };
    Object.assign(this.state, partialState);
    this.onStateChange(prevState, this.state);
  }

  /**
   * Hook for state change handling. Override in subclasses.
   * @param {Object} prevState
   * @param {Object} nextState
   */
  onStateChange(_prevState, _nextState) {}

  /**
   * Register cleanup callback.
   * @param {Function} cleanupFn
   */
  autoDispose(cleanupFn) {
    this.disposers.push(cleanupFn);
  }

  /**
   * Cleanup all subscriptions and resources.
   */
  destroy() {
    this.disposers.forEach(fn => fn());
    this.disposers = [];
  }
}

export default BasePresenter;
