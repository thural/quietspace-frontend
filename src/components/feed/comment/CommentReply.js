import BoxStyled from "@/components/shared/BoxStyled";
import EmojiText from "@/components/shared/EmojiText";
import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import { useComment } from "@/services/hook/feed/useComment";
import CreateCommentForm from "../form/CreateCommentForm";
import CommentControls from "./CommentControls";

/**
 * CommentReply - Reply to a comment
 * @param {Object} options
 * @param {Object} options.comment - Reply comment data
 * @param {Object} [options.repliedComment] - Parent comment
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentReply({ comment = null, repliedComment = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;gap:0.5rem;margin-left:auto;';

      try {
        const data = useComment(comment);

        const {
          user,
          isOwner,
          appliedStyle,
          handleDeleteComment,
          handleLikeToggle,
          toggleCommentForm,
          commentFormView,
          isLiked,
        } = data;

        const commentBody = document.createElement('div');
        commentBody.style.cssText = 'display:flex;flex-direction:column;width:fit-content;position:relative;';
        Object.assign(commentBody.style, appliedStyle);

        const commentInner = document.createElement('div');
        commentInner.style.cssText = 'background:#f5f5f5;box-sizing:border-box;border-radius:1rem 0 1rem 0;padding:10px;';

        if (repliedComment) {
          const replyCard = document.createElement('div');
          replyCard.style.cssText = 'display:flex;align-items:center;gap:0.25rem;margin-bottom:0.5rem;';

          const indicator = document.createElement('div');
          indicator.style.cssText = 'width:0.35rem;height:2rem;border-radius:1rem 0 0 1rem;background:#666;';
          replyCard.appendChild(indicator);

          const replyText = document.createElement('span');
          replyText.textContent = repliedComment.text;
          replyText.style.cssText = 'width:100%;font-size:0.9rem;height:2rem;border-radius:0 0.25rem 0.25rem 0;background:#fff;padding:0 0.5rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
          replyCard.appendChild(replyText);

          commentInner.appendChild(replyCard);
        }

        const emojiText = EmojiText({ text: comment.text });
        emojiText.mount(commentInner);
        childInstances.push(emojiText);

        commentBody.appendChild(commentInner);

        const controls = CommentControls({
          isOwner,
          isLiked,
          handleLike: handleLikeToggle,
          handleReply: toggleCommentForm,
          hanldeDelete: handleDeleteComment
        });
        controls.mount(commentBody);
        childInstances.push(controls);

        root.appendChild(commentBody);

        const avatar = UserAvatarPhoto({ userId: user.id });
        avatar.mount(root);
        childInstances.push(avatar);

        if (commentFormView) {
          const commentForm = CreateCommentForm({ postItem: comment });
          commentForm.mount(root);
          childInstances.push(commentForm);
        }
      } catch (error) {
        const errorComp = ErrorComponent({ message: error.message });
        errorComp.mount(root);
        childInstances.push(errorComp);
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

export default CommentReply;
