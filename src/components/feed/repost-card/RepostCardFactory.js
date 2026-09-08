import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { RepostCardView } from './RepostCard.js';
import { RepostCardPresenter } from './RepostCardPresenter';
import { getUserById } from '@/services/data/useUserData';
import { repostService } from '@/services/hook/feed/repostService';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { PostSkeletonFactory } from '@/components/shared/PostSkeletonFactory.js';
import { UserDetailsFactory } from '@/components/shared/UserDetailsFactory.js';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { PostMenuFactory } from '@/components/feed/post-menu/PostMenuFactory.js';
import { PostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';

const baseFactory = createViewPresenterFactory(
  RepostCardView,
  RepostCardPresenter,
  { getUser: getUserById, repost: repostService }
);

export const RepostCardFactory = (props) => baseFactory({
  ...props,
  createErrorComponent: ErrorComponentFactory,
  createPostSkeleton: PostSkeletonFactory,
  createUserDetails: UserDetailsFactory,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createPostMenu: PostMenuFactory,
  createPostCard: PostCardFactory,
});
export default RepostCardFactory;
