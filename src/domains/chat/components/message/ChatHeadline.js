import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto.js';
import { ChatMenuView } from './ChatMenu.js';

const chatHeadlineStyles = { gap: '.8rem', position: 'relative', padding: '0 0.5rem 1rem .5rem', alignItems: 'center', display: 'flex' };

export class ChatHeadlineView extends BaseView {
  constructor({ userId, recipientName = '', handleDeleteChat = null } = {}) {
    super({ userId, recipientName, handleDeleteChat });
  }

  template() { return `<div class="chat-headline"></div>`; }

  mountChildren() {
    Object.assign(this.element.style, chatHeadlineStyles);

    const avatar = new UserAvatarPhotoView({ userId: this.props.userId, size: '2.5rem' });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const titleEl = document.createElement('h5');
    titleEl.className = 'title';
    titleEl.style.cssText = 'width:100%;position:relative;font-size:1rem;font-weight:600;line-height:1rem;margin:0;';
    titleEl.textContent = this.props.recipientName;
    this.element.appendChild(titleEl);

    const menu = new ChatMenuView({ handleDeleteChat: this.props.handleDeleteChat, isMutable: true });
    this.element.appendChild(menu.render());
    this.children.push(menu);
  }
}

export function ChatHeadline(props) {
  const instance = new ChatHeadlineView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatHeadline;
