import Conditional from "@/components/shared/Conditional";
import PhotoDisplay from "@/components/shared/PhotoDisplay";
import { escapeHtml } from "@/core/escapeHtml.js";
import PollBox from "../poll/Poll";

/**
 * PostContent - Post content with text, photo, and poll
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {Function} [options.handleContentClick] - Content click handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostContent({ post = null, handleContentClick = null } = {}) {
  let root = null;
  let photoInstance = null;
  let pollInstance = null;
  let onClick = null;

  return {
    mount(container) {
      root = document.createElement('div');

      if (handleContentClick) {
        onClick = (e) => handleContentClick(e);
        root.addEventListener('click', onClick);
      }

      const textEl = document.createElement('p');
      textEl.textContent = post?.text || '';
      textEl.style.cssText = 'margin:1rem 0;white-space:pre-wrap;';
      root.appendChild(textEl);

      if (post?.photo) {
        const photoWrapper = document.createElement('div');
        photoInstance = PhotoDisplay({ photoResponse: post.photo });
        photoInstance.mount(photoWrapper);
        root.appendChild(photoWrapper);
      }

      if (post?.poll) {
        const pollWrapper = document.createElement('div');
        pollInstance = PollBox({ postId: post.id, pollData: post.poll });
        pollInstance.mount(pollWrapper);
        root.appendChild(pollWrapper);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && onClick) root.removeEventListener('click', onClick);
      photoInstance?.destroy();
      pollInstance?.destroy();
      root?.remove();
      root = null;
      photoInstance = null;
      pollInstance = null;
      onClick = null;
    }
  };
}

export default PostContent;
