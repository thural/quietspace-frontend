/**
 * CommentToggle - Comment toggle button
 * @param {Object} options
 * @param {boolean} options.hasCommented - Whether user has commented
 * @param {Function} [options.toggleForm] - Toggle form handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentToggle({ hasCommented = false, toggleForm = null } = {}) {
  let root = null;
  let onClick = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'cursor:pointer;display:inline-flex;align-items:center;';

      if (hasCommented) {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
      } else {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
      }

      if (toggleForm) {
        onClick = (e) => toggleForm(e);
        root.addEventListener('click', onClick);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && onClick) root.removeEventListener('click', onClick);
      root?.remove();
      root = null;
      onClick = null;
    }
  };
}

export default CommentToggle;
