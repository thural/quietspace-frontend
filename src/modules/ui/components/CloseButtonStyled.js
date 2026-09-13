import { BaseView } from '@/core/BaseView';

/**
 * CloseButtonStyledView - Responsive close button
 */
export class CloseButtonStyledView extends BaseView {
  constructor({ handleToggle } = {}) {
    super({ handleToggle });
  }

  template() {
    return `<button class="close-button">x</button>`;
  }

  bindEvents() {
    if (this.props.handleToggle) {
      this.element.addEventListener('click', this.props.handleToggle);
      this.autoDispose(() => this.element.removeEventListener('click', this.props.handleToggle));
    }
  }
}

export function CloseButtonStyled(props) {
  const instance = new CloseButtonStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CloseButtonStyled;
