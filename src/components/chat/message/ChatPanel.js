import { BaseView } from '@/core/BaseView';
import { escapeHtml } from '@/core/escapeHtml.js';
import { ChatHeadlineView } from './ChatHeadline.js';
import { MessageInputView } from './MessageInput.js';
import { MessageListView } from './MessageList.js';
import { PlaceholderView } from './Placeholder.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { chatService } from '@/services/hook/chat/chatService.js';
import { validateIsNotUndefined } from '@/utils/validations.js';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

const chatPanelStyles = { chatboard: { display: 'flex', overflow: 'hidden', flexFlow: 'column nowrap', width: '100%' } };

function getChatIdFromUrl() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  const chatIndex = parts.indexOf('chat');
  if (chatIndex !== -1 && parts[chatIndex + 1]) return parts[chatIndex + 1];
  return null;
}

/**
 * ChatPanelView - Chat message panel
 * Data fetching happens in constructor; render() is DOM-only.
 */
export class ChatPanelView extends BaseView {
  constructor(props) {
    super(props);
    this._text = '';
    this._error = null;
    this._data = null;

    const chatId = getChatIdFromUrl();
    try {
      const { chatId: validatedChatId } = validateIsNotUndefined({ chatId });
      this._data = chatService(validatedChatId);
    } catch (error) {
      this._error = error;
    }

    // Auto-update the panel when chat messages change, without prop callbacks.
    this._chatId = chatId;
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.CHAT_MESSAGE_RECEIVED, (e) => {
      if (e.detail?.message?.chatId === this._chatId) this._refresh();
    });
    this._scoped.on(EVENT.CHAT_MESSAGE_DELETED, (e) => {
      if (e.detail?.chatId === this._chatId) this._refresh();
    });
    this.autoDispose(() => this._scoped.destroy());
  }

  async _refresh() {
    try {
      if (this._chatId) {
        this._data = chatService(this._chatId);
      }
      if (this.element && this.element.parentNode) {
        const parent = this.element.parentNode;
        const oldEl = this.element;
        this.children.forEach(c => c.destroy());
        this.children = [];
        const newEl = this.render();
        parent.replaceChild(newEl, oldEl);
      }
    } catch (e) {
      // ignore refresh errors
    }
  }

  template() { return `<div class="chat-panel"></div>`; }

  render() {
    this.element = document.createElement('div');
    Object.assign(this.element.style, chatPanelStyles.chatboard);

    if (this._error) {
      const err = new ErrorComponentView({ message: `error loading messages: ${this._error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    const {
      chats, signedUserId, recipientId, recipientName,
      messageList, messageCount, isError, isLoading, hasNextPage,
      isFetchingNextPage, fetchNextPage, handeSendMessage,
      handleDeleteChat, isInputEnabled,
    } = this._data;

    const chatId = getChatIdFromUrl();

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

    const onInputChange = (value) => { this._text = value; };
    const onEnter = () => { handeSendMessage(this._text); this._text = ''; };

    const input = new MessageInputView({ value: this._text, onChange: onInputChange, onEnter, placeholder: 'write a message', enabled: isInputEnabled });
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
