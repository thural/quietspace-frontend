import { BaseView } from '@/core/BaseView';
import { PostCardView } from './PostCard';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostSkeletonView } from '@/components/shared/PostSkeleton';
import CommentBox from '../comment/Comment';

/**
 * PostReplyCardView - Post with latest comment
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to PostReplyCardPresenter.
 */
export class PostReplyCardView extends BaseView {
  constructor({ post = null, userId = null } = {}) {
    super({ post, userId });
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
      const err = new ErrorComponentView({ message: this._error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
    } else if (this._isLoading) {
      const skeleton = new PostSkeletonView();
      this.element.appendChild(skeleton.render());
      this.children.push(skeleton);
    } else {
      const postCard = new PostCardView({ post: this.props.post, isMenuHidden: true });
      this.element.appendChild(postCard.render());
      this.children.push(postCard);

      const commentBox = new CommentBox({ comment: this._comment });
      this.element.appendChild(commentBox.render());
      this.children.push(commentBox);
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
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostReplyCard;
