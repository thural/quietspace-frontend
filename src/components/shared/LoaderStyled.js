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
      root.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;';
      const spinner = document.createElement('div');
      spinner.style.cssText = `width:${size}px;height:${size}px;border:3px solid #e9ecef;border-top:3px solid ${color};border-radius:50%;animation:spin 0.8s linear infinite;`;
      root.appendChild(spinner);

      if (!document.getElementById('loader-keyframes')) {
        const style = document.createElement('style');
        style.id = 'loader-keyframes';
        style.textContent = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
        document.head.appendChild(style);
      }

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
