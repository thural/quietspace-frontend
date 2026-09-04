import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SearchContainerView } from './SearchContainer.js';
import { SearchContainerPresenter } from './SearchContainerPresenter';
import { createSearch } from '@/services/hook/search/searchService.js';

export const SearchContainerFactory = createViewPresenterFactory(
  SearchContainerView,
  SearchContainerPresenter,
  { createSearch }
);
export default SearchContainerFactory;
