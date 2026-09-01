import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { LoginFormView } from './LoginForm.js';
import { LoginFormPresenter } from './LoginFormPresenter';

export const LoginFormFactory = ViewPresenterFactory(LoginFormView, LoginFormPresenter);
export default LoginFormFactory;
