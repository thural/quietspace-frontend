import ErrorComponent from "@/components/shared/errors/ErrorComponent.js";
import Overlay from "@/components/shared/Overlay.js";
import DefaultContainer from "@/components/shared/DefaultContainer.js";
import FollowToggle from "@/components/shared/FollowToggle.js";
import LoaderStyled from "@/components/shared/LoaderStyled.js";
import UserConnections from "./connections/UserConnections.js";
import FollowsSection from "./follow-section/FollowSection.js";
import ProfileControls from "./profile-controls/ProfileControls.js";
import ProfileTabs from "./tabs/ProfileTabs.js";
import UserDetailsSection from "./user-details/UserDetailsSection.js";
import { getUserById, getFollowers, getFollowings } from "@/services/data/useUserData.js";
import { getPostsByUserId } from "@/services/data/usePostData.js";
import { getSignedUser } from "@/api/queries/useUserQueryCache.js";

/**
 * ProfileContainer - Displays another user's profile with posts, followers, followings
 * @param {Object} options
 * @param {string} options.userId - The user ID to display
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ProfileContainer({ userId } = {}) {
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
  let userData = null;
  let followersData = null;
  let followingsData = null;

  return {
    mount(container) {
      if (userId === undefined) {
        errorInstance = ErrorComponent({ message: 'userId is undefined' });
        errorInstance.mount(container);
        return;
      }

      root = document.createElement('div');
      loaderInstance = LoaderStyled();
      loaderInstance.mount(root);
      container.appendChild(root);

      const loadData = async () => {
        try {
          const [user, followers, followings, userPosts] = await Promise.all([
            getUserById(userId),
            getFollowers(userId),
            getFollowings(userId),
            getPostsByUserId(userId)
          ]);

          if (!root) return;

          userData = user;
          followersData = followers;
          followingsData = followings;

          const signedUser = getSignedUser();
          const isFollowing = followers?.pages
            ? followers.pages.flatMap(p => p.content).some(u => u.id === signedUser?.id)
            : false;
          const isHasAccess = !user?.isPrivateAccount || isFollowing;

          const postsCount = userPosts?.pages?.[0]?.page?.totalElements ?? 0;
          const followingsCount = followings?.pages?.[0]?.page?.totalElements ?? 0;
          const followersCount = followers?.pages?.[0]?.page?.totalElements ?? 0;

          loaderInstance?.destroy();
          loaderInstance = null;
          root.innerHTML = '';

          containerInstance = DefaultContainer();
          containerInstance.mount(root);
          const containerEl = root.firstChild;

          detailsInstance = UserDetailsSection({ user });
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
            userId,
            postsCount,
            followingsCount,
            followersCount,
            toggleFollowings,
            toggleFollowers
          });
          followsInstance.mount(containerEl);

          controlsInstance = ProfileControls();
          const controlsEl = controlsInstance.mount(containerEl);

          const followToggleInstance = FollowToggle({ user });
          followToggleInstance.mount(controlsEl);

          if (isHasAccess) {
            tabsInstance = ProfileTabs({ userId });
            tabsInstance.mount(containerEl);
          } else {
            const privateBlock = document.createElement('div');
            privateBlock.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1rem;padding:2rem;';
            const msg = document.createElement('h4');
            msg.textContent = 'this account is private';
            privateBlock.appendChild(msg);
            const hint = document.createElement('p');
            hint.textContent = 'follow user to see their content';
            privateBlock.appendChild(hint);
            const privateFollow = FollowToggle({ user });
            privateFollow.mount(privateBlock);
            containerEl.appendChild(privateBlock);
          }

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

export default ProfileContainer;
