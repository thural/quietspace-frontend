import { BaseView } from '@/core/BaseView';
import { useMessage } from '@/services/hook/chat/useMessage.js';

const messageStyles = {
  message: { maxWidth: '200px', position: 'relative', display: 'flex', cursor: 'pointer', flexFlow: 'column nowrap', justifyItems: 'center', boxShadow: '0px 0px 16px -16px', borderRadius: '0.5rem', backgroundColor: '#f8f9fa', border: '#e0e0e0 solid 1px', padding: '0.64rem', margin: '0.19rem 0' },
  delete: { width: '100%', right: '2.5rem', cursor: 'pointer', position: 'absolute', color: '#333', fontSize: '0.75rem', fontWeight: '300', marginBottom: '0.06rem' },
  text: { margin: '0', padding: '0', fontSize: '.9rem', fontWeight: '400', lineHeight: '300' },
};

export class MessageBoxView extends BaseView {
  constructor({ message, style = {}, onDelete = null } = {}) {
    super({ message, style, onDelete });
    const { user, wasSeenRef } = useMessage(message);
    this._user = user;
    this._wasSeenRef = wasSeenRef;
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
    this._deleteEl.textContent = 'delete';
    this._deleteEl.addEventListener('click', () => {
      if (this.props.onDelete) this.props.onDelete(this.props.message.id);
      else {
        const { handleDeleteMessage: del } = useMessage(this.props.message);
        del();
      }
    });
    this.element.appendChild(this._deleteEl);

    const textEl = document.createElement('div');
    Object.assign(textEl.style, messageStyles.text);
    const p = document.createElement('p');
    p.style.cssText = 'margin:0;padding:0;';
    p.textContent = this.props.message.text;
    textEl.appendChild(p);
    this.element.appendChild(textEl);

    if (this._wasSeenRef) this._wasSeenRef.current = this.element;
  }

  bindEvents() {
    this.element.addEventListener('mouseover', () => {
      this._isHovering = true;
      if (this._deleteEl) this._deleteEl.style.display = this.props.message.senderId === this._user.id ? 'block' : 'none';
    });
    this.element.addEventListener('mouseout', () => {
      this._isHovering = false;
      if (this._deleteEl) this._deleteEl.style.display = 'none';
    });
  }
}

export function MessageBox(props) {
  const instance = new MessageBoxView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default MessageBox;
