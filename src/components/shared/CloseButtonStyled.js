/**
 * Vanilla JS implementation of CloseButtonStyled component.
 * Lifecycle: mount(container), destroy()
 */
export function CloseButtonStyled({ handleToggle } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'close-button';
      root.textContent = 'x';
      
      // Inline styles for the button (mimicking react-jss styles)
      Object.assign(root.style, {
        display: 'none',
        position: 'fixed',
        top: '.5rem',
        right: '1rem',
        cursor: 'pointer',
        fontSize: '1.5rem'
      });

      // Media query workaround via style element
      const style = document.createElement('style');
      style.textContent = `
        @media (max-width: 720px) {
          .close-button { display: block !important; }
        }
      `;
      document.head.appendChild(style);

      root.addEventListener('click', handleToggle);
      container.appendChild(root);
      return root;
    },

    destroy() {
      root.removeEventListener('click', handleToggle);
      root?.remove();
      root = null;
    }
  };
}
