/**
 * SwitchStyled - A toggle switch
 * @param {Object} options
 * @param {boolean} [options.checked] - Checked state
 * @param {Function} [options.handleChange] - Change handler
 * @param {string} [options.label] - Label text
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SwitchStyled({ checked = false, handleChange = null, label = '' } = {}) {
  let root = null;
  let inputEl = null;
  let onChange = null;

  return {
    mount(container) {
      root = document.createElement('label');
      root.style.cssText = 'display:flex;align-items:center;gap:0.5rem;cursor:pointer;position:relative;width:3rem;height:1.5rem;';

      inputEl = document.createElement('input');
      inputEl.type = 'checkbox';
      inputEl.checked = checked;
      inputEl.style.cssText = 'opacity:0;width:0;height:0;position:absolute;';

      const slider = document.createElement('span');
      slider.style.cssText = 'position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:#ccc;border-radius:1.5rem;transition:0.3s;';

      const knob = document.createElement('span');
      knob.style.cssText = 'position:absolute;height:1.1rem;width:1.1rem;left:0.2rem;bottom:0.2rem;background:white;border-radius:50%;transition:0.3s;';

      if (handleChange) {
        onChange = (e) => {
          handleChange(e);
          slider.style.background = inputEl.checked ? '#ff6f61' : '#ccc';
          knob.style.transform = inputEl.checked ? 'translateX(1.5rem)' : 'translateX(0)';
        };
        inputEl.addEventListener('change', onChange);
      }

      slider.appendChild(knob);
      root.appendChild(inputEl);
      root.appendChild(slider);

      if (label) {
        const labelEl = document.createElement('span');
        labelEl.textContent = label;
        root.appendChild(labelEl);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (inputEl && onChange) inputEl.removeEventListener('change', onChange);
      root?.remove();
      root = null;
      inputEl = null;
      onChange = null;
    }
  };
}

export default SwitchStyled;
