import BoxStyled from '@/components/shared/BoxStyled.js';
import Typography from '@/components/shared/Typography.js';
import ChatCard from './ChatCard.js';
import ChatQuery from './ChatQuery.js';

const chatSidebarStyles = {
  chatContainer: {
    display: 'flex',
    width: '24rem',
    flexFlow: 'column nowrap',
    borderRight: '1px solid #e8e8e8',
    overflowY: 'overlay',
    overflowX: 'hidden',
    position: 'relative',
  },
};

function ChatSidebar({ chats = [] } = {}) {
  let root = null;
  let queryInstance = null;
  const chatCardInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, chatSidebarStyles.chatContainer);

      queryInstance = ChatQuery();
      queryInstance.mount(root);

      if (chats && chats.length > 0) {
        chats.forEach((chat) => {
          const cardInstance = ChatCard({ chat });
          cardInstance.mount(root);
          chatCardInstances.push(cardInstance);
        });
      } else {
        const emptyMsg = Typography({ textContent: "there's no chat yet" });
        emptyMsg.mount(root);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      queryInstance?.destroy();
      chatCardInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      queryInstance = null;
      chatCardInstances.length = 0;
    }
  };
}

export default ChatSidebar;
