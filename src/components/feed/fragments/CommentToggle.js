/**
 * CommentToggle - Comment toggle button
 * Uses data-action attribute for event delegation from parent.
 * @param {Object} options
 * @param {boolean} options.hasCommented - Whether user has commented
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentToggle({ hasCommented = false } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'cursor-pointer flex items-center';
      root.dataset.action = 'comment';

      if (hasCommented) {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
      } else {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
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

export default CommentToggle;
