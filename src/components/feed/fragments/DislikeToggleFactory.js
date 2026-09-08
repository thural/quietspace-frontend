import { DislikeToggleView } from './DislikeToggle.js';

export function DislikeToggleFactory(props) {
  const instance = new DislikeToggleView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default DislikeToggleFactory;
