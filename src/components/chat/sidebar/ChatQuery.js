import { BaseView } from '@/core/BaseView';
import { TypographyView } from '@/components/shared/Typography.js';
import { UserCardView } from '@/components/shared/UserCard.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import chatQueryService from '@/services/hook/chat/chatQueryService.js';
import { ChatQueryInputView } from './ChatQueryInput.js';

const chatQueryStyles = {
  searchContainer: {},
  resultContainer: { width: '100%', display: 'none', minHeight: '16rem', position: 'absolute', boxSizing: 'border-box', flexDirection: 'column', zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', backgroundColor: '#fff', gap: '0.5rem', padding: '0.25rem', borderBottom: '1px solid #f5f5f5' },
  recentQueries: { width: '100%', alignItems: 'center', boxSizing: 'border-box', justifyContent: 'space-between', padding: '0 0.5rem' },
};

export class ChatQueryView extends BaseView {
  constructor(props) {
    super(props);
    this._focused = false;
    this._resultListRef = { current: null };
    this._searchInputRef = { current: null };
    this._resultContainer = null;
  }

  template() { return `<div class="chat-query"></div>`; }

  mountChildren() {
    const { queryResult, handleChatCreation, handleInputChange, isSubmitting } = chatQueryService();
    Object.assign(this.element.style, chatQueryStyles.searchContainer);

    const handleInputFocus = () => {
      this._focused = true;
      this._updateResultContainer();
    };

    const handleInputBlur = (event) => {
      if (this._resultListRef.current && this._resultListRef.current.contains(event.relatedTarget)) {
        return;
      }
      this._focused = false;
      this._updateResultContainer();
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        this._focused = false;
        this._updateResultContainer();
      }
    };

    const onInputChange = (value) => {
      handleInputChange(value, handleInputFocus);
    };

    const input = new ChatQueryInputView({
      handleInputFocus,
      handleInputBlur,
      handleKeyDown,
      handleInputChange: onInputChange,
      searchInputRef: this._searchInputRef,
      resultListRef: this._resultListRef,
    });
    this.element.appendChild(input.render());
    this.children.push(input);

    this._resultContainer = document.createElement('div');
    Object.assign(this._resultContainer.style, chatQueryStyles.resultContainer);
    this._resultListRef.current = this._resultContainer;

    this._queryResult = queryResult;
    this._isSubmitting = isSubmitting;
    this._handleChatCreation = handleChatCreation;
    this._updateResultContainer();

    this.element.appendChild(this._resultContainer);
  }

  bindEvents() {
    const focusinHandler = () => {
      this._focused = true;
      this._updateResultContainer();
    };
    const focusoutHandler = (event) => {
      if (this._resultListRef.current && this._resultListRef.current.contains(event.relatedTarget)) {
        return;
      }
      this._focused = false;
      this._updateResultContainer();
    };
    this.element.addEventListener('focusin', focusinHandler);
    this.element.addEventListener('focusout', focusoutHandler);
    this.autoDispose(() => {
      this.element.removeEventListener('focusin', focusinHandler);
      this.element.removeEventListener('focusout', focusoutHandler);
    });
  }

  _updateResultContainer() {
    if (!this._resultContainer) return;

    const appliedStyle = this._focused ? { display: 'flex' } : { display: 'none' };
    Object.assign(this._resultContainer.style, appliedStyle);

    this._resultContainer.innerHTML = '';

    if (this._isSubmitting) {
      const loader = new LoaderStyledView();
      this._resultContainer.appendChild(loader.render());
      this.children.push(loader);
    } else if (this._queryResult.length === 0) {
      const recentEl = document.createElement('div');
      Object.assign(recentEl.style, chatQueryStyles.recentQueries);
      const heading = new TypographyView({ type: 'h4', textContent: 'recent' });
      recentEl.appendChild(heading.render());
      this.children.push(heading);
      const clearLink = document.createElement('a');
      clearLink.textContent = 'clear all';
      clearLink.style.cssText = 'color:#666;font-size:0.875rem;cursor:pointer;text-decoration:none;';
      recentEl.appendChild(clearLink);
      this._resultContainer.appendChild(recentEl);
    } else {
      this._queryResult.forEach((user) => {
        const card = new UserCardView({
          userId: user.id, isDisplayEmail: true, isIgnoreNavigation: true,
          handleItemClick: (e) => this._handleChatCreation(e, user),
        });
        this._resultContainer.appendChild(card.render());
        this.children.push(card);
      });
    }
  }
}

export function ChatQuery(props) {
  const instance = new ChatQueryView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatQuery;
