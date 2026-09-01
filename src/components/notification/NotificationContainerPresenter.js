import { BasePresenter } from '@/core/BasePresenter';
import { getNotifications } from '@/services/data/useNotificationData.js';
import { emit, EVENT } from '@/core/EventBus.js';

const DEFAULT_TABS = [
  { label: 'ALL', value: '/notification/all' },
  { label: 'REQUESTS', value: '/notification/requests' },
  { label: 'REPLIES', value: '/notification/replies' },
  { label: 'REPOSTS', value: '/notification/reposts' },
  { label: 'MENTIONS', value: '/notification/mentions' },
];

/**
 * NotificationContainerPresenter - Handles all business logic for the notification container.
 * Pure JS object with no DOM access.
 */
export class NotificationContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      loaded: false,
      currentValue: '/notification/all',
      tabs: options.props?.tabs || DEFAULT_TABS,
    };
  }

  onInit() {
    this._loadData();
  }

  async _loadData() {
    try {
      await getNotifications();
      this.setState({ loaded: true });
    } catch (error) {
      this.setState({ loaded: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoaded(nextState.loaded);
    this.view.setCurrentValue(nextState.currentValue);
    this.view.setError(nextState.error);
  }

  handleTabChange(tabValue) {
    this.setState({ currentValue: tabValue });
    emit(EVENT.ROUTE_NAVIGATE, tabValue);
  }

  get loaded() {
    return this.state.loaded;
  }

  get currentValue() {
    return this.state.currentValue;
  }

  get tabs() {
    return this.state.tabs;
  }
}

export default NotificationContainerPresenter;
