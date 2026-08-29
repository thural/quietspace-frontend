import { ReactionType } from "@/api/schemas/reaction";

/**
 * DislikeToggle - Dislike button for posts
 * @param {Object} options
 * @param {Object} [options.userReaction] - User's current reaction
 * @param {Function} [options.handleDislike] - Dislike handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function DislikeToggle({ userReaction = null, handleDislike = null } = {}) {
  let root = null;
  let onClick = null;

  return {
    mount(container) {
      const isDisliked = !!userReaction && userReaction.reactionType === ReactionType.DISLIKE;

      root = document.createElement('div');
      root.className = 'posticon';
      root.style.cssText = 'cursor:pointer;display:inline-flex;align-items:center;';

      if (isDisliked) {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20l8-8h-5V4H9v8H4z"/></svg>';
      } else {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20l8-8h-5V4H9v8H4z"/></svg>';
      }

      if (handleDislike) {
        onClick = (e) => handleDislike(e);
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

export default DislikeToggle;
