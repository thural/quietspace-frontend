/**
 * PostMessageSkeleton - Loading skeleton for messages
 * @param {Object} options
 * @param {Object} [options.style] - Additional styles
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostMessageSkeleton({ style = {} } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, { minWidth: '172px', height: '256px', ...style });
      root.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;">
          <div style="width:50px;height:50px;border-radius:50%;background:#e9ecef;"></div>
        </div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;width:70%;"></div>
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

export default PostMessageSkeleton;
