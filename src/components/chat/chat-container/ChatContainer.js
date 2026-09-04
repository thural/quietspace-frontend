import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { ChatSidebarView } from '../sidebar/ChatSidebar.js';

/**
 * ChatContainerView - Chat container
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to ChatContainerPresenter.
 */
export class ChatContainerView extends BaseView {
  constructor({ children = [] } = {}) {
    super({ children });
    this._error = null;
    this._chats = null;
  }

  template() { return `<div class="chat-container"></div>`; }

  render() {
    this.element = document.createElement('div');

    if (this._error) {
      const err = new ErrorComponentView({ message: `could not load chat data: ${this._error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    if (!this._chats) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
      return this.element;
    }

    const sidebar = new ChatSidebarView({ chats: this._chats });
    this.element.appendChild(sidebar.render());
    this.children.push(sidebar);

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
