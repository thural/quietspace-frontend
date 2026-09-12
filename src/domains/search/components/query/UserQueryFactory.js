import { UserQueryView } from './UserQuery.js';
import { UserQueryItemFactory } from '@/components/shared/user-query-item/UserQueryItemFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

export function UserQueryFactory(props = {}) {
  const instance = new UserQueryView({
    ...props,
    createUserQueryItem: UserQueryItemFactory,
    createLoaderStyled: LoaderStyledFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default UserQueryFactory;
