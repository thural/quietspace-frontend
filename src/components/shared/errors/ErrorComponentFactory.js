import { ErrorComponentView } from './ErrorComponent.js';
import { ErrorMessageFactory } from './ErrorMessageFactory.js';

export function ErrorComponentFactory(props) {
  const instance = new ErrorComponentView({
    ...props,
    createErrorMessage: ErrorMessageFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ErrorComponentFactory;
