import { BaseView } from '@/core/BaseView';

/**
 * EmojiInputView - Text input with emoji picker
 */
export class EmojiInputView extends BaseView {
  constructor({ value = '', onChange = null, onEnter = null, placeholder = '', isEnabled = true } = {}) {
    super({ value, onChange, onEnter, placeholder, isEnabled });
  }

  template() {
    return `
      <div class="emoji-input">
        <textarea class="emoji-input__textarea" maxlength="255" rows="1"></textarea>
        <button type="button" class="emoji-input__btn" aria-label="Add emoji">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
        </button>
      </div>
    `;
  }

  mountChildren() {
    this.element.style.cssText = 'position:relative;display:flex;align-items:flex-end;gap:0.25rem;width:100%;';

    const textarea = this.$('.emoji-input__textarea');
    textarea.value = this.props.value;
    textarea.placeholder = this.props.placeholder;
    textarea.disabled = !this.props.isEnabled;
    textarea.style.cssText = 'flex:1;border:none;outline:none;resize:none;background:transparent;font-family:inherit;line-height:1.5;padding:0.5rem 0;font-size:15px;';

    const emojiBtn = this.$('.emoji-input__btn');
    emojiBtn.style.cssText = 'background:none;border:none;cursor:pointer;padding:1rem;font-size:1.3rem;display:flex;align-items:center;justify-content:center;border-radius:50%;';
  }

  bindEvents() {
    const textarea = this.$('.emoji-input__textarea');

    if (this.props.onChange) {
      const inputHandler = (e) => this.props.onChange(e.target.value);
      textarea.addEventListener('input', inputHandler);
      this.autoDispose(() => textarea.removeEventListener('input', inputHandler));
    }
    if (this.props.onEnter) {
      const keydownHandler = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.props.onEnter(); }
      };
      textarea.addEventListener('keydown', keydownHandler);
      this.autoDispose(() => textarea.removeEventListener('keydown', keydownHandler));
    }
  }
}

export function EmojiInput(props) {
  const instance = new EmojiInputView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default EmojiInput;
