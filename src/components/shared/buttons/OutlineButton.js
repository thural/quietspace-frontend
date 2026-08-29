/**
 * OutlineButton - An outline variant button
 * @param {Object} options
 * @param {string} [options.name] - Button text
 * @param {Function} [options.onClick] - Click handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function OutlineButton({ name = 'submit', onClick = null } = {}) {
  let root = null;
  let handleClick = null;

  return {
    mount(container) {
      root = document.createElement('button');
      root.type = 'button';
      root.textContent = name;
      root.style.cssText = 'padding:0.5rem 1rem;border-radius:1rem;cursor:pointer;font-size:medium;background:transparent;color:#333;border:1px solid #888;';
      if (onClick) {
        handleClick = () => onClick();
        root.addEventListener('click', handleClick);
      }
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) root.removeEventListener('click', handleClick);
      root?.remove();
      root = null;
      handleClick = null;
    }
  };
}

export default OutlineButton;
