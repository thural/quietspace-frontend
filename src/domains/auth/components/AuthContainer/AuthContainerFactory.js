import { AuthContainerView } from './AuthContainer.js';
import { LoginFormFactory } from './login-form/LoginFormFactory.js';
import { SignupFormFactory } from './signup-form/SignupFormFactory.js';
import { ActivationFormFactory } from './activation-form/ActivationFormFactory.js';
import { TypographyFactory } from '@/components/shared/TypographyFactory.js';

const _factories = {
  createLoginForm: LoginFormFactory,
  createSignupForm: SignupFormFactory,
  createActivationForm: ActivationFormFactory,
  createTypography: TypographyFactory,
};

export function createAuthContainerFactory() {
  return function factory(props = {}) {
    const instance = new AuthContainerView({
      ...props,
      ..._factories,
    });
    return {
      mount(c) { c.appendChild(instance.render()); return instance.element; },
      destroy() { instance.destroy(); },
    };
  };
}

export default createAuthContainerFactory;
