import { BaseView } from '@/core/BaseView';
import { LikeToggleView } from './LikeToggle';
import { DislikeToggleView } from './DislikeToggle';
import { CommentToggleView } from './CommentToggle';
import { ShareMenuView } from './ShareMenu';
import { PostStatsView } from './PostStats';
import { EVENT, emit } from '@/core/EventBus';

const DEFAULT_INTERACTION_RENDERERS = [
  { key: 'like', create: (props) => new LikeToggleView({ userReaction: props.post?.userReaction }) },
  { key: 'dislike', create: (props) => new DislikeToggleView({ userReaction: props.post?.userReaction }) },
  { key: 'comment', create: (props) => new CommentToggleView({ hasCommented: props.hasCommented }) },
  { key: 'share', create: (props) => new ShareMenuView({ handleShareClick: props.toggleShareForm, handleRepostClick: props.toggleRepostForm }) },
  { key: 'stats', create: (props) => new PostStatsView({ post: props.post, commentCount: props.commentCount }) },
];


/**
 * PostInteractionsView - Post interaction controls
 */
export class PostInteractionsView extends BaseView {
  constructor({ post = null, commentCount = 0, hasCommented = false, toggleShareForm = null, toggleCommentForm = null, toggleRepostForm = null, interactionRenderers = DEFAULT_INTERACTION_RENDERERS } = {}) {
    super({ post, commentCount, hasCommented, toggleShareForm, toggleCommentForm, toggleRepostForm, interactionRenderers });
  }

  template() {
    return `<div class="post-interactions flex items-center gap-2"></div>`;
  }

  mountChildren() {
    this.props.interactionRenderers.forEach(({ create }) => {
      const view = create(this.props);
      this.element.appendChild(view.render());
      this.children.push(view);
    });
  }

  bindEvents() {
    const handler = (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      if (action === 'like' || action === 'dislike') {
        emit(EVENT.POST_LIKE_CLICKED, { postId: this.props.post?.id, like: action === 'like' });
      } else if (action === 'comment') this.props.toggleCommentForm?.(e);
    };
    this.element.addEventListener('click', handler);
    this.autoDispose(() => this.element.removeEventListener('click', handler));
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
