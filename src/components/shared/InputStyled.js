/**
 * InputStyled - A styled input wrapper
 * @param {Object} options
 * @param {string} [options.placeholder] - Placeholder text
 * @param {Function} [options.onKeyDown] - Key down handler
 * @param {Function} [options.onFocus] - Focus handler
 * @param {Function} [options.onChange] - Change handler
 * @param {Function} [options.onBlur] - Blur handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function InputStyled({
  placeholder = '',
  onKeyDown = null,
  onFocus = null,
  onChange = null,
  onBlur = null
} = {}) {
  let root = null;
  let inputEl = null;
  const listeners = {};

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.width = '100%';

      inputEl = document.createElement('input');
      inputEl.placeholder = placeholder;
      inputEl.style.cssText = 'width:100%;padding:0.75rem;height:1.8rem;background:#e9ecef;border:1px solid #dcdcdc;border-radius:10px;';

      if (onKeyDown) {
        listeners.keydown = (e) => onKeyDown(e);
        inputEl.addEventListener('keydown', listeners.keydown);
      }
      if (onFocus) {
        listeners.focus = (e) => onFocus(e);
        inputEl.addEventListener('focus', listeners.focus);
      }
      if (onChange) {
        listeners.change = (e) => onChange(e);
        inputEl.addEventListener('change', listeners.change);
      }
      if (onBlur) {
        listeners.blur = (e) => onBlur(e);
        inputEl.addEventListener('blur', listeners.blur);
      }

      root.appendChild(inputEl);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (inputEl) {
        Object.entries(listeners).forEach(([event, handler]) => {
          inputEl.removeEventListener(event, handler);
        });
      }
      root?.remove();
      root = null;
      inputEl = null;
    }
  };
}

export default InputStyled;
