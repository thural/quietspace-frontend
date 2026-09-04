import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ChatCardView } from './ChatCard.js';
import { ChatCardPresenter } from './ChatCardPresenter';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';

export const ChatCardFactory = createViewPresenterFactory(
  ChatCardView,
  ChatCardPresenter,
  { getUserElseThrow: getSignedUserElseThrow }
);
export default ChatCardFactory;
