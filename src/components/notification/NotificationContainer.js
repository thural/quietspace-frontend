import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { getNotifications } from '@/services/data/useNotificationData.js';
import { DefaultContainerView } from '@/components/shared/DefaultContainer.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { emit, EVENT } from '@/core/EventBus.js';
import { NotificationCategory } from '@/constants/domainTypes';

const DEFAULT_TABS = [
  { label: NotificationCategory.ALL, value: '/notification/all' },
  { label: NotificationCategory.REQUESTS, value: '/notification/requests' },
  { label: NotificationCategory.REPLIES, value: '/notification/replies' },
  { label: NotificationCategory.REPOSTS, value: '/notification/reposts' },
  { label: NotificationCategory.MENTIONS, value: '/notification/mentions' },
];

export class NotificationContainerView extends BaseView {
  constructor({ children = [], tabs = DEFAULT_TABS } = {}) {
    super({ children, tabs });
    this._currentValue = '/notification/all';
    this._loader = null;
    this._loaded = false;
    this._loadData();
  }

  async _loadData() {
    try {
      await getNotifications();
      this._loaded = true;
      if (this.element) this._renderContent();
    } catch (error) {
      if (this.element) {
        this.element.textContent = '';
        const err = new ErrorComponentView({ message: error.message });
        this.element.appendChild(err.render());
        this.children.push(err);
      }
    }
  }

  template() { return `<div class="notification-container"></div>`; }

  render() {
    this.element = document.createElement('div');

    if (this._loaded) {
      this._renderContent();
    } else {
      this._loader = new LoaderStyledView();
      this.element.appendChild(this._loader.render());
      this.children.push(this._loader);
    }

    return this.element;
  }

  _renderContent() {
    if (this._loader) {
      this._loader.destroy();
      this._loader = null;
    }
    this.element.textContent = '';

    const tabs = this.props.tabs;

    const controlPanel = document.createElement('div');
    const segmentedControl = document.createElement('div');
    segmentedControl.dataset.action = 'notification-tab-group';
    segmentedControl.style.cssText = 'display:flex;width:100%;z-index:1;border-radius:0.5rem;overflow:hidden;border:1px solid #ccc;';

    tabs.forEach(tab => {
      const btn = document.createElement('button');
      btn.dataset.action = 'notification-tab';
      btn.dataset.tabValue = tab.value;
      btn.textContent = tab.label;
      btn.style.cssText = 'flex:1;padding:0.5rem;border:none;cursor:pointer;font-size:0.875rem;background:transparent;color:#333;transition:background 0.2s;';
      if (tab.value === this._currentValue) {
        btn.style.background = 'rgba(32, 32, 32, 1)';
        btn.style.color = '#fff';
      }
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
  }

  bindEvents() {
    const handler = (e) => {
      const btn = e.target.closest('[data-action="notification-tab"]');
      if (!btn) return;
      const tabValue = btn.dataset.tabValue;
      this._currentValue = tabValue;

      this.element.querySelectorAll('[data-action="notification-tab"]').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = '#333';
      });
      btn.style.background = 'rgba(32, 32, 32, 1)';
      btn.style.color = '#fff';
      emit(EVENT.ROUTE_NAVIGATE, tabValue);
    };
    this.element.addEventListener('click', handler);
    this.autoDispose(() => this.element.removeEventListener('click', handler));
  }
}

export function NotificationContainer(props) {
  const instance = new NotificationContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NotificationContainer;
