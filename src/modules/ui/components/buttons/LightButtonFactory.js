import { LightButtonView } from './LightButton.js';

export function LightButtonFactory(props) {
  const instance = new LightButtonView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default LightButtonFactory;
