import PostSkeleton from "@/components/shared/PostSkeleton";
import VirtualList from "@/components/shared/VirtualList";
import RepostCard from "../repost/RepostCard";
import PostCard from "./PostCard";

const POST_ITEM_HEIGHT = 200;

/**
 * PostListBox - List of posts or loading skeletons
 * Uses VirtualList for efficient rendering of large lists.
 * @param {Object} options
 * @param {Array} options.posts - Posts array
 * @param {boolean} options.isLoading - Is loading
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostListBox({ posts = [], isLoading = false } = {}) {
  let root = null;
  let childInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'feed__list';

      if (isLoading || !posts || posts.length === 0) {
        const placeholderHeight = 75;
        const numPlaceholders = Math.ceil(window.innerHeight / placeholderHeight);

        for (let i = 0; i < numPlaceholders; i++) {
          const skeleton = PostSkeleton();
          const wrapper = document.createElement('div');
          skeleton.mount(wrapper);
          root.appendChild(wrapper);
        }
      } else {
        childInstance = VirtualList({
          items: posts,
          itemHeight: POST_ITEM_HEIGHT,
          bufferSize: 5,
          renderItem: (post) => {
            if (!post.repost) {
              return PostCard({ post });
            }
            return RepostCard({ post });
          },
        });
        childInstance.mount(root);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      childInstance?.destroy();
      root?.remove();
      root = null;
      childInstance = null;
    }
  };
}

export default PostListBox;
