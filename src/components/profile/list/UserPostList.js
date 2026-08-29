import PostCard from "@/components/feed/post/PostCard.js";
import PostReplyCard from "@/components/feed/post/PostReplyCard.js";
import RepostCard from "@/components/feed/repost/RepostCard.js";
import ErrorComponent from "@/components/shared/errors/ErrorComponent.js";
import InfinateScrollContainer from "@/components/shared/InfinateScrollContainer.js";
import LoaderStyled from "@/components/shared/LoaderStyled.js";
import { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId } from "@/services/data/usePostData.js";

/**
 * UserPostList - Fetches and displays a user's posts with pagination
 * @param {Object} options
 * @param {number|string} options.userId - User ID
 * @param {boolean} [options.isReposts] - Show reposts only
 * @param {boolean} [options.isSavedPosts] - Show saved posts only
 * @param {boolean} [options.isRepliedPosts] - Show replied posts only
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserPostList({
  userId,
  isReposts = false,
  isSavedPosts = false,
  isRepliedPosts = false
} = {}) {
  let root = null;
  let loaderInstance = null;
  let errorInstance = null;
  let scrollInstance = null;
  let postInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      loaderInstance = LoaderStyled();
      loaderInstance.mount(root);
      container.appendChild(root);

      const fetchFn = isRepliedPosts
        ? getRepliedPostsByUserId
        : isSavedPosts
          ? getSavedPostsByUserId
          : getPostsByUserId;

      fetchFn(userId).then((data) => {
        if (!root) return;
        loaderInstance?.destroy();
        loaderInstance = null;
        root.innerHTML = '';

        if (!data) {
          errorInstance = ErrorComponent({ message: 'Failed to load posts' });
          errorInstance.mount(root);
          return;
        }

        const content = data.pages ? data.pages.flatMap(page => page.content) : [];
        const filtered = content.filter(post => !!post.repost === isReposts);

        if (filtered.length === 0) {
          const emptyEl = document.createElement('div');
          emptyEl.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;padding:2rem;';
          const p = document.createElement('p');
          p.style.cssText = 'text-align:center;margin:0;color:#666;';
          p.textContent = 'No posts to display';
          emptyEl.appendChild(p);
          root.appendChild(emptyEl);
          return;
        }

        filtered.forEach((post) => {
          let postInstance;
          if (isRepliedPosts) {
            postInstance = PostReplyCard({ post, userId });
          } else if (!post.repost) {
            postInstance = PostCard({ post });
          } else {
            postInstance = RepostCard({ post });
          }

          if (postInstance) {
            postInstances.push(postInstance);
            const wrapper = document.createElement('div');
            postInstance.mount(wrapper);
            root.appendChild(wrapper);
          }
        });
      });
    },

    destroy() {
      postInstances.forEach(i => i?.destroy());
      postInstances = [];
      loaderInstance?.destroy();
      errorInstance?.destroy();
      scrollInstance?.destroy();
      root?.remove();
      root = null;
      loaderInstance = null;
      errorInstance = null;
      scrollInstance = null;
    }
  };
}

export default UserPostList;
