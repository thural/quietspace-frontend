import { BaseView } from '@/core/BaseView';

/**
 * PostMessageSkeletonView - Loading skeleton for messages
 */
export class PostMessageSkeletonView extends BaseView {
  constructor({ style = {} } = {}) {
    super({ style });
  }

  template() {
    return `
      <div class="post-message-skeleton" style="min-width:172px;height:256px;">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;">
          <div style="width:50px;height:50px;border-radius:50%;background:#e9ecef;"></div>
        </div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;margin-bottom:0.5rem;"></div>
        <div style="height:8px;background:#e9ecef;border-radius:1rem;width:70%;"></div>
      </div>
    `;
  }

  mountChildren() {
    Object.assign(this.element.style, this.props.style);
  }
}

export function PostMessageSkeleton(props) {
  const instance = new PostMessageSkeletonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostMessageSkeleton;
