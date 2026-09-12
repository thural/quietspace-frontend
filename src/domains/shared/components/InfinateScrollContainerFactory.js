import { InfinateScrollContainerView } from './InfinateScrollContainer.js';

export function InfinateScrollContainerFactory(props = {}) {
  const instance = new InfinateScrollContainerView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default InfinateScrollContainerFactory;
