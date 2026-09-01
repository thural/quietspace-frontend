import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostSkeletonView } from '@/components/shared/PostSkeleton';
import { PostCardView } from './PostCard';

/**
 * PostLoaderView - Loads and displays a post
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to PostLoaderPresenter.
 */
export class PostLoaderView extends BaseView {
  constructor({ postId, isMenuHidden = false, children = [] } = {}) {
    super({ postId, isMenuHidden, children });
    this._post = null;
    this._isLoading = true;
    this._isError = false;
    this._errorMessage = null;
  }

  template() {
    return `<div class="post-loader"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    if (this._post === undefined || this._isLoading) {
      const skeleton = new PostSkeletonView();
      this.element.appendChild(skeleton.render());
      this.children.push(skeleton);
    } else if (this._isError) {
      const err = new ErrorComponentView({ message: this._errorMessage || 'Failed to load post' });
      this.element.appendChild(err.render());
      this.children.push(err);
    } else {
      const postCard = new PostCardView({ post: this._post, isMenuHidden: this.props.isMenuHidden, children: this.props.children });
      this.element.appendChild(postCard.render());
      this.children.push(postCard);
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

export function PostLoader(props) {
  const instance = new PostLoaderView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostLoader;
