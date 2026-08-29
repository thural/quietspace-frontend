/**
 * HiddenFileInput - Hidden file input with trigger component
 * @param {Object} options
 * @param {Function} options.onFileChange - File change handler
 * @param {Function} options.Component - Trigger component function
 * @returns {{ mount: Function, destroy: Function }}
 */
export function HiddenFileInput({ onFileChange = null, Component = null } = {}) {
  let root = null;
  let fileInput = null;
  let triggerInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.style.display = 'none';
      if (onFileChange) {
        fileInput.addEventListener('change', (e) => onFileChange(e));
      }

      if (Component) {
        triggerInstance = Component({ onClick: () => fileInput.click() });
        triggerInstance.mount(root);
      }

      root.appendChild(fileInput);
      container.appendChild(root);
      return root;
    },

    destroy() {
      triggerInstance?.destroy();
      root?.remove();
      root = null;
      fileInput = null;
      triggerInstance = null;
    }
  };
}

export default HiddenFileInput;
