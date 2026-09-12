import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ConnectionBannerView } from './ConnectionBanner.js';
import { ConnectionBannerPresenter } from './ConnectionBannerPresenter';

export const ConnectionBannerFactory = createViewPresenterFactory(
  ConnectionBannerView,
  ConnectionBannerPresenter
);
export default ConnectionBannerFactory;
