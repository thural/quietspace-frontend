import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ConnectionBannerView } from './ConnectionBanner.js';
import { ConnectionBannerPresenter } from './ConnectionBannerPresenter';

export const ConnectionBannerFactory = ViewPresenterFactory(ConnectionBannerView, ConnectionBannerPresenter);
export default ConnectionBannerFactory;
