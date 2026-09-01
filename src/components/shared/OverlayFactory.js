import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { OverlayView } from './Overlay.js';
import { OverlayPresenter } from './OverlayPresenter';

export const OverlayFactory = ViewPresenterFactory(OverlayView, OverlayPresenter);
export default OverlayFactory;
