import { BaseView } from '@/core/BaseView';
import { SearchBarView } from './base/SearchBar.js';
import { UserQueryView } from './query/UserQuery.js';
import { PostQueryView } from './query/PostQuery.js';
import { DefaultContainerView } from '../shared/DefaultContainer.js';
import useSearch from '@/services/hook/search/useSearch.js';

export class SearchContainerView extends BaseView {
  constructor() {
    super();
    this._error = null;
    try {
      this._searchMethods = useSearch();
    } catch (error) {
      this._error = error;
    }
  }

  template() { return `<div class="search-container" style="max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;"></div>`; }

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText = 'max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;';

    if (this._error) {
      this.element.textContent = `Error loading search: ${this._error.message}`;
      return this.element;
    }

    const { searchMethods } = this;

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

    return this.element;
  }
}

export function SearchContainer() {
  const instance = new SearchContainerView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SearchContainer;
