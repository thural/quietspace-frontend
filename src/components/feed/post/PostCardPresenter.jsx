import { BasePresenter } from '@/core/BasePresenter';
import { postService } from '@/services/hook/feed/postService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { ContentType } from '@/api/schemas/common';
import { ReactionType } from '@/api/schemas/reaction';
import { EVENT, on } from '@/core/EventBus';

/**
 * PostCardPresenter - Handles all business logic for the post card.
 * JSX-based version using surgical DOM updates via view.nodes.* pointers.
 * 
 * Surgical update pattern:
 * - view.nodes.likeBtn - toggle is-liked class
 * - view.nodes.likeCount - update textContent
 * - view.nodes.postText - update textContent
 * - view.nodes.commentCount - update textContent
 */
export class PostCardPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.post = null;
    this.state = {
      error: null,
      showEditForm: false,
      showCommentForm: false,
      showRepostForm: false,
    };
    this._postData = null;
  }

  onInit(props) {
    const { post } = props;
    if (!post) return;

    this.post = post;
    this._initPostData(post);
    this._subscribeToEvents(props);
  }

  _initPostData(post) {
    try {
      this._postData = postService(post);
    } catch (error) {
      this.state.error = error;
      this._renderError(error);
      return;
    }
    this._updateViewFromPostData();
  }

  _subscribeToEvents(props) {
    const { post } = props;

    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, (event) => {
      if (event?.detail?.postId !== post.id) return;
      this._handleLikeClick(event.detail.like);
    }));

    this.autoDispose(on(EVENT.POST_EDIT_REQUESTED, (e) => {
      if (e?.detail?.postId === post.id) {
        this._toggleForm('edit');
      }
    }));

    this.autoDispose(on(EVENT.POST_DELETE_REQUESTED, (e) => {
      if (e?.detail?.postId === post.id) {
        this._handleDelete();
      }
    }));

    this.autoDispose(on(EVENT.FORM_CLOSED, (e) => {
      const formType = e?.detail?.formType;
      if (formType === 'editPost') this._setFormState('edit', false);
      else if (formType === 'createRepost') this._setFormState('repost', false);
      else if (formType === 'createComment') this._setFormState('comment', false);
    }));
  }

  _handleLikeClick(like) {
    if (!this._postData) return;

    const nextLiked = like;
    const nextCount = this.post.likesCount + (nextLiked ? 1 : -1);

    this.post = { ...this.post, liked: nextLiked, likesCount: nextCount };

    const likeBtn = this.getNode('likeBtn');
    const likeCount = this.getNode('likeCount');

    if (likeBtn) likeBtn.classList.toggle('is-liked', nextLiked);
    if (likeCount) likeCount.textContent = String(nextCount);

    const handleReaction = reactionService(this.post.id);
    handleReaction(ContentType.POST, like ? ReactionType.LIKE : ReactionType.DISLIKE);
  }

  _handleDelete() {
    if (this._postData) {
      this._postData.handleDeletePost();
    }
  }

  _toggleForm(formType) {
    const currentState = this.state[`show${this._capitalize(formType)}Form`];
    this._setFormState(formType, !currentState);
  }

  _setFormState(formType, show) {
    const key = `show${this._capitalize(formType)}Form`;
    this.state = { ...this.state, [key]: show };
    this._updateFormSlot(formType, show);
  }

  _capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  _updateViewFromPostData() {
    if (!this._postData || !this.post) return;

    const likeBtn = this.getNode('likeBtn');
    const likeCount = this.getNode('likeCount');
    const commentCount = this.getNode('commentCount');
    const postText = this.getNode('postText');
    const authorUsername = this.getNode('authorUsername');

    if (likeBtn) likeBtn.classList.toggle('is-liked', this.post.liked);
    if (likeCount) likeCount.textContent = String(this.post.likesCount || 0);
    if (commentCount) commentCount.textContent = String(this.post.commentCount || 0);
    if (postText) postText.textContent = this.post.text || '';
    if (authorUsername) authorUsername.textContent = this.post.author?.username || 'Unknown';
  }

  _renderError(error) {
    const errorNode = this.getNode('postText');
    if (errorNode) {
      errorNode.textContent = `Error: ${error.message}`;
    }
  }

  _updateFormSlot(formType, show) {
    const slot = this.element?.querySelector(`[data-slot="${formType}-form"]`);
    if (!slot) return;

    if (show) {
      slot.style.display = 'block';
    } else {
      slot.style.display = 'none';
    }
  }

  onStateChange(_prevState, nextState) {
    if (nextState.error !== _prevState.error && nextState.error) {
      this._renderError(nextState.error);
    }
  }

  destroy() {
    super.destroy();
  }

  get postData() {
    return this._postData;
  }
}

export default PostCardPresenter;
