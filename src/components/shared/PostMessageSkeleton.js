/**
 * Vanilla JS implementation of PostMessageSkeleton component.
 * Lifecycle: mount(container), destroy()
 */
export function PostMessageSkeleton({ style = {} } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'post-message-skeleton';
      
      // Apply styles
      Object.assign(root.style, {
        minWidth: '172px',
        height: '256px',
        ...style
      });

      // Simple CSS skeleton
      root.innerHTML = `
        <div class="skeleton-circle" style="width: 50px; height: 50px; border-radius: 50%; background: #e0e0e0; margin-bottom: 1rem;"></div>
        <div class="skeleton-line" style="height: 8px; border-radius: 4px; background: #e0e0e0; margin-bottom: 6px;"></div>
        <div class="skeleton-line" style="height: 8px; border-radius: 4px; background: #e0e0e0; margin-bottom: 6px;"></div>
        <div class="skeleton-line" style="height: 8px; border-radius: 4px; background: #e0e0e0; width: 70%;"></div>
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
