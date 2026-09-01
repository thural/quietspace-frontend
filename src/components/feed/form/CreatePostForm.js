import { BaseView } from '@/core/BaseView';
import { CloseButtonStyledView } from '@/components/shared/CloseButtonStyled';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';
import { createPostFormService } from '@/services/hook/feed/createPostFormService';
import { TitleInputView } from '../fragments/TitleInput';
import { TextInputView } from '../fragments/TextInput';
import { FormControlsView } from '../fragments/FormControls';
import { ComboMenuView } from '../fragments/ComboMenu';
import { PollFormView } from './PollForm';
import { EVENT, emit } from '@/core/EventBus';

/**
 * CreatePostFormView - Create post form
 * Data fetching happens in constructor; mountChildren() is DOM-only.
 */
export class CreatePostFormView extends BaseView {
  constructor() {
    super({});
    this._previewUrl = null;
    this._formData = null;

    try {
      this._formData = createPostFormService();
    } catch (error) {
      this._error = error;
    }
  }

  template() {
    return `
      <div class="create-post-form" style="position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;">
        <div class="create-post-form__backdrop" style="position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);"></div>
        <div class="create-post-form__modal" style="position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;"></div>
      </div>
    `;
  }

  mountChildren() {
    if (!this._formData) return;

    const modal = this.$('.create-post-form__modal');
    this._modalEl = modal;

    const {
      postData, pollView, handleChange, handleSubmit,
      handleViewSelect, handleFileChange, togglePoll, addPost, viewAccessOptions,
    } = this._formData;

    const onFileChange = (photoData) => {
      handleFileChange(photoData);
      if (photoData) {
        const reader = new FileReader();
        reader.onloadend = () => {
          this._previewUrl = reader.result;
        };
        reader.readAsDataURL(photoData);
      } else {
        this._previewUrl = null;
      }
    };

    const closeBtn = new CloseButtonStyledView({ handleToggle: () => emit(EVENT.FORM_CLOSED, { formType: 'createPost' }) });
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

    if (this._previewUrl) {
      const img = document.createElement('img');
      img.src = this._previewUrl;
      img.style.cssText = 'max-height:50vh;border-radius:0.5rem;object-fit:scale-down;';
      form.appendChild(img);
    }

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

    if (!this._previewUrl) {
      const pollIcon = document.createElement('div');
      pollIcon.innerHTML = '<svg width="24" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3v18h18v-2H5V3H3zm14 4v4h4V7h-4zm-6 6v4h4v-4H11zM9 9v6H5V9h4zm-6 8v2h20v-2H3z"/></svg>';
      pollIcon.style.cursor = 'pointer';
      pollIcon.dataset.action = 'toggle-poll';
      controlsWrapper.appendChild(pollIcon);
    }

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
        const pollHandler = () => this._formData.togglePoll();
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
