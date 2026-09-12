import { BaseView } from '@/core/BaseView';
import { CommentBoxView } from './Comment';

/**
 * CommentListView - List of comments
 */
export class CommentListView extends BaseView {
  constructor({ comments = null, postId = null } = {}) {
    super({ comments, postId });
  }

  template() {
    return `<div class="comment-list"></div>`;
  }

  mountChildren() {
    if (!this.props.comments) return;

    this.props.comments.forEach(comment => {
      if (!comment.parentId) {
        const commentBox = new CommentBoxView({ comment });
        this.element.appendChild(commentBox.render());
        this.children.push(commentBox);
      } else {
        const repliedComment = this.props.comments.find(c => c.id === comment.parentId);
        const commentBox = new CommentBoxView({ comment, repliedComment });
        this.element.appendChild(commentBox.render());
        this.children.push(commentBox);
      }
    });
  }
}

export function CommentList(props) {
  const instance = new CommentListView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentList;
