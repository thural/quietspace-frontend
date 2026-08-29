import ErrorComponent from "@/components/shared/errors/ErrorComponent.js";
import { getNotifications } from "@/services/data/useNotificationData.js";
import DefaultContainer from "@/components/shared/DefaultContainer.js";
import LoaderStyled from "@/components/shared/LoaderStyled.js";
import { emit, EVENT } from "@/core/EventBus.js";

/**
 * NotificationContainer - Wrapper for notification pages with category tabs
 * @param {Object} options
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NotificationContainer({ children = [] } = {}) {
  let root = null;
  let errorInstance = null;
  let loaderInstance = null;
  let containerInstance = null;
  let buttons = [];
  let currentValue = '/notification/all';

  const tabs = [
    { label: 'all', value: '/notification/all' },
    { label: 'requests', value: '/notification/requests' },
    { label: 'replies', value: '/notification/replies' },
    { label: 'reposts', value: '/notification/reposts' },
    { label: 'mentions', value: '/notification/mentions' },
  ];

  return {
    mount(container) {
      root = document.createElement('div');

      loaderInstance = LoaderStyled();
      loaderInstance.mount(root);
      container.appendChild(root);

      getNotifications().then(() => {
        if (!root) return;
        loaderInstance?.destroy();
        loaderInstance = null;
        root.innerHTML = '';

        const controlPanel = document.createElement('div');

        const segmentedControl = document.createElement('div');
        segmentedControl.style.cssText = 'display:flex;width:100%;z-index:1;border-radius:0.5rem;overflow:hidden;border:1px solid #ccc;';

        tabs.forEach(tab => {
          const btn = document.createElement('button');
          btn.textContent = tab.label;
          btn.dataset.value = tab.value;
          btn.style.cssText = 'flex:1;padding:0.5rem;border:none;cursor:pointer;font-size:0.875rem;background:transparent;color:#333;transition:background 0.2s;';
          if (tab.value === currentValue) {
            btn.style.background = 'rgba(32, 32, 32, 1)';
            btn.style.color = '#fff';
          }

          const handleTabClick = () => {
            currentValue = tab.value;
            segmentedControl.querySelectorAll('button').forEach(b => {
              b.style.background = 'transparent';
              b.style.color = '#333';
            });
            btn.style.background = 'rgba(32, 32, 32, 1)';
            btn.style.color = '#fff';
            emit(EVENT.ROUTE_NAVIGATE, tab.value);
          };

          btn.addEventListener('click', handleTabClick);
          buttons.push({ el: btn, handler: handleTabClick });
          segmentedControl.appendChild(btn);
        });

        controlPanel.appendChild(segmentedControl);

        const childArray = Array.isArray(children) ? children : [children];
        childArray.forEach(child => {
          if (child instanceof HTMLElement) controlPanel.appendChild(child);
        });

        containerInstance = DefaultContainer({ children: [controlPanel] });
        containerInstance.mount(root);
      });
    },

    destroy() {
      buttons.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      buttons = [];
      errorInstance?.destroy();
      loaderInstance?.destroy();
      containerInstance?.destroy();
      root?.remove();
      root = null;
      errorInstance = null;
      loaderInstance = null;
      containerInstance = null;
    }
  };
}

export default NotificationContainer;
