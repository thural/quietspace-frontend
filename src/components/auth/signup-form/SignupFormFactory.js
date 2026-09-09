import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SignupFormView } from './SignupForm.js';
import { SignupFormPresenter } from './SignupFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const SignupFormFactory = createViewPresenterFactory(
  SignupFormView,
  SignupFormPresenter,
  { signupFormService: services.signupForm }
);
export default SignupFormFactory;
