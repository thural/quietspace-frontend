import { useSettingsStore } from './stores/useSettingsStore.js';
import { useThemeStore } from './stores/useThemeStore.js';

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const settingsDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerSettingsServices(registry);
  },

  /** Mount: hydrate settings from persistence */
  async mount(registry) {
    const store = registry.get('store');
    
    if (store?.getSignedUser) {
      const user = store.getSignedUser();
      // Settings are typically user-specific and loaded on demand
    }
  },

  /** Unmount: clear ephemeral settings caches */
  async unmount(registry) {
    // Settings are persistent, no ephemeral caches to clear
  },

  /** Reset: full cleanup for sign-out */
  async reset(registry) {
    await this.unmount(registry);
    useSettingsStore.getState().reset();
    useThemeStore.getState().reset();
  },
};

export default settingsDomainModule;

export { useSettingsStore };
export { useThemeStore };

export function registerSettingsServices(registry) {
  // No services yet — placeholder for future settings services
}