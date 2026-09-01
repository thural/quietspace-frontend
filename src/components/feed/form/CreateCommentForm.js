import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';
import { createCommentFormService } from '@/services/hook/feed/createCommentFormService';
import { FormControlsView } from '../fragments/FormControls';
import { ReplyInputView } from '../fragments/ReplyInput';
import { TruncatedContentView } from '../fragments/TruncatedContent';

/**
 * CreateCommentFormView - Create comment form
 * Data fetching happens in constructor; mountChildren() is DOM-only.
 */
export class CreateCommentFormView extends BaseView {
  constructor({ postItem = null, isSecondaryMode = false } = {}) {
    super({ postItem, isSecondaryMode });
    this._formData = null;

    try {
      this._formData = createCommentFormService(postItem);
    } catch (error) {
      this._error = error;
    }
  }

  template() {
    return `<div class="create-comment-form"></div>`;
  }

  mountChildren() {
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
