/**
 * FeedPage - Feed page (renders child routes)
 * @returns {{ mount: Function, destroy: Function }}
 */
import FeedContainer from '@/components/feed/feed-container/FeedContainer.js';

export function FeedPage() {
  let root = null;
  let instance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.id = 'feed-outlet';
      container.appendChild(root);
      instance = FeedContainer();
      instance.mount(root);
      return root;
    },

    destroy() {
      instance?.destroy();
      root?.remove();
      root = null;
      instance = null;
    }
  };
}

export default FeedPage;
