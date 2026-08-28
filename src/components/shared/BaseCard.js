/**
 * Vanilla JS implementation of BaseCard component.
 * Lifecycle: mount(container), destroy()
 */
export function BaseCard({ children }) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'base-card';
      
      // Since children can be elements or other components with mount()
      // we need to handle them appropriately.
      // If children is an array of components/elements, we append them.
      if (Array.isArray(children)) {
        children.forEach(child => {
          if (typeof child.mount === 'function') {
            child.mount(root);
          } else {
            root.appendChild(child);
          }
        });
      } else if (children) {
        if (typeof children.mount === 'function') {
          children.mount(root);
        } else {
          root.appendChild(children);
        }
      }
      
      container.appendChild(root);
      return root;
    },

    destroy() {
      // If children need to be destroyed, we should handle that
      if (Array.isArray(children)) {
        children.forEach(child => child.destroy?.());
      } else {
        children?.destroy?.();
      }
      root?.remove();
      root = null;
    }
  };
}
