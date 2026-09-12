import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ActivationFormView } from './ActivationForm.js';
import { ActivationFormPresenter } from './ActivationFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const ActivationFormFactory = createViewPresenterFactory(
  ActivationFormView,
  ActivationFormPresenter,
  { activationFormService: services.activationForm }
);
export default ActivationFormFactory;
