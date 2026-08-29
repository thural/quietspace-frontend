import SearchBar from '@/components/profile/searchbar/SearchBar.js';
import DarkButton from '@/components/shared/buttons/DarkButton.js';
import CheckBox from '@/components/shared/CheckBox.js';
import ErrorComponent from '@/components/shared/errors/ErrorComponent.js';
import InputStyled from '@/components/shared/InputStyled.js';
import LoaderStyled from '@/components/shared/LoaderStyled.js';
import Typography from '@/components/shared/Typography.js';
import UserQueryItem from '@/components/shared/UserQueryItem.js';
import useBatchShareForm from '@/services/hook/chat/useBatchShareForm.js';
import useSearch from '@/services/hook/search/useSearch.js';
import { assertIsNotNullish } from '@/utils/assertions.js';

const connectionStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem',
    gap: '1rem',
    width: '100%',
  },
};

function BatchShareForm({ postId = null, toggleForm = null } = {}) {
  let root = null;
  let searchBarInstance = null;
  let userQueryListInstance = null;
  let inputInstance = null;
  let sendButtonInstance = null;
  let containerClickHandler = null;
  const checkBoxInstances = [];

  try {
    assertIsNotNullish({ postId });
  } catch (error) {
    return {
      mount(container) {
        const errComp = ErrorComponent({ message: error.message });
        return errComp.mount(container);
      },
      destroy() {}
    };
  }

  const searchData = useSearch();
  const formData = useBatchShareForm(postId, toggleForm);

  const {
    userQueryList,
    handleInputChange,
    handleInputFocus,
    handleInputBlur,
    fetchUserQuery,
  } = searchData;

  const {
    isClientConnected,
    handleUserSelect,
    handleMessageChange,
    handleSend,
  } = formData;

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, connectionStyles.container);

      containerClickHandler = (e) => e.stopPropagation();
      root.addEventListener('click', containerClickHandler);

      if (fetchUserQuery?.isPending) {
        const loader = LoaderStyled();
        loader.mount(root);
        container.appendChild(root);
        return root;
      }

      const centerDiv = document.createElement('div');
      centerDiv.style.cssText = 'display:flex;align-items:center;justify-content:center;';
      const heading = Typography({ type: 'h3', textContent: 'share' });
      heading.mount(centerDiv);
      root.appendChild(centerDiv);

      searchBarInstance = SearchBar({
        placeHolder: 'search a user',
        handleInputBlur,
        handleInputChange: handleInputChange,
        handleInputFocus,
      });
      searchBarInstance.mount(root);

      const queryItems = [];
      if (userQueryList && userQueryList.length > 0) {
        userQueryList.forEach((data) => {
          const item = UserQueryItem({ data, hasFollowToggle: false });
          const itemEl = item.mount(document.createElement('div'));

          const checkbox = CheckBox({
            value: data.id,
            handleChange: (e) => handleUserSelect(data.id),
          });
          checkbox.mount(itemEl);
          checkBoxInstances.push(checkbox);
          queryItems.push(itemEl);
        });
      }

      const listContainer = document.createElement('div');
      queryItems.forEach(el => listContainer.appendChild(el));
      root.appendChild(listContainer);

      inputInstance = InputStyled({
        placeholder: 'write a message',
        onChange: handleMessageChange,
      });
      const inputEl = inputInstance.mount(root);
      if (inputEl) {
        inputEl.style.cssText = 'width:100%;margin:1rem 0;';
      }

      sendButtonInstance = DarkButton({
        name: 'send',
        handleClick: handleSend,
      });
      const btnEl = sendButtonInstance.mount(root);
      if (btnEl) btnEl.style.width = '100%';

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && containerClickHandler) root.removeEventListener('click', containerClickHandler);
      searchBarInstance?.destroy();
      userQueryListInstance?.destroy();
      inputInstance?.destroy();
      sendButtonInstance?.destroy();
      checkBoxInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      searchBarInstance = null;
      userQueryListInstance = null;
      inputInstance = null;
      sendButtonInstance = null;
      containerClickHandler = null;
      checkBoxInstances.length = 0;
    }
  };
}

export default BatchShareForm;
