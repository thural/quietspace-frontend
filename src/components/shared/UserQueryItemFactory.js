import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserQueryItemView } from './UserQueryItem.js';
import { UserQueryItemPresenter } from './UserQueryItemPresenter';

export const UserQueryItemFactory = ViewPresenterFactory(UserQueryItemView, UserQueryItemPresenter);
export default UserQueryItemFactory;
