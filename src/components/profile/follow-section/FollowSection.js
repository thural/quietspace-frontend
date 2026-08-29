import { escapeHtml } from "@/core/escapeHtml.js";

/**
 * FollowSection - Displays post/following/follower counts with toggle handlers
 * @param {Object} options
 * @param {number} [options.postsCount] - Number of posts
 * @param {number} [options.followingsCount] - Number of followings
 * @param {number} [options.followersCount] - Number of followers
 * @param {Function} [options.toggleFollowings] - Toggle followings view
 * @param {Function} [options.toggleFollowers] - Toggle followers view
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FollowSection({
  postsCount = 0,
  followingsCount = 0,
  followersCount = 0,
  toggleFollowings = null,
  toggleFollowers = null,
  children = []
} = {}) {
  let root = null;
  const listeners = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:0.875rem;margin:2rem 0;';

      const postsEl = document.createElement('p');
      postsEl.style.cssText = 'text-align:center;font-weight:600;font-size:1.1rem;cursor:pointer;margin:0;';
      postsEl.textContent = `${postsCount} posts`;
      root.appendChild(postsEl);

      const countsRow = document.createElement('div');
      countsRow.style.cssText = 'display:flex;justify-content:space-around;gap:2rem;';

      const followingsEl = document.createElement('p');
      followingsEl.style.cssText = 'text-align:center;font-size:1.1rem;cursor:pointer;font-weight:600;margin:0;';
      followingsEl.textContent = `${followingsCount} followings`;
      if (toggleFollowings) {
        const handler = () => toggleFollowings();
        followingsEl.addEventListener('click', handler);
        listeners.push({ el: followingsEl, handler });
      }
      countsRow.appendChild(followingsEl);

      const followersEl = document.createElement('p');
      followersEl.style.cssText = 'text-align:center;cursor:pointer;font-size:1.1rem;font-weight:600;margin:0;';
      followersEl.textContent = `${followersCount} followers`;
      if (toggleFollowers) {
        const handler = () => toggleFollowers();
        followersEl.addEventListener('click', handler);
        listeners.push({ el: followersEl, handler });
      }
      countsRow.appendChild(followersEl);

      root.appendChild(countsRow);

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });

      container.appendChild(root);
      return root;
    },

    destroy() {
      listeners.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      listeners.length = 0;
      root?.remove();
      root = null;
    }
  };
}

export default FollowSection;
