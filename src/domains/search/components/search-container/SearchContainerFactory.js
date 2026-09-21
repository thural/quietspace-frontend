import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SearchContainerView } from './SearchContainer.js';
import { SearchContainerPresenter } from './SearchContainerPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { SearchBarFactory } from '../base/SearchBarFactory.js';
import { UserQueryFactory } from '../query/UserQueryFactory.js';
import { PostQueryFactory } from '../query/PostQueryFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

const services = ServiceRegistry.getAll();
const accessControl = services.accessControl;

export const SearchContainerFactory = (props) => {
  const baseFactory = createViewPresenterFactory(
    SearchContainerView,
    SearchContainerPresenter,
    { createSearch: services.search, accessControl: accessControl }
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
