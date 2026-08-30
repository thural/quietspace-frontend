import { BaseView } from '@/core/BaseView';
import { DarkButtonView } from '@/components/shared/buttons/DarkButton';

/**
 * FormControlsView - Form controls with submit button
 */
export class FormControlsView extends BaseView {
  constructor({ isLoading = false, isDisabled = false, handleSubmit = null, children = [] } = {}) {
    super({ isLoading, isDisabled, handleSubmit, children });
  }

  template() {
    return `<div class="form-controls" style="display:flex;align-items:center;gap:0.5rem;justify-content:flex-end;"></div>`;
  }

  mountChildren() {
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });

    const button = new DarkButtonView({
      name: 'post',
      handleClick: this.props.handleSubmit,
    });
    this.element.appendChild(button.render());
    this.children.push(button);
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
