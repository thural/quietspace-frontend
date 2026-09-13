import { BaseView } from '@/core/BaseView';

/**
 * HiddenFileInputView - Hidden file input with trigger component
 */
export class HiddenFileInputView extends BaseView {
  constructor({ onFileChange = null, Component = null } = {}) {
    super({ onFileChange, Component });
    this._triggerInstance = null;
  }

  template() {
    return `<div class="hidden-file-input"><input type="file" class="hidden-file-input__file" style="display:none" /></div>`;
  }

  mountChildren() {
    const fileInput = this.$('.hidden-file-input__file');
    if (this.props.onFileChange) {
      const handler = (e) => this.props.onFileChange(e);
      fileInput.addEventListener('change', handler);
      this.autoDispose(() => fileInput.removeEventListener('change', handler));
    }

    if (this.props.Component) {
      this._triggerInstance = new this.props.Component({ onClick: () => fileInput.click() });
      this.element.insertBefore(this._triggerInstance.render(), fileInput);
      this.children.push(this._triggerInstance);
    }
  }
}

export function HiddenFileInput(props) {
  const instance = new HiddenFileInputView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default HiddenFileInput;
