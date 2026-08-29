/**
 * PrivateBlock - Displays private content message with icon
 * @param {Object} options
 * @param {string} [options.message] - Message to display
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PrivateBlock({ message = 'private content' } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;padding:2rem;';
      root.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:1rem;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <h4 style="margin:0;">${message}</h4>
        </div>
      `;
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default PrivateBlock;
