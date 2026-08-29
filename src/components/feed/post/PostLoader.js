import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import PostSkeleton from "@/components/shared/PostSkeleton";
import { getPostByIdFn as useGetPostById } from "@/services/data/usePostData";
import PostCard from "./PostCard";

/**
 * PostLoader - Loads and displays a post
 * @param {Object} options
 * @param {string|number} options.postId - Post ID
 * @param {boolean} [options.isMenuHidden] - Hide menu
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostLoader({ postId, isMenuHidden = false, children = [] } = {}) {
  let root = null;
  let childInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');

      const { data: post, isLoading, isError, error } = useGetPostById(postId);

      if (post === undefined || isLoading) {
        const skeleton = PostSkeleton();
        skeleton.mount(root);
        childInstance = skeleton;
      } else if (isError) {
        const errorComp = ErrorComponent({ message: error?.message || 'Failed to load post' });
        errorComp.mount(root);
        childInstance = errorComp;
      } else {
        const postCard = PostCard({ post, isMenuHidden, children });
        postCard.mount(root);
        childInstance = postCard;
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

export default PostLoader;
