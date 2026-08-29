import UserQueryItem from '../../shared/UserQueryItem.js';
import LoaderStyled from '../../shared/LoaderStyled.js';

/**
 * UserQuery - Displays user search results
 * @param {Object} options
 * @param {Object} options.fetchUserQuery - Query state object
 * @param {Array} options.userQueryList - List of users
 * @param {Object} [options.style] - Inline styles
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserQuery({ fetchUserQuery = {}, userQueryList = [], style = {} } = {}) {
  let root = null;
  let itemInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      Object.assign(root.style, { display: 'flex', flexDirection: 'column', gap: '0.5rem', ...style });

      if (fetchUserQuery.isPending) {
        const loader = LoaderStyled();
        loader.mount(root);
      } else if (fetchUserQuery.isError) {
        root.textContent = fetchUserQuery.error?.message || 'Error loading users';
      } else {
        userQueryList.forEach(user => {
          const item = UserQueryItem({ data: user });
          item.mount(root);
          itemInstances.push(item);
        });
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      itemInstances.forEach(i => i.destroy());
      itemInstances = [];
      root?.remove();
      root = null;
    }
  };
}

export default UserQuery;
