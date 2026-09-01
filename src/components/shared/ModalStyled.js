import { BaseView } from '@/core/BaseView';

/**
 * ModalStyledView - A modal dialog overlay
 */
export class ModalStyledView extends BaseView {
  constructor({ isOpen = false, onClose = null, children = [] } = {}) {
    super({ isOpen, onClose, children });
  }

  template() {
    return `
      <div class="modal">
        <div class="modal__backdrop" data-action="close"></div>
        <div class="modal__content"></div>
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
    const modal = this.$('.modal__content');
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) modal.appendChild(child);
    });
  }

  bindEvents() {
    if (!this.props.isOpen || !this.props.onClose) return;
    const backdrop = this.$('.modal__backdrop');
    const onClose = this.props.onClose;
    backdrop.addEventListener('click', onClose);
    this.autoDispose(() => backdrop.removeEventListener('click', onClose));
  }
}

export function ModalStyled(props) {
  let instance = new ModalStyledView(props);
  return {
    mount(container) {
      const el = instance.render();
      if (el && el.parentNode === null) container.appendChild(el);
      return el;
    },
    destroy() { instance.destroy(); },
    update(newProps) {
      if (newProps.isOpen !== undefined) {
        if (newProps.isOpen && !instance.element?.parentNode) {
          instance = new ModalStyledView({ ...instance.props, ...newProps });
          this.mount(instance.element?.parentNode || document.body);
        } else if (!newProps.isOpen && instance.element?.parentNode) {
          instance.destroy();
        }
      }
    }
  };
}

export default ModalStyled;
