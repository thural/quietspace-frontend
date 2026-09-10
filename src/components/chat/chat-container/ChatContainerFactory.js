import { ChatContainerView } from './ChatContainer';
import { ChatContainerPresenter } from './ChatContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { getSignedUserElseThrow } from '@/modules/utils/user.js';
import { ChatSidebarFactory } from '@/components/chat/sidebar/ChatSidebarFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

const { chat } = ServiceRegistry.getAll();

export function createChatContainerFactory() {
  const baseFactory = createViewPresenterFactory(
    ChatContainerView,
    ChatContainerPresenter,
    { getUser: getSignedUserElseThrow, getChats: chat.getChats.bind(chat) }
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
