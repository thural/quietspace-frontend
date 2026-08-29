import DarkButton from "@/components/shared/buttons/DarkButton";

/**
 * FormControls - Form controls with submit button
 * @param {Object} options
 * @param {boolean} options.isLoading - Is loading
 * @param {boolean} options.isDisabled - Is disabled
 * @param {Function} [options.handleSubmit] - Submit handler
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FormControls({ isLoading = false, isDisabled = false, handleSubmit = null, children = [] } = {}) {
  let root = null;
  let buttonInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.5rem;justify-content:flex-end;';

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });

      buttonInstance = DarkButton({
        name: 'post',
        handleClick: handleSubmit,
        disabled: isDisabled,
        loading: isLoading
      });
      buttonInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      buttonInstance?.destroy();
      root?.remove();
      root = null;
      buttonInstance = null;
    }
  };
}

export default FormControls;
