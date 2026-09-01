import { BasePresenter } from '@/core/BasePresenter';
import { messageService } from '@/services/hook/chat/messageService.js';

export class MessageBoxPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      handleDeleteMessage: null,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      const { user, handleDeleteMessage } = messageService(props.message);
      this.setState({ user, handleDeleteMessage, isLoading: false });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    if (!nextState.isLoading) {
      this.view.setMessageBoxData(nextState.user, nextState.handleDeleteMessage);
    }
  }

  onDeleteMessage() {
    if (this.state.handleDeleteMessage) {
      this.state.handleDeleteMessage();
    }
  }

  isOwnMessage(senderId) {
    return senderId === this.state.user?.id;
  }
}

export default MessageBoxPresenter;
