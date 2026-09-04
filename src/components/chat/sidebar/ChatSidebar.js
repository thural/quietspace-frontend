import { BaseView } from '@/core/BaseView';
import { TypographyView } from '@/components/shared/Typography.js';
import { ChatCardView } from '../chat-card/ChatCard.js';
import { ChatQueryView } from '../chat-query/ChatQuery.js';

const chatSidebarStyles = { chatContainer: { display: 'flex', width: '24rem', flexFlow: 'column nowrap', borderRight: '1px solid #e8e8e8', overflowY: 'overlay', overflowX: 'hidden', position: 'relative' } };

export class ChatSidebarView extends BaseView {
  constructor({ chats = [] } = {}) {
    super({ chats });
  }

  template() { return `<div class="chat-sidebar"></div>`; }

  mountChildren() {
    Object.assign(this.element.style, chatSidebarStyles.chatContainer);

    const query = new ChatQueryView();
    this.element.appendChild(query.render());
    this.children.push(query);

    if (this.props.chats && this.props.chats.length > 0) {
      this.props.chats.forEach((chat) => {
        const card = new ChatCardView({ chat });
        this.element.appendChild(card.render());
        this.children.push(card);
      });
    } else {
      const emptyMsg = new TypographyView({ textContent: "there's no chat yet" });
      this.element.appendChild(emptyMsg.render());
      this.children.push(emptyMsg);
    }
  }
}

export function ChatSidebar(props) {
  const instance = new ChatSidebarView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatSidebar;
