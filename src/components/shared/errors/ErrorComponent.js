import { BaseView } from '@/core/BaseView';
import { ErrorMessageView } from './ErrorMessage.js';

/**
 * ErrorComponentView - Error display with icon
 */
export class ErrorComponentView extends BaseView {
  constructor({ message = '' } = {}) {
    super({ message });
  }

  template() {
    return `
      <div class="error-component">
        <div class="error-component__icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <div class="error-component__message"></div>
      </div>
    `;
  }

  mountChildren() {
    this.element.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem;';
    const msg = new ErrorMessageView({ textContent: this.props.message });
    this.$('.error-component__message').appendChild(msg.render());
    this.children.push(msg);
  }
}

export function ErrorComponent(props) {
  const instance = new ErrorComponentView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ErrorComponent;
