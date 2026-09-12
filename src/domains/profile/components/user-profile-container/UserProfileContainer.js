import { BaseView } from '@/core/BaseView';

export class UserProfileContainerView extends BaseView {
  constructor({
    createErrorComponent = null,
    createDefaultContainer = null,
    createLoaderStyled = null,
    createUserConnections = null,
    createFollowSection = null,
    createProfileControls = null,
    createUserProfileTabs = null,
    createUserDetailsSection = null,
    createOutlineButton = null,
    ...rest
  } = {}) {
    super({
      createErrorComponent,
      createDefaultContainer,
      createLoaderStyled,
      createUserConnections,
      createFollowSection,
      createProfileControls,
      createUserProfileTabs,
      createUserDetailsSection,
      createOutlineButton,
      ...rest
    });
    this._viewFollowers = false;
    this._viewFollowings = false;
    this._followingsOverlay = null;
    this._followersOverlay = null;
  }

  template() { return `<div class="user-profile-container"></div>`; }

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

  setProfileData({ followers, followings, signedUser }) {
    const followingsCount = followings?.pages?.[0]?.page?.totalElements ?? 0;
    const followersCount = followings?.pages?.[0]?.page?.totalElements ?? 0;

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
      const details = this.props.createUserDetailsSection({ user: signedUser });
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
      const follows = this.props.createFollowSection({
        followingsCount,
        followersCount,
        toggleFollowings,
        toggleFollowers,
      });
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

    if (this.props.createOutlineButton) {
      const editBtn = this.props.createOutlineButton({ name: 'Edit Profile' });
      const editLink = document.createElement('a');
      editLink.href = '/settings';
      editLink.style.cssText = 'width:100%;text-decoration:none;';
      const btnEl = document.createElement('div');
      editBtn.mount(btnEl);
      editLink.appendChild(btnEl);
      this.children.push(editBtn);
      if (this.children[this.children.length - 2]) {
        this.children[this.children.length - 2].element.appendChild(editLink);
      }
    }

    if (this.props.createUserProfileTabs) {
      const tabs = this.props.createUserProfileTabs({ userId: signedUser.id });
      const tabsEl = document.createElement('div');
      tabs.mount(tabsEl);
      containerEl.appendChild(tabsEl);
      this.children.push(tabs);
    }
  }

  render() {
    this.element = document.createElement('div');
    return this.element;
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

export function UserProfileContainer(props) {
  const instance = new UserProfileContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}

export default UserProfileContainer;
