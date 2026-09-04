import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto';
import { LightButtonView } from '@/components/shared/buttons/LightButton';

/**
 * ToggleFormSectionView - Create post section with avatar and input
 */
export class ToggleFormSectionView extends BaseView {
  constructor({ user = null, handleClick = null } = {}) {
    super({ user, handleClick });
  }

  template() {
    return `
      <div class="toggle-form-section" style="margin:1rem 0;">
        <div class="toggle-form-section__row" style="display:flex;justify-content:space-between;gap:1rem;align-items:center;">
          <div class="toggle-form-section__avatar"></div>
          <input class="toggle-form-section__input" placeholder="start a topic..." style="width:100%;padding:0.75rem;height:1.8rem;background:#e9ecef;border:1px solid #dcdcdc;border-radius:10px;" />
        </div>
      </div>
    `;
  }

  mountChildren() {
    const row = this.$('.toggle-form-section__row');

    const avatar = new UserAvatarPhotoView({ userId: this.props.user?.id });
    this.$('.toggle-form-section__avatar').appendChild(avatar.render());
    this.children.push(avatar);

    const button = new LightButtonView({ name: 'post', handleClick: this.props.handleClick });
    row.appendChild(button.render());
    this.children.push(button);
  }

  bindEvents() {
    if (this.props.handleClick) {
      const input = this.$('.toggle-form-section__input');
      const handler = () => this.props.handleClick();
      input.addEventListener('click', handler);
      this.autoDispose(() => input.removeEventListener('click', handler));
    }
  }
}

export function ToggleFormSection(props) {
  const instance = new ToggleFormSectionView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ToggleFormSection;
