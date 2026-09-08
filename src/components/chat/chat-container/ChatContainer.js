import { BaseView } from '@/core/BaseView';

/**
 * ChatContainerView - Chat container
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to ChatContainerPresenter.
 */
export class ChatContainerView extends BaseView {
  constructor({ children = [], createErrorComponent = null, createLoaderStyled = null, createChatSidebar = null } = {}) {
    super({ children, createErrorComponent, createLoaderStyled, createChatSidebar });
    this._error = null;
    this._chats = null;
  }

  template() { return `<div class="chat-container"></div>`; }

  render() {
    this.element = document.createElement('div');

    if (this._error) {
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: `could not load chat data: ${this._error.message}` });
        err.mount(this.element);
        this.children.push(err);
      }
      return this.element;
    }

    if (!this._chats) {
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        loader.mount(this.element);
        this.children.push(loader);
      }
      return this.element;
    }

    if (this.props.createChatSidebar) {
      const sidebar = this.props.createChatSidebar({ chats: this._chats });
      sidebar.mount(this.element);
      this.children.push(sidebar);
    }

    return this.element;
  }

  setChats(chats) {
    this._chats = chats;
  }

  setError(error) {
    this._error = error;
  }
}

export function ChatContainer(props) {
  const instance = new ChatContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatContainer;
