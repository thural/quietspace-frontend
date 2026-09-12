import { AuthService, authService } from './services/AuthService.js';
import { LoginFormService, loginFormService } from './services/LoginFormService.js';
import { SignupFormService, signupFormService } from './services/SignupFormService.js';
import { ActivationFormService, activationFormService } from './services/ActivationFormService.js';
import { SignoutService, signoutService } from './services/SignoutService.js';

export { AuthService, authService };
export { LoginFormService, loginFormService };
export { SignupFormService, signupFormService };
export { ActivationFormService, activationFormService };
export { SignoutService, signoutService };

export function registerAuthServices(registry) {
  registry.register('auth', authService);
  registry.register('loginForm', loginFormService);
  registry.register('signupForm', signupFormService);
  registry.register('activationForm', activationFormService);
  registry.register('signout', signoutService);
}
