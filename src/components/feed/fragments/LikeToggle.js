import { ReactionType } from "@/api/schemas/reaction";

/**
 * LikeToggle - Like button for posts
 * @param {Object} options
 * @param {Object} [options.userReaction] - User's current reaction
 * @param {Function} [options.handleLike] - Like handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function LikeToggle({ userReaction = null, handleLike = null } = {}) {
  let root = null;
  let onClick = null;

  return {
    mount(container) {
      const isLiked = !!userReaction && userReaction.reactionType === ReactionType.LIKE;

      root = document.createElement('div');
      root.className = 'posticon';
      root.style.cssText = 'cursor:pointer;display:inline-flex;align-items:center;';

      if (isLiked) {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>';
      } else {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>';
      }

      if (handleLike) {
        onClick = (e) => handleLike(e);
        root.addEventListener('click', onClick);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && onClick) root.removeEventListener('click', onClick);
      root?.remove();
      root = null;
      onClick = null;
    }
  };
}

export default LikeToggle;
