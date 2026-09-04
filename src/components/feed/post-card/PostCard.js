import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostHeaderView } from '@/components/feed/fragments/PostHeader';
import { PostContentView } from '@/components/feed/fragments/PostContent';
import { PostInteractionsView } from '@/components/feed/fragments/PostInteractions';
import { PostMenuView } from '@/components/feed/post-menu/PostMenu';
import EditPostForm from '@/components/feed/edit-post-form/EditPostForm';
import CreateCommentForm from '@/components/feed/create-comment-form/CreateCommentForm';
import CreateRepostForm from '@/components/feed/create-repost-form/CreateRepostForm';

/**
 * PostCardView - Full post card component
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to PostCardPresenter.
 */
export class PostCardView extends BaseView {
  constructor(props = {}) {
    super(props);
    this._postData = null;
    this._error = null;
    this._formState = {
      showEditForm: false,
      showCommentForm: false,
      showRepostForm: false,
      showShareForm: false,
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
        toggleShareForm: () => this.props.onToggleShareForm?.(),
        toggleCommentForm: () => this.props.onToggleCommentForm?.(),
        toggleRepostForm: () => this.props.onToggleRepostForm?.(),
      });
      this.element.appendChild(interactions.render());
      this.children.push(interactions);
    }

    if (this._formState.showEditForm) {
      const editForm = new EditPostForm({ postId: this.props.post.id });
      this.element.appendChild(editForm.render());
      this.children.push(editForm);
    }

    if (this._formState.showCommentForm) {
      const commentForm = new CreateCommentForm({ postItem: this.props.post });
      this.element.appendChild(commentForm.render());
      this.children.push(commentForm);
    }

    if (this._formState.showRepostForm) {
      const repostForm = new CreateRepostForm({ post: this.props.post });
      this.element.appendChild(repostForm.render());
      this.children.push(repostForm);
    }
  }

  bindEvents() {
    if (this._postData) {
      this.delegate({
        'post-card': (e) => {
          e.stopPropagation();
          this.props.onPostClick?.();
        },
      });
    }
  }

  setPostData(postData) {
    this._postData = postData;
  }

  setError(error) {
    this._error = error;
  }

  setFormState(formState) {
    this._formState = formState;
    this._patchFormSlots();
  }

  _patchFormSlots() {
    if (!this._postData || !this.element) return;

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

    if (this._formState.showEditForm) {
      ensureSlot('[data-slot="edit-form"]', () => new EditPostForm({ postId: this.props.post.id }));
    } else {
      removeSlot('[data-slot="edit-form"]');
    }

    if (this._formState.showCommentForm) {
      ensureSlot('[data-slot="comment-form"]', () => new CreateCommentForm({ postItem: this.props.post }));
    } else {
      removeSlot('[data-slot="comment-form"]');
    }

    if (this._formState.showRepostForm) {
      ensureSlot('[data-slot="repost-form"]', () => new CreateRepostForm({ post: this.props.post }));
    } else {
      removeSlot('[data-slot="repost-form"]');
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
