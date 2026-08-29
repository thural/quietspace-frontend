/**
 * ErrorMessage - Centered error message
 * @param {Object} options
 * @param {string} [options.textContent] - Error message text
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ErrorMessage({ textContent = '' } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;justify-content:center;';
      const p = document.createElement('p');
      p.textContent = textContent;
      p.style.margin = '0';
      root.appendChild(p);
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default ErrorMessage;
