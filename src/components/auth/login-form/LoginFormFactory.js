import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { LoginFormView } from './LoginForm.js';
import { LoginFormPresenter } from './LoginFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const LoginFormFactory = createViewPresenterFactory(
  LoginFormView,
  LoginFormPresenter,
  { loginFormService: services.loginForm }
);
export default LoginFormFactory;
