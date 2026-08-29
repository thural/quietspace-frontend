/**
 * NotificationSkeleton - Loading skeleton for notifications
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NotificationSkeleton() {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;height:3.5rem;width:100%;padding:0.5rem 0;justify-content:space-between;gap:1rem;border-bottom:1px solid lightgrey;';
      root.innerHTML = `
        <div style="max-width:2.5rem;min-width:2.5rem;max-height:2.5rem;border-radius:50%;background:#e9ecef;"></div>
        <div style="flex:1;display:flex;align-items:center;"><div style="height:1rem;background:#e9ecef;border-radius:0.5rem;width:60%;"></div></div>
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

export default NotificationSkeleton;
