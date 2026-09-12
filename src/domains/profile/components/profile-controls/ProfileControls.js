import { BaseView } from '@/core/BaseView';

export class ProfileControlsView extends BaseView {
  constructor({ children = [] } = {}) {
    super({ children });
  }

  template() { return `<div class="profile-controls" style="display:flex;gap:0.5rem;"></div>`; }

  mountChildren() {
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function ProfileControls(props) {
  const instance = new ProfileControlsView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ProfileControls;
