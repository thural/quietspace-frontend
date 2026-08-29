/**
 * Base class for all components. Provides DRY lifecycle management,
 * automatic listener cleanup, child component tracking, and store subscription tracking.
 *
 * Extend this class instead of manually implementing { mount, destroy }.
 *
 * @example
 * class MyButton extends BaseComponent {
 *   mount(container) {
 *     super.mount(container);
 *     this._root = document.createElement('button');
 *     this._root.textContent = this._label;
 *     this.listen(this._root, 'click', this._onClick);
 *     container.appendChild(this._root);
 *   }
 * }
 */
export class BaseComponent {
  constructor() {
    this._root = null;
    this._children = [];
    this._listeners = [];
    this._subscriptions = [];
    this._mounted = false;
  }

  /**
   * Override in subclass to render content.
   * Call super.mount(container) first.
   * @param {HTMLElement} container
   */
  mount(container) {
    this._mounted = true;
  }

  /**
   * Destroy the component: cleans up all tracked resources, removes DOM.
   * Override in subclass if additional cleanup is needed, but always call super.destroy().
   */
  destroy() {
    // Remove tracked event listeners
    for (const [el, event, fn] of this._listeners) {
      el.removeEventListener(event, fn);
    }
    this._listeners = [];

    // Unsubscribe tracked subscriptions
    for (const unsub of this._subscriptions) {
      unsub();
    }
    this._subscriptions = [];

    // Destroy tracked child components
    for (const child of this._children) {
      child.destroy?.();
    }
    this._children = [];

    // Remove root DOM node
    this._root?.remove();
    this._root = null;
    this._mounted = false;
  }

  /**
   * Add an event listener and automatically track it for cleanup.
   * @param {HTMLElement} el - Target element
   * @param {string} event - Event name
   * @param {Function} fn - Handler
   */
  listen(el, event, fn) {
    el.addEventListener(event, fn);
    this._listeners.push([el, event, fn]);
  }

  /**
   * Track an unsubscribe function for cleanup (e.g., store.subscribe returns one).
   * @param {Function} unsubFn - Unsubscribe function
   */
  track(unsubFn) {
    this._subscriptions.push(unsubFn);
  }

  /**
   * Add a child component instance and track it for cleanup.
   * @param {{ destroy?: Function }} instance - Child component instance
   * @returns {typeof instance} The instance (for chaining)
   */
  addChild(instance) {
    this._children.push(instance);
    return instance;
  }

  /**
   * Create an element, optionally with attributes and children.
   * @param {string} tag
   * @param {Object} [attrs]
   * @param {...(HTMLElement|string)} children
   * @returns {HTMLElement}
   */
  _el(tag, attrs = {}, ...children) {
    const element = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (key === 'className') element.className = val;
      else if (key === 'style' && typeof val === 'object') Object.assign(element.style, val);
      else if (key.startsWith('on') && typeof val === 'function') {
        element.addEventListener(key.slice(2).toLowerCase(), val);
      } else if (key === 'dataset' && typeof val === 'object') {
        Object.assign(element.dataset, val);
      } else element.setAttribute(key, val);
    }
    for (const child of children.flat()) {
      if (typeof child === 'string') element.appendChild(document.createTextNode(child));
      else if (child instanceof HTMLElement) element.appendChild(child);
    }
    return element;
  }

  /**
   * Returns whether the component is currently mounted.
   * @returns {boolean}
   */
  isMounted() {
    return this._mounted;
  }
}
