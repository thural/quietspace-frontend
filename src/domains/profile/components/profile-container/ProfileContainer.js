import { BaseView } from '@/core/BaseView';

export class ProfileContainerView extends BaseView {
  constructor({
    userId,
    createErrorComponent = null,
    createDefaultContainer = null,
    createFollowToggle = null,
    createLoaderStyled = null,
    createUserConnections = null,
    createFollowSection = null,
    createProfileControls = null,
    createProfileTabs = null,
    createUserDetailsSection = null,
  } = {}) {
    super({
      userId,
      createErrorComponent,
      createDefaultContainer,
      createFollowToggle,
      createLoaderStyled,
      createUserConnections,
      createFollowSection,
      createProfileControls,
      createProfileTabs,
      createUserDetailsSection,
    });
    this._viewFollowers = false;
    this._viewFollowings = false;
    this._followingsOverlay = null;
    this._followersOverlay = null;
  }

  template() { return `<div class="profile-container"></div>`; }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        const wrapper = document.createElement('div');
        loader.mount(wrapper);
        this.element.appendChild(wrapper);
        this.children.push(loader);
      }
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: `error loading user profile data: ${error.message || error}` });
        const wrapper = document.createElement('div');
        err.mount(wrapper);
        this.element.appendChild(wrapper);
        this.children.push(err);
      }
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

    let containerEl = this.element;
    if (this.props.createDefaultContainer) {
      const container = this.props.createDefaultContainer();
      const wrapper = document.createElement('div');
      container.mount(wrapper);
      this.element.appendChild(wrapper);
      this.children.push(container);
      containerEl = wrapper.firstElementChild || wrapper;
    }

    if (this.props.createUserDetailsSection) {
      const details = this.props.createUserDetailsSection({ user });
      const detailsEl = document.createElement('div');
      details.mount(detailsEl);
      containerEl.appendChild(detailsEl);
      this.children.push(details);
    }

    const toggleFollowers = () => {
      this._viewFollowers = !this._viewFollowers;
      if (this._viewFollowers && followersCount) {
        this._showFollowersOverlay(followers, followersCount, containerEl);
      } else {
        this._hideFollowersOverlay();
      }
    };

    const toggleFollowings = () => {
      this._viewFollowings = !this._viewFollowings;
      if (this._viewFollowings && followingsCount) {
        this._showFollowingsOverlay(followings, followingsCount, containerEl);
      } else {
        this._hideFollowingsOverlay();
      }
    };

    if (this.props.createFollowSection) {
      const follows = this.props.createFollowSection({ userId: this.props.userId, postsCount, followingsCount, followersCount, toggleFollowings, toggleFollowers });
      const followsEl = document.createElement('div');
      follows.mount(followsEl);
      containerEl.appendChild(followsEl);
      this.children.push(follows);
    }

    if (this.props.createProfileControls) {
      const controls = this.props.createProfileControls();
      const controlsEl = document.createElement('div');
      controls.mount(controlsEl);
      containerEl.appendChild(controlsEl);
      this.children.push(controls);
    }

    if (this.props.createFollowToggle) {
      const followToggle = this.props.createFollowToggle({ user });
      const toggleEl = document.createElement('div');
      followToggle.mount(toggleEl);
      if (this.children[this.children.length - 1]) {
        this.children[this.children.length - 1].element.appendChild(toggleEl);
      }
      this.children.push(followToggle);
    }

    if (isHasAccess) {
      if (this.props.createProfileTabs) {
        const tabs = this.props.createProfileTabs({ userId: this.props.userId });
        const tabsEl = document.createElement('div');
        tabs.mount(tabsEl);
        containerEl.appendChild(tabsEl);
        this.children.push(tabs);
      }
    } else {
      const privateBlock = document.createElement('div');
      privateBlock.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem;';
      const msg = document.createElement('h4');
      msg.textContent = 'this account is private';
      privateBlock.appendChild(msg);
      const hint = document.createElement('p');
      hint.textContent = 'follow user to see their content';
      privateBlock.appendChild(hint);
      if (this.props.createFollowToggle) {
        const privateFollow = this.props.createFollowToggle({ user });
        const privateFollowEl = document.createElement('div');
        privateFollow.mount(privateFollowEl);
        privateBlock.appendChild(privateFollowEl);
        this.children.push(privateFollow);
      }
      containerEl.appendChild(privateBlock);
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
    if (this.props.createUserConnections) {
      this._followingsOverlay = this.props.createUserConnections({
        userFetch: { isLoading: false, data: followingsFetch, pages: followingsFetch?.pages ?? [] },
        title: 'followings',
        toggleView: () => {}
      });
      const overlayEl = document.createElement('div');
      this._followingsOverlay.mount(overlayEl);
      parent.appendChild(overlayEl);
      this.children.push(this._followingsOverlay);
    }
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
    if (this.props.createUserConnections) {
      this._followersOverlay = this.props.createUserConnections({
        userFetch: { isLoading: false, data: followersFetch, pages: followersFetch?.pages ?? [] },
        title: 'followers',
        toggleView: () => {}
      });
      const overlayEl = document.createElement('div');
      this._followersOverlay.mount(overlayEl);
      parent.appendChild(overlayEl);
      this.children.push(this._followersOverlay);
    }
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
