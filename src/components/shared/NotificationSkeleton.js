/**
 * Vanilla JS implementation of NotificationSkeleton component.
 * Lifecycle: mount(container), destroy()
 */
export function NotificationSkeleton() {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'notification-skeleton';
      
      // Apply styles
      Object.assign(root.style, {
        display: 'flex',
        height: '3.5rem',
        width: '100%',
        padding: '.5rem 0',
        justifyContent: 'space-between',
        gap: '1rem',
        borderBottom: 'solid lightgrey 1px'
      });

      root.innerHTML = `
        <div class="skeleton-circle" style="max-width: 2.5rem; min-width: 2.5rem; max-height: 2.5rem; border-radius: 50%; background: #e0e0e0;"></div>
        <div class="skeleton-line" style="min-height: 1rem; height: 1rem; align-self: center; flex-grow: 1; border-radius: 4px; background: #e0e0e0;"></div>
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
