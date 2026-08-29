import { escapeHtml } from '@/core/escapeHtml.js';
import ChatHeadline from './ChatHeadline.js';
import MessageInput from './MessageInput.js';
import MessagesList from './MessageList.js';
import Placeholder from './Placeholder.js';
import ErrorComponent from '@/components/shared/errors/ErrorComponent.js';
import { useChat } from '@/services/hook/chat/useChat.js';
import { validateIsNotUndefined } from '@/utils/validations.js';

const chatPanelStyles = {
  chatboard: {
    display: 'flex',
    overflow: 'hidden',
    flexFlow: 'column nowrap',
    width: '100%',
  },
};

function ChatPanel() {
  let root = null;
  let headlineInstance = null;
  let messagesListInstance = null;
  let inputInstance = null;
  let placeholderInstance = null;

  function getChatIdFromUrl() {
    const parts = window.location.pathname.split('/').filter(Boolean);
    const chatIndex = parts.indexOf('chat');
    if (chatIndex !== -1 && parts[chatIndex + 1]) return parts[chatIndex + 1];
    return null;
  }

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, chatPanelStyles.chatboard);

      const chatId = getChatIdFromUrl();
      let data;

      try {
        const { chatId: validatedChatId } = validateIsNotUndefined({ chatId });
        data = useChat(validatedChatId);
      } catch (error) {
        console.error(error);
        const errComp = ErrorComponent({ message: `error loading messages: ${error.message}` });
        return errComp.mount(container);
      }

      const {
        text,
        chats,
        signedUserId,
        recipientId,
        recipientName,
        messageList,
        messageCount,
        isError,
        isLoading,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
        handeSendMessage,
        handleInputChange,
        handleDeleteChat,
        isInputEnabled,
      } = data;

      if (isError) throw new Error('(!) unhandled error on chat service');

      if (!chats?.data?.length) {
        const iconSvg = document.createElement('span');
        iconSvg.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
        placeholderInstance = Placeholder({ message: "there's no messages, start a chat", Icon: iconSvg, type: 'h4' });
        return placeholderInstance.mount(container);
      }

      headlineInstance = ChatHeadline({
        userId: recipientId,
        recipientName: recipientName ?? '',
        handleDeleteChat,
      });
      headlineInstance.mount(root);

      if (isLoading || !messageList) {
        const loadingEl = document.createElement('p');
        loadingEl.className = 'system-message';
        loadingEl.style.cssText = 'text-align:center;margin:0;padding:0;';
        loadingEl.textContent = 'loading messages ...';
        root.appendChild(loadingEl);
      } else if (chatId === null) {
        const noMsgEl = document.createElement('p');
        noMsgEl.className = 'system-message';
        noMsgEl.style.cssText = 'text-align:center;margin:0;padding:0;';
        noMsgEl.textContent = 'you have no messages yet';
        root.appendChild(noMsgEl);
      } else if (messageCount === 0) {
        const firstMsgEl = document.createElement('p');
        firstMsgEl.className = 'system-message';
        firstMsgEl.style.cssText = 'text-align:center;margin:0;padding:0;';
        firstMsgEl.innerHTML = `send your first message to <strong>${escapeHtml(String(recipientName))}</strong>`;
        root.appendChild(firstMsgEl);
      } else {
        messagesListInstance = MessagesList({
          hasNextPage,
          isFetchingNextPage,
          signedUserId,
          fetchNextPage,
          messages: messageList,
        });
        messagesListInstance.mount(root);
      }

      inputInstance = MessageInput({
        value: text,
        onChange: handleInputChange,
        onEnter: handeSendMessage,
        placeholder: 'write a message',
        enabled: isInputEnabled,
      });
      inputInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      headlineInstance?.destroy();
      messagesListInstance?.destroy();
      inputInstance?.destroy();
      placeholderInstance?.destroy();
      root?.remove();
      root = null;
      headlineInstance = null;
      messagesListInstance = null;
      inputInstance = null;
      placeholderInstance = null;
    }
  };
}

export default ChatPanel;
