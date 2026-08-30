import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostMessageSkeletonView } from '@/components/shared/PostMessageSkeleton';
import { getPostByIdFn as useGetPostById } from '@/services/data/usePostData';
import { PostCardBaseView } from './PostCardBase';

/**
 * PostMessageCardView - Compact post message card
 */
export class PostMessageCardView extends BaseView {
  constructor({ postId, lineClamp = 7, style = {} } = {}) {
    super({ postId, lineClamp, style });
    this._childInstance = null;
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

    const { data: post, isLoading, isError, error } = useGetPostById(this.props.postId);

    if (isLoading) {
      this.element = document.createElement('div');
      const skeleton = new PostMessageSkeletonView({ style: componentStyle });
      this.element.appendChild(skeleton.render());
      this._childInstance = skeleton;
    } else if (isError || post === undefined) {
      this.element = document.createElement('div');
      const err = new ErrorComponentView({ message: error?.message || 'Failed to load post' });
      this.element.appendChild(err.render());
      this._childInstance = err;
    } else {
      this.element = document.createElement('div');
      Object.assign(this.element.style, componentStyle);
      const card = new PostCardBaseView({ post, lineClamp: this.props.lineClamp });
      this.element.appendChild(card.render());
      this._childInstance = card;
    }

    return this.element;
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
