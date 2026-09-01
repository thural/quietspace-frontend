import { ChatContainerView } from './ChatContainer';
import { ChatContainerPresenter } from './ChatContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { getChats } from '@/services/data/useChatData.js';

/**
 * Factory function to create ChatContainer View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createChatContainerFactory() {
  return createViewPresenterFactory(
    ChatContainerView,
    ChatContainerPresenter,
    { getUser: getSignedUserElseThrow, getChats }
  );
}

export default createChatContainerFactory;
