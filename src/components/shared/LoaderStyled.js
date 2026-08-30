/**
 * LoaderStyled - Loading spinner component
 * @param {Object} options
 * @param {string} [options.color] - Spinner color
 * @param {number} [options.size] - Spinner size
 * @returns {{ mount: Function, destroy: Function }}
 */
export function LoaderStyled({ color = 'gray', size = 30 } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'loader';
      const spinner = document.createElement('div');
      spinner.className = 'loader__spinner';
      spinner.style.width = `${size}px`;
      spinner.style.height = `${size}px`;
      spinner.style.borderTopColor = color;
      root.appendChild(spinner);

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default LoaderStyled;
