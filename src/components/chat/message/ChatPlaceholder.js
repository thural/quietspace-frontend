import { BaseView } from '@/core/BaseView';
import { PlaceholderView } from './Placeholder.js';

export class ChatPlaceholderView extends BaseView {
  constructor({ message = 'start a chat' } = {}) {
    super({ message });
  }

  template() { return `<div class="chat-placeholder"></div>`; }

  mountChildren() {
    const iconSvg = document.createElement('span');
    iconSvg.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

    const ph = new PlaceholderView({ message: this.props.message, Icon: iconSvg, type: 'h3' });
    this.element.appendChild(ph.render());
    this.children.push(ph);
  }
}

export function ChatPlaceholder(props) {
  const instance = new ChatPlaceholderView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatPlaceholder;
