import { BaseView } from '@/core/BaseView';

export class SettingsPanelView extends BaseView {
  constructor({ label = '', isPending = false, handleSubmit = null, children = [], createTypography = null, createLightButton = null } = {}) {
    super({ label, isPending, handleSubmit, children, createTypography, createLightButton });
  }

  template() { return `<div class="settings-panel" style="display:flex;flex-direction:column;gap:2rem;"></div>`; }

  mountChildren() {
    if (this.props.createTypography) {
      const heading = this.props.createTypography({ type: 'h3', textContent: this.props.label });
      heading.mount(this.element);
      this.children.push(heading);
    }

    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });

    if (this.props.createLightButton) {
      const btn = this.props.createLightButton({ name: this.props.isPending ? 'saving...' : 'save', handleClick: this.props.handleSubmit });
      btn.mount(this.element);
      this.children.push(btn);
    }
  }
}

export function SettingsPanel(props) {
  const instance = new SettingsPanelView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SettingsPanel;
