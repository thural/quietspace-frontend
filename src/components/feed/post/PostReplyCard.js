import { BaseView } from '@/core/BaseView';
import { PostCardView } from './PostCard';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostSkeletonView } from '@/components/shared/PostSkeleton';
import { getLatestComment as useGetLatestComment } from '@/services/data/useCommentData';
import { getUserById as useGetUserById } from '@/services/data/useUserData';
import CommentBox from '../comment/Comment';

/**
 * PostReplyCardView - Post with latest comment
 */
export class PostReplyCardView extends BaseView {
  constructor({ post = null, userId = null } = {}) {
    super({ post, userId });
  }

  template() {
    return `<div class="post-reply-card"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    try {
      if (!this.props.userId) throw new Error('userId is undefined');
      if (!this.props.post) throw new Error('post is undefined');

      const userData = useGetUserById(this.props.userId);
      const commentData = useGetLatestComment(this.props.userId, this.props.post.id);

      if (userData.isError) throw userData.error;
      if (commentData.isError) throw commentData.error;

      const { data: user, isLoading: isUserLoading } = userData;
      const { data: comment, isLoading: isCommentLoading } = commentData;

      if (isCommentLoading || isUserLoading || !user || !comment) {
        const skeleton = new PostSkeletonView();
        this.element.appendChild(skeleton.render());
        this.children.push(skeleton);
      } else {
        const postCard = new PostCardView({ post: this.props.post, isMenuHidden: true });
        this.element.appendChild(postCard.render());
        this.children.push(postCard);

        const commentBox = new CommentBox({ comment });
        this.element.appendChild(commentBox.render());
        this.children.push(commentBox);
      }
    } catch (error) {
      const err = new ErrorComponentView({ message: error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
    }

    return this.element;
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
