import { BasePresenter } from '@/core/BasePresenter';

/**
 * ChatContainerPresenter - Handles all business logic for the chat container.
 * Pure JS object with no DOM access.
 */
export class ChatContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      chats: null,
      error: null,
    };
  }

  onInit() {
    this._loadData();
  }

  _loadData() {
    try {
      this.services.getUser();
    } catch (error) {
      this.setState({ chats: null, error });
      return;
    }

    try {
      const chats = this.services.getChats();
      this.setState({ chats, error: null });
    } catch (error) {
      this.setState({ chats: null, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setChats(nextState.chats);
    this.view.setError(nextState.error);
  }

  get chats() {
    return this.state.chats;
  }

  get error() {
    return this.state.error;
  }
}

export default ChatContainerPresenter;
