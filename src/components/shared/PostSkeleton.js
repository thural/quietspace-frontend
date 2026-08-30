import { BaseView } from '@/core/BaseView';

/**
 * PostSkeletonView - Loading skeleton for posts
 */
export class PostSkeletonView extends BaseView {
  template() {
    return `
      <div class="post-skeleton" style="width:100%;margin:1rem;">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;">
          <div style="width:50px;height:50px;border-radius:50%;background:#e9ecef;"></div>
          <div style="flex:1;"><div style="height:12px;background:#e9ecef;border-radius:0.5rem;margin-bottom:0.5rem;width:40%;"></div><div style="height:10px;background:#e9ecef;border-radius:0.5rem;width:20%;"></div></div>
        </div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;width:70%;"></div>
      </div>
    `;
  }
}

export function PostSkeleton(props) {
  const instance = new PostSkeletonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostSkeleton;
