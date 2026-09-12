import { BaseView } from '@/core/BaseView';

const chatSidebarStyles = { chatContainer: { display: 'flex', width: '24rem', flexFlow: 'column nowrap', borderRight: '1px solid #e8e8e8', overflowY: 'overlay', overflowX: 'hidden', position: 'relative' } };

export class ChatSidebarView extends BaseView {
  constructor({ chats = [], createChatQuery = null, createChatCard = null, createTypography = null } = {}) {
    super({ chats, createChatQuery, createChatCard, createTypography });
  }

  template() { return `<div class="chat-sidebar"></div>`; }

  mountChildren() {
    Object.assign(this.element.style, chatSidebarStyles.chatContainer);

    if (this.props.createChatQuery) {
      const query = this.props.createChatQuery();
      query.mount(this.element);
      this.children.push(query);
    }

    if (this.props.chats && this.props.chats.length > 0) {
      this.props.chats.forEach((chat) => {
        if (this.props.createChatCard) {
          const card = this.props.createChatCard({ chat });
          card.mount(this.element);
          this.children.push(card);
        }
      });
    } else if (this.props.createTypography) {
      const emptyMsg = this.props.createTypography({ textContent: "there's no chat yet" });
      emptyMsg.mount(this.element);
      this.children.push(emptyMsg);
    }
  }
}

export function ChatSidebar(props) {
  const instance = new ChatSidebarView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatSidebar;
