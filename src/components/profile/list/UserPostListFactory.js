import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserPostListView } from './UserPostList.js';
import { UserPostListPresenter } from './UserPostListPresenter';

export const UserPostListFactory = ViewPresenterFactory(UserPostListView, UserPostListPresenter);
export default UserPostListFactory;
