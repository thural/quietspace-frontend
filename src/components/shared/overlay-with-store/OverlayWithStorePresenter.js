import { BasePresenter } from '@/core/BasePresenter';

export class OverlayWithStorePresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
  }

  onInit(props) {
    this._closable = props.closable;
    const active = props.closable !== undefined && props.closable !== null;
    if (active) {
      this.view.setClickHandler(() => this.handleClose());
    }
  }

  handleClose() {
    const { data: viewState, setViewData } = this.services.viewStore.getState();
    setViewData(viewState, { overlay: false, ...this._closable });
  }
}

export default OverlayWithStorePresenter;
