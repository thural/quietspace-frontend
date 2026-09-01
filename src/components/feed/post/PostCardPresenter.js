import { BasePresenter } from '@/core/BasePresenter';
import { postService } from '@/services/hook/feed/postService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { ContentType } from '@/api/schemas/common';
import { ReactionType } from '@/api/schemas/reaction';
import { isRepost } from '@/utils/typeUtils';
import { EVENT, on } from '@/core/EventBus';

/**
 * PostCardPresenter - Handles all business logic for the post card.
 * Pure JS object with no DOM access.
 */
export class PostCardPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      postData: null,
      error: null,
      showEditForm: false,
      showCommentForm: false,
      showRepostForm: false,
      showShareForm: false,
    };
  }

  onInit(props) {
    const { post } = props;
    if (!post) return;

    try {
      if (isRepost(post)) throw new TypeError('object is not post');
      const postData = postService(post);
      this.setState({ postData, error: null });
    } catch (error) {
      this.setState({ postData: null, error });
    }

    this._subscribeToEvents(props);
  }

  _subscribeToEvents(props) {
    const { post } = props;

    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, (event) => {
      if (event?.detail?.postId !== post.id) return;
      const handleReaction = reactionService(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    }));

    this.autoDispose(on(EVENT.POST_EDIT_REQUESTED, (e) => {
      if (e?.detail?.postId === post.id) {
        this.setState({ showEditForm: !this.state.showEditForm });
      }
    }));

    this.autoDispose(on(EVENT.POST_DELETE_REQUESTED, (e) => {
      if (e?.detail?.postId === post.id) {
        this.handleDeletePost();
      }
    }));

    this.autoDispose(on(EVENT.FORM_CLOSED, (e) => {
      const formType = e?.detail?.formType;
      if (formType === 'editPost') this.setState({ showEditForm: false });
      else if (formType === 'createRepost') this.setState({ showRepostForm: false });
      else if (formType === 'createComment') this.setState({ showCommentForm: false });
    }));
  }

  onStateChange(_prevState, nextState) {
    this.view.setPostData(nextState.postData);
    this.view.setError(nextState.error);
    this.view.setFormState({
      showEditForm: nextState.showEditForm,
      showCommentForm: nextState.showCommentForm,
      showRepostForm: nextState.showRepostForm,
      showShareForm: nextState.showShareForm,
    });
  }

  handleNavigation() {
    if (this.state.postData) {
      this.state.postData.handleNavigation();
    }
  }

  handleDeletePost() {
    if (this.state.postData) {
      this.state.postData.handleDeletePost();
    }
  }

  toggleCommentForm() {
    this.setState({ showCommentForm: !this.state.showCommentForm });
  }

  toggleEditForm() {
    this.setState({ showEditForm: !this.state.showEditForm });
  }

  toggleRepostForm() {
    this.setState({ showRepostForm: !this.state.showRepostForm });
  }

  toggleShareForm() {
    this.setState({ showShareForm: !this.state.showShareForm });
  }

  get postData() {
    return this.state.postData;
  }

  get error() {
    return this.state.error;
  }
}

export default PostCardPresenter;
