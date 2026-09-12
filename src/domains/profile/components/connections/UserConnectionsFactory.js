import { UserConnectionsView } from './UserConnections.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { UserQueryItemFactory } from '@/components/shared/user-query-item/UserQueryItemFactory.js';
import { SearchBarFactory } from '@/components/profile/searchbar/SearchBarFactory.js';

export function UserConnectionsFactory(props) {
  const instance = new UserConnectionsView({
    ...props,
    createLoaderStyled: LoaderStyledFactory,
    createUserQueryItem: UserQueryItemFactory,
    createSearchBar: SearchBarFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default UserConnectionsFactory;
