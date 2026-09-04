import SearchContainer from '../../components/search/search-container/SearchContainer.js';

/**
 * SearchPage - Search page
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SearchPage() {
  let instance = null;

  return {
    mount(container) {
      instance = SearchContainer();
      return instance.mount(container);
    },

    destroy() {
      instance?.destroy();
      instance = null;
    }
  };
}

export default SearchPage;
