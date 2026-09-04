import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto';
import { TitleInputView } from '@/components/feed/fragments/TitleInput';
import { TextInputView } from '@/components/feed/fragments/TextInput';
import { FormControlsView } from '@/components/feed/fragments/FormControls';

/**
 * EditPostFormView - Edit post form (dumb view)
 * All business logic handled by EditPostFormPresenter.
 */
export class EditPostFormView extends BaseView {
  constructor({ postId = null } = {}) {
    super({ postId });
    this._formData = null;
  }

  template() {
    return `<div class="edit-post-form"></div>`;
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
    if (!this._formData) return this.element;

    const { isError, postData, editCurrentPost, handleSubmit, handleChange } = this._formData;

    if (isError) {
      const err = document.createElement('div');
      err.textContent = 'Could not load post';
      this.element.appendChild(err);
    } else {
      const modal = document.createElement('div');
      this._modalEl = modal;
      modal.style.cssText = 'position:relative;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

      const title = document.createElement('h4');
      title.textContent = 'Edit Post';
      title.style.cssText = 'align-self:center;margin:0;';
      modal.appendChild(title);

      const avatar = new UserAvatarPhotoView({ userId: postData.userId });
      modal.appendChild(avatar.render());
      this.children.push(avatar);

      const form = document.createElement('form');
      form.style.cssText = 'display:flex;flex-direction:column;gap:1rem;';

      const titleInput = new TitleInputView({ value: postData.title, handleChange });
      form.appendChild(titleInput.render());
      this.children.push(titleInput);

      const textInput = new TextInputView({ value: postData.text, handleChange });
      form.appendChild(textInput.render());
      this.children.push(textInput);

      const controls = new FormControlsView({ isLoading: editCurrentPost?.isPending, isDisabled: !postData.text, handleSubmit });
      form.appendChild(controls.render());
      this.children.push(controls);

      modal.appendChild(form);
      this.element.appendChild(modal);
    }

    return this.element;
  }

  bindEvents() {
    if (!this._modalEl) return;
    const handler = (e) => e.stopPropagation();
    this._modalEl.addEventListener('click', handler);
    this.autoDispose(() => this._modalEl.removeEventListener('click', handler));
  }
}

export function EditPostForm(props) {
  const instance = new EditPostFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default EditPostForm;
