import { BasePresenter } from '@/core/BasePresenter';

export class OverlayPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      isOpen: false,
      onClose: null,
      children: [],
    };
  }

  onInit(props) {
    this.setState({
      isOpen: props.isOpen || false,
      onClose: props.onClose || null,
      children: props.children || [],
    });
  }

  onStateChange(_prevState, nextState) {
    this.view.setIsOpen(nextState.isOpen);
    this.view.setOnClose(nextState.onClose);
    this.view.setChildren(nextState.children);
  }

  onClose() {
    if (this.state.onClose) {
      this.state.onClose();
    }
  }
}

export default OverlayPresenter;
