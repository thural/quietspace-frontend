import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserQueryItemView } from './UserQueryItem.js';
import { UserQueryItemPresenter } from './UserQueryItemPresenter';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';

export const UserQueryItemFactory = createViewPresenterFactory(
  UserQueryItemView,
  UserQueryItemPresenter,
  { getSignedUser }
);
export default UserQueryItemFactory;
