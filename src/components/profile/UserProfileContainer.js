import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { DefaultContainerView } from '@/components/shared/DefaultContainer.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { UserConnectionsView } from './connections/UserConnections.js';
import { FollowSectionView } from './follow-section/FollowSection.js';
import { ProfileControlsView } from './profile-controls/ProfileControls.js';
import { UserProfileTabsView } from './tabs/UserProfileTabs.js';
import { UserDetailsSectionView } from './user-details/UserDetailsSection.js';
import { OutlineButtonView } from '@/components/shared/buttons/OutlineButton.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { getFollowers, getFollowings } from '@/services/data/useUserData.js';
import { getPostsByUserId } from '@/services/data/usePostData.js';
import { emit, EVENT } from '@/core/EventBus.js';

export class UserProfileContainerView extends BaseView {
  constructor() {
    super();
    this._viewFollowers = false;
    this._viewFollowings = false;
    this._followingsOverlay = null;
    this._followersOverlay = null;
  }

  template() { return `<div class="user-profile-container"></div>`; }

  render() {
    this.element = document.createElement('div');

    const loader = new LoaderStyledView();
    this.element.appendChild(loader.render());
    this.children.push(loader);

    const loadData = async () => {
      try {
        const signedUser = getSignedUser();
        if (!signedUser) throw new Error('User not authenticated');

        const [userPosts, followers, followings] = await Promise.all([
          getPostsByUserId(signedUser.id),
          getFollowers(signedUser.id),
          getFollowings(signedUser.id)
        ]);

        if (!this.element) return;

        const followingsCount = followings?.pages?.[0]?.page?.totalElements ?? 0;
        const followersCount = followers?.pages?.[0]?.page?.totalElements ?? 0;

        loader.destroy();
        this.element.textContent = '';

        const container = new DefaultContainerView();
        this.element.appendChild(container.render());
        this.children.push(container);

        const details = new UserDetailsSectionView({ user: signedUser });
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

        const follows = new FollowSectionView({
          followingsCount,
          followersCount,
          toggleFollowings,
          toggleFollowers,
          children: []
        });
        container.element.appendChild(follows.render());
        this.children.push(follows);

        const signoutBtn = document.createElement('div');
        signoutBtn.style.cssText = 'padding:0;width:2.5rem;height:2.5rem;display:flex;box-sizing:border-box;align-items:center;justify-content:center;border-radius:50%;background:#f5f5f5;cursor:pointer;';
        signoutBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
        signoutBtn.addEventListener('click', () => emit(EVENT.ROUTE_NAVIGATE, '/signout'));
        follows.element.appendChild(signoutBtn);

        const controls = new ProfileControlsView();
        container.element.appendChild(controls.render());
        this.children.push(controls);

        const editBtn = new OutlineButtonView({ name: 'Edit Profile' });
        const editLink = document.createElement('a');
        editLink.href = '/settings';
        editLink.style.cssText = 'width:100%;text-decoration:none;';
        editLink.appendChild(editBtn.render());
        this.children.push(editBtn);
        controls.element.appendChild(editLink);

        const tabs = new UserProfileTabsView({ userId: signedUser.id });
        container.element.appendChild(tabs.render());
        this.children.push(tabs);
      } catch (error) {
        if (!this.element) return;
        loader.destroy();
        this.element.textContent = '';
        const err = new ErrorComponentView({ message: `error loading user profile data: ${error.message}` });
        this.element.appendChild(err.render());
        this.children.push(err);
      }
    };

    loadData();
    return this.element;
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

export function UserProfileContainer() {
  const instance = new UserProfileContainerView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default UserProfileContainer;
