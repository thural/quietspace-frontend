import { BaseView } from '@/core/BaseView';
import { ReactionType } from '@/api/schemas/reaction';

/**
 * DislikeToggleView - Dislike button for posts
 */
export class DislikeToggleView extends BaseView {
  constructor({ userReaction = null } = {}) {
    super({ userReaction });
  }

  template() {
    const isDisliked = !!this.props.userReaction && this.props.userReaction.reactionType === ReactionType.DISLIKE;
    const svg = isDisliked
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20l8-8h-5V4H9v8H4z"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20l8-8h-5V4H9v8H4z"/></svg>';
    return `<div class="posticon cursor-pointer flex items-center" data-action="dislike">${svg}</div>`;
  }
}

export function DislikeToggle(props) {
  const instance = new DislikeToggleView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default DislikeToggle;
