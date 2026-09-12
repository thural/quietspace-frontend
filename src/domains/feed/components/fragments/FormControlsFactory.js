import { FormControlsView } from './FormControls.js';
import { DarkButtonFactory } from '@/components/shared/buttons/DarkButtonFactory.js';

export function FormControlsFactory(props) {
  const instance = new FormControlsView({
    ...props,
    createDarkButton: DarkButtonFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default FormControlsFactory;
