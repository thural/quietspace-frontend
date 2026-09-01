import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { BatchSendFormView } from './BatchSendForm.js';
import { BatchSendFormPresenter } from './BatchSendFormPresenter';

export const BatchSendFormFactory = ViewPresenterFactory(BatchSendFormView, BatchSendFormPresenter);
export default BatchSendFormFactory;
