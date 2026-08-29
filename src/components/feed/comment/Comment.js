import Overlay from "@/components/shared/Overlay";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import EmojiText from "@/components/shared/EmojiText";
import { useComment } from "@/services/hook/feed/useComment";
import CreateCommentForm from "../form/CreateCommentForm";
import CommentControls from "./CommentControls";

/**
 * CommentBox - Comment display component
 * @param {Object} options
 * @param {Object} options.comment - Comment data
 * @param {Object} [options.repliedComment] - Replied comment
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentBox({ comment = null, repliedComment = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'padding:0.5rem;margin:0.5rem 0;';

      const {
        user,
        commentFormView,
        handleDeleteComment,
        handleLikeToggle,
        toggleCommentForm,
        isLiked,
      } = useComment(comment);

      const mainEl = document.createElement('div');
      mainEl.style.cssText = 'display:flex;gap:0.5rem;';

      const avatar = UserAvatarPhoto({ userId: comment.userId, size: '2rem' });
      avatar.mount(mainEl);
      childInstances.push(avatar);

      const commentEl = document.createElement('div');
      commentEl.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

      const textEl = document.createElement('div');
      textEl.style.cssText = 'display:inline-block;margin:0;padding:0 10px;width:fit-content;position:relative;box-sizing:border-box;background:#f5f5f5;border-radius:0rem 1rem 1rem 1rem;';

      const emojiText = EmojiText({ text: comment.text });
      emojiText.mount(textEl);
      childInstances.push(emojiText);

      commentEl.appendChild(textEl);

      const controls = CommentControls({
        isOwner: comment.userId === user.id,
        isLiked,
        handleLike: handleLikeToggle,
        handleReply: toggleCommentForm,
        hanldeDelete: handleDeleteComment
      });
      controls.mount(commentEl);
      childInstances.push(controls);

      mainEl.appendChild(commentEl);
      root.appendChild(mainEl);

      if (commentFormView) {
        const commentForm = CreateCommentForm({ postItem: comment });
        commentForm.mount(root);
        childInstances.push(commentForm);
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

export default CommentBox;
