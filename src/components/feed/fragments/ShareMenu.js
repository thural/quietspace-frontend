import { BaseView } from '@/core/BaseView';
import { ListMenuView } from '@/components/shared/ListMenu';
import { ClickableView } from '@/components/shared/Clickable';

/**
 * ShareMenuView - Share menu with send and repost options
 */
export class ShareMenuView extends BaseView {
  constructor({ handleShareClick = null, handleRepostClick = null } = {}) {
    super({ handleShareClick, handleRepostClick });
  }

  template() {
    return `<div class="share-menu" style="position:relative;"></div>`;
  }

  mountChildren() {
    const menuIcon = document.createElement('div');
    menuIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';

    const shareWrapper = document.createElement('div');
    const share = new ClickableView({ text: 'Send', handleClick: () => this.props.handleShareClick?.() });
    shareWrapper.appendChild(share.render());
    this.children.push(share);

    const repostWrapper = document.createElement('div');
    const repost = new ClickableView({ text: 'Repost', handleClick: () => this.props.handleRepostClick?.() });
    repostWrapper.appendChild(repost.render());
    this.children.push(repost);

    const menu = new ListMenuView({ menuIcon, children: [shareWrapper, repostWrapper] });
    this.element.appendChild(menu.render());
    this.children.push(menu);
  }
}

export function ShareMenu(props) {
  const instance = new ShareMenuView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ShareMenu;
