import { useSettingsStore } from './stores/useSettingsStore.js';
import { useThemeStore } from './stores/useThemeStore.js';
import { EVENT, onTyped, emitTyped } from '@/core/EventBus.js';

/** @typedef {Object} SettingsThemeChangedPayload
 *  @property {string} theme
 */

/** @typedef {Object} SettingsUpdatedPayload
 *  @property {Object} settings
 */

// Domain Event Dictionary
export const SETTINGS_EVENTS = Object.freeze({
  THEME_CHANGED: 'settings:theme:changed',
  UPDATED: 'settings:updated',
});

export const SETTINGS_EVENT_PAYLOADS = Object.freeze({
  [SETTINGS_EVENTS.THEME_CHANGED]: /** @type {SettingsThemeChangedPayload} */ ({}),
  [SETTINGS_EVENTS.UPDATED]: /** @type {SettingsUpdatedPayload} */ ({}),
});

// Typed emit/subscribe helpers
export function emitSettings(eventName, payload) { return emitTyped(eventName, payload); }
export function onSettings(eventName, handler) { return onTyped(eventName, handler); }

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