import BoxStyled from "@/components/shared/BoxStyled.js";
import InfinateScrollContainer from "@/components/shared/InfinateScrollContainer.js";
import LoaderStyled from "@/components/shared/LoaderStyled.js";

/**
 * UserQueryList - Displays a list of user items with infinite scroll
 * @param {Object} options
 * @param {Object} options.userFetch - Query result with pagination state
 * @param {Function} options.renderItem - Function that returns a mounted element for each user
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserQueryList({ userFetch, renderItem } = {}) {
  let root = null;
  let scrollInstance = null;
  let itemInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'width:100%;height:fit-content;display:block;box-sizing:border-box;';

      const { isPending, isError, error, isFetchingNextPage, hasNextPage, fetchNextPage } = userFetch;

      if (isPending) {
        const loader = LoaderStyled();
        loader.mount(root);
        itemInstances.push(loader);
      } else if (isError) {
        const errEl = document.createElement('h1');
        errEl.textContent = error?.message || 'Error loading users';
        root.appendChild(errEl);
      } else {
        const content = userFetch.data?.pages
          ? userFetch.data.pages.flatMap(page => page.content)
          : [];

        content.forEach(data => {
          const itemEl = renderItem(data);
          if (itemEl instanceof HTMLElement) root.appendChild(itemEl);
        });
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      itemInstances.forEach(i => i?.destroy());
      itemInstances = [];
      scrollInstance?.destroy();
      root?.remove();
      root = null;
      scrollInstance = null;
    }
  };
}

export default UserQueryList;
