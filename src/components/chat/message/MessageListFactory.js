import { MessageListView } from './MessageList.js';
import { MessageBoxFactory } from '../message-box/MessageBoxFactory.js';

export function MessageListFactory(props = {}) {
  const viewProps = {
    ...props,
    createMessageBox: MessageBoxFactory,
  };
  const instance = new MessageListView(viewProps);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default MessageListFactory;
