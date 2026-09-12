import { SettingsPanelView } from './SettingsPanel.js';
import { TypographyFactory } from '@/components/shared/TypographyFactory.js';
import { LightButtonFactory } from '@/components/shared/buttons/LightButtonFactory.js';

export function SettingsPanelFactory(props = {}) {
  const instance = new SettingsPanelView({
    ...props,
    createTypography: TypographyFactory,
    createLightButton: LightButtonFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default SettingsPanelFactory;
