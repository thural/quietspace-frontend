import { parseCount } from "@/utils/stringUtils";

/**
 * PostStats - Displays post statistics
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {number} options.commentCount - Comment count
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostStats({ post = null, commentCount = 0 } = {}) {
  let root = null;

  return {
    mount(container) {
      const { likeCount, dislikeCount } = post || {};

      root = document.createElement('div');
      root.className = 'postStats';
      root.style.cssText = 'display:flex;opacity:0.75;margin-left:auto;gap:0.5rem;font-size:0.85rem;';

      if (likeCount > 0) {
        const likesEl = document.createElement('span');
        likesEl.textContent = `${parseCount(likeCount)} likes`;
        root.appendChild(likesEl);
      }

      if (dislikeCount > 0) {
        const dislikesEl = document.createElement('span');
        dislikesEl.textContent = `${parseCount(dislikeCount)} dislikes`;
        root.appendChild(dislikesEl);
      }

      if (commentCount > 0) {
        const commentsEl = document.createElement('span');
        commentsEl.textContent = `${parseCount(commentCount)} comments`;
        root.appendChild(commentsEl);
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

export default PostStats;
