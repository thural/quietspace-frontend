import Typography from '../shared/Typography.js';
import FormStyled from '../shared/FormStyled.js';
import LightButton from '../shared/buttons/LightButton.js';

/**
 * SettingsPanel - Settings form panel
 * @param {Object} options
 * @param {string} options.label - Panel label
 * @param {boolean} options.isPending - Loading state
 * @param {Function} options.handleSubmit - Submit handler
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SettingsPanel({ label = '', isPending = false, handleSubmit = null, children = [] } = {}) {
  let root = null;
  let submitBtn = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:2rem;';

      root.appendChild(Typography({ type: 'h3', textContent: label }).mount(root));

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });

      submitBtn = LightButton({ name: isPending ? 'saving...' : 'save', handleClick: handleSubmit });
      submitBtn.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      submitBtn?.destroy();
      root?.remove();
      root = null;
      submitBtn = null;
    }
  };
}

export default SettingsPanel;
