import { AuthService, authService } from './services/AuthService.js';
import { LoginFormService, loginFormService } from './services/LoginFormService.js';
import { SignupFormService, signupFormService } from './services/SignupFormService.js';
import { ActivationFormService, activationFormService } from './services/ActivationFormService.js';
import { SignoutService, signoutService } from './services/SignoutService.js';
import { ForgotPasswordFormService, forgotPasswordFormService } from './services/ForgotPasswordFormService.js';
import { ResetPasswordFormService, resetPasswordFormService } from './services/ResetPasswordFormService.js';
import { useAuthStore } from './stores/useAuthStore.js';
import { SessionListView } from './components/session-management/SessionListView.js';
import { SessionListPresenter } from './components/session-management/SessionListPresenter.js';
import { createSessionListFactory } from './components/session-management/SessionListFactory.js';
import { ForgotPasswordForm } from './components/forgot-password-form/ForgotPasswordForm.js';
import { ForgotPasswordFormPresenter, ForgotPasswordFormFactory } from './components/forgot-password-form/ForgotPasswordFormFactory.js';
import { ResetPasswordForm } from './components/reset-password-form/ResetPasswordForm.js';
import { ResetPasswordFormPresenter, ResetPasswordFormFactory } from './components/reset-password-form/ResetPasswordFormFactory.js';
import { EVENT, onTyped, emitTyped } from '@/core/EventBus.js';

/** @typedef {Object} AuthUserSignedInPayload
 *  @property {string} userId
 *  @property {string} email
 *  @property {Object} permissions
 */

/** @typedef {Object} AuthUserSignedOutPayload
 *  @property {string} userId
 */

/** @typedef {Object} AuthSessionRefreshedPayload
 *  @property {string} accessToken
 */

/** @typedef {Object} AuthSessionExpiredPayload
 *  @property {string} userId
 */

// Domain Event Dictionary
export const AUTH_EVENTS = Object.freeze({
  USER_SIGNED_IN: 'auth:user:signed-in',
  USER_SIGNED_OUT: 'auth:user:signed-out',
  SESSION_REFRESHED: 'auth:session:refreshed',
  SESSION_EXPIRED: 'auth:session:expired',
});

export const AUTH_EVENT_PAYLOADS = Object.freeze({
  [AUTH_EVENTS.USER_SIGNED_IN]: /** @type {AuthUserSignedInPayload} */ ({}),
  [AUTH_EVENTS.USER_SIGNED_OUT]: /** @type {AuthUserSignedOutPayload} */ ({}),
  [AUTH_EVENTS.SESSION_REFRESHED]: /** @type {AuthSessionRefreshedPayload} */ ({}),
  [AUTH_EVENTS.SESSION_EXPIRED]: /** @type {AuthSessionExpiredPayload} */ ({}),
});

// Typed emit/subscribe helpers
export function emitAuth(eventName, payload) { return emitTyped(eventName, payload); }
export function onAuth(eventName, handler) { return onTyped(eventName, handler); }

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const authDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerAuthServices(registry);
  },

  /** Mount: connect sockets, start timers, hydrate caches (called on route enter) */
  async mount(registry) {
    const store = registry.get('store');
    const connectivity = registry.get('connectivity');
    
    // Hydrate auth state from persistence if needed
    if (store?.getSignedUser) {
      const user = store.getSignedUser();
      if (user) {
        useAuthStore.getState().setAuthData(user);
      }
    }
    
    // Start token refresh if authenticated
    if (connectivity?.isOnline?.()) {
      authService.startTokenAutoRefresh?.();
    }
  },

  /** Unmount: disconnect sockets, stop timers, clear ephemeral caches, abort L2 services (called on route leave) */
  async unmount(registry) {
    authService.stopTokenAutoRefresh?.();
    
    // Abort L2 services
    const services = registry.getAll();
    [services.auth, services.loginForm, services.signupForm, services.activationForm, services.signout].forEach(s => s?.abort?.());
  },

  /** Reset: full cleanup for sign-out (unmount + clear stores) */
  async reset(registry) {
    await this.unmount(registry);
    useAuthStore.getState().reset();
  },
};

export default authDomainModule;

export { AuthService, authService };
export { LoginFormService, loginFormService };
export { SignupFormService, signupFormService };
export { ActivationFormService, activationFormService };
export { SignoutService, signoutService };
export { ForgotPasswordFormService, forgotPasswordFormService };
export { ResetPasswordFormService, resetPasswordFormService };
export { useAuthStore };
export { SessionListView, SessionListPresenter, createSessionListFactory };
export { ForgotPasswordForm, ForgotPasswordFormPresenter, ForgotPasswordFormFactory };
export { ResetPasswordForm, ResetPasswordFormPresenter, ResetPasswordFormFactory };

export function registerAuthServices(registry) {
  registry.register('auth', authService);
  registry.register('loginForm', loginFormService);
  registry.register('signupForm', signupFormService);
  registry.register('activationForm', activationFormService);
  registry.register('signout', signoutService);
  registry.register('forgotPasswordForm', forgotPasswordFormService);
  registry.register('resetPasswordForm', resetPasswordFormService);
}