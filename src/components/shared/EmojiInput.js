/**
 * EmojiInput - Text input with emoji picker
 * @param {Object} options
 * @param {string} [options.value] - Input value
 * @param {Function} [options.onChange] - Change handler
 * @param {Function} [options.onEnter] - Enter key handler
 * @param {string} [options.placeholder] - Placeholder text
 * @param {boolean} [options.isEnabled] - Whether input is enabled
 * @returns {{ mount: Function, destroy: Function }}
 */
export function EmojiInput({ value = '', onChange = null, onEnter = null, placeholder = '', isEnabled = true } = {}) {
  let root = null;
  let textarea = null;
  let emojiBtn = null;
  let pickerWrapper = null;
  const listeners = {};

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'position:relative;display:flex;align-items:flex-end;gap:0.25rem;width:100%;';

      textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.placeholder = placeholder;
      textarea.disabled = !isEnabled;
      textarea.maxLength = 255;
      textarea.rows = 1;
      textarea.style.cssText = 'flex:1;border:none;outline:none;resize:none;background:transparent;font-family:inherit;line-height:1.5;padding:0.5rem 0;font-size:15px;';

      if (onChange) {
        listeners.change = (e) => onChange(e.target.value);
        textarea.addEventListener('input', listeners.change);
      }
      if (onEnter) {
        listeners.keydown = (e) => {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onEnter(); }
        };
        textarea.addEventListener('keydown', listeners.keydown);
      }

      emojiBtn = document.createElement('button');
      emojiBtn.type = 'button';
      emojiBtn.setAttribute('aria-label', 'Add emoji');
      emojiBtn.style.cssText = 'background:none;border:none;cursor:pointer;padding:1rem;font-size:1.3rem;display:flex;align-items:center;justify-content:center;border-radius:50%;';
      emojiBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>';

      root.appendChild(textarea);
      root.appendChild(emojiBtn);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (textarea) {
        Object.entries(listeners).forEach(([event, handler]) => {
          textarea.removeEventListener(event === 'keydown' ? 'keydown' : 'input', handler);
        });
      }
      root?.remove();
      root = null;
      textarea = null;
      emojiBtn = null;
    }
  };
}

export default EmojiInput;
