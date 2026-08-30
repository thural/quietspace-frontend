/**
 * CloseButtonStyled - Responsive close button
 * @param {Object} options
 * @param {Function} [options.handleToggle] - Toggle handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CloseButtonStyled({ handleToggle } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('button');
      root.className = 'close-button';
      root.textContent = 'x';

      root.addEventListener('click', handleToggle);
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.removeEventListener('click', handleToggle);
      root?.remove();
      root = null;
    }
  };
}

export default CloseButtonStyled;
