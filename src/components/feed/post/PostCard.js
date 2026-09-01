import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { OverlayView } from '@/components/shared/Overlay';
import { ConditionalView } from '@/components/shared/Conditional';
import { postService } from '@/services/hook/feed/postService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { ContentType } from '@/api/schemas/common';
import { ReactionType } from '@/api/schemas/reaction';
import { isRepost } from '@/utils/typeUtils';
import { EVENT, on } from '@/core/EventBus';
import { PostHeaderView } from '../fragments/PostHeader';
import { PostContentView } from '../fragments/PostContent';
import { PostInteractionsView } from '../fragments/PostInteractions';
import { PostMenuView } from '../fragments/PostMenu';
import EditPostForm from '../form/EditPostForm';
import CreateCommentForm from '../form/CreateCommentForm';
import CreateRepostForm from '../form/CreateRepostForm';

/**
 * PostCardView - Full post card component
 */
export class PostCardView extends BaseView {
  constructor({ post = null, isBaseCard = false, isMenuHidden = false, children = [] } = {}) {
    super({ post, isBaseCard, isMenuHidden, children });
    this._commentFormView = false;
    this._isOverlayOpen = false;
    this._repostFormView = false;
    this._shareFormView = false;
    this._postData = null;
    this._error = null;

    try {
      if (isRepost(post)) throw new TypeError('object is not post');
      this._postData = postService(post);
    } catch (error) {
      this._error = error;
    }

    this._handleLikeClick = (event) => {
      if (event?.detail?.postId !== post.id) return;
      const handleReaction = reactionService(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
  }

  template() {
    return `<div class="post-card" data-action="post-card"></div>`;
  }

  render() {
    if (this._error) {
      this.element = document.createElement('div');
      const err = new ErrorComponentView({ message: this._error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (!this._postData) return;
    const {
      isMutable,
      handleNavigation, commentCount, hasCommented,
    } = this._postData;

    this.element.id = this.props.post.id;

    const headerWrapper = document.createElement('div');
    const header = new PostHeaderView({ post: this.props.post });
    headerWrapper.appendChild(header.render());
    this.children.push(header);

    if (!this.props.isMenuHidden) {
      const menu = new PostMenuView({
        postId: this.props.post.id, isMutable,
      });
      headerWrapper.appendChild(menu.render());
      this.children.push(menu);
    }

    this.element.appendChild(headerWrapper);

    const content = new PostContentView({ post: this.props.post, handleContentClick: handleNavigation });
    this.element.appendChild(content.render());
    this.children.push(content);

    if (!this.props.isBaseCard) {
      const interactions = new PostInteractionsView({
        post: this.props.post, commentCount, hasCommented,
        toggleShareForm: () => this._toggleShareForm(),
        toggleCommentForm: () => this._toggleCommentForm(),
        toggleRepostForm: () => this._toggleRepostForm(),
      });
      this.element.appendChild(interactions.render());
      this.children.push(interactions);
    }

    if (this._isOverlayOpen) {
      const editForm = new EditPostForm({ postId: this.props.post.id });
      this.element.appendChild(editForm.render());
      this.children.push(editForm);
    }

    if (this._commentFormView) {
      const commentForm = new CreateCommentForm({ postItem: this.props.post });
      this.element.appendChild(commentForm.render());
      this.children.push(commentForm);
    }

    if (this._repostFormView) {
      const repostForm = new CreateRepostForm({ post: this.props.post });
      this.element.appendChild(repostForm.render());
      this.children.push(repostForm);
    }
  }

  _toggleCommentForm() {
    this._commentFormView = !this._commentFormView;
    this._patchFormSlots();
  }

  _toggleEditForm() {
    this._isOverlayOpen = !this._isOverlayOpen;
    this._patchFormSlots();
  }

  _toggleRepostForm() {
    this._repostFormView = !this._repostFormView;
    this._patchFormSlots();
  }

  _toggleShareForm() {
    this._shareFormView = !this._shareFormView;
  }

  _patchFormSlots() {
    if (!this._postData || !this.element) return;

    const editSlot = this.element.querySelector('[data-slot="edit-form"]');
    const commentSlot = this.element.querySelector('[data-slot="comment-form"]');
    const repostSlot = this.element.querySelector('[data-slot="repost-form"]');

    const ensureSlot = (selector, createFn) => {
      let slot = this.element.querySelector(selector);
      if (!slot) {
        slot = document.createElement('div');
        slot.dataset.slot = selector.replace('[data-slot="', '').replace('"]', '');
        this.element.appendChild(slot);
      }
      slot.textContent = '';
      const child = createFn();
      slot.appendChild(child.render());
      this.children.push(child);
      return slot;
    };

    const removeSlot = (selector) => {
      const slot = this.element.querySelector(selector);
      if (slot) {
        const childViews = this.children.filter(c => slot.contains(c.element));
        childViews.forEach(c => { c.destroy(); this.children = this.children.filter(v => v !== c); });
        slot.remove();
      }
    };

    if (this._isOverlayOpen) {
      ensureSlot('[data-slot="edit-form"]', () => new EditPostForm({ postId: this.props.post.id }));
    } else {
      removeSlot('[data-slot="edit-form"]');
    }

    if (this._commentFormView) {
      ensureSlot('[data-slot="comment-form"]', () => new CreateCommentForm({ postItem: this.props.post }));
    } else {
      removeSlot('[data-slot="comment-form"]');
    }

    if (this._repostFormView) {
      ensureSlot('[data-slot="repost-form"]', () => new CreateRepostForm({ post: this.props.post }));
    } else {
      removeSlot('[data-slot="repost-form"]');
    }
  }

  bindEvents() {
    if (this._postData) {
      this.delegate({
        'post-card': (e) => {
          e.stopPropagation();
          this._postData.handleNavigation();
        },
      });
      this.autoDispose(on(EVENT.POST_LIKE_CLICKED, this._handleLikeClick));
      this.autoDispose(on(EVENT.POST_EDIT_REQUESTED, (e) => {
        if (e?.detail?.postId === this.props.post.id) this._toggleEditForm();
      }));
      this.autoDispose(on(EVENT.POST_DELETE_REQUESTED, (e) => {
        if (e?.detail?.postId === this.props.post.id) this._postData.handleDeletePost();
      }));
      this.autoDispose(on(EVENT.FORM_CLOSED, (e) => {
        const formType = e?.detail?.formType;
        if (formType === 'editPost') this._isOverlayOpen = false;
        else if (formType === 'createRepost') this._repostFormView = false;
        else if (formType === 'createComment') this._commentFormView = false;
      }));
    }
  }
}

export function PostCard(props) {
  const instance = new PostCardView(props);
  return {
    mount(container) {
      instance._parentEl = container;
      container.appendChild(instance.render());
      return instance.element;
    },
    destroy() { instance.destroy(); }
  };
}

export default PostCard;
