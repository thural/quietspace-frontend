import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SettingContainerView } from './SettingContainer.js';
import { SettingContainerPresenter } from './SettingContainerPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { TypographyFactory } from '@/components/shared/TypographyFactory.js';
import { SettingsPanelFactory } from '@/components/settings/SettingsPanelFactory.js';
import { SwitchStyledFactory } from '@/components/shared/SwitchStyledFactory.js';
import { ProfilePhotoModifierFactory } from '@/components/settings/profile-photo-modifier/ProfilePhotoModifierFactory.js';

const services = ServiceRegistry.getAll();

export const SettingContainerFactory = (props) => {
  const baseFactory = createViewPresenterFactory(
    SettingContainerView,
    SettingContainerPresenter,
    { profileSettings: services.profileSettings }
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
