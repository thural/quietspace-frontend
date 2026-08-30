import { BaseView } from '@/core/BaseView';
import { parseCount } from '@/utils/stringUtils';

/**
 * PostStatsView - Displays post statistics
 */
export class PostStatsView extends BaseView {
  constructor({ post = null, commentCount = 0 } = {}) {
    super({ post, commentCount });
  }

  template() {
    return `<div class="postStats"></div>`;
  }

  mountChildren() {
    const { likeCount, dislikeCount } = this.props.post || {};
    this.element.style.cssText = 'display:flex;opacity:0.75;margin-left:auto;gap:0.5rem;font-size:0.85rem;';

    if (likeCount > 0) {
      const el = document.createElement('span');
      el.textContent = `${parseCount(likeCount)} likes`;
      this.element.appendChild(el);
    }
    if (dislikeCount > 0) {
      const el = document.createElement('span');
      el.textContent = `${parseCount(dislikeCount)} dislikes`;
      this.element.appendChild(el);
    }
    if (this.props.commentCount > 0) {
      const el = document.createElement('span');
      el.textContent = `${parseCount(this.props.commentCount)} comments`;
      this.element.appendChild(el);
    }
  }
}

export function PostStats(props) {
  const instance = new PostStatsView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostStats;
