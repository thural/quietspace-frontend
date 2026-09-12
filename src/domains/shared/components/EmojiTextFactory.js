import { EmojiTextView } from './EmojiText.js';

export function EmojiTextFactory(props) {
  const instance = new EmojiTextView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default EmojiTextFactory;
