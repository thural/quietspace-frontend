import ErrorContainer from './ErrorContainer.js';
import ErrorMessage from './ErrorMessage.js';

/**
 * ErrorComponent - Error display with icon
 * @param {Object} options
 * @param {string} [options.message] - Error message
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ErrorComponent({ message = '' } = {}) {
  let root = null;
  let containerInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem;';

      const icon = document.createElement('div');
      icon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
      root.appendChild(icon);

      const msgEl = ErrorMessage({ textContent: message });
      msgEl.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default ErrorComponent;
