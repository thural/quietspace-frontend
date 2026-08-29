import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import { useCreateCommentForm } from "@/services/hook/feed/useCreateCommentForm";
import FormControls from "../fragments/FormControls";
import ReplyInput from "../fragments/ReplyInput";
import TruncatedContent from "../fragments/TruncatedContent";

/**
 * CreateCommentForm - Create comment form
 * @param {Object} options
 * @param {Object} options.postItem - Post or comment item
 * @param {boolean} [options.isSecondaryMode] - Secondary mode for replies
 * @param {Function} [options.handleClose] - Close handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CreateCommentForm({ postItem = null, isSecondaryMode = false, handleClose = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      const useComment = useCreateCommentForm(postItem, handleClose);
      const { addComment, commentData, authorId, handleSubmit } = useComment;

      if (isSecondaryMode) {
        const replyInput = ReplyInput({
          inputValue: commentData.text,
          handleChange: useComment.handleChange,
          handleSubmit,
          userId: useComment.userId
        });
        replyInput.mount(root);
        childInstances.push(replyInput);
      } else {
        const modal = document.createElement('div');
        modal.style.cssText = 'position:relative;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

        const onClick = (e) => e.stopPropagation();
        modal.addEventListener('click', onClick);

        const avatarInstance = UserAvatarPhoto({ userId: authorId });
        const avatarEl = document.createElement('div');
        avatarInstance.mount(avatarEl);

        const truncated = TruncatedContent({ text: postItem.text, Avatar: avatarEl });
        truncated.mount(modal);
        childInstances.push(truncated);

        const replyInput = ReplyInput({
          inputValue: commentData.text,
          handleChange: useComment.handleChange,
          handleSubmit,
          userId: useComment.userId
        });
        replyInput.mount(modal);
        childInstances.push(replyInput);

        const controls = FormControls({ isLoading: addComment?.isPending, isDisabled: !commentData.text, handleSubmit });
        controls.mount(modal);
        childInstances.push(controls);

        root.appendChild(modal);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      childInstances.length = 0;
    }
  };
}

export default CreateCommentForm;
