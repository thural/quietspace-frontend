/**
 * Vanilla JS implementation of Conditional component.
 * Lifecycle: mount(container), destroy()
 */
export function Conditional({ isEnabled, children } = {}) {
  let root = null;
  let childInstance = null;

  return {
    mount(container) {
      if (!isEnabled) return null;

      root = document.createElement('div');
      root.className = 'conditional-wrapper';

      if (typeof children.mount === 'function') {
        childInstance = children;
        childInstance.mount(root);
      } else if (children instanceof HTMLElement) {
        root.appendChild(children);
      } else {
        root.textContent = children;
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (childInstance) childInstance.destroy();
      root?.remove();
      root = null;
    }
  };
}
