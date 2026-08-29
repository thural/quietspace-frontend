/**
 * Clickable - A clickable wrapper element
 * @param {Object} options
 * @param {Function} [options.handleClick] - Click handler
 * @param {string} [options.text] - Text content
 * @param {string} [options.className] - CSS class name
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function Clickable({ handleClick = null, text = '', className = '', children = [] } = {}) {
  let root = null;
  let onClick = null;

  return {
    mount(container) {
      root = document.createElement('div');
      if (className) root.className = className;
      root.style.cssText = 'cursor:pointer;';
      if (text) {
        const p = document.createElement('p');
        p.textContent = text;
        root.appendChild(p);
      }
      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });
      if (handleClick) {
        onClick = (e) => handleClick(e);
        root.addEventListener('click', onClick);
      }
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && onClick) root.removeEventListener('click', onClick);
      root?.remove();
      root = null;
      onClick = null;
    }
  };
}

export default Clickable;
