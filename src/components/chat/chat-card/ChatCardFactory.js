import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ChatCardView } from './ChatCard.js';
import { ChatCardPresenter } from './ChatCardPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const { store, chatMessaging } = ServiceRegistry.getAll();

export const ChatCardFactory = createViewPresenterFactory(
  ChatCardView,
  ChatCardPresenter,
  { getUserElseThrow: store.getSignedUserElseThrow.bind(store), chatMessaging }
);
export default ChatCardFactory;