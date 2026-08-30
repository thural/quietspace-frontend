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
      root.className = 'default-container';
      if (size !== '600px') root.style.maxWidth = size;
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
