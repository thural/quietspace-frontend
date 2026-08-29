import InfinateScrollContainer from '@/components/shared/InfinateScrollContainer.js';
import MessageBox from './MessageBox.js';
import { extractId } from '@/utils/stringUtils.js';

const messageListStyles = {
  messages: {
    display: 'flex',
    padding: '0 4%',
    gridRow: '1/2',
    overflow: 'auto',
    flexDirection: 'column-reverse',
  },
};

function MessagesList({
  messages = [],
  signedUserId,
  isFetchingNextPage = false,
  hasNextPage = false,
  fetchNextPage = null,
} = {}) {
  let root = null;
  let scrollContainer = null;
  const messageInstances = [];

  function getAppliedStyle(senderId, signedUserId) {
    return (senderId !== signedUserId)
      ? { marginRight: 'auto', borderRadius: '1.25rem 1.25rem 1.25rem 0rem' }
      : { marginLeft: 'auto', color: 'white', borderColor: 'blue', backgroundColor: '#3c3cff', borderRadius: '1rem 1rem 0rem 1rem' };
  }

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, messageListStyles.messages);

      const messageEls = [];
      messages.forEach((message) => {
        const appliedStyle = getAppliedStyle(message.senderId, signedUserId);
        if (message.text && message.text.startsWith('##MP##')) {
          const postId = extractId(message.text);
          const postCard = document.createElement('div');
          postCard.style.cssText = 'max-width:200px;position:relative;border:#a1a1a1 solid 1px;margin:.3rem 0;display:flex;padding:0.8rem;cursor:pointer;flex-flow:column nowrap;border-radius:1rem;justify-items:center;background-color:#333333;box-shadow:0px 0px 16px -16px;';
          Object.assign(postCard.style, appliedStyle);
          postCard.textContent = `Post: ${postId}`;
          messageEls.push(postCard);
        } else {
          const msgInstance = MessageBox({ message, style: appliedStyle });
          const el = msgInstance.mount(document.createElement('div'));
          messageInstances.push(msgInstance);
          messageEls.push(el);
        }
      });

      scrollContainer = InfinateScrollContainer({
        isFetchingNextPage,
        hasNextPage,
        fetchNextPage,
        children: messageEls,
      });
      scrollContainer.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      scrollContainer?.destroy();
      messageInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      scrollContainer = null;
      messageInstances.length = 0;
    }
  };
}

export default MessagesList;
