import PostSkeleton from "@/components/shared/PostSkeleton";
import RepostCard from "../repost/RepostCard";
import PostCard from "./PostCard";

/**
 * PostListBox - List of posts or loading skeletons
 * @param {Object} options
 * @param {Array} options.posts - Posts array
 * @param {boolean} options.isLoading - Is loading
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostListBox({ posts = [], isLoading = false } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      if (isLoading || !posts || posts.length === 0) {
        const placeholderHeight = 75;
        const numPlaceholders = Math.ceil(window.innerHeight / placeholderHeight);

        for (let i = 0; i < numPlaceholders; i++) {
          const skeleton = PostSkeleton();
          skeleton.mount(root);
          childInstances.push(skeleton);
        }
      } else {
        posts.forEach(post => {
          const wrapper = document.createElement('div');
          let instance;

          if (!post.repost) {
            instance = PostCard({ post });
          } else {
            instance = RepostCard({ post });
          }

          instance.mount(wrapper);
          root.appendChild(wrapper);
          childInstances.push(instance);
        });
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      childInstances.length = 0;
    }
  };
}

export default PostListBox;
