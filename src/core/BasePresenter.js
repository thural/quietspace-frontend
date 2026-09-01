/**
 * BasePresenter - Foundation for all Presenters.
 * Pure JS object with no DOM access.
 * Manages state, business logic, and service subscriptions.
 * 
 * Supports both class-based Views (extending BaseView) and
 * JSX-based Views (returning { el, nodes } interface).
 */
export class BasePresenter {
  constructor(view, _options = {}) {
    this.view = view;
    this.services = {};
    this.state = {};
    this.disposers = [];
    this.viewNodes = null;
    this.element = null;
  }

  /**
   * Inject services via Dependency Injection.
   * @param {Object} services - Map of service name to service instance
   */
  injectServices(services) {
    this.services = { ...this.services, ...services };
  }

  /**
   * Extract and cache node pointers from view's returned interface.
   * For JSX-based views that return { el, nodes }.
   * For class-based views that extend BaseView, extracts element.
   */
  initViewNodes() {
    if (!this.view) return;
    
    if (typeof this.view === 'object') {
      if (this.view.el) {
        this.viewNodes = this.view.nodes || null;
        this.element = this.view.el;
      } else if (this.view.element) {
        this.element = this.view.element;
      }
    }
  }

  /**
   * Get a node pointer by key.
   * For JSX-based views: viewNodes[key]
   * @param {string} key - Node pointer key
   * @returns {Node|null}
   */
  getNode(key) {
    if (this.viewNodes && this.viewNodes[key]) {
      return this.viewNodes[key];
    }
    return null;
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
   * Implements explicit memory management per systemic rules.
   */
  destroy() {
    this.disposers.forEach(fn => fn());
    this.disposers = [];
    
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    
    this.view = null;
    this.element = null;
    this.viewNodes = null;
  }
}

export default BasePresenter;
