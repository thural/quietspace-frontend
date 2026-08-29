/**
 * GradientButton - A gradient-styled button
 * @param {Object} options
 * @param {string} [options.name] - Button text
 * @param {string} [options.from] - Gradient start color
 * @param {string} [options.to] - Gradient end color
 * @param {number} [options.deg] - Gradient angle
 * @param {Function} [options.onClick] - Click handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function GradientButton({ name = 'submit', from = 'blue', to = 'cyan', deg = 90, onClick = null } = {}) {
  let root = null;
  let handleClick = null;

  return {
    mount(container) {
      root = document.createElement('button');
      root.type = 'button';
      root.textContent = name;
      root.style.cssText = `padding:0.5rem 1rem;border-radius:1rem;cursor:pointer;font-size:medium;color:#fff;border:none;background:linear-gradient(${deg}deg, ${from}, ${to});`;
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

export default GradientButton;
