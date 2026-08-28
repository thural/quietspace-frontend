/**
 * Vanilla JS implementation of LoaderStyled component.
 * Lifecycle: mount(container), destroy()
 */
export function LoaderStyled({ color = 'gray', size = 30 } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.display = 'flex';
      root.style.justifyContent = 'center';
      root.style.alignItems = 'center';
      root.style.height = '100%';
      root.style.width = '100%';

      // Simple spinner using CSS
      root.innerHTML = `
        <div class="loader" style="width: ${size}px; height: ${size}px; border: 4px solid ${color}; border-radius: 50%; border-top: 4px solid transparent; animation: spin 1s linear infinite;"></div>
        <style>
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        </style>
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
