import { BaseView } from '@/core/BaseView';
import { TypographyView } from '@/components/shared/Typography.js';
import { UserCardView } from '@/components/shared/UserCard.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import useChatQuery from '@/services/hook/chat/useChatQuery.js';
import { ChatQueryInputView } from './ChatQueryInput.js';

const chatQueryStyles = {
  searchContainer: {},
  resultContainer: { width: '100%', display: 'none', minHeight: '16rem', position: 'absolute', boxSizing: 'border-box', flexDirection: 'column', zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', backgroundColor: '#fff', gap: '0.5rem', padding: '0.25rem', borderBottom: '1px solid #f5f5f5' },
  recentQueries: { width: '100%', alignItems: 'center', boxSizing: 'border-box', justifyContent: 'space-between', padding: '0 0.5rem' },
};

export class ChatQueryView extends BaseView {
  template() { return `<div class="chat-query"></div>`; }

  mountChildren() {
    const { queryResult, handleChatCreation, appliedStyle, inputProps, isSubmitting } = useChatQuery();
    Object.assign(this.element.style, chatQueryStyles.searchContainer);

    if (inputProps.handleInputFocus) this.element.addEventListener('focusin', inputProps.handleInputFocus);
    if (inputProps.handleInputBlur) this.element.addEventListener('focusout', inputProps.handleInputBlur);

    const input = new ChatQueryInputView(inputProps);
    this.element.appendChild(input.render());
    this.children.push(input);

    const resultContainer = document.createElement('div');
    Object.assign(resultContainer.style, chatQueryStyles.resultContainer);
    if (appliedStyle) Object.assign(resultContainer.style, appliedStyle);
    if (inputProps.resultListRef) inputProps.resultListRef.current = resultContainer;

    if (isSubmitting) {
      const loader = new LoaderStyledView();
      resultContainer.appendChild(loader.render());
      this.children.push(loader);
    } else if (queryResult.length === 0) {
      const recentEl = document.createElement('div');
      Object.assign(recentEl.style, chatQueryStyles.recentQueries);
      const heading = new TypographyView({ type: 'h4', textContent: 'recent' });
      recentEl.appendChild(heading.render());
      this.children.push(heading);
      const clearLink = document.createElement('a');
      clearLink.textContent = 'clear all';
      clearLink.style.cssText = 'color:#666;font-size:0.875rem;cursor:pointer;text-decoration:none;';
      recentEl.appendChild(clearLink);
      resultContainer.appendChild(recentEl);
    } else {
      queryResult.forEach((user) => {
        const card = new UserCardView({
          userId: user.id, isDisplayEmail: true, isIgnoreNavigation: true,
          handleItemClick: (e) => handleChatCreation(e, user),
        });
        resultContainer.appendChild(card.render());
        this.children.push(card);
      });
    }

    this.element.appendChild(resultContainer);
  }
}

export function ChatQuery(props) {
  const instance = new ChatQueryView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatQuery;
