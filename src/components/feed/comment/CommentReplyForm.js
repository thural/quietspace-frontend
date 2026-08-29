import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import { useReplyForm } from "@/services/hook/feed/useReplyForm";
import EmojiInput from "@/components/shared/EmojiInput";

/**
 * CommentReplyForm - Reply form for comments
 * @param {Object} options
 * @param {string|number} options.postId - Post ID
 * @param {string|number} options.parentId - Parent comment ID
 * @param {Function} [options.toggleView] - Toggle view handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentReplyForm({ postId = null, parentId = null, toggleView = null } = {}) {
  let root = null;
  let avatarInstance = null;
  let emojiInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.5rem;';

      const data = useReplyForm(postId, parentId, toggleView);
      const { user, commentInput, handleEmojiInput, handleSubmit } = data;

      avatarInstance = UserAvatarPhoto({ userId: user.id });
      avatarInstance.mount(root);

      const formWrapper = document.createElement('div');
      formWrapper.style.cssText = 'width:100%;';

      emojiInstance = EmojiInput({
        value: commentInput.text,
        onChange: handleEmojiInput,
        onEnter: handleSubmit,
        placeholder: 'type a comment'
      });
      emojiInstance.mount(formWrapper);

      root.appendChild(formWrapper);
      container.appendChild(root);
      return root;
    },

    destroy() {
      avatarInstance?.destroy();
      emojiInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
      emojiInstance = null;
    }
  };
}

export default CommentReplyForm;
