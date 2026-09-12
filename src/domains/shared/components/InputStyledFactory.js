import { InputStyledView } from './InputStyled.js';

export function InputStyledFactory(props) {
  const instance = new InputStyledView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default InputStyledFactory;
