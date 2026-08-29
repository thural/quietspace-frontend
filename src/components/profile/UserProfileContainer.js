import ErrorComponent from "@/components/shared/errors/ErrorComponent.js";
import DefaultContainer from "@/components/shared/DefaultContainer.js";
import LoaderStyled from "@/components/shared/LoaderStyled.js";
import UserConnections from "./connections/UserConnections.js";
import FollowsSection from "./follow-section/FollowSection.js";
import ProfileControls from "./profile-controls/ProfileControls.js";
import UserProfileTabs from "./tabs/UserProfileTabs.js";
import UserDetailsSection from "./user-details/UserDetailsSection.js";
import OutlineButton from "@/components/shared/buttons/OutlineButton.js";
import { getSignedUser } from "@/api/queries/useUserQueryCache.js";
import { getFollowers, getFollowings } from "@/services/data/useUserData.js";
import { getPostsByUserId } from "@/services/data/usePostData.js";
import { emit, EVENT } from "@/core/EventBus.js";

/**
 * UserProfileContainer - Displays the current user's own profile
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserProfileContainer() {
  let root = null;
  let errorInstance = null;
  let loaderInstance = null;
  let containerInstance = null;
  let detailsInstance = null;
  let followsInstance = null;
  let controlsInstance = null;
  let tabsInstance = null;
  let followingsOverlay = null;
  let followersOverlay = null;
  let viewFollowers = false;
  let viewFollowings = false;
  const signoutListeners = [];

  return {
    mount(container) {
      root = document.createElement('div');
      loaderInstance = LoaderStyled();
      loaderInstance.mount(root);
      container.appendChild(root);

      const loadData = async () => {
        try {
          const signedUser = getSignedUser();
          if (!signedUser) throw new Error('User not authenticated');

          const [userPosts, followers, followings] = await Promise.all([
            getPostsByUserId(signedUser.id),
            getFollowers(signedUser.id),
            getFollowings(signedUser.id)
          ]);

          if (!root) return;

          const followingsCount = followings?.pages?.[0]?.page?.totalElements ?? 0;
          const followersCount = followers?.pages?.[0]?.page?.totalElements ?? 0;

          loaderInstance?.destroy();
          loaderInstance = null;
          root.innerHTML = '';

          containerInstance = DefaultContainer();
          containerInstance.mount(root);
          const containerEl = root.firstChild;

          detailsInstance = UserDetailsSection({ user: signedUser });
          detailsInstance.mount(containerEl);

          const toggleFollowers = () => {
            viewFollowers = !viewFollowers;
            if (viewFollowers && followersCount) {
              showFollowersOverlay(followers, followersCount);
            } else {
              hideFollowersOverlay();
            }
          };

          const toggleFollowings = () => {
            viewFollowings = !viewFollowings;
            if (viewFollowings && followingsCount) {
              showFollowingsOverlay(followings, followingsCount);
            } else {
              hideFollowingsOverlay();
            }
          };

          followsInstance = FollowsSection({
            followingsCount,
            followersCount,
            toggleFollowings,
            toggleFollowers,
            children: []
          });
          const followsEl = followsInstance.mount(containerEl);

          const signoutBtn = document.createElement('div');
          signoutBtn.style.cssText = 'padding:0;width:2.5rem;height:2.5rem;display:flex;box-sizing:border-box;align-items:center;justify-content:center;border-radius:50%;background:#f5f5f5;cursor:pointer;';
          signoutBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
          const signoutHandler = () => emit(EVENT.ROUTE_NAVIGATE, '/signout');
          signoutBtn.addEventListener('click', signoutHandler);
          signoutListeners.push({ el: signoutBtn, handler: signoutHandler });
          followsEl.appendChild(signoutBtn);

          controlsInstance = ProfileControls();
          const controlsEl = controlsInstance.mount(containerEl);

          const editBtn = OutlineButton({ name: 'Edit Profile' });
          const editLink = document.createElement('a');
          editLink.href = '/settings';
          editLink.style.cssText = 'width:100%;text-decoration:none;';
          editBtn.mount(editLink);
          controlsEl.appendChild(editLink);

          tabsInstance = UserProfileTabs({ userId: signedUser.id });
          tabsInstance.mount(containerEl);

          function showFollowingsOverlay(followingsFetch, count) {
            if (followingsOverlay) return;
            const connectionsFetch = {
              isLoading: false,
              data: followingsFetch,
              pages: followingsFetch?.pages ?? []
            };
            followingsOverlay = UserConnections({
              userFetch: connectionsFetch,
              title: 'followings',
              toggleView: toggleFollowings
            });
            const wrapper = document.createElement('div');
            followingsOverlay.mount(wrapper);
            containerEl.appendChild(wrapper);
          }

          function hideFollowingsOverlay() {
            followingsOverlay?.destroy();
            followingsOverlay = null;
          }

          function showFollowersOverlay(followersFetch, count) {
            if (followersOverlay) return;
            const connectionsFetch = {
              isLoading: false,
              data: followersFetch,
              pages: followersFetch?.pages ?? []
            };
            followersOverlay = UserConnections({
              userFetch: connectionsFetch,
              title: 'followers',
              toggleView: toggleFollowers
            });
            const wrapper = document.createElement('div');
            followersOverlay.mount(wrapper);
            containerEl.appendChild(wrapper);
          }

          function hideFollowersOverlay() {
            followersOverlay?.destroy();
            followersOverlay = null;
          }
        } catch (error) {
          if (!root) return;
          loaderInstance?.destroy();
          root.innerHTML = '';
          errorInstance = ErrorComponent({ message: `error loading user profile data: ${error.message}` });
          errorInstance.mount(root);
        }
      };

      loadData();
    },

    destroy() {
      signoutListeners.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      signoutListeners.length = 0;
      followingsOverlay?.destroy();
      followersOverlay?.destroy();
      detailsInstance?.destroy();
      followsInstance?.destroy();
      controlsInstance?.destroy();
      tabsInstance?.destroy();
      errorInstance?.destroy();
      loaderInstance?.destroy();
      containerInstance?.destroy();
      root?.remove();
      root = null;
      errorInstance = null;
      loaderInstance = null;
      containerInstance = null;
      detailsInstance = null;
      followsInstance = null;
      controlsInstance = null;
      tabsInstance = null;
      followingsOverlay = null;
      followersOverlay = null;
    }
  };
}

export default UserProfileContainer;
