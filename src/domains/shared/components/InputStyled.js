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
    if (this.props.onKeyDown) {
      const keydownHandler = (e) => this.props.onKeyDown(e.key, e.target.value);
      input.addEventListener('keydown', keydownHandler);
      this.autoDispose(() => input.removeEventListener('keydown', keydownHandler));
    }
    if (this.props.onFocus) {
      const focusHandler = (e) => this.props.onFocus(e.target.value);
      input.addEventListener('focus', focusHandler);
      this.autoDispose(() => input.removeEventListener('focus', focusHandler));
    }
    if (this.props.onChange) {
      const changeHandler = (e) => this.props.onChange(e.target.value);
      input.addEventListener('change', changeHandler);
      this.autoDispose(() => input.removeEventListener('change', changeHandler));
    }
    if (this.props.onBlur) {
      const blurHandler = (e) => this.props.onBlur(e.target.value);
      input.addEventListener('blur', blurHandler);
      this.autoDispose(() => input.removeEventListener('blur', blurHandler));
    }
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
