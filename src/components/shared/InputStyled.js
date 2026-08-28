/**
 * Vanilla JS implementation of InputStyled component.
 * Lifecycle: mount(container), destroy()
 */
export function InputStyled({
  isStyled = false,
  placeholder,
  onKeyDown,
  onFocus,
  onChange,
  onBlur,
  ...props
}) {
  let root = null;
  let inputEl = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.width = '100%';
      root.className = isStyled ? 'input-styled' : 'input-unstyled';

      inputEl = document.createElement('input');
      inputEl.placeholder = placeholder || '';
      
      if (onKeyDown) inputEl.addEventListener('keydown', onKeyDown);
      if (onFocus) inputEl.addEventListener('focus', onFocus);
      if (onChange) inputEl.addEventListener('input', onChange);
      if (onBlur) inputEl.addEventListener('blur', onBlur);
      
      // Apply additional props (like name, type, value, etc.)
      for (const [key, value] of Object.entries(props)) {
        inputEl[key] = value;
      }

      root.appendChild(inputEl);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (inputEl) {
        if (onKeyDown) inputEl.removeEventListener('keydown', onKeyDown);
        if (onFocus) inputEl.removeEventListener('focus', onFocus);
        if (onChange) inputEl.removeEventListener('input', onChange);
        if (onBlur) inputEl.removeEventListener('blur', onBlur);
      }
      root?.remove();
      root = null;
      inputEl = null;
    }
  };
}
