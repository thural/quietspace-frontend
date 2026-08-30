import { BaseView } from '@/core/BaseView';
import { ListMenuView } from '@/components/shared/ListMenu.js';

export class ChatMenuView extends BaseView {
  constructor({ isMutable = false, handleDeleteChat = null } = {}) {
    super({ isMutable, handleDeleteChat });
  }

  template() { return `<div class="chat-menu"></div>`; }

  mountChildren() {
    const menuIcon = document.createElement('span');
    menuIcon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';

    const children = [];
    if (this.props.isMutable) {
      ['mute', 'remove', 'block', 'report'].forEach(action => {
        const el = document.createElement('div');
        el.style.cssText = 'cursor:pointer;padding:0.5rem 1rem;';
        el.textContent = action;
        if (action === 'remove' && this.props.handleDeleteChat) {
          el.addEventListener('click', () => this.props.handleDeleteChat());
        }
        children.push(el);
      });
    }

    const menu = new ListMenuView({ menuIcon, children });
    this.element.appendChild(menu.render());
    this.children.push(menu);
  }
}

export function ChatMenu(props) {
  const instance = new ChatMenuView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatMenu;
