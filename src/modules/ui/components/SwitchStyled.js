import { BaseView } from '@/core/BaseView';

/**
 * SwitchStyledView - A toggle switch
 */
export class SwitchStyledView extends BaseView {
  constructor({ checked = false, handleChange = null, label = '' } = {}) {
    super({ checked, handleChange, label });
  }

  template() {
    return `
      <label class="switch">
        <input type="checkbox" class="switch__input" />
        <span class="switch__slider"></span>
      </label>
    `;
  }

  mountChildren() {
    const el = this.element;
    Object.assign(el.style, {
      display: 'flex', alignItems: 'center', gap: '0.5rem',
      cursor: 'pointer', position: 'relative', width: '3rem', height: '1.5rem',
    });

    const input = this.$('.switch__input');
    input.checked = this.props.checked;
    Object.assign(input.style, {
      opacity: '0', width: '0', height: '0', position: 'absolute',
    });

    const slider = this.$('.switch__slider');
    Object.assign(slider.style, {
      position: 'absolute', cursor: 'pointer', top: '0', left: '0',
      right: '0', bottom: '0', background: '#ccc', borderRadius: '1.5rem',
      transition: '0.3s',
    });

    const knob = document.createElement('span');
    Object.assign(knob.style, {
      position: 'absolute', height: '1.1rem', width: '1.1rem',
      left: '0.2rem', bottom: '0.2rem', background: 'white',
      borderRadius: '50%', transition: '0.3s',
    });
    slider.appendChild(knob);

    if (this.props.label) {
      const labelEl = document.createElement('span');
      labelEl.textContent = this.props.label;
      el.appendChild(labelEl);
    }
  }

  bindEvents() {
    if (this.props.handleChange) {
      const input = this.$('.switch__input');
      const slider = this.$('.switch__slider');
      const knob = slider.querySelector('span');
      const handler = (e) => {
        this.props.handleChange(e);
        slider.style.background = input.checked ? '#ff6f61' : '#ccc';
        knob.style.transform = input.checked ? 'translateX(1.5rem)' : 'translateX(0)';
      };
      input.addEventListener('change', handler);
      this.autoDispose(() => input.removeEventListener('change', handler));
    }
  }
}

export function SwitchStyled(props) {
  const instance = new SwitchStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default SwitchStyled;
