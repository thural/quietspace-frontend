import { DefaultContainerView } from './DefaultContainer.js';

export function DefaultContainerFactory(props) {
  const instance = new DefaultContainerView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default DefaultContainerFactory;
