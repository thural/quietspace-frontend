/**
 * TruncatedContent - Truncated content with avatar
 * @param {Object} options
 * @param {string} options.text - Text content
 * @param {HTMLElement} [options.Avatar] - Avatar element
 * @returns {{ mount: Function, destroy: Function }}
 */
export function TruncatedContent({ text = '', Avatar = null } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.75rem;padding:0.5rem;border-radius:0.5rem;';

      if (Avatar instanceof HTMLElement) {
        root.appendChild(Avatar);
      }

      const textEl = document.createElement('p');
      textEl.textContent = text;
      textEl.style.cssText = 'margin:0;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;white-space:nowrap;';
      root.appendChild(textEl);

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default TruncatedContent;
