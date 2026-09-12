import { BasePresenter } from '@/core/BasePresenter';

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
      const signedUser = this.services.getUserElseThrow();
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

  onFileChange(files) {
    if (!files || !files.length) return;
    const formData = new FormData();
    formData.append('image', files[0]);
    this.services.uploadProfilePhoto(formData);
  }

  isModalVisible() {
    return this._modalVisible;
  }
}

export default ProfilePhotoModifierPresenter;
