import { FollowSectionView } from './FollowSection.js';

export function FollowSectionFactory(props) {
  const instance = new FollowSectionView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default FollowSectionFactory;
