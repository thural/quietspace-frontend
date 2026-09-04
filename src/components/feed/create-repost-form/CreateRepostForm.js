import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto';
import { FormControlsView } from '@/components/feed/fragments/FormControls';
import { TextInputView } from '@/components/feed/fragments/TextInput';
import { PostCardBaseView } from '@/components/feed/post/PostCardBase';

/**
 * CreateRepostFormView - Create repost form (dumb view)
 * All business logic handled by CreateRepostFormPresenter.
 */
export class CreateRepostFormView extends BaseView {
  constructor({ post = null } = {}) {
    super({ post });
    this._formData = null;
  }

  template() {
    return `
      <div class="create-repost-form" style="position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;">
        <div class="create-repost-form__backdrop" style="position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);"></div>
        <div class="create-repost-form__modal" style="position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;"></div>
      </div>
    `;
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
      this.element.textContent = '';
      const err = document.createElement('div');
      err.textContent = error.message || error;
      this.element.appendChild(err);
    }
  }

  setFormData(formData) {
    this._formData = formData;
    this._renderForm();
  }

  _renderForm() {
    if (!this._formData) return;

    const modal = this.$('.create-repost-form__modal');
    this._modalEl = modal;

    const { signedUser, repostData, addRepost, handleChange, handleSubmit } = this._formData;

    const avatar = new UserAvatarPhotoView({ userId: signedUser.id });
    modal.appendChild(avatar.render());
    this.children.push(avatar);

    const textInput = new TextInputView({ value: repostData.text, handleChange });
    modal.appendChild(textInput.render());
    this.children.push(textInput);

    const postCardBase = new PostCardBaseView({ post: this.props.post });
    modal.appendChild(postCardBase.render());
    this.children.push(postCardBase);

    const controls = new FormControlsView({ isLoading: addRepost?.isPending, isDisabled: !repostData.text, handleSubmit });
    modal.appendChild(controls.render());
    this.children.push(controls);
  }

  bindEvents() {
    if (!this._modalEl) return;
    const handler = (e) => e.stopPropagation();
    this._modalEl.addEventListener('click', handler);
    this.autoDispose(() => this._modalEl.removeEventListener('click', handler));
  }
}

export function CreateRepostForm(props) {
  const instance = new CreateRepostFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CreateRepostForm;
