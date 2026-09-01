import { BaseView } from '@/core/BaseView';

/**
 * OverlayView - A full-screen overlay with close button
 */
export class OverlayView extends BaseView {
  constructor({ isOpen = false, onClose = null, children = [] } = {}) {
    super({ isOpen, onClose, children });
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

  render() {
    if (!this.props.isOpen) {
      this.element = document.createElement('div');
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (!this.props.isOpen) return;
    const contentEl = this.$('.overlay__content');
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) contentEl.appendChild(child);
    });
  }

  bindEvents() {
    if (!this.props.isOpen || !this.props.onClose) return;
    const backdrop = this.$('.overlay__backdrop');
    const closeBtn = this.$('.overlay__close');
    const onClose = this.props.onClose;
    backdrop.addEventListener('click', onClose);
    closeBtn.addEventListener('click', onClose);
    this.autoDispose(() => {
      backdrop.removeEventListener('click', onClose);
      closeBtn.removeEventListener('click', onClose);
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
