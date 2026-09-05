/**
 * BasePresenter - Foundation for all Presenters.
 * Pure JS object with no DOM access.
 * Manages state, business logic, and service subscriptions.
 *
 * State Derivation Rule (Architecture Improvement Plan Phase 2):
 * - Presenters MUST derive domain data from L1 Global State (stores)
 * - Presenters MUST NOT maintain isolated copies of domain data
 * - Local state (this.state) should only hold UI-specific state (loading, error, flags)
 * - Domain data should be derived from L1 stores via this.services.*
 */
export class BasePresenter {
  constructor(view, _options = {}) {
    this.view = view;
    this.services = {};
    this.state = {};
    this.disposers = [];
    this._stateSources = {};  // Tracks where each state key is derived from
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
   * Derive state from L1 Global State (store).
   * This enforces unidirectional flow: Presenter reads from L1, never holds isolated copies.
   * @param {string} key - State key to derive
   * @param {Function} deriveFn - Function that derives state from L1 store
   * @param {*} defaultValue - Default value if derivation fails
   */
  deriveFromStore(key, deriveFn, defaultValue = undefined) {
    try {
      const value = deriveFn();
      this._stateSources[key] = 'store';
      this.setState({ [key]: value });
      return value;
    } catch (error) {
      console.warn(`[BasePresenter] Failed to derive state for "${key}" from store:`, error);
      this._stateSources[key] = 'store-fallback';
      this.setState({ [key]: defaultValue });
      return defaultValue;
    }
  }

  /**
   * Check if a state key is derived from L1 store.
   * @param {string} key - State key to check
   * @returns {boolean}
   */
  isStateDerivedFromStore(key) {
    return this._stateSources[key] === 'store';
  }

  /**
   * Get the source of a state key.
   * @param {string} key - State key to check
   * @returns {string} 'store', 'store-fallback', or 'local'
   */
  getStateSource(key) {
    return this._stateSources[key] || 'local';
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
