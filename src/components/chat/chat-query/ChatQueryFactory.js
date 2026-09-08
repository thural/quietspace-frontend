import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ChatQueryView } from './ChatQuery.js';
import { ChatQueryPresenter } from './ChatQueryPresenter';
import chatQueryService from '@/services/hook/chat/chatQueryService.js';
import { createSearch } from '@/services/hook/search/searchService.js';
import { TypographyFactory } from '@/components/shared/TypographyFactory.js';
import { UserCardFactory } from '@/components/shared/user-card/UserCardFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';

const baseFactory = createViewPresenterFactory(
  ChatQueryView,
  ChatQueryPresenter,
  { chatQuery: chatQueryService, createSearch }
);

export const ChatQueryFactory = (props) => baseFactory({
  ...props,
  createTypography: TypographyFactory,
  createUserCard: UserCardFactory,
  createLoaderStyled: LoaderStyledFactory,
  createErrorComponent: ErrorComponentFactory,
});
export default ChatQueryFactory;
