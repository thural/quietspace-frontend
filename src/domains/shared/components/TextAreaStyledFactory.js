import { TextAreaStyledView } from './TextAreaStyled.js';

export function TextAreaStyledFactory(props) {
  const instance = new TextAreaStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TextAreaStyledFactory;
