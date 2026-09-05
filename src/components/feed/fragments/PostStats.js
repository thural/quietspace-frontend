import { BaseView } from '@/core/BaseView';
import { StringUtils } from '@/modules/utils/string';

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
    this._likeEl = null;
    this._dislikeEl = null;
    this._commentEl = null;

    const { likeCount, dislikeCount } = this.props.post || {};
    this.element.style.cssText = 'display:flex;opacity:0.75;margin-left:auto;gap:0.5rem;font-size:0.85rem;';

    if (likeCount > 0) {
      const el = document.createElement('span');
      el.textContent = `${StringUtils.parseCount(likeCount)} likes`;
      this.element.appendChild(el);
      this._likeEl = el;
    }
    if (dislikeCount > 0) {
      const el = document.createElement('span');
      el.textContent = `${StringUtils.parseCount(dislikeCount)} dislikes`;
      this.element.appendChild(el);
      this._dislikeEl = el;
    }
    if (this.props.commentCount > 0) {
      const el = document.createElement('span');
      el.textContent = `${StringUtils.parseCount(this.props.commentCount)} comments`;
      this.element.appendChild(el);
      this._commentEl = el;
    }
  }

  patchProps(prev, next) {
    const prevPost = prev.post || {};
    const nextPost = next.post || {};
    if (nextPost.likeCount !== prevPost.likeCount && this._likeEl) {
      this._likeEl.textContent = `${StringUtils.parseCount(nextPost.likeCount)} likes`;
    }
    if (nextPost.dislikeCount !== prevPost.dislikeCount && this._dislikeEl) {
      this._dislikeEl.textContent = `${StringUtils.parseCount(nextPost.dislikeCount)} dislikes`;
    }
    if (next.commentCount !== prev.commentCount && this._commentEl) {
      this._commentEl.textContent = `${StringUtils.parseCount(next.commentCount)} comments`;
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
