import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { RepostCardView } from './RepostCard.js';
import { RepostCardPresenter } from './RepostCardPresenter';
import { getUserById } from '@/services/data/useUserData';
import { repostService } from '@/services/hook/feed/repostService';

export const RepostCardFactory = createViewPresenterFactory(
  RepostCardView,
  RepostCardPresenter,
  { getUser: getUserById, repost: repostService }
);
export default RepostCardFactory;
