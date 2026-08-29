/**
 * FullLoadingOverlay - Full screen loading overlay
 * @param {Object} options
 * @param {boolean} [options.visible] - Whether overlay is visible
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FullLoadingOverlay({ visible = true } = {}) {
  let root = null;

  return {
    mount(container) {
      if (!visible) return null;
      root = document.createElement('div');
      root.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.7);backdrop-filter:blur(2px);';
      const spinner = document.createElement('div');
      spinner.style.cssText = 'width:40px;height:40px;border:3px solid #e9ecef;border-top:3px solid #ff6f61;border-radius:50%;animation:spin 0.8s linear infinite;';
      root.appendChild(spinner);

      if (!document.getElementById('loader-keyframes')) {
        const style = document.createElement('style');
        style.id = 'loader-keyframes';
        style.textContent = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
        document.head.appendChild(style);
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

export default FullLoadingOverlay;
