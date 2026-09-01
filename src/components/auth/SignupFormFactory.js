import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SignupFormView } from './SignupForm.js';
import { SignupFormPresenter } from './SignupFormPresenter';

export const SignupFormFactory = ViewPresenterFactory(SignupFormView, SignupFormPresenter);
export default SignupFormFactory;
