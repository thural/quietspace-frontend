import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { BatchSendFormView } from './BatchSendForm.js';
import { BatchSendFormPresenter } from './BatchSendFormPresenter';
import batchShareFormService from '@/services/hook/chat/batchShareFormService.js';
import { createSearch } from '@/services/hook/search/searchService.js';

export const BatchSendFormFactory = createViewPresenterFactory(
  BatchSendFormView,
  BatchSendFormPresenter,
  { batchShareForm: batchShareFormService, createSearch }
);
export default BatchSendFormFactory;
