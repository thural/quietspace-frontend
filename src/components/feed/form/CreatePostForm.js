import { CloseButtonStyled } from "@/components/shared/CloseButtonStyled";
import FormStyled from "@/components/shared/FormStyled";
import ModalStyled from "@/components/shared/ModalStyled";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import { useCreatePostForm } from "@/services/hook/feed/useCreatePostForm";
import TitleInput from "../fragments/TitleInput";
import TextInput from "../fragments/TextInput";
import FormControls from "../fragments/FormControls";
import ComboMenu from "../fragments/ComboMenu";
import PollForm from "./PollForm";

/**
 * CreatePostForm - Create post form
 * @param {Object} options
 * @param {Function} [options.toggleForm] - Toggle form handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CreatePostForm({ toggleForm = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;';

      const backdrop = document.createElement('div');
      backdrop.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);';

      const modal = document.createElement('div');
      modal.style.cssText = 'position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

      const onClick = (e) => e.stopPropagation();
      modal.addEventListener('click', onClick);

      const data = useCreatePostForm(toggleForm);

      const {
        postData,
        pollView,
        previewUrl,
        handleChange,
        handleSubmit,
        handleViewSelect,
        handleFileChange,
        togglePoll,
        addPost,
        viewAccessOptions,
      } = data;

      const closeBtn = CloseButtonStyled({ handleToggle: toggleForm });
      closeBtn.mount(modal);
      childInstances.push(closeBtn);

      const title = document.createElement('h4');
      title.textContent = 'Create Post';
      title.style.cssText = 'align-self:center;margin:0;';
      modal.appendChild(title);

      const avatar = UserAvatarPhoto({ userId: postData.userId });
      avatar.mount(modal);
      childInstances.push(avatar);

      const form = document.createElement('form');
      form.style.cssText = 'display:flex;flex-direction:column;gap:1rem;';

      const titleInput = TitleInput({ value: postData.title, handleChange });
      titleInput.mount(form);
      childInstances.push(titleInput);

      const textInput = TextInput({ value: postData.text, handleChange });
      textInput.mount(form);
      childInstances.push(textInput);

      if (previewUrl) {
        const img = document.createElement('img');
        img.src = previewUrl;
        img.style.cssText = 'max-height:50vh;border-radius:0.5rem;object-fit:scale-down;';
        form.appendChild(img);
      }

      const pollForm = PollForm({ postData, handleChange, togglePoll, pollView });
      pollForm.mount(form);
      childInstances.push(pollForm);

      const controlsWrapper = document.createElement('div');
      controlsWrapper.style.cssText = 'display:flex;align-items:center;gap:0.5rem;justify-content:flex-end;';

      const comboMenu = ComboMenu({
        options: viewAccessOptions,
        selectedOption: postData.viewAccess,
        handleSelect: handleViewSelect,
        textContent: 'can view'
      });
      comboMenu.mount(controlsWrapper);
      childInstances.push(comboMenu);

      if (!previewUrl) {
        const pollIcon = document.createElement('div');
        pollIcon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3v18h18v-2H5V3H3zm14 4v4h4V7h-4zm-6 6v4h4v-4H11zM9 9v6H5V9h4zm-6 8v2h20v-2H3z"/></svg>';
        pollIcon.style.cursor = 'pointer';
        const onPollClick = () => togglePoll();
        pollIcon.addEventListener('click', onPollClick);
        controlsWrapper.appendChild(pollIcon);
        childInstances.push({ destroy: () => pollIcon.removeEventListener('click', onPollClick) });
      }

      const controls = FormControls({ isDisabled: !postData.text, isLoading: addPost?.isPending, handleSubmit });
      controls.mount(form);
      childInstances.push(controls);

      form.appendChild(controlsWrapper);
      modal.appendChild(form);
      root.appendChild(backdrop);
      root.appendChild(modal);

      container.appendChild(root);
      return root;
    },

    destroy() {
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      childInstances.length = 0;
    }
  };
}

export default CreatePostForm;
