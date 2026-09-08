import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SettingContainerView } from './SettingContainer.js';
import { SettingContainerPresenter } from './SettingContainerPresenter';
import { createProfileSettings } from '@/services/hook/profile/profileSettingsService.js';
import { TypographyFactory } from '@/components/shared/TypographyFactory.js';
import { SettingsPanelFactory } from '@/components/settings/SettingsPanelFactory.js';
import { SwitchStyledFactory } from '@/components/shared/SwitchStyledFactory.js';
import { ProfilePhotoModifierFactory } from '@/components/settings/profile-photo-modifier/ProfilePhotoModifierFactory.js';

export const SettingContainerFactory = (props) => {
  const baseFactory = createViewPresenterFactory(
    SettingContainerView,
    SettingContainerPresenter,
    { profileSettings: createProfileSettings }
  );

  return baseFactory({
    ...props,
    createTypography: TypographyFactory,
    createSettingsPanel: SettingsPanelFactory,
    createSwitchStyled: SwitchStyledFactory,
    createProfilePhotoModifier: ProfilePhotoModifierFactory,
  });
};
export default SettingContainerFactory;
