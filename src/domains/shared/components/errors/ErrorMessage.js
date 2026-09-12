import { BaseView } from '@/core/BaseView';

/**
 * ErrorMessageView - Centered error message
 */
export class ErrorMessageView extends BaseView {
  constructor({ textContent = '' } = {}) {
    super({ textContent });
  }

  template() {
    return `<div class="error-message"><p></p></div>`;
  }

  mountChildren() {
    this.element.style.cssText = 'display:flex;align-items:center;justify-content:center;';
    this.$('p').textContent = this.props.textContent;
    this.$('p').style.margin = '0';
  }
}

export function ErrorMessage(props) {
  const instance = new ErrorMessageView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ErrorMessage;
