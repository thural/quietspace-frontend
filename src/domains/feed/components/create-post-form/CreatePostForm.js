import { BaseView } from '@/core/BaseView';
import { CloseButtonStyledView } from '@/components/shared/CloseButtonStyled';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto';
import { TitleInputView } from '@/components/feed/fragments/TitleInput';
import { TextInputView } from '@/components/feed/fragments/TextInput';
import { FormControlsView } from '@/components/feed/fragments/FormControls';
import { ComboMenuView } from '@/components/feed/fragments/ComboMenu';
import { PollFormView } from '../form/PollForm';

/**
 * CreatePostFormView - Create post form (dumb view)
 * All business logic handled by CreatePostFormPresenter.
 */
export class CreatePostFormView extends BaseView {
  constructor() {
    super({});
    this._previewUrl = null;
    this._formData = null;
  }

  template() {
    return `
      <div class="create-post-form" style="position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;">
        <div class="create-post-form__backdrop" style="position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);"></div>
        <div class="create-post-form__modal" style="position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;"></div>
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

    const modal = this.$('.create-post-form__modal');
    this._modalEl = modal;

    const {
      postData, pollView, handleChange, handleSubmit,
      handleViewSelect, togglePoll, addPost, viewAccessOptions,
    } = this._formData;

    const closeBtn = new CloseButtonStyledView({ handleToggle: () => this.presenter.onClose() });
    modal.appendChild(closeBtn.render());
    this.children.push(closeBtn);

    const title = document.createElement('h4');
    title.textContent = 'Create Post';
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

    const pollForm = new PollFormView({ postData, handleChange, togglePoll, pollView });
    form.appendChild(pollForm.render());
    this.children.push(pollForm);

    const controlsWrapper = document.createElement('div');
    controlsWrapper.style.cssText = 'display:flex;align-items:center;gap:0.5rem;justify-content:flex-end;';

    const comboMenu = new ComboMenuView({
      options: viewAccessOptions, selectedOption: postData.viewAccess,
      handleSelect: handleViewSelect, textContent: 'can view',
    });
    controlsWrapper.appendChild(comboMenu.render());
    this.children.push(comboMenu);

    const pollIcon = document.createElement('div');
    pollIcon.innerHTML = '<svg width="24" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3v18h18v-2H5V3H3zm14 4v4h4V7h-4zm-6 6v4h4v-4H11zM9 9v6H5V9h4zm-6 8v2h20v-2H3z"/></svg>';
    pollIcon.style.cursor = 'pointer';
    pollIcon.dataset.action = 'toggle-poll';
    controlsWrapper.appendChild(pollIcon);

    const controls = new FormControlsView({ isDisabled: !postData.text, isLoading: addPost?.isPending, handleSubmit });
    form.appendChild(controls.render());
    this.children.push(controls);

    form.appendChild(controlsWrapper);
    modal.appendChild(form);
  }

  bindEvents() {
    if (!this._modalEl) return;
    const stopHandler = (e) => e.stopPropagation();
    this._modalEl.addEventListener('click', stopHandler);
    this.autoDispose(() => this._modalEl.removeEventListener('click', stopHandler));

    if (this._formData?.togglePoll) {
      const pollIcon = this.$('[data-action="toggle-poll"]');
      if (pollIcon) {
        const pollHandler = () => this.presenter.onTogglePoll();
        pollIcon.addEventListener('click', pollHandler);
        this.autoDispose(() => pollIcon.removeEventListener('click', pollHandler));
      }
    }
  }
}

export function CreatePostForm(props) {
  const instance = new CreatePostFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CreatePostForm;
