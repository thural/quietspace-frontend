/**
 * Vanilla JS implementation of EmojiText component.
 * Lifecycle: mount(container), destroy()
 */
export function EmojiText({ text = '' } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('span');
      root.className = 'emoji-text';
      root.textContent = text; // Modern browsers render emojis natively

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}
