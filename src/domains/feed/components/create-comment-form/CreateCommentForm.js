import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto';
import { FormControlsView } from '@/components/feed/fragments/FormControls';
import { ReplyInputView } from '@/components/feed/fragments/ReplyInput';
import { TruncatedContentView } from '@/components/feed/fragments/TruncatedContent';

/**
 * CreateCommentFormView - Create comment form (dumb view)
 * All business logic handled by CreateCommentFormPresenter.
 */
export class CreateCommentFormView extends BaseView {
  constructor({ postItem = null, isSecondaryMode = false } = {}) {
    super({ postItem, isSecondaryMode });
    this._formData = null;
  }

  template() {
    return `<div class="create-comment-form"></div>`;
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

    const { addComment, commentData, userId, handleChange, handleSubmit, authorId } = this._formData;

    if (this.props.isSecondaryMode) {
      const replyInput = new ReplyInputView({
        inputValue: commentData.text,
        handleChange,
        handleSubmit,
        userId,
      });
      this.element.appendChild(replyInput.render());
      this.children.push(replyInput);
    } else {
      const modal = document.createElement('div');
      this._modalEl = modal;
      modal.style.cssText = 'position:relative;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

      const avatarEl = document.createElement('div');
      const avatar = new UserAvatarPhotoView({ userId: authorId });
      avatarEl.appendChild(avatar.render());
      this.children.push(avatar);

      const truncated = new TruncatedContentView({ text: this.props.postItem.text, Avatar: avatarEl });
      modal.appendChild(truncated.render());
      this.children.push(truncated);

      const replyInput = new ReplyInputView({
        inputValue: commentData.text,
        handleChange,
        handleSubmit,
        userId,
      });
      modal.appendChild(replyInput.render());
      this.children.push(replyInput);

      const controls = new FormControlsView({
        isLoading: addComment?.isPending, isDisabled: !commentData.text, handleSubmit,
      });
      modal.appendChild(controls.render());
      this.children.push(controls);

      this.element.appendChild(modal);
    }
  }

  bindEvents() {
    if (!this._modalEl) return;
    const handler = (e) => e.stopPropagation();
    this._modalEl.addEventListener('click', handler);
    this.autoDispose(() => this._modalEl.removeEventListener('click', handler));
  }
}

export function CreateCommentForm(props) {
  const instance = new CreateCommentFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CreateCommentForm;
