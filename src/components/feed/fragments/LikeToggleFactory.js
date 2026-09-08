import { LikeToggleView } from './LikeToggle.js';

export function LikeToggleFactory(props) {
  const instance = new LikeToggleView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default LikeToggleFactory;
