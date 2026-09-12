import { DarkButtonView } from './DarkButton.js';

export function DarkButtonFactory(props) {
  const instance = new DarkButtonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default DarkButtonFactory;
