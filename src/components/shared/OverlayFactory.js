import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { OverlayView } from './Overlay.js';
import { OverlayPresenter } from './OverlayPresenter';

export const OverlayFactory = createViewPresenterFactory(
  OverlayView,
  OverlayPresenter
);
export default OverlayFactory;
