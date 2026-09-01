import { BaseView } from '@/core/BaseView';

/**
 * CheckBoxView - A checkbox input
 */
export class CheckBoxView extends BaseView {
  constructor({ checked = false, handleChange = null, label = '' } = {}) {
    super({ checked, handleChange, label });
  }

  template() {
    return `<label class="checkbox"></label>`;
  }

  mountChildren() {
    const el = this.element;
    Object.assign(el.style, {
      display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer',
    });

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = this.props.checked;
    el.appendChild(input);

    if (this.props.label) {
      const labelEl = document.createElement('span');
      labelEl.textContent = this.props.label;
      el.appendChild(labelEl);
    }
  }

  bindEvents() {
    if (this.props.handleChange) {
      const input = this.element.querySelector('input');
      const handler = (e) => this.props.handleChange(e);
      input.addEventListener('change', handler);
      this.autoDispose(() => input.removeEventListener('change', handler));
    }
  }
}

export function CheckBox(props) {
  const instance = new CheckBoxView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CheckBox;
