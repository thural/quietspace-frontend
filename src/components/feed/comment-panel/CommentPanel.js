import { BaseView } from '@/core/BaseView';

const DEFAULT_COMMENT_RENDERERS = {
  root: {
    test: (comment) => !comment.parentId,
    render: (comment, allComments, props) => {
      if (props.createCommentBox) return props.createCommentBox({ comment });
      return null;
    },
  },
  reply: {
    test: (comment) => !!comment.parentId,
    render: (comment, allComments, props) => {
      const repliedComment = allComments.find(c => c.id === comment.parentId);
      if (props.createCommentReply) return props.createCommentReply({ comment, repliedComment });
      return null;
    },
  },
};

export class CommentPanelView extends BaseView {
  constructor({ postId = null, commentRenderers = DEFAULT_COMMENT_RENDERERS, createErrorComponent = null, createLoaderStyled = null } = {}) {
    super({ postId, commentRenderers, createErrorComponent, createLoaderStyled });
    this._comments = null;
    this._error = null;
    this._postId = postId;
  }

  template() {
    return `<div class="comment-panel" style="display:flex;flex-direction:column;gap:0.5rem;"></div>`;
  }

  mountChildren() {
    if (this._error) {
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: 'could not load comments' });
        err.mount(this.element);
        this.children.push(err);
      }
      return;
    }

    if (!this._comments) return;

    if (this._comments.isLoading) {
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        loader.mount(this.element);
        this.children.push(loader);
      }
    } else if (this._comments.isError) {
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: 'could not load comments' });
        err.mount(this.element);
        this.children.push(err);
      }
    } else if (this._comments.data?.page.totalElements === 0) {
    } else {
      const allComments = this._comments.data?.content || [];
      const renderers = Object.values(this.props.commentRenderers);

      allComments.forEach(comment => {
        const renderer = renderers.find(r => r.test(comment));
        if (renderer) {
          const view = renderer.render(comment, allComments, this.props);
          if (view) {
            view.mount(this.element);
            this.children.push(view);
          }
        }
      });
    }
  }

  setComments(comments) {
    this._comments = comments;
  }

  setError(error) {
    this._error = error;
  }

  refresh() {
    if (this.element) {
      this.children.forEach(c => c.destroy());
      this.children = [];
      this.element.innerHTML = '';
      this.mountChildren();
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
