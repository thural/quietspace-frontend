import { BaseView } from '@/core/BaseView';
import { viewStore } from '@/services/store/zustand.js';

/**
 * OverlayWithStoreView - An overlay that uses viewStore for state
 */
export class OverlayWithStoreView extends BaseView {
  constructor({ closable = null } = {}) {
    super({ closable });
  }

  template() {
    return `<div class="overlay-with-store"></div>`;
  }

  mountChildren() {
    Object.assign(this.element.style, {
      position: 'fixed', top: '0', left: '0', width: '100%', height: '100%',
      zIndex: '3', display: 'block', backdropFilter: 'blur(32px)',
      background: 'rgba(128,128,128,0.1)',
    });
  }

  bindEvents() {
    const { data: viewState, setViewData } = viewStore.getState();
    const active = this.props.closable !== undefined && this.props.closable !== null;
    if (active) {
      const handler = () => {
        setViewData(viewState, { overlay: false, ...this.props.closable });
      };
      this.element.addEventListener('click', handler);
      this.autoDispose(() => this.element.removeEventListener('click', handler));
    }
  }
}

export function OverlayWithStore(props) {
  const instance = new OverlayWithStoreView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default OverlayWithStore;
