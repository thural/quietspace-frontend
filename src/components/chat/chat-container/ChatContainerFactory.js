import { ChatContainerView } from './ChatContainer';
import { ChatContainerPresenter } from './ChatContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { getChats } from '@/services/data/useChatData.js';
import { ChatSidebarFactory } from '@/components/chat/sidebar/ChatSidebarFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

export function createChatContainerFactory() {
  const baseFactory = createViewPresenterFactory(
    ChatContainerView,
    ChatContainerPresenter,
    { getUser: getSignedUserElseThrow, getChats }
  );

  return function factory(props = {}) {
    return baseFactory({
      ...props,
      createErrorComponent: ErrorComponentFactory,
      createLoaderStyled: LoaderStyledFactory,
      createChatSidebar: ChatSidebarFactory,
    });
  };
}

export default createChatContainerFactory;
