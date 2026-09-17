import { ProfileService, profileService } from './services/ProfileService.js';
import { UserService, userService } from './services/UserService.js';
import { useProfileStore } from './stores/useProfileStore.js';
import { userRepository } from './repository/userRepository.js';
import { EVENT, onTyped, emitTyped } from '@/core/EventBus.js';

/** @typedef {Object} ProfileUpdatedPayload
 *  @property {string} userId
 *  @property {Object} changes
 */

/** @typedef {Object} ProfileAvatarChangedPayload
 *  @property {string} userId
 *  @property {string} avatarUrl
 */

/** @typedef {Object} ProfileFollowedPayload
 *  @property {string} userId
 *  @property {string} targetUserId
 */

/** @typedef {Object} ProfileUnfollowedPayload
 *  @property {string} userId
 *  @property {string} targetUserId
 */

// Domain Event Dictionary
export const PROFILE_EVENTS = Object.freeze({
  UPDATED: 'profile:updated',
  AVATAR_CHANGED: 'profile:avatar:changed',
  FOLLOWED: 'profile:followed',
  UNFOLLOWED: 'profile:unfollowed',
});

export const PROFILE_EVENT_PAYLOADS = Object.freeze({
  [PROFILE_EVENTS.UPDATED]: /** @type {ProfileUpdatedPayload} */ ({}),
  [PROFILE_EVENTS.AVATAR_CHANGED]: /** @type {ProfileAvatarChangedPayload} */ ({}),
  [PROFILE_EVENTS.FOLLOWED]: /** @type {ProfileFollowedPayload} */ ({}),
  [PROFILE_EVENTS.UNFOLLOWED]: /** @type {ProfileUnfollowedPayload} */ ({}),
});

// Typed emit/subscribe helpers
export function emitProfile(eventName, payload) { return emitTyped(eventName, payload); }
export function onProfile(eventName, handler) { return onTyped(eventName, handler); }

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const profileDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerProfileServices(registry);
  },

  /** Mount: hydrate profile caches */
  async mount(registry) {
    const connectivity = registry.get('connectivity');
    
    if (connectivity?.isOnline?.()) {
      await userRepository.hydrateFromPersistence?.();
    }
  },

  /** Unmount: clear ephemeral caches, abort L2 services */
  async unmount(registry) {
    await userRepository.clearEphemeralCache?.();
    
    // Abort L2 services
    const services = registry.getAll();
    [services.profile, services.user].forEach(s => s?.abort?.());
  },

  /** Reset: full cleanup for sign-out (unmount + clear stores) */
  async reset(registry) {
    await this.unmount(registry);
    useProfileStore.getState().reset();
  },
};

export default profileDomainModule;

export { ProfileService, profileService };
export { UserService, userService };
export { useProfileStore };
export { userRepository };

export function registerProfileServices(registry) {
  registry.register('profile', profileService);
  registry.register('user', userService);
}