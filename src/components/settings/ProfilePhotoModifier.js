import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { uploadProfilePhoto } from '@/services/data/useUserData.js';
import UserCard from '../shared/UserCard.js';
import LightButton from '../shared/buttons/LightButton.js';
import Overlay from '../shared/Overlay.js';
import ModalStyled from '../shared/ModalStyled.js';
import Typography from '../shared/Typography.js';
import HiddenFileInput from '../shared/HiddenFileInput.js';
import Clickable from '../shared/Clickable.js';

/**
 * ProfilePhotoModifier - Upload/change profile photo
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ProfilePhotoModifier() {
  let root = null;
  let userCardInstance = null;
  let changeBtn = null;
  let overlayInstance = null;
  let modalInstance = null;
  let modalVisible = false;

  const signedUser = getSignedUserElseThrow();

  function handleModalToggle() {
    modalVisible = !modalVisible;
    refreshOverlay();
  }

  function handleFileChange(e) {
    if (!e.target.files) return;
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    uploadProfilePhoto(formData);
  }

  function refreshOverlay() {
    if (modalVisible) {
      const uploadClick = document.createElement('div');
      uploadClick.style.cssText = 'padding:1rem;cursor:pointer;text-align:center;';
      uploadClick.innerHTML = '<h4>upload photo</h4>';

      const fileInput = HiddenFileInput({ onFileChange: handleFileChange, Component: { mount: (c) => { c.appendChild(uploadClick); return uploadClick; }, destroy: () => {} } });

      modalInstance = ModalStyled({
        isOpen: true,
        onClose: handleModalToggle,
        children: [
          Typography({ type: 'h3', textContent: 'Change Profile Photo' }),
          fileInput,
          Clickable({ text: 'cancel', handleClick: handleModalToggle })
        ]
      });
      const container = root?.querySelector('.modal-container');
      if (container) {
        modalInstance.mount(container);
      }
    } else if (modalInstance) {
      modalInstance.destroy();
      modalInstance = null;
    }
  }

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:1rem;padding:1rem;';

      userCardInstance = UserCard({ userId: signedUser.id, isDisplayEmail: true });
      userCardInstance.mount(root);

      changeBtn = LightButton({ name: 'change photo', handleClick: handleModalToggle });
      changeBtn.mount(root);

      const modalContainer = document.createElement('div');
      modalContainer.className = 'modal-container';
      root.appendChild(modalContainer);

      container.appendChild(root);
      return root;
    },

    destroy() {
      userCardInstance?.destroy();
      changeBtn?.destroy();
      modalInstance?.destroy();
      root?.remove();
      root = null;
    }
  };
}

export default ProfilePhotoModifier;
