import { BaseView } from '@/core/BaseView';
import { emit, EVENT } from '@/core/EventBus';

/**
 * CustomLinkView - Navigation link
 */
export class CustomLinkView extends BaseView {
  constructor({ to = '', Component = null, textContent = '' } = {}) {
    super({ to, Component, textContent });
  }

  template() {
    return `<a class="custom-link"></a>`;
  }

  mountChildren() {
    this.element.href = this.props.to;
    this.element.style.textDecoration = 'none';
    this.element.style.color = 'inherit';

    if (this.props.Component instanceof HTMLElement) {
      this.element.appendChild(this.props.Component);
    } else if (this.props.textContent) {
      this.element.textContent = this.props.textContent;
    }
  }

  bindEvents() {
    const handler = (e) => {
      e.preventDefault();
      window.history.pushState({}, '', this.props.to);
      emit(EVENT.ROUTE_NAVIGATE, this.props.to);
    };
    this.element.addEventListener('click', handler);
    this.autoDispose(() => this.element.removeEventListener('click', handler));
  }
}

export function CustomLink(props) {
  const instance = new CustomLinkView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CustomLink;
