import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostSkeletonView } from '@/components/shared/PostSkeleton';
import { getPostByIdFn as useGetPostById } from '@/services/data/usePostData';
import { PostCardView } from './PostCard';

/**
 * PostLoaderView - Loads and displays a post
 */
export class PostLoaderView extends BaseView {
  constructor({ postId, isMenuHidden = false, children = [] } = {}) {
    super({ postId, isMenuHidden, children });
  }

  template() {
    return `<div class="post-loader"></div>`;
  }

  render() {
    this.element = document.createElement('div');
    const { data: post, isLoading, isError, error } = useGetPostById(this.props.postId);

    if (post === undefined || isLoading) {
      const skeleton = new PostSkeletonView();
      this.element.appendChild(skeleton.render());
      this.children.push(skeleton);
    } else if (isError) {
      const err = new ErrorComponentView({ message: error?.message || 'Failed to load post' });
      this.element.appendChild(err.render());
      this.children.push(err);
    } else {
      const postCard = new PostCardView({ post, isMenuHidden: this.props.isMenuHidden, children: this.props.children });
      this.element.appendChild(postCard.render());
      this.children.push(postCard);
    }

    return this.element;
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
