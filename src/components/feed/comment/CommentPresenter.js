import { BasePresenter } from '@/core/BasePresenter';
import { commentService } from '@/services/hook/feed/commentService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { ContentType } from '@/api/schemas/common';
import { ReactionType } from '@/api/schemas/reaction';
import { EVENT, on } from '@/core/EventBus';

export class CommentPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._commentFormView = false;
    this.state = {
      commentData: null,
      error: null,
    };
  }

  onInit(props) {
    try {
      const commentData = commentService(props.comment);
      this._comment = props.comment;
      this._setupSubscriptions();
      this.setState({ commentData, comment: props.comment, error: null });
    } catch (error) {
      this.setState({ commentData: null, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setError(nextState.error);
    if (nextState.commentData && !nextState.error) {
      this.view.setCommentData(nextState.commentData, nextState.comment);
    }
  }

  _setupSubscriptions() {
    const comment = this.options.props?.comment;
    if (!comment) return;

    const handleReaction = reactionService(comment.id);

    const handleLikeClick = (e) => {
      if (e?.detail?.commentId === comment.id) {
        handleReaction(ContentType.COMMENT, ReactionType.LIKE);
      }
    };

    const handleReplyClick = (e) => {
      if (e?.detail?.commentId === comment.id) {
        this._toggleCommentForm();
      }
    };

    const handleDeleteClick = (e) => {
      if (e?.detail?.commentId === comment.id) {
        this.state.commentData.handleDeleteComment();
      }
    };

    this._onLike = on(EVENT.COMMENT_LIKE_CLICKED, handleLikeClick);
    this._onReply = on(EVENT.COMMENT_REPLY_REQUESTED, handleReplyClick);
    this._onDelete = on(EVENT.COMMENT_DELETE_REQUESTED, handleDeleteClick);
  }

  _toggleCommentForm() {
    this._commentFormView = !this._commentFormView;
    this.view.refresh();
  }

  isCommentFormVisible() {
    return this._commentFormView;
  }

  destroy() {
    if (this._onLike) this._onLike();
    if (this._onReply) this._onReply();
    if (this._onDelete) this._onDelete();
    super.destroy();
  }
}

export default CommentPresenter;
