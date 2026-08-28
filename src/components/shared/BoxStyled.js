/**
 * Vanilla JS implementation of BoxStyled component.
 * Lifecycle: mount(container), destroy()
 */
export function BoxStyled({ children, ...props } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'box-styled';
      
      // Apply props as attributes or styles
      if (props.className) root.className += ` ${props.className}`;
      if (props.style) Object.assign(root.style, props.style);

      if (Array.isArray(children)) {
        children.forEach(child => {
          if (typeof child.mount === 'function') {
            child.mount(root);
          } else if (child instanceof HTMLElement) {
            root.appendChild(child);
          } else {
            root.textContent += child;
          }
        });
      } else if (children) {
        if (typeof children.mount === 'function') {
          children.mount(root);
        } else if (children instanceof HTMLElement) {
          root.appendChild(children);
        } else {
          root.textContent = children;
        }
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}
