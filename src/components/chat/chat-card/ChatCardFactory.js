import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ChatCardView } from './ChatCard.js';
import { ChatCardPresenter } from './ChatCardPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { getSignedUserElseThrow } from '@/modules/utils/user.js';

const { chatMessaging } = ServiceRegistry.getAll();

export const ChatCardFactory = createViewPresenterFactory(
  ChatCardView,
  ChatCardPresenter,
  { getUserElseThrow: getSignedUserElseThrow, chatMessaging }
);
export default ChatCardFactory;
