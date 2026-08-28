/**
 * Vanilla JS implementation of CheckBox component.
 * Lifecycle: mount(container), destroy()
 */
export function CheckBox({ value, onChange } = {}) {
  let root = null;
  let checkboxEl = null;

  function handleSelectClick(e) {
    e.stopPropagation();
    e.preventDefault();
  }

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'checkbox-wrapper';
      
      checkboxEl = document.createElement('input');
      checkboxEl.type = 'checkbox';
      checkboxEl.value = value;
      checkboxEl.className = 'rounded-checkbox';
      checkboxEl.addEventListener('click', handleSelectClick);
      checkboxEl.addEventListener('change', onChange);

      root.appendChild(checkboxEl);
      container.appendChild(root);
      return root;
    },

    destroy() {
      checkboxEl.removeEventListener('click', handleSelectClick);
      checkboxEl.removeEventListener('change', onChange);
      root?.remove();
      root = null;
    }
  };
}
