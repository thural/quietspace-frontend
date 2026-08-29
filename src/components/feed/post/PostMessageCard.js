import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import PostMessageSkeleton from "@/components/shared/PostMessageSkeleton";
import { getPostByIdFn as useGetPostById } from "@/services/data/usePostData";
import PostCardBase from "./PostCardBase";

/**
 * PostMessageCard - Compact post message card
 * @param {Object} options
 * @param {string|number} options.postId - Post ID
 * @param {number} [options.lineClamp] - Line clamp
 * @param {Object} [options.style] - Additional styles
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostMessageCard({ postId, lineClamp = 7, style = {} } = {}) {
  let root = null;
  let childInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');

      const componentStyle = {
        maxWidth: '200px',
        position: 'relative',
        border: '#a1a1a1 solid 1px',
        margin: '.3rem 0',
        display: 'flex',
        padding: '0.8rem',
        cursor: 'pointer',
        flexFlow: 'column nowrap',
        borderRadius: '1rem',
        justifyItems: 'center',
        backgroundColor: '#333333',
        boxShadow: '0px 0px 16px -16px',
        ...style
      };

      const mergedStyle = { ...componentStyle, ...style, backgroundColor: '#333333' };

      const { data: post, isLoading, isError, error } = useGetPostById(postId);

      if (isLoading) {
        childInstance = PostMessageSkeleton({ style: mergedStyle });
        childInstance.mount(root);
      } else if (isError || post === undefined) {
        childInstance = ErrorComponent({ message: error?.message || 'Failed to load post' });
        childInstance.mount(root);
      } else {
        Object.assign(root.style, mergedStyle);
        childInstance = PostCardBase({ post, lineClamp });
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

export default PostMessageCard;
