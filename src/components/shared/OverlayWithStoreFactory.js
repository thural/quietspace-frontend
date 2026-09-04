import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { OverlayWithStoreView } from './OverlayWithStore.js';
import { OverlayWithStorePresenter } from './OverlayWithStorePresenter.js';
import { viewStore } from '@/services/store/zustand.js';

export const OverlayWithStoreFactory = createViewPresenterFactory(
  OverlayWithStoreView,
  OverlayWithStorePresenter,
  { viewStore }
);
export default OverlayWithStoreFactory;
