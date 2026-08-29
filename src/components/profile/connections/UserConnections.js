import LoaderStyled from "@/components/shared/LoaderStyled.js";
import UserQueryItem from "@/components/shared/UserQueryItem.js";
import SearchBar from "../searchbar/SearchBar.js";

/**
 * UserConnections - Displays a searchable list of user connections
 * @param {Object} options
 * @param {Object} options.userFetch - Query result with user data
 * @param {string} options.title - Section title
 * @param {Function} [options.toggleView] - View toggle handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserConnections({ userFetch, title = '', toggleView = null } = {}) {
  let root = null;
  let searchInstance = null;
  let listInstance = null;
  let queryResult = [];

  return {
    mount(container) {
      if (userFetch.isLoading) {
        root = document.createElement('div');
        const loader = LoaderStyled();
        loader.mount(root);
        container.appendChild(root);
        return root;
      }

      const content = userFetch.data?.pages
        ? userFetch.data.pages.flatMap(page => page.content)
        : [];
      queryResult = [...content];

      root = document.createElement('div');
      root.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1000;background:#fff;border:1px solid #ddd;border-radius:0.5rem;padding:1rem;width:80%;max-width:400px;max-height:50vh;display:flex;flex-direction:column;gap:0.5rem;';

      const titleEl = document.createElement('h3');
      titleEl.style.cssText = 'text-align:center;margin:0 0 0.5rem;font-size:1.25rem;';
      titleEl.textContent = title;
      root.appendChild(titleEl);

      let currentQueryResult = [...queryResult];

      const renderList = (items) => {
        const listContainer = root.querySelector('.list-container');
        if (listContainer) listContainer.innerHTML = '';

        items.forEach(data => {
          const itemEl = UserQueryItem({ data, handleItemClick: toggleView });
          const wrapper = document.createElement('div');
          itemEl.mount(wrapper);
          listContainer.appendChild(wrapper);
        });
      };

      const listContainer = document.createElement('div');
      listContainer.className = 'list-container';
      listContainer.style.cssText = 'overflow-y:auto;flex:1;';
      root.appendChild(listContainer);

      renderList(currentQueryResult);

      const filterByQuery = (value) => {
        return content.filter(f =>
          f.username.includes(value) || f.email.includes(value)
        );
      };

      searchInstance = SearchBar({
        handleInputChange: (event) => {
          event.preventDefault();
          const value = event.target.value;
          if (value.length) {
            currentQueryResult = filterByQuery(value);
          } else {
            currentQueryResult = [...queryResult];
          }
          renderList(currentQueryResult);
        },
        handleInputFocus: (event) => event.preventDefault(),
        handleInputBlur: (event) => event.preventDefault()
      });
      searchInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      searchInstance?.destroy();
      root?.remove();
      root = null;
      searchInstance = null;
      listInstance = null;
    }
  };
}

export default UserConnections;
