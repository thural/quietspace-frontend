import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { LoginFormView } from './LoginForm.js';
import { LoginFormPresenter } from './LoginFormPresenter';
import { loginFormService } from '@/services/hook/auth/loginFormService.js';

export const LoginFormFactory = createViewPresenterFactory(
  LoginFormView,
  LoginFormPresenter,
  { loginFormService }
);
export default LoginFormFactory;
