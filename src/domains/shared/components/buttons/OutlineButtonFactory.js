import { OutlineButtonView } from './OutlineButton.js';

export function OutlineButtonFactory(props) {
  const instance = new OutlineButtonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default OutlineButtonFactory;
