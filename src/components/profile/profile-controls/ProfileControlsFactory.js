import { ProfileControlsView } from './ProfileControls.js';

export function ProfileControlsFactory(props) {
  const instance = new ProfileControlsView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ProfileControlsFactory;
