/**
 * NavStyled - A nav wrapper element
 * @param {Object} options
 * @param {string} [options.className] - CSS class name
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NavStyled({ className = '', children = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('nav');
      if (className) root.className = className;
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

export default NavStyled;
