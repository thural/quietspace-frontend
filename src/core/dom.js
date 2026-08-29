/**
 * DOM helper utilities for declarative element creation.
 * Reduces boilerplate in components that currently use raw document.createElement.
 */

/**
 * Create an element with attributes and children in one call.
 *
 * @param {string} tag - HTML tag name
 * @param {Object} [attrs] - Attributes. Supports:
 *   - className: string
 *   - style: object (merged via Object.assign)
 *   - dataset: object (set via dataset)
 *   - onXxx: event handlers (e.g. onClick → addEventListener('click', fn))
 *   - Everything else: setAttribute
 * @param {...(HTMLElement|string)} children - Child nodes or text strings
 * @returns {HTMLElement}
 */
export function el(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);

  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'className') {
      element.className = val;
    } else if (key === 'style' && typeof val === 'object') {
      Object.assign(element.style, val);
    } else if (key === 'dataset' && typeof val === 'object') {
      Object.assign(element.dataset, val);
    } else if (key.startsWith('on') && typeof val === 'function') {
      element.addEventListener(key.slice(2).toLowerCase(), val);
    } else {
      element.setAttribute(key, val);
    }
  }

  for (const child of children.flat()) {
    if (typeof child === 'string') {
      element.appendChild(document.createTextNode(child));
    } else if (child instanceof HTMLElement) {
      element.appendChild(child);
    }
  }

  return element;
}

/**
 * Clone a <template> element's content by its ID.
 * Returns a DocumentFragment ready to be appended.
 *
 * @param {string} templateId - The ID of a <template> element in the DOM
 * @returns {DocumentFragment|null} The cloned content, or null if template not found
 */
export function template(templateId) {
  const tmpl = document.getElementById(templateId);
  return tmpl ? tmpl.content.cloneNode(true) : null;
}

/**
 * Append multiple children to a parent element in a single operation.
 * Non-HTMLElement children are silently skipped.
 *
 * @param {HTMLElement} parent
 * @param {...HTMLElement} children
 */
export function appendChildren(parent, ...children) {
  const frag = document.createDocumentFragment();
  for (const child of children.flat()) {
    if (child instanceof HTMLElement) frag.appendChild(child);
  }
  parent.appendChild(frag);
}

/**
 * Remove all children from an element.
 * @param {HTMLElement} el
 */
export function clearChildren(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
}

/**
 * Create an element with event delegation via data-action attributes.
 * Returns the element and a handler map for registration.
 *
 * @param {string} tag
 * @param {Object} [attrs]
 * @param {Object<string, Function>} actions - Map of action name to handler
 * @returns {{ element: HTMLElement, attach: (parent: HTMLElement) => void, detach: () => void }}
 */
export function delegatedElement(tag, attrs = {}, actions = {}) {
  const element = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'className') element.className = val;
    else if (key === 'style' && typeof val === 'object') Object.assign(element.style, val);
    else element.setAttribute(key, val);
  }

  const handler = (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    if (actions[action]) actions[action](e, target);
  };

  let attachedTo = null;

  return {
    element,
    attach(parent) {
      parent.appendChild(element);
      element.addEventListener('click', handler);
      attachedTo = parent;
    },
    detach() {
      element.removeEventListener('click', handler);
      element.remove();
      attachedTo = null;
    }
  };
}
