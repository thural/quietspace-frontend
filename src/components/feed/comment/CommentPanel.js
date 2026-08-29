import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import LoaderStyled from "@/components/shared/LoaderStyled";
import { getComments as useGetComments } from "@/services/data/useCommentData";
import CommentBox from "./Comment";
import CommentReply from "./CommentReply";

/**
 * CommentPanel - Panel displaying comments for a post
 * @param {Object} options
 * @param {string|number} [options.postId] - Post ID
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentPanel({ postId = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

      if (postId === undefined) {
        container.appendChild(root);
        return root;
      }

      const comments = useGetComments(postId);

      if (comments.isLoading) {
        const loader = LoaderStyled();
        loader.mount(root);
        childInstances.push(loader);
      } else if (comments.isError) {
        const errorComp = ErrorComponent({ message: 'could not load comments' });
        errorComp.mount(root);
        childInstances.push(errorComp);
      } else if (comments.data?.page.totalElements === 0) {
        // No comments to display
      } else {
        comments.data?.content.forEach(comment => {
          if (!comment.parentId) {
            const commentBox = CommentBox({ comment });
            commentBox.mount(root);
            childInstances.push(commentBox);
          } else {
            const repliedComment = comments.data.content.find(c => c.id === comment.parentId);
            const commentReply = CommentReply({ comment, repliedComment });
            commentReply.mount(root);
            childInstances.push(commentReply);
          }
        });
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

export default CommentPanel;
