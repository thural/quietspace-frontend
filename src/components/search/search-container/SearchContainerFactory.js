import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SearchContainerView } from './SearchContainer.js';
import { SearchContainerPresenter } from './SearchContainerPresenter';
import { createSearch } from '@/services/hook/search/searchService.js';
import { SearchBarFactory } from '../base/SearchBarFactory.js';
import { UserQueryFactory } from '../query/UserQueryFactory.js';
import { PostQueryFactory } from '../query/PostQueryFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

export const SearchContainerFactory = (props) => {
  const baseFactory = createViewPresenterFactory(
    SearchContainerView,
    SearchContainerPresenter,
    { createSearch }
  );
  return baseFactory({
    ...props,
    createSearchBar: SearchBarFactory,
    createUserQuery: UserQueryFactory,
    createPostQuery: PostQueryFactory,
    createErrorComponent: ErrorComponentFactory,
    createLoaderStyled: LoaderStyledFactory,
  });
};
export default SearchContainerFactory;
