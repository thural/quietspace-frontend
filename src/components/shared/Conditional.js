/**
 * Conditional - Renders children only if isEnabled is true
 * @param {Object} options
 * @param {boolean} options.isEnabled - Whether to render children
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function Conditional({ isEnabled = false, children = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      if (!isEnabled) return null;
      const childArray = Array.isArray(children) ? children : [children];
      if (childArray.length === 0) return null;
      if (childArray.length === 1 && childArray[0] instanceof HTMLElement) {
        root = childArray[0];
        container.appendChild(root);
        return root;
      }
      root = document.createElement('span');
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

export default Conditional;
