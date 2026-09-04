import ChatContainer from '../../components/chat/chat-container/ChatContainer.js';

/**
 * ChatPage - Chat page with container
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ChatPage() {
  let instance = null;
  let outlet = null;

  return {
    mount(container) {
      outlet = document.createElement('div');
      outlet.id = 'chat-outlet';
      instance = ChatContainer({ children: [outlet] });
      const el = instance.mount(container);
      container.appendChild(outlet);
      return el;
    },

    destroy() {
      instance?.destroy();
      outlet?.remove();
      instance = null;
      outlet = null;
    }
  };
}

export default ChatPage;
