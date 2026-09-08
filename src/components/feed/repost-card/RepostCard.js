import { BaseView } from '@/core/BaseView';

export class RepostCardView extends BaseView {
  constructor({
    post = null, isPostsLoading = false,
    createErrorComponent = null,
    createPostSkeleton = null,
    createUserDetails = null,
    createUserAvatarPhoto = null,
    createPostMenu = null,
    createPostCard = null,
  } = {}) {
    super({
      post, isPostsLoading,
      createErrorComponent, createPostSkeleton, createUserDetails,
      createUserAvatarPhoto, createPostMenu, createPostCard,
    });
    this._user = null;
    this._data = null;
    this._post = null;
  }

  template() {
    return `<div class="repost-card" style="padding:0.5rem;border:1px solid #e9ecef;border-radius:0.5rem;margin:0.5rem 0;"></div>`;
  }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      if (this.props.createPostSkeleton) {
        const skeleton = this.props.createPostSkeleton();
        skeleton.mount(this.element);
        this.children.push(skeleton);
      }
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: error.message || error.message });
        err.mount(this.element);
        this.children.push(err);
      }
    }
  }

  setRepostData(user, userData, post) {
    this._user = user;
    this._data = userData;
    this._post = post;

    if (!user || !this._data) {
      if (this.props.createPostSkeleton) {
        const skeleton = this.props.createPostSkeleton();
        skeleton.mount(this.element);
        this.children.push(skeleton);
      }
      return;
    }

    const headline = document.createElement('div');
    headline.style.cssText = 'display:flex;align-items:center;gap:0.5rem;';

    const repostIcon = document.createElement('div');
    repostIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1 4 4H3"/></svg>';
    headline.appendChild(repostIcon);

    if (this.props.createUserAvatarPhoto) {
      const avatar = this.props.createUserAvatarPhoto({ userId: user.id, size: '2rem' });
      avatar.mount(headline);
      this.children.push(avatar);
    }

    const userDetailsWrapper = document.createElement('div');
    if (this.props.createUserDetails) {
      const details = this.props.createUserDetails({ user, scale: 5, isDisplayEmail: false });
      details.mount(userDetailsWrapper);
      this.children.push(details);
    }
    headline.appendChild(userDetailsWrapper);

    const repostedText = document.createElement('span');
    repostedText.textContent = 'reposted';
    headline.appendChild(repostedText);

    if (this.props.createPostMenu) {
      const menu = this.props.createPostMenu({ postId: post.repost.id, isRepost: true, ...userData });
      menu.mount(headline);
      this.children.push(menu);
    }

    this.element.appendChild(headline);

    const textEl = document.createElement('p');
    textEl.textContent = post.repost.text;
    textEl.style.cssText = 'margin:0.5rem 0;font-size:0.875rem;';
    this.element.appendChild(textEl);

    if (this.props.createPostCard) {
      const postCard = this.props.createPostCard({ post, isMenuHidden: true });
      postCard.mount(this.element);
      this.children.push(postCard);
    }
  }

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText = 'padding:0.5rem;border:1px solid #e9ecef;border-radius:0.5rem;margin:0.5rem 0;';
    return this.element;
  }
}

export function RepostCard(props) {
  const instance = new RepostCardView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default RepostCard;
