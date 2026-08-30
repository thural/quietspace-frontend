import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { LoaderStyledView } from '@/components/shared/LoaderStyled';
import { getComments as useGetComments } from '@/services/data/useCommentData';
import { CommentBoxView } from './Comment';
import { CommentReplyView } from './CommentReply';

/**
 * CommentPanelView - Panel displaying comments for a post
 */
export class CommentPanelView extends BaseView {
  constructor({ postId = null } = {}) {
    super({ postId });
  }

  template() {
    return `<div class="comment-panel" style="display:flex;flex-direction:column;gap:0.5rem;"></div>`;
  }

  mountChildren() {
    if (this.props.postId === undefined) return;

    const comments = useGetComments(this.props.postId);

    if (comments.isLoading) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    } else if (comments.isError) {
      const err = new ErrorComponentView({ message: 'could not load comments' });
      this.element.appendChild(err.render());
      this.children.push(err);
    } else if (comments.data?.page.totalElements === 0) {
      // No comments to display
    } else {
      comments.data?.content.forEach(comment => {
        if (!comment.parentId) {
          const commentBox = new CommentBoxView({ comment });
          this.element.appendChild(commentBox.render());
          this.children.push(commentBox);
        } else {
          const repliedComment = comments.data.content.find(c => c.id === comment.parentId);
          const commentReply = new CommentReplyView({ comment, repliedComment });
          this.element.appendChild(commentReply.render());
          this.children.push(commentReply);
        }
      });
    }
  }
}

export function CommentPanel(props) {
  const instance = new CommentPanelView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentPanel;
