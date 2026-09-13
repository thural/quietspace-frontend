import { ListMenuView } from './ListMenu.js';

export function ListMenuFactory(props) {
  const instance = new ListMenuView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ListMenuFactory;
