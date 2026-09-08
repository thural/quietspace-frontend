import { BaseView } from '@/core/BaseView';
import { LightButtonView } from '@/components/shared/buttons/LightButton.js';
import { ModalStyledView } from '@/components/shared/ModalStyled.js';
import { TypographyView } from '@/components/shared/Typography.js';
import { HiddenFileInputView } from '@/components/shared/HiddenFileInput.js';
import { ClickableView } from '@/components/shared/Clickable.js';

export class ProfilePhotoModifierView extends BaseView {
  constructor() {
    super();
    this._modalVisible = false;
    this._modalInstance = null;
    this._signedUser = null;
  }

  template() {
    return `<div class="profile-photo-modifier" style="display:flex;flex-direction:column;gap:1rem;padding:1rem;">
      <div class="modal-container"></div>
    </div>`;
  }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      const loader = document.createElement('div');
      loader.textContent = 'Loading...';
      this.element.appendChild(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = `Error: ${error.message || error}`;
    }
  }

  setSignedUser(signedUser) {
    this._signedUser = signedUser;
    if (this.element) {
      this._renderContent();
    }
  }

  mountChildren() {
    if (this._signedUser) {
      this._renderContent();
    }
  }

  async _renderContent() {
    if (!this._signedUser) return;

    const { UserCardView } = await import('@/components/shared/user-card/UserCard.js');
    const userCardEl = new UserCardView({ userId: this._signedUser.id, isDisplayEmail: true });
    this.element.insertBefore(userCardEl.render(), this.element.firstChild);
    this.children.push(userCardEl);

    const btn = new LightButtonView({ name: 'change photo', handleClick: () => this.presenter.onToggleModal() });
    this.element.insertBefore(btn.render(), this.$('.modal-container'));
    this.children.push(btn);
  }

  refreshOverlay() {
    if (this.presenter.isModalVisible()) {
      const uploadClick = document.createElement('div');
      uploadClick.style.cssText = 'padding:1rem;cursor:pointer;text-align:center;';
      uploadClick.innerHTML = '<h4>upload photo</h4>';

      const fileInput = new HiddenFileInputView({
        onFileChange: (e) => this.presenter.onFileChange(e.target.files),
        Component: { mount: (c) => { c.appendChild(uploadClick); return uploadClick; }, destroy: () => {} }
      });

      const cancelClick = new ClickableView({ text: 'cancel', handleClick: () => this.presenter.onToggleModal() });

      this._modalInstance = new ModalStyledView({
        isOpen: true,
        onClose: () => this.presenter.onToggleModal(),
        children: [
          new TypographyView({ type: 'h3', textContent: 'Change Profile Photo' }),
          fileInput,
          cancelClick
        ]
      });
      this.$('.modal-container').appendChild(this._modalInstance.render());
      this.children.push(this._modalInstance);
    } else if (this._modalInstance) {
      this._modalInstance.destroy();
      this.children = this.children.filter(c => c !== this._modalInstance);
      this._modalInstance = null;
    }
  }

  destroy() {
    if (this._modalInstance) {
      this._modalInstance.destroy();
      this._modalInstance = null;
    }
    super.destroy();
  }
}

export function ProfilePhotoModifier() {
  const instance = new ProfilePhotoModifierView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ProfilePhotoModifier;