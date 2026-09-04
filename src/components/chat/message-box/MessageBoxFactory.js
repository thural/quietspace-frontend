import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { MessageBoxView } from './MessageBox.js';
import { MessageBoxPresenter } from './MessageBoxPresenter';
import { messageService } from '@/services/hook/chat/messageService.js';

export const MessageBoxFactory = createViewPresenterFactory(
  MessageBoxView,
  MessageBoxPresenter,
  { message: messageService }
);
export default MessageBoxFactory;
