import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { OverlayWithStoreView } from './OverlayWithStore.js';
import { OverlayWithStorePresenter } from './OverlayWithStorePresenter.js';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const { store } = ServiceRegistry.getAll();

export const OverlayWithStoreFactory = createViewPresenterFactory(
  OverlayWithStoreView,
  OverlayWithStorePresenter,
  { viewStore: store }
);
export default OverlayWithStoreFactory;