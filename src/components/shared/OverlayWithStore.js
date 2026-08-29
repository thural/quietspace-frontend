import { viewStore } from '@/services/store/zustand.js';

/**
 * OverlayWithStore - An overlay that uses viewStore for state
 * @param {Object} options
 * @param {Object} [options.closable] - Closable config to pass to setViewData
 * @returns {{ mount: Function, destroy: Function }}
 */
export function OverlayWithStore({ closable = null } = {}) {
  let root = null;
  let handleClick = null;

  return {
    mount(container) {
      const { data: viewState, setViewData } = viewStore.getState();
      root = document.createElement('div');
      root.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:3;display:block;backdrop-filter:blur(32px);background:rgba(128,128,128,0.1);';

      const active = closable !== undefined && closable !== null;
      if (active) {
        handleClick = () => setViewData(viewState, { overlay: false, ...closable });
        root.addEventListener('click', handleClick);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) root.removeEventListener('click', handleClick);
      root?.remove();
      root = null;
      handleClick = null;
    }
  };
}

export default OverlayWithStore;
