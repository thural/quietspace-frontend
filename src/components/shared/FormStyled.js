/**
 * FormStyled - A form wrapper with flex column layout
 * @param {Object} options
 * @param {string} [options.className] - CSS class name
 * @param {Function} [options.onSubmit] - Submit handler
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FormStyled({ className = '', onSubmit = null, children = [] } = {}) {
  let root = null;
  let handleSubmit = null;

  return {
    mount(container) {
      root = document.createElement('form');
      root.className = className;
      root.style.display = 'flex';
      root.style.flexDirection = 'column';
      root.style.gap = '1rem';
      root.style.margin = '0';
      root.style.width = '100%';
      root.style.height = '100%';
      if (onSubmit) {
        handleSubmit = (e) => { e.preventDefault(); onSubmit(e); };
        root.addEventListener('submit', handleSubmit);
      }
      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleSubmit) root.removeEventListener('submit', handleSubmit);
      root?.remove();
      root = null;
      handleSubmit = null;
    }
  };
}

export default FormStyled;
