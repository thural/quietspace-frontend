import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { MessageBoxView } from './MessageBox.js';
import { MessageBoxPresenter } from './MessageBoxPresenter';

export const MessageBoxFactory = ViewPresenterFactory(MessageBoxView, MessageBoxPresenter);
export default MessageBoxFactory;
