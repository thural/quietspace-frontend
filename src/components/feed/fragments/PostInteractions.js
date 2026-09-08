import { BaseView } from '@/core/BaseView';
import { EVENT, emit } from '@/core/EventBus';

const DEFAULT_INTERACTION_RENDERERS = [
  { key: 'like', create: (props) => props.createLikeToggle?.({ userReaction: props.post?.userReaction }) },
  { key: 'dislike', create: (props) => props.createDislikeToggle?.({ userReaction: props.post?.userReaction }) },
  { key: 'comment', create: (props) => props.createCommentToggle?.({ hasCommented: props.hasCommented }) },
  { key: 'share', create: (props) => props.createShareMenu?.({ handleShareClick: props.toggleShareForm, handleRepostClick: props.toggleRepostForm }) },
  { key: 'stats', create: (props) => props.createPostStats?.({ post: props.post, commentCount: props.commentCount }) },
];

export class PostInteractionsView extends BaseView {
  constructor({
    post = null, commentCount = 0, hasCommented = false,
    toggleShareForm = null, toggleCommentForm = null, toggleRepostForm = null,
    interactionRenderers = DEFAULT_INTERACTION_RENDERERS,
    createLikeToggle = null, createDislikeToggle = null, createCommentToggle = null,
    createShareMenu = null, createPostStats = null,
  } = {}) {
    super({
      post, commentCount, hasCommented,
      toggleShareForm, toggleCommentForm, toggleRepostForm,
      interactionRenderers,
      createLikeToggle, createDislikeToggle, createCommentToggle,
      createShareMenu, createPostStats,
    });
  }

  template() {
    return `<div class="post-interactions flex items-center gap-2"></div>`;
  }

  mountChildren() {
    this.props.interactionRenderers.forEach(({ create }) => {
      if (create) {
        const view = create(this.props);
        if (view) {
          if (view.mount) {
            view.mount(this.element);
          } else if (view.render) {
            this.element.appendChild(view.render());
          }
          this.children.push(view);
        }
      }
    });
  }

  bindEvents() {
    this.delegate({
      like: () => emit(EVENT.POST_LIKE_CLICKED, { postId: this.props.post?.id, like: true }),
      dislike: () => emit(EVENT.POST_LIKE_CLICKED, { postId: this.props.post?.id, like: false }),
      comment: (e) => this.props.toggleCommentForm?.(e),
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
