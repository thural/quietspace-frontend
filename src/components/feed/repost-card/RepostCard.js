import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { PostSkeletonView } from '@/components/shared/PostSkeleton';
import { UserDetailsView } from '@/components/shared/UserDetails';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto';
import { PostMenuView } from '@/components/feed/post-menu/PostMenu';
import { PostCardView } from '@/components/feed/post-card/PostCard';

/**
 * RepostCardView - Repost card component (dumb view)
 * All business logic handled by RepostCardPresenter.
 */
export class RepostCardView extends BaseView {
  constructor({ post = null, isPostsLoading = false } = {}) {
    super({ post, isPostsLoading });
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
      const skeleton = new PostSkeletonView();
      this.element.appendChild(skeleton.render());
      this.children.push(skeleton);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: error.message || error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setRepostData(user, userData, post) {
    this._user = user;
    this._data = userData;
    this._post = post;

    if (!user || !this._data) {
      const skeleton = new PostSkeletonView();
      this.element.appendChild(skeleton.render());
      this.children.push(skeleton);
      return;
    }

    const headline = document.createElement('div');
    headline.style.cssText = 'display:flex;align-items:center;gap:0.5rem;';

    const repostIcon = document.createElement('div');
    repostIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>';
    headline.appendChild(repostIcon);

    const avatar = new UserAvatarPhotoView({ userId: user.id, size: '2rem' });
    headline.appendChild(avatar.render());
    this.children.push(avatar);

    const userDetailsWrapper = document.createElement('div');
    const details = new UserDetailsView({ user, scale: 5, isDisplayEmail: false });
    userDetailsWrapper.appendChild(details.render());
    headline.appendChild(userDetailsWrapper);
    this.children.push(details);

    const repostedText = document.createElement('span');
    repostedText.textContent = 'reposted';
    headline.appendChild(repostedText);

    const menu = new PostMenuView({ postId: post.repost.id, isRepost: true, ...userData });
    headline.appendChild(menu.render());
    this.children.push(menu);

    this.element.appendChild(headline);

    const textEl = document.createElement('p');
    textEl.textContent = post.repost.text;
    textEl.style.cssText = 'margin:0.5rem 0;font-size:0.875rem;';
    this.element.appendChild(textEl);

    const postCard = new PostCardView({ post, isMenuHidden: true });
    this.element.appendChild(postCard.render());
    this.children.push(postCard);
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
