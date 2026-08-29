import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import LoaderStyled from "@/components/shared/LoaderStyled";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import { useEditPostForm } from "@/services/hook/feed/useEditPostForm";
import TitleInput from "../fragments/TitleInput";
import TextInput from "../fragments/TextInput";
import FormControls from "../fragments/FormControls";

/**
 * EditPostForm - Edit post form
 * @param {Object} options
 * @param {string|number} options.postId - Post ID
 * @param {Function} [options.toggleForm] - Toggle form handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function EditPostForm({ postId = null, toggleForm = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      try {
        const data = useEditPostForm(postId, toggleForm);

        const {
          isError,
          postData,
          editCurrentPost,
          handleSubmit,
          handleChange,
        } = data;

        if (isError) {
          const errorComp = ErrorComponent({ message: 'Could not load post' });
          errorComp.mount(root);
          childInstances.push(errorComp);
        } else {
          const modal = document.createElement('div');
          modal.style.cssText = 'position:relative;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

          const onClick = (e) => e.stopPropagation();
          modal.addEventListener('click', onClick);

          const title = document.createElement('h4');
          title.textContent = 'Edit Post';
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

          const controls = FormControls({ isLoading: editCurrentPost?.isPending, isDisabled: !postData.text, handleSubmit });
          controls.mount(form);
          childInstances.push(controls);

          modal.appendChild(form);
          root.appendChild(modal);
        }
      } catch (error) {
        const errorComp = ErrorComponent({ message: error.message });
        errorComp.mount(root);
        childInstances.push(errorComp);
      }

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

export default EditPostForm;
