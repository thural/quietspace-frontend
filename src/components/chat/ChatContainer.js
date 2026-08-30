import { BaseView } from '@/core/BaseView';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { DefaultContainerView } from '@/components/shared/DefaultContainer.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { getChats } from '@/services/data/useChatData.js';
import { ChatSidebarView } from './sidebar/ChatSidebar.js';

/**
 * ChatContainerView - Chat container
 * Data fetching happens in constructor; render() is DOM-only.
 */
export class ChatContainerView extends BaseView {
  constructor({ children = [] } = {}) {
    super({ children });
    this._error = null;
    this._chats = null;

    try {
      getSignedUserElseThrow();
    } catch (error) {
      this._error = error;
      return;
    }

    try {
      this._chats = getChats();
    } catch (error) {
      this._error = error;
    }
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
}

export function ChatContainer(props) {
  const instance = new ChatContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatContainer;
