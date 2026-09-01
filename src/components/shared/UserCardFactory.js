import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserCardView } from './UserCard.js';
import { UserCardPresenter } from './UserCardPresenter';

export const UserCardFactory = ViewPresenterFactory(UserCardView, UserCardPresenter);
export default UserCardFactory;
