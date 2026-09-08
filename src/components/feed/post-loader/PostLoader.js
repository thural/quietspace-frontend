import { BaseView } from '@/core/BaseView';

export class PostLoaderView extends BaseView {
  constructor({ postId, isMenuHidden = false, children = [], createPostCard = null, createErrorComponent = null, createPostSkeleton = null } = {}) {
    super({ postId, isMenuHidden, children, createPostCard, createErrorComponent, createPostSkeleton });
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
      if (this.props.createPostSkeleton) {
        const skeleton = this.props.createPostSkeleton();
        skeleton.mount(this.element);
        this.children.push(skeleton);
      }
    } else if (this._isError) {
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: this._errorMessage || 'Failed to load post' });
        err.mount(this.element);
        this.children.push(err);
      }
    } else if (this.props.createPostCard) {
      const postCard = this.props.createPostCard({ post: this._post, isMenuHidden: this.props.isMenuHidden, children: this.props.children });
      postCard.mount(this.element);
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
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostLoader;
