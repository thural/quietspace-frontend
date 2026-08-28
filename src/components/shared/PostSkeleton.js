/**
 * Vanilla JS implementation of PostSkeleton component.
 * Lifecycle: mount(container), destroy()
 */
export function PostSkeleton() {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'post-skeleton';
      root.style.width = '100%';
      root.style.margin = '1rem';
      root.style.padding = '1rem';

      // Simulate Mantine Skeleton using native CSS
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
