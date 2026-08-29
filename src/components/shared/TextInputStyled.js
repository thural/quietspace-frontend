/**
 * TextInputStyled - A styled text input
 * @param {Object} options
 * @param {string} [options.name] - Input name
 * @param {string|number} [options.value] - Input value
 * @param {Function} [options.handleChange] - Change handler
 * @param {string} [options.placeholder] - Placeholder text
 * @param {string} [options.maxLength] - Max length
 * @param {string} [options.minLength] - Min length
 * @param {boolean} [options.hidden] - Hidden state
 * @returns {{ mount: Function, destroy: Function }}
 */
export function TextInputStyled({
  name = '',
  value = '',
  handleChange = null,
  placeholder = '',
  maxLength = '999',
  minLength = '0',
  hidden = false
} = {}) {
  let root = null;
  let onChange = null;

  return {
    mount(container) {
      root = document.createElement('input');
      root.type = 'text';
      root.name = name;
      root.placeholder = placeholder || name;
      root.value = value;
      root.maxLength = parseInt(maxLength, 10);
      root.minLength = parseInt(minLength, 10);
      root.hidden = hidden;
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

export default TextInputStyled;
