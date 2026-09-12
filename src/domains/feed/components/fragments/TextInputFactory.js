import { TextInputView } from './TextInput.js';
import { TextAreaStyledFactory } from '@/components/shared/TextAreaStyledFactory.js';

export function TextInputFactory(props) {
  const instance = new TextInputView({
    ...props,
    createTextAreaStyled: TextAreaStyledFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TextInputFactory;
