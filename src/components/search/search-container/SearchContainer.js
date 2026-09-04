import { BaseView } from '@/core/BaseView';
import { SearchBarView } from '../base/SearchBar.js';
import { UserQueryView } from '../query/UserQuery.js';
import { PostQueryView } from '../query/PostQuery.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';

export class SearchContainerView extends BaseView {
  constructor() {
    super();
    this._error = null;
    this._searchMethods = null;
  }

  template() { return `<div class="search-container" style="max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;"></div>`; }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `Error loading search: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setSearchMethods(searchMethods) {
    this._searchMethods = searchMethods;
    this._renderContent();
  }

  _renderContent() {
    if (!this._searchMethods) return;

    const searchBar = new SearchBarView({
      handleKeyDown: this._searchMethods.handleKeyDown,
      handleInputBlur: this._searchMethods.handleInputBlur,
      handleInputFocus: this._searchMethods.handleInputFocus,
      handleInputChange: this._searchMethods.handleInputChange
    });
    this.element.appendChild(searchBar.render());
    this.children.push(searchBar);

    const resultAppliedStyle = this._searchMethods.focused ? { display: 'block' } : { display: 'none' };

    const userQuery = new UserQueryView({
      fetchUserQuery: this._searchMethods.fetchUserQuery,
      userQueryList: this._searchMethods.userQueryList,
      style: resultAppliedStyle
    });
    this.element.appendChild(userQuery.render());
    this.children.push(userQuery);

    const postQuery = new PostQueryView({
      fetchPostQuery: this._searchMethods.fetchPostQuery,
      postQueryList: this._searchMethods.postQueryList
    });
    this.element.appendChild(postQuery.render());
    this.children.push(postQuery);
  }

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText = 'max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;';

    if (this._searchMethods) {
      this._renderContent();
    }

    return this.element;
  }
}

export function SearchContainer() {
  const instance = new SearchContainerView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SearchContainer;
