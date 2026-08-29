import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import PostSkeleton from "@/components/shared/PostSkeleton";
import UserDetails from "@/components/shared/UserDetails";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import { getUserById as useGetUserById } from "@/services/data/useUserData";
import { useRepost } from "@/services/hook/feed/useRepost";
import { isRepost } from "@/utils/typeUtils";
import PostMenu from "../fragments/PostMenu";
import PostCard from "../post/PostCard";

/**
 * RepostCard - Repost card component
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {boolean} [options.isPostsLoading] - Is posts loading
 * @returns {{ mount: Function, destroy: Function }}
 */
export function RepostCard({ post = null, isPostsLoading = false } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'padding:0.5rem;border:1px solid #e9ecef;border-radius:0.5rem;margin:0.5rem 0;';

      try {
        if (!post.repost || !isRepost(post.repost)) throw new TypeError('object is not repost');
        const data = useRepost(post.repost);

        const { data: user, isLoading, isError, error } = useGetUserById(post.repost.userId);

        if (isError) {
          const errorComp = ErrorComponent({ message: error?.message || 'Failed to load user' });
          errorComp.mount(root);
          childInstances.push(errorComp);
        } else if (isPostsLoading || isLoading || user === undefined) {
          const skeleton = PostSkeleton();
          skeleton.mount(root);
          childInstances.push(skeleton);
        } else {
          const headline = document.createElement('div');
          headline.style.cssText = 'display:flex;align-items:center;gap:0.5rem;';

          const repostIcon = document.createElement('div');
          repostIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>';
          headline.appendChild(repostIcon);

          const avatarInstance = UserAvatarPhoto({ userId: user.id, size: '2rem' });
          avatarInstance.mount(headline);
          childInstances.push(avatarInstance);

          const userDetails = document.createElement('div');
          const detailsInstance = UserDetails({ user, scale: 5, isDisplayEmail: false });
          detailsInstance.mount(userDetails);
          headline.appendChild(userDetails);
          childInstances.push(detailsInstance);

          const repostedText = document.createElement('span');
          repostedText.textContent = 'reposted';
          headline.appendChild(repostedText);

          const menuInstance = PostMenu({ postId: post.repost.id, isRepost: true, ...data });
          menuInstance.mount(headline);
          childInstances.push(menuInstance);

          root.appendChild(headline);

          const textEl = document.createElement('p');
          textEl.textContent = post.repost.text;
          textEl.style.cssText = 'margin:0.5rem 0;font-size:0.875rem;';
          root.appendChild(textEl);

          const postCard = PostCard({ post, isMenuHidden: true });
          postCard.mount(root);
          childInstances.push(postCard);
        }
      } catch (error) {
        const errorComp = ErrorComponent({ message: error.message });
        errorComp.mount(root);
        childInstances.push(errorComp);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      childInstances.length = 0;
    }
  };
}

export default RepostCard;
