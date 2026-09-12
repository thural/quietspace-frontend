import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { BatchSendFormView } from './BatchSendForm.js';
import { BatchSendFormPresenter } from './BatchSendFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const BatchSendFormFactory = createViewPresenterFactory(
  BatchSendFormView,
  BatchSendFormPresenter,
  { batchShareForm: services.batchShareForm, createSearch: services.search }
);
export default BatchSendFormFactory;
