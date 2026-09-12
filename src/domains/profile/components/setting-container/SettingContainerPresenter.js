import { BasePresenter } from '@/core/BasePresenter';

export class SettingContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      settingsData: null,
      error: null,
      isLoading: true,
    };
  }

  onInit(_props) {
    try {
      const settingsData = this.services.profileSettings();
      this.setState({ settingsData, isLoading: false, error: null });
    } catch (error) {
      this.setState({ settingsData: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setSettingsData(nextState.settingsData);
    }
  }

  onTabChange(tabKey) {
    this.view.switchTab(tabKey);
  }
}

export default SettingContainerPresenter;
