import { ErrorComponentView } from './ErrorComponent.js';

export function ErrorComponentFactory(props) {
  const instance = new ErrorComponentView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default ErrorComponentFactory;
