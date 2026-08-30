import { BaseView } from '@/core/BaseView';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { uploadProfilePhoto } from '@/services/data/useUserData.js';
import { UserCardView } from '../shared/UserCard.js';
import { LightButtonView } from '../shared/buttons/LightButton.js';
import { OverlayView } from '../shared/Overlay.js';
import { ModalStyledView } from '../shared/ModalStyled.js';
import { TypographyView } from '../shared/Typography.js';
import { HiddenFileInputView } from '../shared/HiddenFileInput.js';
import { ClickableView } from '../shared/Clickable.js';

export class ProfilePhotoModifierView extends BaseView {
  constructor() {
    super();
    this._modalVisible = false;
    this._modalInstance = null;
    this._signedUser = getSignedUserElseThrow();
  }

  template() {
    return `<div class="profile-photo-modifier" style="display:flex;flex-direction:column;gap:1rem;padding:1rem;">
      <div class="modal-container"></div>
    </div>`;
  }

  mountChildren() {
    const userCard = new UserCardView({ userId: this._signedUser.id, isDisplayEmail: true });
    this.element.insertBefore(userCard.render(), this.element.firstChild);
    this.children.push(userCard);

    const btn = new LightButtonView({ name: 'change photo', handleClick: () => this._handleModalToggle() });
    this.element.insertBefore(btn.render(), this.$('.modal-container'));
    this.children.push(btn);
  }

  _handleModalToggle() {
    this._modalVisible = !this._modalVisible;
    this._refreshOverlay();
  }

  _handleFileChange(e) {
    if (!e.target.files) return;
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    uploadProfilePhoto(formData);
  }

  _refreshOverlay() {
    if (this._modalVisible) {
      const uploadClick = document.createElement('div');
      uploadClick.style.cssText = 'padding:1rem;cursor:pointer;text-align:center;';
      uploadClick.innerHTML = '<h4>upload photo</h4>';

      const fileInput = new HiddenFileInputView({
        onFileChange: (e) => this._handleFileChange(e),
        Component: { mount: (c) => { c.appendChild(uploadClick); return uploadClick; }, destroy: () => {} }
      });

      const cancelClick = new ClickableView({ text: 'cancel', handleClick: () => this._handleModalToggle() });

      this._modalInstance = new ModalStyledView({
        isOpen: true,
        onClose: () => this._handleModalToggle(),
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
}

export function ProfilePhotoModifier() {
  const instance = new ProfilePhotoModifierView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ProfilePhotoModifier;
