import { BaseView } from '@/core/BaseView';

/**
 * CommentToggleView - Comment toggle button
 */
export class CommentToggleView extends BaseView {
  constructor({ hasCommented = false } = {}) {
    super({ hasCommented });
  }

  template() {
    const svg = this.props.hasCommented
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
    return `<div class="cursor-pointer flex items-center" data-action="comment">${svg}</div>`;
  }
}

export function CommentToggle(props) {
  const instance = new CommentToggleView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentToggle;
