import { BaseView } from '@/core/BaseView';
import { TypographyView } from '../shared/Typography.js';
import { LightButtonView } from '../shared/buttons/LightButton.js';

export class SettingsPanelView extends BaseView {
  constructor({ label = '', isPending = false, handleSubmit = null, children = [] } = {}) {
    super({ label, isPending, handleSubmit, children });
  }

  template() { return `<div class="settings-panel" style="display:flex;flex-direction:column;gap:2rem;"></div>`; }

  mountChildren() {
    const heading = new TypographyView({ type: 'h3', textContent: this.props.label });
    this.element.appendChild(heading.render());
    this.children.push(heading);

    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });

    const btn = new LightButtonView({ name: this.props.isPending ? 'saving...' : 'save', handleClick: this.props.handleSubmit });
    this.element.appendChild(btn.render());
    this.children.push(btn);
  }
}

export function SettingsPanel(props) {
  const instance = new SettingsPanelView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SettingsPanel;
