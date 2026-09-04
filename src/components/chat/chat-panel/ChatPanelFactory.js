import { ChatPanelView } from './ChatPanel';
import { ChatPanelPresenter } from './ChatPanelPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { chatService } from '@/services/hook/chat/chatService.js';

/**
 * Factory function to create ChatPanel View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createChatPanelFactory() {
  return createViewPresenterFactory(
    ChatPanelView,
    ChatPanelPresenter,
    { chat: chatService }
  );
}

export default createChatPanelFactory;
