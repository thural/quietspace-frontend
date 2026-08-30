import { BaseView } from '@/core/BaseView';

/**
 * LoaderStyledView - Loading spinner Light View Class
 */
export class LoaderStyledView extends BaseView {
  constructor({ color = 'gray', size = 30 } = {}) {
    super({ color, size });
  }

  template() {
    return `<div class="loader"><div class="loader__spinner"></div></div>`;
  }

  mountChildren() {
    const spinner = this.$('.loader__spinner');
    spinner.style.width = `${this.props.size}px`;
    spinner.style.height = `${this.props.size}px`;
    spinner.style.borderTopColor = this.props.color;
  }
}

/**
 * Factory wrapper for existing callers. Will be removed when all callers are migrated.
 */
export function LoaderStyled(props) {
  const instance = new LoaderStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default LoaderStyled;
