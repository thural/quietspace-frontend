import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SettingContainerView } from './SettingContainer.js';
import { SettingContainerPresenter } from './SettingContainerPresenter';

export const SettingContainerFactory = ViewPresenterFactory(SettingContainerView, SettingContainerPresenter);
export default SettingContainerFactory;
