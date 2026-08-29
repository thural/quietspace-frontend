/**
 * TextAreaStyled - A styled textarea
 * @param {Object} options
 * @param {string} [options.name] - Textarea name
 * @param {string|number} [options.value] - Textarea value
 * @param {Function} [options.handleChange] - Change handler
 * @param {string} [options.placeholder] - Placeholder text
 * @param {number} [options.maxLength] - Max length
 * @param {number} [options.minLength] - Min length
 * @param {boolean} [options.hidden] - Hidden state
 * @returns {{ mount: Function, destroy: Function }}
 */
export function TextAreaStyled({
  name = '',
  value = '',
  handleChange = null,
  placeholder = '',
  maxLength = 999,
  minLength = 0,
  hidden = false
} = {}) {
  let root = null;
  let onChange = null;

  return {
    mount(container) {
      root = document.createElement('textarea');
      root.name = name;
      root.placeholder = placeholder;
      root.maxLength = maxLength;
      root.minLength = minLength;
      root.hidden = hidden;
      root.value = value;
      root.style.cssText = 'width:100%;resize:none;outline:none;box-sizing:border-box;border-radius:1rem;padding:0.75rem;background:#fafafa;border:1px solid #dcdcdc;';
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

export default TextAreaStyled;
