import { BaseView } from '@/core/BaseView';
import { LoaderStyledView } from '@/components/shared/LoaderStyled';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { createDelegationTracker } from '@/core/delegation';

const messageStyles = {
  message: { maxWidth: '200px', position: 'relative', display: 'flex', cursor: 'pointer', flexFlow: 'column nowrap', justifyItems: 'center', boxShadow: '0px 0px 16px -16px', borderRadius: '0.5rem', backgroundColor: '#f8f9fa', border: '#e0e0e0 solid 1px', padding: '0.64rem', margin: '0.19rem 0' },
  delete: { width: '100%', right: '2.5rem', cursor: 'pointer', position: 'absolute', color: '#333', fontSize: '0.75rem', fontWeight: '300', marginBottom: '0.06rem' },
  text: { margin: '0', padding: '0', fontSize: '.9rem', fontWeight: '400', lineHeight: '300' },
};

/**
 * MessageBoxView - Message display component (dumb view)
 * All business logic handled by MessageBoxPresenter.
 */
export class MessageBoxView extends BaseView {
  constructor({ message, style = {} } = {}) {
    super({ message, style });
    this._isHovering = false;
    this._deleteEl = null;
  }

  template() {
    const id = this.props.message.id;
    return `<div class="message-box" id="${id}" data-message-id="${id}"></div>`;
  }

  setLoading(isLoading) {
    if (isLoading) {
      const loader = new LoaderStyledView();
      this.element.textContent = '';
      this.element.appendChild(loader.render());
      this.children.push(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `error loading message: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setMessageBoxData(_user, _handleDeleteMessage) {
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
      'delete-message': () => this.presenter.onDeleteMessage(),
    });
    tracker.attach();
    this.autoDispose(() => tracker.detach());

    const mouseoverHandler = () => {
      this._isHovering = true;
      if (this._deleteEl && this.presenter.isOwnMessage(this.props.message.senderId)) {
        this._deleteEl.style.display = 'block';
      }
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
