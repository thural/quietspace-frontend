import LikeToggle from "./LikeToggle";
import DislikeToggle from "./DislikeToggle";
import CommentToggle from "./CommentToggle";
import ShareMenu from "./ShareMenu";
import PostStats from "./PostStats";

/**
 * PostInteractions - Post interaction controls
 * Uses a single delegated event listener on the root element.
 * Child toggles use data-action attributes instead of individual listeners.
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {number} options.commentCount - Comment count
 * @param {boolean} options.hasCommented - Has commented
 * @param {Function} [options.handleLike] - Like handler
 * @param {Function} [options.handleDislike] - Dislike handler
 * @param {Function} [options.toggleShareForm] - Share form toggle
 * @param {Function} [options.toggleCommentForm] - Comment form toggle
 * @param {Function} [options.toggleRepostForm] - Repost form toggle
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostInteractions({ post = null, commentCount = 0, hasCommented = false, handleLike = null, handleDislike = null, toggleShareForm = null, toggleCommentForm = null, toggleRepostForm = null } = {}) {
  let root = null;
  let likeInstance = null;
  let dislikeInstance = null;
  let commentInstance = null;
  let shareInstance = null;
  let statsInstance = null;
  let delegatedHandler = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'flex items-center gap-2';

      likeInstance = LikeToggle({ userReaction: post?.userReaction });
      likeInstance.mount(root);

      dislikeInstance = DislikeToggle({ userReaction: post?.userReaction });
      dislikeInstance.mount(root);

      commentInstance = CommentToggle({ hasCommented });
      commentInstance.mount(root);

      shareInstance = ShareMenu({ handleShareClick: toggleShareForm, handleRepostClick: toggleRepostForm });
      shareInstance.mount(root);

      statsInstance = PostStats({ post, commentCount });
      statsInstance.mount(root);

      delegatedHandler = (e) => {
        const target = e.target.closest('[data-action]');
        if (!target) return;
        const action = target.dataset.action;
        if (action === 'like') handleLike?.(e);
        else if (action === 'dislike') handleDislike?.(e);
        else if (action === 'comment') toggleCommentForm?.(e);
      };
      root.addEventListener('click', delegatedHandler);

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && delegatedHandler) root.removeEventListener('click', delegatedHandler);
      likeInstance?.destroy();
      dislikeInstance?.destroy();
      commentInstance?.destroy();
      shareInstance?.destroy();
      statsInstance?.destroy();
      root?.remove();
      root = null;
      delegatedHandler = null;
    }
  };
}

export default PostInteractions;
