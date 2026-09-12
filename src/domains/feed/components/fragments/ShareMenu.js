import { BaseView } from '@/core/BaseView';
import { createDelegationTracker } from '@/core/delegation';

export class ShareMenuView extends BaseView {
  constructor({ handleShareClick = null, handleRepostClick = null, createListMenu = null } = {}) {
    super({ handleShareClick, handleRepostClick, createListMenu });
  }

  template() {
    return `<div class="share-menu" style="position:relative;"></div>`;
  }

  mountChildren() {
    const menuIcon = document.createElement('div');
    menuIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';

    const shareWrapper = document.createElement('div');
    const share = document.createElement('div');
    share.dataset.action = 'send';
    share.textContent = 'Send';
    share.style.cursor = 'pointer';
    shareWrapper.appendChild(share);

    const repostWrapper = document.createElement('div');
    const repost = document.createElement('div');
    repost.dataset.action = 'repost';
    repost.textContent = 'Repost';
    repost.style.cursor = 'pointer';
    repostWrapper.appendChild(repost);

    if (this.props.createListMenu) {
      const menu = this.props.createListMenu({ menuIcon, children: [shareWrapper, repostWrapper] });
      if (menu.mount) {
        menu.mount(this.element);
      } else if (menu.render) {
        this.element.appendChild(menu.render());
      }
      this.children.push(menu);
    }
  }

  bindEvents() {
    const tracker = createDelegationTracker(this.element, {
      send: () => this.props.handleShareClick?.(),
      repost: () => this.props.handleRepostClick?.(),
    });
    tracker.attach();
    this.autoDispose(() => tracker.detach());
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
