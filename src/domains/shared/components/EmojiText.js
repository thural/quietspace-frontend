import { BaseView } from '@/core/BaseView';

/**
 * EmojiTextView - Renders text with emoji support
 */
export class EmojiTextView extends BaseView {
  constructor({ text = '' } = {}) {
    super({ text });
  }

  template() {
    return `<div class="emoji-text"></div>`;
  }

  mountChildren() {
    this.element.style.whiteSpace = 'pre-wrap';
    this.element.textContent = this.props.text;
  }
}

export function EmojiText(props) {
  const instance = new EmojiTextView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default EmojiText;
