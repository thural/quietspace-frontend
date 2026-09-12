import { BaseView } from '@/core/BaseView';

export class ErrorComponentView extends BaseView {
  constructor({ message = '', createErrorMessage = null } = {}) {
    super({ message, createErrorMessage });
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
    if (this.props.createErrorMessage) {
      const msg = this.props.createErrorMessage({ textContent: this.props.message });
      const wrapper = document.createElement('div');
      msg.mount(wrapper);
      this.element.querySelector('.error-component__message').appendChild(wrapper);
      this.children.push(msg);
    }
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
