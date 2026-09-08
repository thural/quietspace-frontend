import { ShareMenuView } from './ShareMenu.js';
import { ListMenuFactory } from '@/components/shared/ListMenuFactory.js';

export function ShareMenuFactory(props) {
  const instance = new ShareMenuView({
    ...props,
    createListMenu: ListMenuFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ShareMenuFactory;
