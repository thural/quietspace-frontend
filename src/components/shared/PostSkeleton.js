/**
 * PostSkeleton - Loading skeleton for posts
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostSkeleton() {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'width:100%;margin:1rem;';
      root.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;">
          <div style="width:50px;height:50px;border-radius:50%;background:#e9ecef;"></div>
          <div style="flex:1;"><div style="height:12px;background:#e9ecef;border-radius:0.5rem;margin-bottom:0.5rem;width:40%;"></div><div style="height:10px;background:#e9ecef;border-radius:0.5rem;width:20%;"></div></div>
        </div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;width:70%;"></div>
      `;
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default PostSkeleton;
