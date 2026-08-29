import UserCard from "@/components/shared/UserCard";

/**
 * PostHeader - Post header with user card and title
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostHeader({ post = null, children = [] } = {}) {
  let root = null;
  let userCardInstance = null;
  let childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.75rem;';

      const onClick = (e) => e.stopPropagation();
      root.addEventListener('click', onClick);

      userCardInstance = UserCard({ userId: post?.userId });
      userCardInstance.mount(root);

      const titleEl = document.createElement('h5');
      titleEl.textContent = post?.title || '';
      titleEl.style.cssText = 'margin:0;font-size:1rem;';
      root.appendChild(titleEl);

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) {
          root.appendChild(child);
        } else if (child && typeof child === 'object' && child.mount) {
          childInstances.push(child);
          child.mount(root);
        }
      });

      container.appendChild(root);
      return root;
    },

    destroy() {
      userCardInstance?.destroy();
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      userCardInstance = null;
      childInstances = [];
    }
  };
}

export default PostHeader;
