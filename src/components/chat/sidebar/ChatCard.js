import UserAvatarPhoto from '@/components/shared/UserAvatarPhoto.js';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { processRecentText } from '@/utils/stringUtils.js';

const chatCardStyles = (isSelected) => ({
  chatCard: {
    display: 'flex',
    alignItems: 'center',
    flexFlow: 'row nowrap',
    justifyItems: 'flex-start',
    gap: '0.5rem',
    padding: '0.5rem',
    backgroundColor: isSelected ? '#f5f5f5' : '#ffffff',
    borderRadius: '0.5rem 0 0 0.5rem',
    cursor: 'pointer',
  },
  chatDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
});

function ChatCard({ chat } = {}) {
  let root = null;
  let boxInstance = null;
  let avatarInstance = null;
  let detailsBox = null;
  let handleClick = null;

  return {
    mount(container) {
      const user = getSignedUserElseThrow();
      const contactId = chat.userIds.find(userId => userId !== user.id);
      const username = chat.members.find(member => member.id !== user.id)?.username || '';
      const recentText = processRecentText(chat.recentMessage ? chat.recentMessage.text : 'chat is empty');

      const isNotseen = !chat?.recentMessage?.isSeen && chat?.recentMessage?.senderId !== user.id;
      const appliedStyle = isNotseen ? { fontWeight: 500 } : {};

      const currentPath = window.location.pathname;
      const isSelected = currentPath.endsWith(`/${chat.id}`);
      const classes = chatCardStyles(isSelected);

      root = document.createElement('div');
      root.id = String(contactId);
      Object.assign(root.style, classes.chatCard);

      handleClick = () => {
        window.history.pushState({}, '', `/chat/${chat.id}`);
        window.dispatchEvent(new PopStateEvent('popstate'));
      };
      root.addEventListener('click', handleClick);

      avatarInstance = UserAvatarPhoto({ userId: contactId, size: '2.5rem' });
      avatarInstance.mount(root);

      detailsBox = document.createElement('div');
      Object.assign(detailsBox.style, classes.chatDetails);

      const usernameEl = document.createElement('p');
      usernameEl.style.cssText = 'margin:0;padding:0;line-height:1rem;font-size:0.875rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;';
      usernameEl.textContent = username;
      detailsBox.appendChild(usernameEl);

      const recentTextEl = document.createElement('p');
      recentTextEl.style.cssText = `margin:0;padding:0;line-height:1rem;font-size:0.75rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:400;`;
      Object.assign(recentTextEl.style, appliedStyle);
      recentTextEl.textContent = recentText;
      detailsBox.appendChild(recentTextEl);

      root.appendChild(detailsBox);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) root.removeEventListener('click', handleClick);
      avatarInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
      detailsBox = null;
      handleClick = null;
    }
  };
}

export default ChatCard;
