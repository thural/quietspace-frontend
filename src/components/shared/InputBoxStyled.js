/**
 * InputBoxStyled - A flex column container for inputs
 * @param {Object} options
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function InputBoxStyled({ children = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';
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

export default InputBoxStyled;
