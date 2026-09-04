import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ChatQueryView } from './ChatQuery.js';
import { ChatQueryPresenter } from './ChatQueryPresenter';
import chatQueryService from '@/services/hook/chat/chatQueryService.js';
import { createSearch } from '@/services/hook/search/searchService.js';

export const ChatQueryFactory = createViewPresenterFactory(
  ChatQueryView,
  ChatQueryPresenter,
  { chatQuery: chatQueryService, createSearch }
);
export default ChatQueryFactory;
