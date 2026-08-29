/**
 * BaseCard - A card container with flex layout
 * @param {Object} options
 * @param {string} [options.className] - CSS class name
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function BaseCard({ className = '', children = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = className;
      root.style.display = 'flex';
      root.style.flexDirection = 'column';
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

export default BaseCard;
