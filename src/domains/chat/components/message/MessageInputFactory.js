import { MessageInputView } from './MessageInput.js';

export function MessageInputFactory(props) {
  const instance = new MessageInputView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default MessageInputFactory;
