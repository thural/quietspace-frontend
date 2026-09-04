import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { DefaultContainerView } from '@/components/shared/DefaultContainer.js';
import { FollowToggleView } from '@/components/shared/follow-toggle/FollowToggle.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { UserConnectionsView } from '../connections/UserConnections.js';
import { FollowSectionView } from '../follow-section/FollowSection.js';
import { ProfileControlsView } from '../profile-controls/ProfileControls.js';
import { ProfileTabsView } from '../tabs/ProfileTabs.js';
import { UserDetailsSectionView } from '../user-details/UserDetailsSection.js';

export class ProfileContainerView extends BaseView {
  constructor({ userId } = {}) {
    super({ userId });
    this._viewFollowers = false;
    this._viewFollowings = false;
    this._followingsOverlay = null;
    this._followersOverlay = null;
  }

  template() { return `<div class="profile-container"></div>`; }

  setLoading(isLoading) {
    if (isLoading) {
      const loader = new LoaderStyledView();
      this.element.textContent = '';
      this.element.appendChild(loader.render());
      this.children.push(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `error loading user profile data: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setProfileData({ user, followers, followings, userPosts, signedUser }) {
    const isFollowing = followers?.pages
      ? followers.pages.flatMap(p => p.content).some(u => u.id === signedUser?.id)
      : false;
    const isHasAccess = !user?.isPrivateAccount || isFollowing;

    const followingsCount = followings?.pages?.[0]?.page?.totalElements ?? 0;
    const followersCount = followers?.pages?.[0]?.page?.totalElements ?? 0;
    const postsCount = userPosts?.pages?.[0]?.page?.totalElements ?? 0;

    this.element.textContent = '';

    const container = new DefaultContainerView();
    this.element.appendChild(container.render());
    this.children.push(container);

    const details = new UserDetailsSectionView({ user });
    container.element.appendChild(details.render());
    this.children.push(details);

    const toggleFollowers = () => {
      this._viewFollowers = !this._viewFollowers;
      if (this._viewFollowers && followersCount) {
        this._showFollowersOverlay(followers, followersCount, container.element);
      } else {
        this._hideFollowersOverlay();
      }
    };

    const toggleFollowings = () => {
      this._viewFollowings = !this._viewFollowings;
      if (this._viewFollowings && followingsCount) {
        this._showFollowingsOverlay(followings, followingsCount, container.element);
      } else {
        this._hideFollowingsOverlay();
      }
    };

    const follows = new FollowSectionView({ userId: this.props.userId, postsCount, followingsCount, followersCount, toggleFollowings, toggleFollowers });
    container.element.appendChild(follows.render());
    this.children.push(follows);

    const controls = new ProfileControlsView();
    container.element.appendChild(controls.render());
    this.children.push(controls);

    const followToggle = new FollowToggleView({ user });
    controls.element.appendChild(followToggle.render());
    this.children.push(followToggle);

    if (isHasAccess) {
      const tabs = new ProfileTabsView({ userId: this.props.userId });
      container.element.appendChild(tabs.render());
      this.children.push(tabs);
    } else {
      const privateBlock = document.createElement('div');
      privateBlock.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem;';
      const msg = document.createElement('h4');
      msg.textContent = 'this account is private';
      privateBlock.appendChild(msg);
      const hint = document.createElement('p');
      hint.textContent = 'follow user to see their content';
      privateBlock.appendChild(hint);
      const privateFollow = new FollowToggleView({ user });
      privateBlock.appendChild(privateFollow.render());
      this.children.push(privateFollow);
      container.element.appendChild(privateBlock);
    }
  }

  render() {
    this.element = document.createElement('div');
    return this.element;
  }

  toggleFollowers() {
    this._viewFollowers = !this._viewFollowers;
    if (!this._viewFollowers) {
      this._hideFollowersOverlay();
    }
  }

  toggleFollowings() {
    this._viewFollowings = !this._viewFollowings;
    if (!this._viewFollowings) {
      this._hideFollowingsOverlay();
    }
  }

  _showFollowingsOverlay(followingsFetch, count, parent) {
    if (this._followingsOverlay) return;
    this._followingsOverlay = new UserConnectionsView({
      userFetch: { isLoading: false, data: followingsFetch, pages: followingsFetch?.pages ?? [] },
      title: 'followings',
      toggleView: () => {}
    });
    parent.appendChild(this._followingsOverlay.render());
    this.children.push(this._followingsOverlay);
  }

  _hideFollowingsOverlay() {
    if (this._followingsOverlay) {
      this._followingsOverlay.destroy();
      this.children = this.children.filter(c => c !== this._followingsOverlay);
      this._followingsOverlay = null;
    }
  }

  _showFollowersOverlay(followersFetch, count, parent) {
    if (this._followersOverlay) return;
    this._followersOverlay = new UserConnectionsView({
      userFetch: { isLoading: false, data: followersFetch, pages: followersFetch?.pages ?? [] },
      title: 'followers',
      toggleView: () => {}
    });
    parent.appendChild(this._followersOverlay.render());
    this.children.push(this._followersOverlay);
  }

  _hideFollowersOverlay() {
    if (this._followersOverlay) {
      this._followersOverlay.destroy();
      this.children = this.children.filter(c => c !== this._followersOverlay);
      this._followersOverlay = null;
    }
  }
}

export function ProfileContainer(props) {
  const instance = new ProfileContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ProfileContainer;
