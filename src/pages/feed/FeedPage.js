/**
 * FeedPage - Feed page (renders child routes)
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FeedPage() {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.id = 'feed-outlet';
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default FeedPage;
