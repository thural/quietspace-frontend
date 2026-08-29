/**
 * CheckBox - A checkbox input
 * @param {Object} options
 * @param {boolean} [options.checked] - Checked state
 * @param {Function} [options.handleChange] - Change handler
 * @param {string} [options.label] - Label text
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CheckBox({ checked = false, handleChange = null, label = '' } = {}) {
  let root = null;
  let inputEl = null;
  let onChange = null;

  return {
    mount(container) {
      root = document.createElement('label');
      root.style.cssText = 'display:flex;align-items:center;gap:0.5rem;cursor:pointer;';

      inputEl = document.createElement('input');
      inputEl.type = 'checkbox';
      inputEl.checked = checked;
      if (handleChange) {
        onChange = (e) => handleChange(e);
        inputEl.addEventListener('change', onChange);
      }

      if (label) {
        const labelEl = document.createElement('span');
        labelEl.textContent = label;
        root.appendChild(inputEl);
        root.appendChild(labelEl);
      } else {
        root.appendChild(inputEl);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (inputEl && onChange) inputEl.removeEventListener('change', onChange);
      root?.remove();
      root = null;
      inputEl = null;
      onChange = null;
    }
  };
}

export default CheckBox;
