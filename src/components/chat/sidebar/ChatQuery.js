import Typography from '@/components/shared/Typography.js';
import UserCard from '@/components/shared/UserCard.js';
import LoaderStyled from '@/components/shared/LoaderStyled.js';
import useChatQuery from '@/services/hook/chat/useChatQuery.js';
import ChatQueryInput from './ChatQueryInput.js';

const chatQueryStyles = {
  searchContainer: {},
  resultContainer: {
    width: '100%',
    display: 'none',
    minHeight: '16rem',
    position: 'absolute',
    boxSizing: 'border-box',
    flexDirection: 'column',
    zIndex: 1000,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    backgroundColor: '#fff',
    gap: '0.5rem',
    padding: '0.25rem',
    borderBottom: '1px solid #f5f5f5',
  },
  recentQueries: {
    width: '100%',
    alignItems: 'center',
    boxSizing: 'border-box',
    justifyContent: 'space-between',
    padding: '0 0.5rem',
  },
};

function ChatQuery() {
  let root = null;
  let inputInstance = null;
  let resultContainerEl = null;
  let loaderInstance = null;
  let userCardInstances = [];

  const {
    queryResult,
    handleChatCreation,
    appliedStyle,
    inputProps,
    isSubmitting,
  } = useChatQuery();

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, chatQueryStyles.searchContainer);

      if (inputProps.handleInputFocus) {
        root.addEventListener('focusin', inputProps.handleInputFocus);
      }
      if (inputProps.handleInputBlur) {
        root.addEventListener('focusout', inputProps.handleInputBlur);
      }

      inputInstance = ChatQueryInput(inputProps);
      inputInstance.mount(root);

      resultContainerEl = document.createElement('div');
      Object.assign(resultContainerEl.style, chatQueryStyles.resultContainer);
      if (appliedStyle) Object.assign(resultContainerEl.style, appliedStyle);
      if (inputProps.resultListRef) inputProps.resultListRef.current = resultContainerEl;

      if (isSubmitting) {
        loaderInstance = LoaderStyled();
        loaderInstance.mount(resultContainerEl);
      } else if (queryResult.length === 0) {
        const recentEl = document.createElement('div');
        Object.assign(recentEl.style, chatQueryStyles.recentQueries);

        const heading = Typography({ type: 'h4', textContent: 'recent' });
        heading.mount(recentEl);

        const clearLink = document.createElement('a');
        clearLink.textContent = 'clear all';
        clearLink.style.cssText = 'color:#666;font-size:0.875rem;cursor:pointer;text-decoration:none;';
        recentEl.appendChild(clearLink);

        resultContainerEl.appendChild(recentEl);
      } else {
        queryResult.forEach((user) => {
          const userCard = UserCard({
            userId: user.id,
            isDisplayEmail: true,
            isIgnoreNavigation: true,
            handleItemClick: (e) => handleChatCreation(e, user),
          });
          userCard.mount(resultContainerEl);
          userCardInstances.push(userCard);
        });
      }

      root.appendChild(resultContainerEl);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root) {
        if (inputProps.handleInputFocus) root.removeEventListener('focusin', inputProps.handleInputFocus);
        if (inputProps.handleInputBlur) root.removeEventListener('focusout', inputProps.handleInputBlur);
      }
      inputInstance?.destroy();
      loaderInstance?.destroy();
      userCardInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      inputInstance = null;
      resultContainerEl = null;
      loaderInstance = null;
      userCardInstances = [];
    }
  };
}

export default ChatQuery;
