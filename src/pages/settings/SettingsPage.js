import SettingContainer from '../../components/settings/setting-container/SettingContainer.js';

/**
 * SettingsPage - Settings page
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SettingsPage() {
  let instance = null;

  return {
    mount(container) {
      instance = SettingContainer();
      return instance.mount(container);
    },

    destroy() {
      instance?.destroy();
      instance = null;
    }
  };
}

export default SettingsPage;
