import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SettingContainerView } from './SettingContainer.js';
import { SettingContainerPresenter } from './SettingContainerPresenter';
import { createProfileSettings } from '@/services/hook/profile/profileSettingsService.js';

export const SettingContainerFactory = createViewPresenterFactory(
  SettingContainerView,
  SettingContainerPresenter,
  { profileSettings: createProfileSettings }
);
export default SettingContainerFactory;
