import LoaderStyled from './LoaderStyled.js';

/**
 * InfinateScrollContainer - Infinite scroll container
 * @param {Object} options
 * @param {boolean} options.hasNextPage - Has next page
 * @param {boolean} options.isFetchingNextPage - Currently fetching
 * @param {Function} options.fetchNextPage - Fetch next page handler
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function InfinateScrollContainer({ hasNextPage = false, isFetchingNextPage = false, fetchNextPage = null, children = [] } = {}) {
  let root = null;
  let loaderInstance = null;
  let observer = null;
  let sentinel = null;

  return {
    mount(container) {
      root = document.createElement('div');
      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });

      sentinel = document.createElement('div');
      sentinel.style.height = '1px';
      root.appendChild(sentinel);

      observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage && fetchNextPage) {
          fetchNextPage();
        }
      });
      observer.observe(sentinel);

      if (isFetchingNextPage) {
        loaderInstance = LoaderStyled();
        loaderInstance.mount(root);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      observer?.disconnect();
      loaderInstance?.destroy();
      root?.remove();
      root = null;
      observer = null;
      sentinel = null;
      loaderInstance = null;
    }
  };
}

export default InfinateScrollContainer;
