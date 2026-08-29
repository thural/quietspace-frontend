import UserAvatarPhoto from '@/components/shared/UserAvatarPhoto.js';
import ChatMenu from './ChatMenu.js';

const chatHeadlineStyles = {
  chatHeadline: {
    gap: '.8rem',
    position: 'relative',
    padding: '0 0.5rem 1rem .5rem',
    alignItems: 'center',
  },
};

function ChatHeadline({ userId, recipientName = '', handleDeleteChat = null } = {}) {
  let root = null;
  let avatarInstance = null;
  let chatMenuInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, chatHeadlineStyles.chatHeadline);
      root.style.display = 'flex';

      avatarInstance = UserAvatarPhoto({ userId, size: '2.5rem' });
      avatarInstance.mount(root);

      const titleEl = document.createElement('h5');
      titleEl.className = 'title';
      titleEl.style.cssText = 'width:100%;position:relative;font-size:1rem;font-weight:600;line-height:1rem;margin:0;';
      titleEl.textContent = recipientName;
      root.appendChild(titleEl);

      chatMenuInstance = ChatMenu({ handleDeleteChat, isMutable: true });
      chatMenuInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      avatarInstance?.destroy();
      chatMenuInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
      chatMenuInstance = null;
    }
  };
}

export default ChatHeadline;
