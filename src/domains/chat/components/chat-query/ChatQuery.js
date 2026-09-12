import { BaseView } from '@/core/BaseView';

const chatQueryStyles = {
  searchContainer: {},
  resultContainer: { width: '100%', display: 'none', minHeight: '16rem', position: 'absolute', boxSizing: 'border-box', flexDirection: 'column', zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', backgroundColor: '#fff', gap: '0.5rem', padding: '0.25rem', borderBottom: '1px solid #f5f5f5' },
  recentQueries: { width: '100%', alignItems: 'center', boxSizing: 'border-box', justifyContent: 'space-between', padding: '0 0.5rem' },
};

export class ChatQueryView extends BaseView {
  constructor({ createTypography = null, createUserCard = null, createLoaderStyled = null, createErrorComponent = null, createChatQueryInput = null, ...rest } = {}) {
    super({ createTypography, createUserCard, createLoaderStyled, createErrorComponent, createChatQueryInput, ...rest });
    this._resultListRef = { current: null };
    this._searchInputRef = { current: null };
    this._resultContainer = null;
    this._isLoading = false;
  }

  template() { return `<div class="chat-query"></div>`; }

  setLoading(isLoading) {
    this._isLoading = isLoading;
    if (isLoading) {
      this.element.textContent = '';
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        loader.mount(this.element);
        this.children.push(loader);
      }
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: `error: ${error.message || error}` });
        err.mount(this.element);
        this.children.push(err);
      }
    }
  }

  setFormData(formData, searchData) {
    Object.assign(this.element.style, chatQueryStyles.searchContainer);

    if (this.props.createChatQueryInput) {
      const input = this.props.createChatQueryInput({
        handleInputFocus: () => this.presenter.onInputFocus(),
        handleInputBlur: (e) => this.presenter.onBlur(e),
        handleKeyDown: (e) => this.presenter.onKeyDown(e),
        handleInputChange: (v) => this.presenter.onInputChange(v),
        searchInputRef: this._searchInputRef,
        resultListRef: this._resultListRef,
      });
      input.mount(this.element);
      this.children.push(input);
    }

    this._resultContainer = document.createElement('div');
    Object.assign(this._resultContainer.style, chatQueryStyles.resultContainer);
    this._resultListRef.current = this._resultContainer;

    this._formData = formData;
    this._searchData = searchData;
    this._updateResultContainer();

    this.element.appendChild(this._resultContainer);
  }

  _updateResultContainer() {
    if (!this._resultContainer) return;

    const isFocused = this.presenter.isFocused();
    const appliedStyle = isFocused ? { display: 'flex' } : { display: 'none' };
    Object.assign(this._resultContainer.style, appliedStyle);

    this._resultContainer.innerHTML = '';

    if (this._isLoading) {
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        loader.mount(this._resultContainer);
        this.children.push(loader);
      }
      return;
    }

    const userQueryList = this._searchData?.userQueryList;
    if (userQueryList && userQueryList.length > 0) {
      userQueryList.forEach((data) => {
        if (this.props.createUserCard) {
          const item = this.props.createUserCard({
            userId: data.id, isDisplayEmail: true, isIgnoreNavigation: true,
            handleItemClick: (e) => this._formData.handleChatCreation(e, data),
          });
          item.mount(this._resultContainer);
          this.children.push(item);
        }
      });
    } else if (!this._searchData?.fetchUserQuery?.isPending) {
      const recentEl = document.createElement('div');
      Object.assign(recentEl.style, chatQueryStyles.recentQueries);
      if (this.props.createTypography) {
        const heading = this.props.createTypography({ type: 'h4', textContent: 'recent' });
        const headingWrapper = document.createElement('div');
        heading.mount(headingWrapper);
        recentEl.appendChild(headingWrapper);
        this.children.push(heading);
      }
      const clearLink = document.createElement('a');
      clearLink.textContent = 'clear all';
      clearLink.style.cssText = 'color:#666;font-size:0.875rem;cursor:pointer;text-decoration:none;';
      recentEl.appendChild(clearLink);
      this._resultContainer.appendChild(recentEl);
    }
  }

  bindEvents() {
    const focusinHandler = () => this.presenter.onFocusIn();
    const focusoutHandler = (event) => this.presenter.onFocusOut(event);
    this.element.addEventListener('focusin', focusinHandler);
    this.element.addEventListener('focusout', focusoutHandler);
    this.autoDispose(() => {
      this.element.removeEventListener('focusin', focusinHandler);
      this.element.removeEventListener('focusout', focusoutHandler);
    });
  }

  updateResultContainer() {
    this._updateResultContainer();
  }
}

export function ChatQuery(props) {
  const instance = new ChatQueryView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatQuery;
