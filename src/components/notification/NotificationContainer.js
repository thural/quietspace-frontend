import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { getNotifications } from '@/services/data/useNotificationData.js';
import { DefaultContainerView } from '@/components/shared/DefaultContainer.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { emit, EVENT } from '@/core/EventBus.js';

export class NotificationContainerView extends BaseView {
  constructor({ children = [] } = {}) {
    super({ children });
    this._currentValue = '/notification/all';
    this._buttons = [];
    this._loader = null;
    this._container = null;
  }

  template() { return `<div class="notification-container"></div>`; }

  render() {
    this.element = document.createElement('div');

    this._loader = new LoaderStyledView();
    this.element.appendChild(this._loader.render());
    this.children.push(this._loader);

    getNotifications().then(() => {
      if (!this.element) return;
      this._loader.destroy();
      this._loader = null;
      this.element.textContent = '';

      const tabs = [
        { label: 'all', value: '/notification/all' },
        { label: 'requests', value: '/notification/requests' },
        { label: 'replies', value: '/notification/replies' },
        { label: 'reposts', value: '/notification/reposts' },
        { label: 'mentions', value: '/notification/mentions' },
      ];

      const controlPanel = document.createElement('div');
      const segmentedControl = document.createElement('div');
      segmentedControl.style.cssText = 'display:flex;width:100%;z-index:1;border-radius:0.5rem;overflow:hidden;border:1px solid #ccc;';

      tabs.forEach(tab => {
        const btn = document.createElement('button');
        btn.textContent = tab.label;
        btn.dataset.value = tab.value;
        btn.style.cssText = 'flex:1;padding:0.5rem;border:none;cursor:pointer;font-size:0.875rem;background:transparent;color:#333;transition:background 0.2s;';
        if (tab.value === this._currentValue) {
          btn.style.background = 'rgba(32, 32, 32, 1)';
          btn.style.color = '#fff';
        }

        const handleTabClick = () => {
          this._currentValue = tab.value;
          segmentedControl.querySelectorAll('button').forEach(b => {
            b.style.background = 'transparent';
            b.style.color = '#333';
          });
          btn.style.background = 'rgba(32, 32, 32, 1)';
          btn.style.color = '#fff';
          emit(EVENT.ROUTE_NAVIGATE, tab.value);
        };

        btn.addEventListener('click', handleTabClick);
        this._buttons.push({ el: btn, handler: handleTabClick });
        segmentedControl.appendChild(btn);
      });

      controlPanel.appendChild(segmentedControl);

      const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) controlPanel.appendChild(child);
      });

      const container = new DefaultContainerView({ children: [controlPanel] });
      this.element.appendChild(container.render());
      this.children.push(container);
    });

    return this.element;
  }

  destroy() {
    this._buttons.forEach(({ el, handler }) => el.removeEventListener('click', handler));
    this._buttons = [];
    super.destroy();
  }
}

export function NotificationContainer(props) {
  const instance = new NotificationContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NotificationContainer;
