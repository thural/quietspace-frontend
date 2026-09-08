import { UserDetailsView } from './UserDetails.js';

export function UserDetailsFactory(props) {
  const instance = new UserDetailsView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default UserDetailsFactory;
