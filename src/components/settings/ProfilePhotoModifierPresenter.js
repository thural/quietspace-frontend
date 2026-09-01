import { BasePresenter } from '@/core/BasePresenter';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { uploadProfilePhoto } from '@/services/data/useUserData.js';

export class ProfilePhotoModifierPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._modalVisible = false;
    this.state = {
      signedUser: null,
      isLoading: true,
    };
  }

  onInit() {
    try {
      const signedUser = getSignedUserElseThrow();
      this.setState({ signedUser, isLoading: false });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    if (!nextState.isLoading) {
      this.view.setSignedUser(nextState.signedUser);
    }
  }

  onToggleModal() {
    this._modalVisible = !this._modalVisible;
    this.view.refreshOverlay();
  }

  onFileChange(e) {
    if (!e.target.files) return;
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    uploadProfilePhoto(formData);
  }

  isModalVisible() {
    return this._modalVisible;
  }
}

export default ProfilePhotoModifierPresenter;
