import { BaseView } from '@/core/BaseView';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { DefaultContainerView } from '@/components/shared/DefaultContainer.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { getChats } from '@/services/data/useChatData.js';
import { ChatSidebarView } from './sidebar/ChatSidebar.js';

export class ChatContainerView extends BaseView {
  constructor({ children = [] } = {}) {
    super({ children });
  }

  template() { return `<div class="chat-container"></div>`; }

  render() {
    this.element = document.createElement('div');

    try {
      getSignedUserElseThrow();
    } catch (error) {
      const err = new ErrorComponentView({ message: `could not load chat data: ${error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    let chats;
    try {
      chats = getChats();
    } catch (error) {
      const err = new ErrorComponentView({ message: `could not load chat data: ${error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    if (!chats) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
      return this.element;
    }

    const sidebar = new ChatSidebarView({ chats });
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
