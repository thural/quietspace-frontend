import { BaseView } from '@/core/BaseView';

/**
 * PostReplyCardView - Post with latest comment
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to PostReplyCardPresenter.
 */
export class PostReplyCardView extends BaseView {
  constructor({ post = null, userId = null, createPostCard = null, createErrorComponent = null, createPostSkeleton = null, createComment = null } = {}) {
    super({ post, userId, createPostCard, createErrorComponent, createPostSkeleton, createComment });
    this._user = null;
    this._comment = null;
    this._isLoading = true;
    this._error = null;
  }

  template() {
    return `<div class="post-reply-card"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    if (this._error) {
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: this._error.message });
        err.mount(this.element);
        this.children.push(err);
      }
    } else if (this._isLoading) {
      if (this.props.createPostSkeleton) {
        const skeleton = this.props.createPostSkeleton();
        skeleton.mount(this.element);
        this.children.push(skeleton);
      }
    } else {
      if (this.props.createPostCard) {
        const postCard = this.props.createPostCard({ post: this.props.post, isMenuHidden: true });
        postCard.mount(this.element);
        this.children.push(postCard);
      }
      if (this.props.createComment) {
        const commentBox = this.props.createComment({ comment: this._comment });
        commentBox.mount(this.element);
        this.children.push(commentBox);
      }
    }

    return this.element;
  }

  setUser(user) {
    this._user = user;
  }

  setComment(comment) {
    this._comment = comment;
  }

  setLoading(isLoading) {
    this._isLoading = isLoading;
  }

  setError(error) {
    this._error = error;
  }
}

export function PostReplyCard(props) {
  const instance = new PostReplyCardView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}

export default PostReplyCard;
