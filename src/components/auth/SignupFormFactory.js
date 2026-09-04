import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SignupFormView } from './SignupForm.js';
import { SignupFormPresenter } from './SignupFormPresenter';
import { signupFormService } from '@/services/hook/auth/signupFormService.js';

export const SignupFormFactory = createViewPresenterFactory(
  SignupFormView,
  SignupFormPresenter,
  { signupFormService }
);
export default SignupFormFactory;
