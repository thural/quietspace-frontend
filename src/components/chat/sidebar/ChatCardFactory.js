import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ChatCardView } from './ChatCard.js';
import { ChatCardPresenter } from './ChatCardPresenter';

export const ChatCardFactory = ViewPresenterFactory(ChatCardView, ChatCardPresenter);
export default ChatCardFactory;
