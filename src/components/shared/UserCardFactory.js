import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserCardView } from './UserCard.js';
import { UserCardPresenter } from './UserCardPresenter';
import { getUserById } from '@/services/data/useUserData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';

export const UserCardFactory = createViewPresenterFactory(
  UserCardView,
  UserCardPresenter,
  { getUser: getUserById, getSignedUser }
);
export default UserCardFactory;
