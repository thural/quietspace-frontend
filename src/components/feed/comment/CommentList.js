import CommentBox from "./Comment";

/**
 * CommentList - List of comments
 * @param {Object} options
 * @param {Array} [options.comments] - Comments array
 * @param {string|number} options.postId - Post ID
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentList({ comments = null, postId = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      if (!comments) {
        container.appendChild(root);
        return root;
      }

      comments.forEach(comment => {
        if (!comment.parentId) {
          const commentBox = CommentBox({ comment });
          commentBox.mount(root);
          childInstances.push(commentBox);
        } else {
          const repliedComment = comments.find(c => c.id === comment.parentId);
          const commentBox = CommentBox({ comment, repliedComment });
          commentBox.mount(root);
          childInstances.push(commentBox);
        }
      });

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

export default CommentList;
