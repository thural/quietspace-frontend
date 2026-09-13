import { BaseView } from '@/core/BaseView';

/**
 * FullLoadingOverlayView - Full screen loading overlay
 */
export class FullLoadingOverlayView extends BaseView {
  constructor({ visible = true } = {}) {
    super({ visible });
  }

  template() {
    return `
      <div class="full-loading-overlay">
        <div class="full-loading-overlay__spinner"></div>
      </div>
    `;
  }

  render() {
    if (!this.props.visible) {
      this.element = document.createElement('div');
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (!this.props.visible) return;
    Object.assign(this.element.style, {
      position: 'fixed', top: '0', left: '0', width: '100%', height: '100%',
      zIndex: '1000', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(2px)',
    });
    const spinner = this.$('.full-loading-overlay__spinner');
    Object.assign(spinner.style, {
      width: '40px', height: '40px', border: '3px solid #e9ecef',
      borderTop: '3px solid #ff6f61', borderRadius: '50%', animation: 'spin 0.8s linear infinite',
    });

    if (!document.getElementById('loader-keyframes')) {
      const style = document.createElement('style');
      style.id = 'loader-keyframes';
      style.textContent = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
      document.head.appendChild(style);
    }
  }
}

export function FullLoadingOverlay(props) {
  const instance = new FullLoadingOverlayView(props);
  return {
    mount(container) {
      const el = instance.render();
      if (el && el.parentNode === null) container.appendChild(el);
      return el;
    },
    destroy() { instance.destroy(); }
  };
}

export default FullLoadingOverlay;
