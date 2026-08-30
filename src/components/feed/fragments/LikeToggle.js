import { ReactionType } from "@/api/schemas/reaction";

/**
 * LikeToggle - Like button for posts
 * Uses data-action attribute for event delegation from parent.
 * @param {Object} options
 * @param {Object} [options.userReaction] - User's current reaction
 * @returns {{ mount: Function, destroy: Function }}
 */
export function LikeToggle({ userReaction = null } = {}) {
  let root = null;

  return {
    mount(container) {
      const isLiked = !!userReaction && userReaction.reactionType === ReactionType.LIKE;

      root = document.createElement('div');
      root.className = 'posticon cursor-pointer flex items-center';
      root.dataset.action = 'like';

      if (isLiked) {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>';
      } else {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>';
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default LikeToggle;
