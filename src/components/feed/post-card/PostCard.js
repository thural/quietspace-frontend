import { BaseView } from '@/core/BaseView';

export class PostCardView extends BaseView {
  constructor({
    post = null, isBaseCard = false, isMenuHidden = false,
    onToggleShareForm, onToggleCommentForm, onToggleRepostForm, onPostClick,
    createErrorComponent = null,
    createPostHeader = null,
    createPostContent = null,
    createPostInteractions = null,
    createPostMenu = null,
    createEditPostForm = null,
    createCreateCommentForm = null,
    createCreateRepostForm = null,
  } = {}) {
    super({
      post, isBaseCard, isMenuHidden,
      onToggleShareForm, onToggleCommentForm, onToggleRepostForm, onPostClick,
      createErrorComponent, createPostHeader, createPostContent,
      createPostInteractions, createPostMenu, createEditPostForm,
      createCreateCommentForm, createCreateRepostForm,
    });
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
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: this._error.message });
        const wrapper = document.createElement('div');
        err.mount(wrapper);
        this.element.appendChild(wrapper);
        this.children.push(err);
      }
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
    if (this.props.createPostHeader) {
      const header = this.props.createPostHeader({ post: this.props.post });
      header.mount(headerWrapper);
      this.children.push(header);
    }

    if (!this.props.isMenuHidden && this.props.createPostMenu) {
      const menu = this.props.createPostMenu({ postId: this.props.post.id, isMutable });
      menu.mount(headerWrapper);
      this.children.push(menu);
    }

    this.element.appendChild(headerWrapper);

    if (this.props.createPostContent) {
      const content = this.props.createPostContent({ post: this.props.post, handleContentClick: handleNavigation });
      content.mount(this.element);
      this.children.push(content);
    }

    if (!this.props.isBaseCard && this.props.createPostInteractions) {
      const interactions = this.props.createPostInteractions({
        post: this.props.post, commentCount, hasCommented,
        toggleShareForm: () => this.props.onToggleShareForm?.(),
        toggleCommentForm: () => this.props.onToggleCommentForm?.(),
        toggleRepostForm: () => this.props.onToggleRepostForm?.(),
      });
      interactions.mount(this.element);
      this.children.push(interactions);
    }

    if (this._formState.showEditForm && this.props.createEditPostForm) {
      const editForm = this.props.createEditPostForm({ postId: this.props.post.id });
      editForm.mount(this.element);
      this.children.push(editForm);
    }

    if (this._formState.showCommentForm && this.props.createCreateCommentForm) {
      const commentForm = this.props.createCreateCommentForm({ postItem: this.props.post });
      commentForm.mount(this.element);
      this.children.push(commentForm);
    }

    if (this._formState.showRepostForm && this.props.createCreateRepostForm) {
      const repostForm = this.props.createCreateRepostForm({ post: this.props.post });
      repostForm.mount(this.element);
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
      if (child && child.mount) {
        child.mount(slot);
      } else if (child && child.render) {
        slot.appendChild(child.render());
      }
      this.children.push(child);
      return slot;
    };

    const removeSlot = (selector) => {
      const slot = this.element.querySelector(selector);
      if (slot) {
        const childViews = this.children.filter(c => slot.contains(c.element || slot));
        childViews.forEach(c => { if (c.destroy) c.destroy(); this.children = this.children.filter(v => v !== c); });
        slot.remove();
      }
    };

    if (this._formState.showEditForm) {
      ensureSlot('[data-slot="edit-form"]', () => this.props.createEditPostForm?.({ postId: this.props.post.id }));
    } else {
      removeSlot('[data-slot="edit-form"]');
    }

    if (this._formState.showCommentForm) {
      ensureSlot('[data-slot="comment-form"]', () => this.props.createCreateCommentForm?.({ postItem: this.props.post }));
    } else {
      removeSlot('[data-slot="comment-form"]');
    }

    if (this._formState.showRepostForm) {
      ensureSlot('[data-slot="repost-form"]', () => this.props.createCreateRepostForm?.({ post: this.props.post }));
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
