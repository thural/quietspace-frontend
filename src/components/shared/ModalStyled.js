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
    container.className = 'modal';

    backdropEl = document.createElement('div');
    backdropEl.className = 'modal__backdrop';

    const modal = document.createElement('div');
    modal.className = 'modal__content';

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
