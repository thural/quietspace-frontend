import LoaderStyled from '../../shared/LoaderStyled.js';
import Typography from '../../shared/Typography.js';

/**
 * PostQuery - Displays post search results
 * @param {Object} options
 * @param {Object} options.fetchPostQuery - Query state object
 * @param {Array} options.postQueryList - List of posts
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostQuery({ fetchPostQuery = {}, postQueryList = [] } = {}) {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:1rem;';

      if (fetchPostQuery.isPending) {
        LoaderStyled().mount(root);
      } else if (fetchPostQuery.isError) {
        root.appendChild(Typography({ type: 'h1', textContent: fetchPostQuery.error?.message || 'Error' }).mount(root));
      } else {
        (postQueryList || []).forEach(post => {
          const card = document.createElement('div');
          card.style.cssText = 'padding:1rem;border:1px solid #dcdcdc;border-radius:1rem;';
          card.innerHTML = `<p>${post?.content || ''}</p>`;
          root.appendChild(card);
        });
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default PostQuery;
