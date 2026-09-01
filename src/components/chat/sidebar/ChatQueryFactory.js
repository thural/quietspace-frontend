import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ChatQueryView } from './ChatQuery.js';
import { ChatQueryPresenter } from './ChatQueryPresenter';

export const ChatQueryFactory = ViewPresenterFactory(ChatQueryView, ChatQueryPresenter);
export default ChatQueryFactory;
