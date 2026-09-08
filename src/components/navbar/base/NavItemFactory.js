import { NavItemView } from './NavItem.js';

export function NavItemFactory(props) {
  const instance = new NavItemView(props);
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default NavItemFactory;
