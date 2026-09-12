import { ChatHeadlineView } from './ChatHeadline.js';

export function ChatHeadlineFactory(props) {
  const instance = new ChatHeadlineView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default ChatHeadlineFactory;
