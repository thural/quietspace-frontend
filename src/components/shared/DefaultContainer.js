/**
 * DefaultContainer - A centered container with max-width (replaces Mantine Container)
 * @param {Object} options
 * @param {string} [options.size] - Max width
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function DefaultContainer({ size = '600px', children = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.maxWidth = size;
      root.style.margin = '0 auto';
      root.style.padding = '4rem 1rem 0';
      root.style.width = '100%';
      root.style.boxSizing = 'border-box';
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

export default DefaultContainer;
