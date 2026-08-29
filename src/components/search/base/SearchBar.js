import InputStyled from '../../shared/InputStyled.js';

/**
 * SearchBar - Search input with icons
 * @param {Object} options
 * @param {Function} [options.handleKeyDown] - Key down handler
 * @param {Function} [options.handleInputBlur] - Blur handler
 * @param {Function} [options.handleInputFocus] - Focus handler
 * @param {Function} [options.handleInputChange] - Change handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SearchBar({ handleKeyDown = null, handleInputBlur = null, handleInputFocus = null, handleInputChange = null } = {}) {
  let root = null;
  let inputInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.75rem;padding:0.75rem 1rem;border-radius:1rem;background:#fafafa;border:1px solid #dcdcdc;margin-bottom:1rem;';

      const searchIcon = document.createElement('div');
      searchIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="11" cy="11" r="8"/></svg>';
      root.appendChild(searchIcon);

      inputInstance = InputStyled({
        placeholder: 'search a topic',
        onKeyDown: handleKeyDown,
        onFocus: handleInputFocus,
        onChange: handleInputChange,
        onBlur: handleInputBlur
      });
      inputInstance.mount(root);

      const micIcon = document.createElement('div');
      micIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>';
      root.appendChild(micIcon);

      container.appendChild(root);
      return root;
    },

    destroy() {
      inputInstance?.destroy();
      root?.remove();
      root = null;
      inputInstance = null;
    }
  };
}

export default SearchBar;
