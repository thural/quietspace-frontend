import PostHeader from "../fragments/PostHeader";
import { escapeHtml } from "@/core/escapeHtml.js";

/**
 * PostCardBase - Base post card with header and text
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {number} [options.lineClamp] - Line clamp
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostCardBase({ post = null, lineClamp = 5 } = {}) {
  let root = null;
  let headerInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');

      headerInstance = PostHeader({ post });
      headerInstance.mount(root);

      const textEl = document.createElement('p');
      textEl.textContent = post?.text || '';
      textEl.style.cssText = `margin:0.5rem 0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:${lineClamp};-webkit-box-orient:vertical;`;
      root.appendChild(textEl);

      container.appendChild(root);
      return root;
    },

    destroy() {
      headerInstance?.destroy();
      root?.remove();
      root = null;
      headerInstance = null;
    }
  };
}

export default PostCardBase;
