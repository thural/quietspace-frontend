import { BaseView } from '@/core/BaseView';
import { ReactionType } from '@/api/schemas/reaction';

/**
 * LikeToggleView - Like button for posts
 */
export class LikeToggleView extends BaseView {
  constructor({ userReaction = null } = {}) {
    super({ userReaction });
  }

  template() {
    const isLiked = !!this.props.userReaction && this.props.userReaction.reactionType === ReactionType.LIKE;
    const svg = isLiked
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>';
    return `<div class="posticon cursor-pointer flex items-center" data-action="like">${svg}</div>`;
  }
}

export function LikeToggle(props) {
  const instance = new LikeToggleView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default LikeToggle;
