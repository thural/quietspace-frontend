import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { LoaderStyledView } from '@/components/shared/LoaderStyled';
import { getComments as useGetComments } from '@/services/data/useCommentData';
import { CommentBoxView } from './Comment';
import { CommentReplyView } from './CommentReply';

const COMMENT_RENDERERS = {
  root: {
    test: (comment) => !comment.parentId,
    render: (comment) => new CommentBoxView({ comment }),
  },
  reply: {
    test: (comment) => !!comment.parentId,
    render: (comment, allComments) => {
      const repliedComment = allComments.find(c => c.id === comment.parentId);
      return new CommentReplyView({ comment, repliedComment });
    },
  },
};

/**
 * CommentPanelView - Panel displaying comments for a post
 * Data fetching happens in constructor; mountChildren() is DOM-only.
 */
export class CommentPanelView extends BaseView {
  constructor({ postId = null, commentRenderers = COMMENT_RENDERERS } = {}) {
    super({ postId, commentRenderers });
    this._comments = null;
    this._error = null;

    if (postId !== undefined) {
      try {
        this._comments = useGetComments(postId);
      } catch (error) {
        this._error = error;
      }
    }
  }

  template() {
    return `<div class="comment-panel" style="display:flex;flex-direction:column;gap:0.5rem;"></div>`;
  }

  mountChildren() {
    if (this._error) {
      const err = new ErrorComponentView({ message: 'could not load comments' });
      this.element.appendChild(err.render());
      this.children.push(err);
      return;
    }

    if (!this._comments) return;

    if (this._comments.isLoading) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    } else if (this._comments.isError) {
      const err = new ErrorComponentView({ message: 'could not load comments' });
      this.element.appendChild(err.render());
      this.children.push(err);
    } else if (this._comments.data?.page.totalElements === 0) {
      // No comments to display
    } else {
      const allComments = this._comments.data?.content || [];
      const renderers = Object.values(this.props.commentRenderers);

      allComments.forEach(comment => {
        const renderer = renderers.find(r => r.test(comment));
        if (renderer) {
          const view = renderer.render(comment, allComments);
          this.element.appendChild(view.render());
          this.children.push(view);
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
