import { escapeHtml } from '@/core/escapeHtml.js';

/**
 * EmojiText - Renders text with emoji support
 * @param {Object} options
 * @param {string} options.text - Text content
 * @returns {{ mount: Function, destroy: Function }}
 */
export function EmojiText({ text = '' } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'white-space:pre-wrap;';
      root.textContent = text;
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default EmojiText;
