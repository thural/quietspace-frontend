import { TextInputStyledView } from './TextInputStyled.js';

export function TextInputStyledFactory(props) {
  const instance = new TextInputStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TextInputStyledFactory;
