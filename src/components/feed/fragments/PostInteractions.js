import { BaseView } from '@/core/BaseView';
import { LikeToggleView } from './LikeToggle';
import { DislikeToggleView } from './DislikeToggle';
import { CommentToggleView } from './CommentToggle';
import { ShareMenuView } from './ShareMenu';
import { PostStatsView } from './PostStats';

/**
 * PostInteractionsView - Post interaction controls
 */
export class PostInteractionsView extends BaseView {
  constructor({ post = null, commentCount = 0, hasCommented = false, handleLike = null, handleDislike = null, toggleShareForm = null, toggleCommentForm = null, toggleRepostForm = null } = {}) {
    super({ post, commentCount, hasCommented, handleLike, handleDislike, toggleShareForm, toggleCommentForm, toggleRepostForm });
  }

  template() {
    return `<div class="post-interactions flex items-center gap-2"></div>`;
  }

  mountChildren() {
    const like = new LikeToggleView({ userReaction: this.props.post?.userReaction });
    this.element.appendChild(like.render());
    this.children.push(like);

    const dislike = new DislikeToggleView({ userReaction: this.props.post?.userReaction });
    this.element.appendChild(dislike.render());
    this.children.push(dislike);

    const comment = new CommentToggleView({ hasCommented: this.props.hasCommented });
    this.element.appendChild(comment.render());
    this.children.push(comment);

    const share = new ShareMenuView({ handleShareClick: this.props.toggleShareForm, handleRepostClick: this.props.toggleRepostForm });
    this.element.appendChild(share.render());
    this.children.push(share);

    const stats = new PostStatsView({ post: this.props.post, commentCount: this.props.commentCount });
    this.element.appendChild(stats.render());
    this.children.push(stats);
  }

  bindEvents() {
    this.element.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      if (action === 'like') this.props.handleLike?.(e);
      else if (action === 'dislike') this.props.handleDislike?.(e);
      else if (action === 'comment') this.props.toggleCommentForm?.(e);
    });
  }
}

export function PostInteractions(props) {
  const instance = new PostInteractionsView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostInteractions;
