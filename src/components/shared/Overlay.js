/**
 * Overlay - A full-screen overlay with close button
 * @param {Object} options
 * @param {boolean} [options.isOpen] - Whether overlay is visible
 * @param {Function} [options.onClose] - Close handler
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function Overlay({ isOpen = false, onClose = null, children = [] } = {}) {
  let root = null;
  let backdropEl = null;
  let closeBtnEl = null;
  let handleBackdropClick = null;
  let handleCloseClick = null;

  if (!isOpen) return { mount: () => null, destroy: () => {} };

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'position:relative;';

      backdropEl = document.createElement('div');
      backdropEl.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:3;display:block;backdrop-filter:blur(32px);background:rgba(128,128,128,0.1);';

      const contentEl = document.createElement('div');
      contentEl.style.cssText = 'position:relative;border-radius:0.25rem;background:#fafafa;padding:1rem;';

      closeBtnEl = document.createElement('button');
      closeBtnEl.textContent = 'X';
      closeBtnEl.style.cssText = 'border:none;cursor:pointer;background:none;position:absolute;font-size:1rem;top:0.6rem;right:0.6rem;';

      if (onClose) {
        handleBackdropClick = () => onClose();
        handleCloseClick = () => onClose();
        backdropEl.addEventListener('click', handleBackdropClick);
        closeBtnEl.addEventListener('click', handleCloseClick);
      }

      contentEl.appendChild(closeBtnEl);
      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) contentEl.appendChild(child);
      });

      root.appendChild(backdropEl);
      root.appendChild(contentEl);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (backdropEl && handleBackdropClick) backdropEl.removeEventListener('click', handleBackdropClick);
      if (closeBtnEl && handleCloseClick) closeBtnEl.removeEventListener('click', handleCloseClick);
      root?.remove();
      root = null;
      backdropEl = null;
      closeBtnEl = null;
      handleBackdropClick = null;
      handleCloseClick = null;
    }
  };
}

export default Overlay;
