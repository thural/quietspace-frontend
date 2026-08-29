import ListMenu from "@/components/shared/ListMenu";
import Clickable from "@/components/shared/Clickable";

/**
 * ShareMenu - Share menu with send and repost options
 * @param {Object} options
 * @param {Function} [options.handleShareClick] - Share click handler
 * @param {Function} [options.handleRepostClick] - Repost click handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ShareMenu({ handleShareClick = null, handleRepostClick = null } = {}) {
  let root = null;
  let listMenuInstance = null;
  let display = 'block';

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.position = 'relative';

      const menuIcon = document.createElement('div');
      menuIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';

      const shareWrapper = document.createElement('div');
      const handleLocalShareClick = () => {
        handleShareClick?.();
        display = 'none';
      };
      const shareInstance = Clickable({ text: 'Send', handleClick: handleLocalShareClick });
      shareInstance.mount(shareWrapper);

      const repostWrapper = document.createElement('div');
      const handleLocalRepostClick = () => {
        handleRepostClick?.();
        display = 'none';
      };
      const repostInstance = Clickable({ text: 'Repost', handleClick: handleLocalRepostClick });
      repostInstance.mount(repostWrapper);

      listMenuInstance = ListMenu({ menuIcon, children: [shareWrapper, repostWrapper] });
      listMenuInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      listMenuInstance?.destroy();
      root?.remove();
      root = null;
      listMenuInstance = null;
    }
  };
}

export default ShareMenu;
