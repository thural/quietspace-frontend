import { BaseView } from '@/core/BaseView';

/**
 * InputStyledView - A styled input wrapper
 */
export class InputStyledView extends BaseView {
  constructor({ placeholder = '', onKeyDown = null, onFocus = null, onChange = null, onBlur = null } = {}) {
    super({ placeholder, onKeyDown, onFocus, onChange, onBlur });
  }

  template() {
    return `<div class="input-styled" style="width:100%;"><input class="input-styled__input" style="width:100%;padding:0.75rem;height:1.8rem;background:#e9ecef;border:1px solid #dcdcdc;border-radius:10px;" /></div>`;
  }

  mountChildren() {
    this.$('.input-styled__input').placeholder = this.props.placeholder;
  }

  bindEvents() {
    const input = this.$('.input-styled__input');
    if (this.props.onKeyDown) input.addEventListener('keydown', (e) => this.props.onKeyDown(e.key, e.target.value));
    if (this.props.onFocus) input.addEventListener('focus', (e) => this.props.onFocus(e.target.value));
    if (this.props.onChange) input.addEventListener('change', (e) => this.props.onChange(e.target.value));
    if (this.props.onBlur) input.addEventListener('blur', (e) => this.props.onBlur(e.target.value));
  }
}

export function InputStyled(props) {
  const instance = new InputStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default InputStyled;
