import { BaseView } from '@/core/BaseView';
import { emit, EVENT } from '@/core/EventBus';

/**
 * CommentControlsView - Comment interaction controls
 */
export class CommentControlsView extends BaseView {
  constructor({ isOwner = false, isLiked = false, commentId = null } = {}) {
    super({ isOwner, isLiked, commentId });
  }

  template() {
    return `<div class="comment-controls" style="display:flex;gap:0.5rem;font-size:0.875rem;"></div>`;
  }

  mountChildren() {
    const likeBtn = document.createElement('span');
    likeBtn.className = 'comment-like';
    likeBtn.dataset.action = 'like';
    likeBtn.textContent = this.props.isLiked ? 'unlike' : 'like';
    likeBtn.style.cursor = 'pointer';
    this.element.appendChild(likeBtn);

    const replyBtn = document.createElement('span');
    replyBtn.className = 'comment-reply';
    replyBtn.dataset.action = 'reply';
    replyBtn.textContent = 'reply';
    replyBtn.style.cursor = 'pointer';
    this.element.appendChild(replyBtn);

    if (this.props.isOwner) {
      const deleteBtn = document.createElement('span');
      deleteBtn.className = 'comment-delete';
      deleteBtn.dataset.action = 'delete';
      deleteBtn.textContent = 'delete';
      deleteBtn.style.cursor = 'pointer';
      this.element.appendChild(deleteBtn);
    }
  }

  bindEvents() {
    this.$('.comment-like').addEventListener('click', () => {
      emit(EVENT.COMMENT_LIKE_CLICKED, { commentId: this.props.commentId });
    });
    this.$('.comment-reply').addEventListener('click', () => {
      emit(EVENT.COMMENT_REPLY_REQUESTED, { commentId: this.props.commentId });
    });
    if (this.props.isOwner) {
      this.$('.comment-delete').addEventListener('click', () => {
        emit(EVENT.COMMENT_DELETE_REQUESTED, { commentId: this.props.commentId });
      });
    }
  }
}

export function CommentControls(props) {
  const instance = new CommentControlsView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentControls;
