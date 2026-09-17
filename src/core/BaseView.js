import { escapeHtml } from './escapeHtml.js';
import { on, EVENT } from './EventBus.js';
import { createDelegationTracker } from './delegation.js';

// Apply the active theme to the document root whenever THEME_CHANGE fires,
// so every view re-themes without prop drilling or store subscriptions.
on(EVENT.THEME_CHANGE, (e) => {
  const theme = e.detail?.theme;
  if (theme) document.documentElement.setAttribute('data-theme', theme);
});

/**
 * BaseView - Foundation for all Light View Classes.
 *
 * Provides explicit lifecycle, automatic cleanup, child tracking,
 * and event delegation. Subclasses implement template(), mountChildren(), and bindEvents().
 *
 * @example
 * class MyButton extends BaseView {
 *   template() {
 *     return `<button class="btn" data-action="click">${this.props.label}</button>`;
 *   }
 *   bindEvents() {
 *     this.element.addEventListener('click', (e) => {
 *       const action = e.target.closest('[data-action]');
 *        if (action?.dataset.action === 'click') this.props.onClick?.();
 *     });
 *   }
 * }
 */
export class BaseView {
  constructor(props = {}) {
    this.props = props;
    /** @type {HTMLElement|null} Root DOM element, set by render() */
    this.element = null;
    /** @type {BaseView[]} Child view instances, destroyed recursively */
    this.children = [];
    /** @type {Function[]} Cleanup callbacks (unsubscribes, timers, observers) */
    this.disposers = [];
    /** @type {AbortController} AbortController for automatic listener cleanup */
    this.abortController = new AbortController();
    /** @type {AbortSignal} AbortSignal for automatic listener cleanup */
    this.signal = this.abortController.signal;
  }

  /**
   * Returns the HTML template string for this view.
   * Must be overridden by subclasses.
   * @returns {string}
   */
  template() {
    return '<div></div>';
  }

  /**
   * Parses the template into a real DOM element, then calls mountChildren() and bindEvents().
   * @returns {HTMLElement} The rendered root element
   */
  render() {
    const t = document.createElement('template');
    t.innerHTML = this.template().trim();
    this.element = t.content.firstElementChild;

    this.mountChildren();
    this.bindEvents();

    return this.element;
  }

  /**
   * Hook for creating and mounting child view instances.
   * Override in subclasses. Called during render().
   */
  mountChildren() {}

  /**
   * Hook for attaching event listeners to this.element.
   * Override in subclasses. Called during render().
   */
  bindEvents() {}

  /**
   * Register a cleanup callback (unsubscribe from store, disconnect observer, etc.).
   * All disposers run automatically when destroy() is called.
   * @param {Function} cleanupFn
   */
  autoDispose(cleanupFn) {
    this.disposers.push(cleanupFn);
  }

  /**
   * Convenience method for event delegation.
   * Attaches a single listener and dispatches to handlers based on data-action attributes.
   * @param {Object<string, Function>} actionMap - Map of action name to handler
   * @param {string} [eventType='click'] - Event type to listen for
   */
  delegate(actionMap, eventType = 'click') {
    const tracker = createDelegationTracker(this.element, actionMap, eventType, { signal: this.signal });
    tracker.attach();
    this.autoDispose(() => tracker.detach());
  }

  /**
   * Merge partial props into this.props and call patchProps() for incremental DOM updates.
   * Subclasses override patchProps() to update only the affected DOM nodes.
   * @param {object} partial - Partial props to merge
   * @returns {this} this view instance for chaining
   */
  setProps(partial) {
    const prev = { ...this.props };
    Object.assign(this.props, partial);
    this.patchProps(prev, this.props);
    return this;
  }

  /**
   * Hook for incremental prop-driven DOM updates.
   * Called by setProps() after merging new props. Override in subclasses
   * to patch only the DOM nodes affected by the changed props.
   * @param {object} prevProps - Props before the update
   * @param {object} nextProps - Props after the update
   */
  patchProps(_prevProps, _nextProps) {}

  /**
   * Scoped querySelector — finds the first match within this.element.
   * @param {string} selector
   * @returns {HTMLElement|null}
   */
  $(selector) {
    return this.element?.querySelector(selector) ?? null;
  }

  /**
   * Scoped querySelectorAll — finds all matches within this.element.
   * @param {string} selector
   * @returns {HTMLElement[]}
   */
  $$(selector) {
    return Array.from(this.element?.querySelectorAll(selector) ?? []);
  }

  /**
   * Destroy this view: tears down children, disposers, and DOM.
   * Always called recursively — parent views call destroy() on all items in this.children.
   */
  destroy() {
    this.abortController.abort(); // Auto-cleanup ALL signal-bound resources

    this.children.forEach(c => c.destroy());
    this.children = [];

    this.disposers.forEach(fn => fn());
    this.disposers = [];

    if (this.element?.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    this.element = null;
  }

  /**
   * Escape HTML to prevent XSS. Static convenience — delegates to core/escapeHtml.
   * @param {*} str
   * @returns {string}
   */
  static escapeHtml(str) {
    return escapeHtml(str);
  }
}

export default BaseView;
