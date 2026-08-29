/**
 * DarkButton - A dark filled button
 * @param {Object} options
 * @param {string} [options.name] - Button text
 * @param {Function} [options.handleClick] - Click handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function DarkButton({ name = 'submit', handleClick = null } = {}) {
  let root = null;
  let onClick = null;

  return {
    mount(container) {
      root = document.createElement('button');
      root.type = 'button';
      root.textContent = name;
      root.style.cssText = 'padding:0.5rem 1rem;border-radius:1rem;cursor:pointer;background:#000;color:#fff;border:none;font-size:0.875rem;';
      if (handleClick) {
        onClick = () => handleClick();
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

export default DarkButton;
