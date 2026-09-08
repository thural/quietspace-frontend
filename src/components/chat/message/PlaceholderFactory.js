import { PlaceholderView } from './Placeholder.js';

export function PlaceholderFactory(props) {
  const instance = new PlaceholderView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default PlaceholderFactory;
