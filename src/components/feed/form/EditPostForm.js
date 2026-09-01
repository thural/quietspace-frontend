import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';
import { editPostFormService } from '@/services/hook/feed/editPostFormService';
import { TitleInputView } from '../fragments/TitleInput';
import { TextInputView } from '../fragments/TextInput';
import { FormControlsView } from '../fragments/FormControls';

/**
 * EditPostFormView - Edit post form
 * Data fetching happens in constructor; render() is DOM-only.
 */
export class EditPostFormView extends BaseView {
  constructor({ postId = null } = {}) {
    super({ postId });
    this._formData = null;
    this._error = null;

    try {
      this._formData = editPostFormService(postId);
    } catch (error) {
      this._error = error;
    }
  }

  template() {
    return `<div class="edit-post-form"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    if (this._error) {
      const err = new ErrorComponentView({ message: this._error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    if (!this._formData) return this.element;

    const { isError, postData, editCurrentPost, handleSubmit, handleChange } = this._formData;

    if (isError) {
      const err = new ErrorComponentView({ message: 'Could not load post' });
      this.element.appendChild(err.render());
      this.children.push(err);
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
