import { BasePresenter } from '@/core/BasePresenter';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

function getChatIdFromUrl() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  const chatIndex = parts.indexOf('chat');
  if (chatIndex !== -1 && parts[chatIndex + 1]) return parts[chatIndex + 1];
  return null;
}

/**
 * ChatPanelPresenter - Handles all business logic for the chat panel.
 * Pure JS object with no DOM access.
 */
export class ChatPanelPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      data: null,
      error: null,
      chatId: null,
      text: '',
    };
    this._scoped = null;
  }

  onInit() {
    const chatId = getChatIdFromUrl();
    this.state.chatId = chatId;

    try {
      // Delegate validation to L2 Validation Service
      const validation = this.services.validation?.validateRequired(chatId, 'chatId');
      if (validation && !validation.valid) {
        throw new Error(validation.errors[0]);
      }
      const data = this.services.chat(chatId);
      this.setState({ data, error: null });
    } catch (error) {
      this.setState({ data: null, error });
    }

    this._subscribeToEvents();
  }

  _subscribeToEvents() {
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.CHAT_MESSAGE_RECEIVED, (e) => {
      if (e.detail?.message?.chatId === this.state.chatId) this.refresh();
    });
    this._scoped.on(EVENT.CHAT_MESSAGE_DELETED, (e) => {
      if (e.detail?.chatId === this.state.chatId) this.refresh();
    });
    this.autoDispose(() => this._scoped.destroy());
  }

  onStateChange(_prevState, nextState) {
    this.view.setData(nextState.data);
    this.view.setError(nextState.error);
    this.view.setChatId(nextState.chatId);
    this.view.setText(nextState.text);
  }

  refresh() {
    try {
      if (this.state.chatId) {
        const data = this.services.chat(this.state.chatId);
        this.setState({ data });
      }
      this.view.refresh();
    } catch (error) {
      console.error('Refresh error:', error);
    }
  }

  setText(text) {
    this.setState({ text });
  }

  sendMessage() {
    if (this.state.data && this.state.text) {
      this.state.data.handeSendMessage(this.state.text);
      this.setState({ text: '' });
    }
  }

  get data() {
    return this.state.data;
  }

  get error() {
    return this.state.error;
  }

  get chatId() {
    return this.state.chatId;
  }

  destroy() {
    if (this._scoped) {
      this._scoped.destroy();
    }
    super.destroy();
  }
}

export default ChatPanelPresenter;
