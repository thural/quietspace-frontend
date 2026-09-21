import { ChatContainerView } from './ChatContainer';
import { ChatContainerPresenter } from './ChatContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { ChatSidebarFactory } from '@/components/chat/sidebar/ChatSidebarFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

const { store, chat, accessControl } = ServiceRegistry.getAll();

export function createChatContainerFactory() {
  const baseFactory = createViewPresenterFactory(
    ChatContainerView,
    ChatContainerPresenter,
    { 
      getUser: store.getSignedUserElseThrow.bind(store), 
      getChats: chat.getChats.bind(chat),
      accessControl: accessControl,
    }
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