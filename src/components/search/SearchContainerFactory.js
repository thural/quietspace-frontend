import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SearchContainerView } from './SearchContainer.js';
import { SearchContainerPresenter } from './SearchContainerPresenter';

export const SearchContainerFactory = ViewPresenterFactory(SearchContainerView, SearchContainerPresenter);
export default SearchContainerFactory;
