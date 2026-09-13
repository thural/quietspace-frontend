import { UserAvatarView } from './UserAvatar.js';

export function UserAvatarFactory(props) {
  const instance = new UserAvatarView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default UserAvatarFactory;
