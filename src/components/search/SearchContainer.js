import SearchBar from './base/SearchBar.js';
import UserQuery from './query/UserQuery.js';
import PostQuery from './query/PostQuery.js';
import DefaultContainer from '../shared/DefaultContainer.js';
import { useSearch } from '@/services/hook/search/useSearch.js';

/**
 * SearchContainer - Main search page container
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SearchContainer() {
  let root = null;
  let containerInstance = null;
  let searchBarInstance = null;
  let userQueryInstance = null;
  let postQueryInstance = null;

  try {
    const searchMethods = useSearch();

    return {
      mount(container) {
        root = document.createElement('div');
        root.style.cssText = 'max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;';

        const searchAppliedStyle = searchMethods.focused ? { boxShadow: '0 4px 8px -4px rgba(72,72,72,0.3)' } : {};
        const resultAppliedStyle = searchMethods.focused ? { display: 'block' } : { display: 'none' };

        searchBarInstance = SearchBar({
          handleKeyDown: searchMethods.handleKeyDown,
          handleInputBlur: searchMethods.handleInputBlur,
          handleInputFocus: searchMethods.handleInputFocus,
          handleInputChange: searchMethods.handleInputChange
        });
        searchBarInstance.mount(root);

        userQueryInstance = UserQuery({
          fetchUserQuery: searchMethods.fetchUserQuery,
          userQueryList: searchMethods.userQueryList,
          style: resultAppliedStyle
        });
        userQueryInstance.mount(root);

        postQueryInstance = PostQuery({
          fetchPostQuery: searchMethods.fetchPostQuery,
          postQueryList: searchMethods.postQueryList
        });
        postQueryInstance.mount(root);

        container.appendChild(root);
        return root;
      },

      destroy() {
        searchBarInstance?.destroy();
        userQueryInstance?.destroy();
        postQueryInstance?.destroy();
        root?.remove();
        root = null;
      }
    };
  } catch (error) {
    console.error(error);
    return {
      mount(container) {
        root = document.createElement('div');
        root.textContent = `Error loading search: ${error.message}`;
        container.appendChild(root);
        return root;
      },
      destroy() { root?.remove(); root = null; }
    };
  }
}

export default SearchContainer;
