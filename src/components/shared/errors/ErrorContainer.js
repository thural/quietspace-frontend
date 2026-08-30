import { BaseView } from '@/core/BaseView';

/**
 * ErrorContainerView - Error wrapper container
 */
export class ErrorContainerView extends BaseView {
  constructor({ className = '', children = [] } = {}) {
    super({ className, children });
  }

  template() {
    return `<div class="error-container"></div>`;
  }

  mountChildren() {
    if (this.props.className) this.element.classList.add(this.props.className);
    this.element.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem;';
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function ErrorContainer(props) {
  const instance = new ErrorContainerView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ErrorContainer;
