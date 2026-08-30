import { BaseView } from '@/core/BaseView';
import { escapeHtml } from '@/core/escapeHtml.js';
import { ChatHeadlineView } from './ChatHeadline.js';
import { MessageInputView } from './MessageInput.js';
import { MessageListView } from './MessageList.js';
import { PlaceholderView } from './Placeholder.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { useChat } from '@/services/hook/chat/useChat.js';
import { validateIsNotUndefined } from '@/utils/validations.js';

const chatPanelStyles = { chatboard: { display: 'flex', overflow: 'hidden', flexFlow: 'column nowrap', width: '100%' } };

function getChatIdFromUrl() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  const chatIndex = parts.indexOf('chat');
  if (chatIndex !== -1 && parts[chatIndex + 1]) return parts[chatIndex + 1];
  return null;
}

export class ChatPanelView extends BaseView {
  template() { return `<div class="chat-panel"></div>`; }

  render() {
    this.element = document.createElement('div');
    Object.assign(this.element.style, chatPanelStyles.chatboard);

    const chatId = getChatIdFromUrl();
    let data;
    try {
      const { chatId: validatedChatId } = validateIsNotUndefined({ chatId });
      data = useChat(validatedChatId);
    } catch (error) {
      const err = new ErrorComponentView({ message: `error loading messages: ${error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    const {
      text, chats, signedUserId, recipientId, recipientName,
      messageList, messageCount, isError, isLoading, hasNextPage,
      isFetchingNextPage, fetchNextPage, handeSendMessage,
      handleInputChange, handleDeleteChat, isInputEnabled,
    } = data;

    if (!chats?.data?.length) {
      const iconSvg = document.createElement('span');
      iconSvg.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
      const ph = new PlaceholderView({ message: "there's no messages, start a chat", Icon: iconSvg, type: 'h4' });
      this.element.appendChild(ph.render());
      this.children.push(ph);
      return this.element;
    }

    const headline = new ChatHeadlineView({ userId: recipientId, recipientName: recipientName ?? '', handleDeleteChat });
    this.element.appendChild(headline.render());
    this.children.push(headline);

    if (isLoading || !messageList) {
      const loadingEl = document.createElement('p');
      loadingEl.className = 'system-message';
      loadingEl.style.cssText = 'text-align:center;margin:0;padding:0;';
      loadingEl.textContent = 'loading messages ...';
      this.element.appendChild(loadingEl);
    } else if (chatId === null) {
      const noMsgEl = document.createElement('p');
      noMsgEl.className = 'system-message';
      noMsgEl.style.cssText = 'text-align:center;margin:0;padding:0;';
      noMsgEl.textContent = 'you have no messages yet';
      this.element.appendChild(noMsgEl);
    } else if (messageCount === 0) {
      const firstMsgEl = document.createElement('p');
      firstMsgEl.className = 'system-message';
      firstMsgEl.style.cssText = 'text-align:center;margin:0;padding:0;';
      firstMsgEl.innerHTML = `send your first message to <strong>${escapeHtml(String(recipientName))}</strong>`;
      this.element.appendChild(firstMsgEl);
    } else {
      const msgList = new MessageListView({ hasNextPage, isFetchingNextPage, signedUserId, fetchNextPage, messages: messageList });
      this.element.appendChild(msgList.render());
      this.children.push(msgList);
    }

    const input = new MessageInputView({ value: text, onChange: handleInputChange, onEnter: handeSendMessage, placeholder: 'write a message', enabled: isInputEnabled });
    this.element.appendChild(input.render());
    this.children.push(input);

    return this.element;
  }
}

export function ChatPanel(props) {
  const instance = new ChatPanelView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatPanel;
