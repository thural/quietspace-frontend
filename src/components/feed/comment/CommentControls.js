import { BaseView } from '@/core/BaseView';
import { emit, EVENT } from '@/core/EventBus';

/**
 * CommentControlsView - Comment interaction controls
 */
export class CommentControlsView extends BaseView {
  constructor({ isOwner = false, isLiked = false, commentId = null, handleReply = null, hanldeDelete = null } = {}) {
    super({ isOwner, isLiked, commentId, handleReply, hanldeDelete });
  }

  template() {
    return `<div class="comment-controls" style="display:flex;gap:0.5rem;font-size:0.875rem;"></div>`;
  }

  mountChildren() {
    const likeBtn = document.createElement('span');
    likeBtn.className = 'comment-like';
    likeBtn.textContent = this.props.isLiked ? 'unlike' : 'like';
    likeBtn.style.cursor = 'pointer';
    this.element.appendChild(likeBtn);

    const replyBtn = document.createElement('span');
    replyBtn.className = 'comment-reply';
    replyBtn.textContent = 'reply';
    replyBtn.style.cursor = 'pointer';
    this.element.appendChild(replyBtn);

    if (this.props.isOwner) {
      const deleteBtn = document.createElement('span');
      deleteBtn.className = 'comment-delete';
      deleteBtn.textContent = 'delete';
      deleteBtn.style.cursor = 'pointer';
      this.element.appendChild(deleteBtn);
    }
  }

  bindEvents() {
    this.$('.comment-like').addEventListener('click', () => {
      emit(EVENT.COMMENT_LIKE_CLICKED, { commentId: this.props.commentId });
    });
    if (this.props.handleReply) {
      this.$('.comment-reply').addEventListener('click', (e) => this.props.handleReply(e));
    }
    if (this.props.isOwner && this.props.hanldeDelete) {
      this.$('.comment-delete').addEventListener('click', (e) => this.props.hanldeDelete(e));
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
