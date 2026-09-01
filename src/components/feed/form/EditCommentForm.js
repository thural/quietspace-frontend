import { BaseView } from '@/core/BaseView';
import { TextAreaStyledView } from '@/components/shared/TextAreaStyled';
import { DarkButtonView } from '@/components/shared/buttons/DarkButton';

/**
 * EditCommentFormView - Edit comment form (dumb view)
 * All business logic handled by EditCommentFormPresenter.
 */
export class EditCommentFormView extends BaseView {
  constructor({ postId = null } = {}) {
    super({ postId });
    this._formData = null;
  }

  template() {
    return `
      <div class="edit-comment-form">
        <div class="edit-comment-form__modal" style="position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;">
          <div class="edit-comment-form__backdrop" style="position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);"></div>
          <div class="edit-comment-form__content" style="position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;"></div>
        </div>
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

    const content = this.$('.edit-comment-form__content');
    const { postData, handleSubmit, handleChange } = this._formData;

    const title = document.createElement('h3');
    title.textContent = 'Edit Post';
    title.style.cssText = 'align-self:center;margin:0;';
    content.appendChild(title);

    const form = document.createElement('form');
    form.style.cssText = 'display:flex;flex-direction:column;gap:1rem;';

    const textArea = new TextAreaStyledView({
      name: 'text', value: postData.text, handleChange,
      placeholder: 'text', maxLength: 128,
    });
    form.appendChild(textArea.render());
    this.children.push(textArea);

    const submitBtn = new DarkButtonView({ name: 'Submit', handleClick: handleSubmit });
    form.appendChild(submitBtn.render());
    this.children.push(submitBtn);

    content.appendChild(form);
  }
}

export function EditCommentForm(props) {
  const instance = new EditCommentFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default EditCommentForm;
