/**
 * CustomButton - A styled button component
 * @param {Object} options
 * @param {string} [options.label] - Button text
 * @param {Function} [options.onClick] - Click handler
 * @param {string} [options.className] - CSS class name
 * @param {boolean} [options.disabled] - Disabled state
 * @param {string} [options.type] - Button type attribute
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CustomButton({ label = '', onClick = null, className = '', disabled = false, type = 'button' } = {}) {
  let root = null;
  let handleClick = null;

  return {
    mount(container) {
      root = document.createElement('button');
      root.type = type;
      root.textContent = label;
      if (className) root.className = className;
      root.disabled = disabled;
      root.style.cssText = 'padding:0.5rem 1rem;border-radius:1rem;cursor:pointer;font-size:1rem;';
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

export default CustomButton;
