/**
 * BoxStyled - A styled div wrapper (replaces Mantine Box)
 * @param {Object} options
 * @param {string} [options.className] - CSS class name
 * @param {Object} [options.styles] - Inline styles object
 * @param {HTMLElement} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function BoxStyled({ className = '', styles = {}, children = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      if (className) root.className = className;
      Object.assign(root.style, styles);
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

export default BoxStyled;
