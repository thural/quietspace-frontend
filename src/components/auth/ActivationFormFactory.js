import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ActivationFormView } from './ActivationForm.js';
import { ActivationFormPresenter } from './ActivationFormPresenter';

export const ActivationFormFactory = ViewPresenterFactory(ActivationFormView, ActivationFormPresenter);
export default ActivationFormFactory;
