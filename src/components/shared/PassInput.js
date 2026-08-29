/**
 * PassInput - A password input field
 * @param {Object} options
 * @param {string} [options.name] - Input name
 * @param {string} [options.value] - Input value
 * @param {Function} [options.handleChange] - Change handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PassInput({ name = '', value = '', handleChange = null } = {}) {
  let root = null;
  let onChange = null;

  return {
    mount(container) {
      root = document.createElement('input');
      root.type = 'password';
      root.name = name;
      root.placeholder = name;
      root.value = value;
      root.style.cssText = 'width:100%;padding:0.75rem;border-radius:1rem;background:#fafafa;border:1px solid #dcdcdc;box-sizing:border-box;';
      if (handleChange) {
        onChange = (e) => handleChange(e);
        root.addEventListener('change', onChange);
      }
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && onChange) root.removeEventListener('change', onChange);
      root?.remove();
      root = null;
      onChange = null;
    }
  };
}

export default PassInput;
