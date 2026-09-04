import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ActivationFormView } from './ActivationForm.js';
import { ActivationFormPresenter } from './ActivationFormPresenter';
import { activationFormService } from '@/services/hook/auth/activationFormService.js';

export const ActivationFormFactory = createViewPresenterFactory(
  ActivationFormView,
  ActivationFormPresenter,
  { activationFormService }
);
export default ActivationFormFactory;
