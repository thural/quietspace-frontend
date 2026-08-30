import { ReactionType } from "@/api/schemas/reaction";

/**
 * DislikeToggle - Dislike button for posts
 * Uses data-action attribute for event delegation from parent.
 * @param {Object} options
 * @param {Object} [options.userReaction] - User's current reaction
 * @returns {{ mount: Function, destroy: Function }}
 */
export function DislikeToggle({ userReaction = null } = {}) {
  let root = null;

  return {
    mount(container) {
      const isDisliked = !!userReaction && userReaction.reactionType === ReactionType.DISLIKE;

      root = document.createElement('div');
      root.className = 'posticon cursor-pointer flex items-center';
      root.dataset.action = 'dislike';

      if (isDisliked) {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20l8-8h-5V4H9v8H4z"/></svg>';
      } else {
        root.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20l8-8h-5V4H9v8H4z"/></svg>';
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

export default DislikeToggle;
