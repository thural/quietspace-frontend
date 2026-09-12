import { BaseView } from '@/core/BaseView';

export class PostMessageCardView extends BaseView {
  constructor({ postId, lineClamp = 7, style = {}, createErrorComponent = null, createPostMessageSkeleton = null, createPostCardBase = null } = {}) {
    super({ postId, lineClamp, style, createErrorComponent, createPostMessageSkeleton, createPostCardBase });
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
      if (this.props.createPostMessageSkeleton) {
        const skeleton = this.props.createPostMessageSkeleton({ style: componentStyle });
        this.element.appendChild(skeleton.el || skeleton.mount(document.createElement('div')));
        this._childInstance = skeleton;
      }
    } else if (this._isError || this._post === undefined) {
      this.element = document.createElement('div');
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: this._errorMessage || 'Failed to load post' });
        this.element.appendChild(err.el || err.mount(document.createElement('div')));
        this._childInstance = err;
      }
    } else {
      this.element = document.createElement('div');
      Object.assign(this.element.style, componentStyle);
      if (this.props.createPostCardBase) {
        const card = this.props.createPostCardBase({ post: this._post, lineClamp: this.props.lineClamp });
        this.element.appendChild(card.el || card.mount(document.createElement('div')));
        this._childInstance = card;
      }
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

import { createPostMessageCardFactory } from './PostMessageCardFactory';

const _factory = createPostMessageCardFactory();

export function PostMessageCard(props) {
  return _factory(props);
}

export default PostMessageCard;
