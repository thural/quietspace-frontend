import { BaseView } from '@/core/BaseView';

/**
 * TruncatedContentView - Truncated content with avatar
 */
export class TruncatedContentView extends BaseView {
  constructor({ text = '', Avatar = null } = {}) {
    super({ text, Avatar });
  }

  template() {
    return `
      <div class="truncated-content" style="display:flex;align-items:center;gap:0.75rem;padding:0.5rem;border-radius:0.5rem;">
        <p class="truncated-content__text" style="margin:0;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;white-space:nowrap;"></p>
      </div>
    `;
  }

  mountChildren() {
    if (this.props.Avatar instanceof HTMLElement) {
      this.element.insertBefore(this.props.Avatar, this.$('.truncated-content__text'));
    }
    this.$('.truncated-content__text').textContent = this.props.text;
  }
}

export function TruncatedContent(props) {
  const instance = new TruncatedContentView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TruncatedContent;
