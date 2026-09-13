import { BaseView } from '@/core/BaseView';

/**
 * PrivateBlockView - Displays private content message with icon
 */
export class PrivateBlockView extends BaseView {
  constructor({ message = 'private content' } = {}) {
    super({ message });
  }

  template() {
    return `
      <div class="private-block">
        <div class="private-block__inner">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <h4 class="private-block__message"></h4>
        </div>
      </div>
    `;
  }

  mountChildren() {
    Object.assign(this.element.style, {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      width: '100%', padding: '2rem',
    });
    const inner = this.$('.private-block__inner');
    Object.assign(inner.style, {
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
    });
    this.$('.private-block__message').textContent = this.props.message;
  }
}

export function PrivateBlock(props) {
  const instance = new PrivateBlockView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PrivateBlock;
