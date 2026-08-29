import { useCommentForm } from "@/services/hook/feed/useCommentForm";
import EmojiInput from "@/components/shared/EmojiInput";

/**
 * CommentForm - Comment input form
 * @param {Object} options
 * @param {string|number} options.postId - Post ID
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentForm({ postId = null } = {}) {
  let root = null;
  let emojiInstance = null;

  return {
    mount(container) {
      root = document.createElement('form');
      root.style.cssText = 'display:flex;flex-direction:column;gap:1rem;width:100%;';

      const data = useCommentForm(postId);
      const { commentInput, handleEmojiInput, handleSubmit } = data;

      emojiInstance = EmojiInput({
        value: commentInput.text,
        onChange: handleEmojiInput,
        onEnter: handleSubmit,
        placeholder: 'type a comment'
      });
      emojiInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      emojiInstance?.destroy();
      root?.remove();
      root = null;
      emojiInstance = null;
    }
  };
}

export default CommentForm;
