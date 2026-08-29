/**
 * SearchBar - Search input with magnifying glass icon
 * @param {Object} options
 * @param {Function} [options.handleInputBlur] - Blur handler
 * @param {Function} [options.handleInputChange] - Change handler
 * @param {Function} [options.handleInputFocus] - Focus handler
 * @param {string} [options.placeHolder] - Placeholder text
 * @returns {{ mount: Function, destroy: Function, getInput: Function }}
 */
export function SearchBar({
  handleInputBlur = null,
  handleInputChange = null,
  handleInputFocus = null,
  placeHolder = 'search a topic...'
} = {}) {
  let root = null;
  let inputEl = null;
  const listeners = {};

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.5rem;padding:0.5rem;background:#f5f5f5;border-radius:0.5rem;width:100%;box-sizing:border-box;';

      const icon = document.createElement('div');
      icon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>';
      icon.style.cssText = 'display:flex;align-items:center;color:#666;';
      root.appendChild(icon);

      inputEl = document.createElement('input');
      inputEl.placeholder = placeHolder;
      inputEl.style.cssText = 'width:100%;padding:0.5rem;border:none;background:transparent;font-size:0.875rem;outline:none;';

      if (handleInputFocus) {
        listeners.focus = (e) => handleInputFocus(e);
        inputEl.addEventListener('focus', listeners.focus);
      }
      if (handleInputChange) {
        listeners.change = (e) => handleInputChange(e);
        inputEl.addEventListener('input', listeners.change);
      }
      if (handleInputBlur) {
        listeners.blur = (e) => handleInputBlur(e);
        inputEl.addEventListener('blur', listeners.blur);
      }

      root.appendChild(inputEl);
      container.appendChild(root);
      return root;
    },

    getInput() {
      return inputEl;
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

export default SearchBar;
