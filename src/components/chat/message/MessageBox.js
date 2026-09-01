import { BaseView } from '@/core/BaseView';
import { messageService } from '@/services/hook/chat/messageService.js';
import { createDelegationTracker } from '@/core/delegation';

const messageStyles = {
  message: { maxWidth: '200px', position: 'relative', display: 'flex', cursor: 'pointer', flexFlow: 'column nowrap', justifyItems: 'center', boxShadow: '0px 0px 16px -16px', borderRadius: '0.5rem', backgroundColor: '#f8f9fa', border: '#e0e0e0 solid 1px', padding: '0.64rem', margin: '0.19rem 0' },
  delete: { width: '100%', right: '2.5rem', cursor: 'pointer', position: 'absolute', color: '#333', fontSize: '0.75rem', fontWeight: '300', marginBottom: '0.06rem' },
  text: { margin: '0', padding: '0', fontSize: '.9rem', fontWeight: '400', lineHeight: '300' },
};

export class MessageBoxView extends BaseView {
  constructor({ message, style = {} } = {}) {
    super({ message, style });
    const { user, handleDeleteMessage } = messageService(message);
    this._user = user;
    this._handleDeleteMessage = handleDeleteMessage;
    this._isHovering = false;
    this._deleteEl = null;
  }

  template() {
    const id = this.props.message.id;
    return `<div class="message-box" id="${id}" data-message-id="${id}"></div>`;
  }

  mountChildren() {
    Object.assign(this.element.style, messageStyles.message, this.props.style);

    this._deleteEl = document.createElement('div');
    Object.assign(this._deleteEl.style, messageStyles.delete);
    this._deleteEl.style.display = 'none';
    this._deleteEl.dataset.action = 'delete-message';
    this._deleteEl.textContent = 'delete';
    this.element.appendChild(this._deleteEl);

    const textEl = document.createElement('div');
    Object.assign(textEl.style, messageStyles.text);
    const p = document.createElement('p');
    p.style.cssText = 'margin:0;padding:0;';
    p.textContent = this.props.message.text;
    textEl.appendChild(p);
    this.element.appendChild(textEl);
  }

  bindEvents() {
    const tracker = createDelegationTracker(this.element, {
      'delete-message': () => this._handleDeleteMessage(),
    });
    tracker.attach();
    this.autoDispose(() => tracker.detach());

    const mouseoverHandler = () => {
      this._isHovering = true;
      if (this._deleteEl) this._deleteEl.style.display = this.props.message.senderId === this._user.id ? 'block' : 'none';
    };
    const mouseoutHandler = () => {
      this._isHovering = false;
      if (this._deleteEl) this._deleteEl.style.display = 'none';
    };
    this.element.addEventListener('mouseover', mouseoverHandler);
    this.element.addEventListener('mouseout', mouseoutHandler);
    this.autoDispose(() => {
      this.element.removeEventListener('mouseover', mouseoverHandler);
      this.element.removeEventListener('mouseout', mouseoutHandler);
    });
  }
}

export function MessageBox(props) {
  const instance = new MessageBoxView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default MessageBox;
