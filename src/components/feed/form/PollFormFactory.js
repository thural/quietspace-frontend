import { PollFormView } from './PollForm.js';
import { TextInputStyledFactory } from '@/components/shared/TextInputStyledFactory.js';

export function PollFormFactory(props) {
  const instance = new PollFormView({
    ...props,
    createTextInputStyled: TextInputStyledFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PollFormFactory;
