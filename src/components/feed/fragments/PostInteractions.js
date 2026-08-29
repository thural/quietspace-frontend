import LikeToggle from "./LikeToggle";
import DislikeToggle from "./DislikeToggle";
import CommentToggle from "./CommentToggle";
import ShareMenu from "./ShareMenu";
import PostStats from "./PostStats";

/**
 * PostInteractions - Post interaction controls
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

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.5rem;';

      likeInstance = LikeToggle({ userReaction: post?.userReaction, handleLike });
      likeInstance.mount(root);

      dislikeInstance = DislikeToggle({ userReaction: post?.userReaction, handleDislike });
      dislikeInstance.mount(root);

      commentInstance = CommentToggle({ hasCommented, toggleForm: toggleCommentForm });
      commentInstance.mount(root);

      shareInstance = ShareMenu({ handleShareClick: toggleShareForm, handleRepostClick: toggleRepostForm });
      shareInstance.mount(root);

      statsInstance = PostStats({ post, commentCount });
      statsInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      likeInstance?.destroy();
      dislikeInstance?.destroy();
      commentInstance?.destroy();
      shareInstance?.destroy();
      statsInstance?.destroy();
      root?.remove();
      root = null;
    }
  };
}

export default PostInteractions;
