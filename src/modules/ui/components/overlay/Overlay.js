import { BaseView } from '@/core/BaseView';

/**
 * OverlayView - A full-screen overlay with close button (dumb view)
 * All business logic handled by OverlayPresenter.
 */
export class OverlayView extends BaseView {
  constructor({ isOpen = false, onClose = null, children = [] } = {}) {
    super({ isOpen, onClose, children });
    this._isOpen = isOpen;
    this._onClose = onClose;
    this._children = children;
  }

  template() {
    return `
      <div class="overlay">
        <div class="overlay__backdrop" data-action="close"></div>
        <div class="overlay__content">
          <button class="overlay__close" data-action="close">X</button>
        </div>
      </div>
    `;
  }

  setIsOpen(isOpen) {
    this._isOpen = isOpen;
  }

  setOnClose(onClose) {
    this._onClose = onClose;
  }

  setChildren(children) {
    this._children = children;
  }

  render() {
    if (!this._isOpen) {
      this.element = document.createElement('div');
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    const contentEl = this.$('.overlay__content');
    const childArray = Array.isArray(this._children) ? this._children : [this._children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) contentEl.appendChild(child);
    });
  }

  bindEvents() {
    if (!this._isOpen || !this._onClose) return;
    const backdrop = this.$('.overlay__backdrop');
    const closeBtn = this.$('.overlay__close');
    backdrop.addEventListener('click', this._onClose);
    closeBtn.addEventListener('click', this._onClose);
    this.autoDispose(() => {
      backdrop.removeEventListener('click', this._onClose);
      closeBtn.removeEventListener('click', this._onClose);
    });
  }
}

export function Overlay(props) {
  const instance = new OverlayView(props);
  return {
    mount(container) {
      const el = instance.render();
      if (el && el.parentNode === null) container.appendChild(el);
      return el;
    },
    destroy() { instance.destroy(); }
  };
}

export default Overlay;
