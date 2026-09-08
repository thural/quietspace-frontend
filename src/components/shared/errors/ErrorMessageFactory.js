import { ErrorMessageView } from './ErrorMessage.js';

export function ErrorMessageFactory(props) {
  const instance = new ErrorMessageView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ErrorMessageFactory;
