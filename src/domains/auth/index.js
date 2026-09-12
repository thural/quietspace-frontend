import { AuthService } from './services/AuthService.js';
import { LoginFormService } from './services/LoginFormService.js';
import { SignupFormService } from './services/SignupFormService.js';
import { ActivationFormService } from './services/ActivationFormService.js';
import { SignoutService } from './services/SignoutService.js';
import { useAuthStore } from '@/modules/store/stores.js';

export { AuthService };
export { LoginFormService };
export { SignupFormService };
export { ActivationFormService };
export { SignoutService };
export { useAuthStore };

export function registerAuthServices(registry) {
  registry.register('auth', new AuthService());
  registry.register('loginForm', new (await import('./services/LoginFormService.js')).LoginFormService());
  registry.register('signupForm', new (await import('./services/SignupFormService.js')).SignupFormService());
  registry.register('activationForm', new (await import('./services/ActivationFormService.js')).ActivationFormService());
  registry.register('signout', new (await import('./services/SignoutService.js')).SignoutService());
}