import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostMessageSkeletonView } from '@/components/shared/PostMessageSkeleton';
import { PostCardBaseView } from './PostCardBase';

/**
 * PostMessageCardView - Compact post message card
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to PostMessageCardPresenter.
 */
export class PostMessageCardView extends BaseView {
  constructor({ postId, lineClamp = 7, style = {} } = {}) {
    super({ postId, lineClamp, style });
    this._childInstance = null;
    this._post = null;
    this._isLoading = true;
    this._isError = false;
    this._errorMessage = null;
  }

  template() {
    return `<div class="post-message-card"></div>`;
  }

  render() {
    const componentStyle = {
      maxWidth: '200px', position: 'relative', border: '#a1a1a1 solid 1px',
      margin: '.3rem 0', display: 'flex', padding: '0.8rem', cursor: 'pointer',
      flexFlow: 'column nowrap', borderRadius: '1rem', justifyItems: 'center',
      backgroundColor: '#333333', boxShadow: '0px 0px 16px -16px', ...this.props.style,
    };

    if (this._isLoading) {
      this.element = document.createElement('div');
      const skeleton = new PostMessageSkeletonView({ style: componentStyle });
      this.element.appendChild(skeleton.render());
      this._childInstance = skeleton;
    } else if (this._isError || this._post === undefined) {
      this.element = document.createElement('div');
      const err = new ErrorComponentView({ message: this._errorMessage || 'Failed to load post' });
      this.element.appendChild(err.render());
      this._childInstance = err;
    } else {
      this.element = document.createElement('div');
      Object.assign(this.element.style, componentStyle);
      const card = new PostCardBaseView({ post: this._post, lineClamp: this.props.lineClamp });
      this.element.appendChild(card.render());
      this._childInstance = card;
    }

    return this.element;
  }

  setPost(post) {
    this._post = post;
  }

  setLoading(isLoading) {
    this._isLoading = isLoading;
  }

  setErrorState(isError) {
    this._isError = isError;
  }

  setErrorMessage(message) {
    this._errorMessage = message;
  }
}

export function PostMessageCard(props) {
  const instance = new PostMessageCardView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostMessageCard;
