import { BaseView } from '@/core/BaseView';

export class FormControlsView extends BaseView {
  constructor({ isLoading = false, isDisabled = false, handleSubmit = null, children = [], createDarkButton = null } = {}) {
    super({ isLoading, isDisabled, handleSubmit, children, createDarkButton });
  }

  template() {
    return `<div class="form-controls" style="display:flex;align-items:center;gap:0.5rem;justify-content:flex-end;"></div>`;
  }

  mountChildren() {
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });

    if (this.props.createDarkButton) {
      const button = this.props.createDarkButton({
        name: 'post',
        handleClick: this.props.handleSubmit,
      });
      const wrapper = document.createElement('div');
      button.mount(wrapper);
      this.element.appendChild(wrapper);
      this.children.push(button);
    }
  }
}

export function FormControls(props) {
  const instance = new FormControlsView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default FormControls;
