/**
 * Vanilla JS implementation of FullLoadingOverlay component.
 * Lifecycle: mount(container), destroy()
 */
export function FullLoadingOverlay({ visible = true, radius = 'sm', blur = 2 } = {}) {
  let root = null;

  return {
    mount(container) {
      if (!visible) return;

      root = document.createElement('div');
      root.className = 'full-loading-overlay';
      
      // Full screen overlay styles
      Object.assign(root.style, {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: `blur(${blur}px)`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
      });

      root.innerHTML = `
        <div class="loader" style="width: 50px; height: 50px; border: 5px solid #ccc; border-top: 5px solid #ff6f61; border-radius: 50%; animation: spin 1s linear infinite;"></div>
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
