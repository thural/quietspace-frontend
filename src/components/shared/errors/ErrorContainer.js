/**
 * ErrorContainer - Error wrapper container
 * @param {Object} options
 * @param {string} [options.className] - CSS class name
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ErrorContainer({ className = '', children = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      if (className) root.className = className;
      root.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem;';
      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default ErrorContainer;
