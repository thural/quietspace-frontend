/**
 * Vanilla JS implementation of Typography component.
 * Lifecycle: mount(container), destroy()
 */
export function Typography({ type, children, ...props } = {}) {
  let root = null;

  return {
    mount(container) {
      const tag = type || 'span';
      root = document.createElement(tag);
      root.className = 'typography';
      
      // Handle text content
      if (typeof children === 'string') {
        root.textContent = children;
      } else if (children instanceof HTMLElement) {
        root.appendChild(children);
      }

      // Apply other props
      if (props.className) root.className += ` ${props.className}`;
      if (props.style) Object.assign(root.style, props.style);

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}
