/**
 * ModalStyled - A modal dialog overlay (replaces Mantine Modal)
 * @param {Object} options
 * @param {boolean} [options.isOpen] - Whether modal is open
 * @param {Function} [options.onClose] - Close handler
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function, update: Function }}
 */
export function ModalStyled({ isOpen = false, onClose = null, children = [] } = {}) {
  let root = null;
  let backdropEl = null;
  let handleClose = null;

  function createModal() {
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;';

    backdropEl = document.createElement('div');
    backdropEl.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);';

    const modal = document.createElement('div');
    modal.style.cssText = 'position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

    if (onClose) {
      handleClose = () => onClose();
      backdropEl.addEventListener('click', handleClose);
    }

    const childArray = Array.isArray(children) ? children : [children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) modal.appendChild(child);
    });

    container.appendChild(backdropEl);
    container.appendChild(modal);
    return container;
  }

  return {
    mount(container) {
      if (!isOpen) return null;
      root = createModal();
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (backdropEl && handleClose) backdropEl.removeEventListener('click', handleClose);
      root?.remove();
      root = null;
      backdropEl = null;
      handleClose = null;
    },

    update(newProps) {
      if (newProps.isOpen !== undefined) {
        if (newProps.isOpen && !root) {
          this.mount(root?.parentElement || document.body);
        } else if (!newProps.isOpen && root) {
          this.destroy();
        }
      }
    }
  };
}

export default ModalStyled;
