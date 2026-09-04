import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserPostListView } from './UserPostList.js';
import { UserPostListPresenter } from './UserPostListPresenter';
import { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId } from '@/services/data/usePostData.js';

export const UserPostListFactory = createViewPresenterFactory(
  UserPostListView,
  UserPostListPresenter,
  { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId }
);
export default UserPostListFactory;
