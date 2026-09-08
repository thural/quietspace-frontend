import { ChatPanelView } from './ChatPanel';
import { ChatPanelPresenter } from './ChatPanelPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { chatService } from '@/services/hook/chat/chatService.js';
import { MessageListFactory } from '../message/MessageListFactory.js';
import { MessageInputFactory } from '../message/MessageInputFactory.js';
import { ChatHeadlineFactory } from '../message/ChatHeadlineFactory.js';
import { PlaceholderFactory } from '../message/PlaceholderFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';

export function createChatPanelFactory() {
  const baseFactory = createViewPresenterFactory(
    ChatPanelView,
    ChatPanelPresenter,
    { chat: chatService }
  );

  return function factory(props = {}) {
    const viewProps = {
      ...props,
      createMessageList: MessageListFactory,
      createMessageInput: MessageInputFactory,
      createChatHeadline: ChatHeadlineFactory,
      createPlaceholder: PlaceholderFactory,
      createErrorComponent: ErrorComponentFactory,
    };
    return baseFactory(viewProps);
  };
}

export default createChatPanelFactory;
