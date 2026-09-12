import { BaseView } from '@/core/BaseView';

export class SearchContainerView extends BaseView {
  constructor({ createSearchBar = null, createUserQuery = null, createPostQuery = null, createErrorComponent = null, createLoaderStyled = null } = {}) {
    super({ createSearchBar, createUserQuery, createPostQuery, createErrorComponent, createLoaderStyled });
    this._error = null;
    this._searchMethods = null;
  }

  template() { return `<div class="search-container" style="max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;"></div>`; }

  setLoading(isLoading) {
    if (isLoading && this.props.createLoaderStyled) {
      this.element.textContent = '';
      const loader = this.props.createLoaderStyled();
      this.children.push(loader);
      loader.mount(this.element);
    }
  }

  setError(error) {
    if (error && this.props.createErrorComponent) {
      this.element.textContent = '';
      const err = this.props.createErrorComponent({ message: `Error loading search: ${error.message || error}` });
      this.children.push(err);
      err.mount(this.element);
    }
  }

  setSearchMethods(searchMethods) {
    this._searchMethods = searchMethods;
    this._renderContent();
  }

  _renderContent() {
    if (!this._searchMethods) return;

    const searchBar = this.props.createSearchBar
      ? this.props.createSearchBar({
        handleKeyDown: this._searchMethods.handleKeyDown,
        handleInputBlur: this._searchMethods.handleInputBlur,
        handleInputFocus: this._searchMethods.handleInputFocus,
        handleInputChange: this._searchMethods.handleInputChange
      })
      : null;
    if (searchBar) {
      searchBar.mount(this.element);
      this.children.push(searchBar);
    }

    const resultAppliedStyle = this._searchMethods.focused ? { display: 'block' } : { display: 'none' };

    const userQuery = this.props.createUserQuery
      ? this.props.createUserQuery({
        fetchUserQuery: this._searchMethods.fetchUserQuery,
        userQueryList: this._searchMethods.userQueryList,
        style: resultAppliedStyle
      })
      : null;
    if (userQuery) {
      userQuery.mount(this.element);
      this.children.push(userQuery);
    }

    const postQuery = this.props.createPostQuery
      ? this.props.createPostQuery({
        fetchPostQuery: this._searchMethods.fetchPostQuery,
        postQueryList: this._searchMethods.postQueryList
      })
      : null;
    if (postQuery) {
      postQuery.mount(this.element);
      this.children.push(postQuery);
    }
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

export function SearchContainer(props) {
  const instance = new SearchContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SearchContainer;
