import FormStyled from "@/components/shared/FormStyled";
import ModalStyled from "@/components/shared/ModalStyled";
import TextAreaStyled from "@/components/shared/TextAreaStyled";
import DarkButton from "@/components/shared/buttons/DarkButton";
import { useEditCommentForm } from "@/services/hook/feed/useEditCommentForm";

/**
 * EditCommentForm - Edit comment form
 * @param {Object} options
 * @param {string|number} options.postId - Post ID
 * @returns {{ mount: Function, destroy: Function }}
 */
export function EditCommentForm({ postId = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      const data = useEditCommentForm(postId);
      const { postData, handleSubmit, handleChange } = data;

      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;';

      const backdrop = document.createElement('div');
      backdrop.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);';

      const modalContent = document.createElement('div');
      modalContent.style.cssText = 'position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

      const title = document.createElement('h3');
      title.textContent = 'Edit Post';
      title.style.cssText = 'align-self:center;margin:0;';
      modalContent.appendChild(title);

      const form = document.createElement('form');
      form.style.cssText = 'display:flex;flex-direction:column;gap:1rem;';

      const textArea = TextAreaStyled({
        name: 'text',
        value: postData.text,
        handleChange,
        placeholder: 'text',
        maxLength: 128
      });
      textArea.mount(form);
      childInstances.push(textArea);

      const submitBtn = DarkButton({ name: 'Submit', handleClick: handleSubmit });
      submitBtn.mount(form);
      childInstances.push(submitBtn);

      modalContent.appendChild(form);
      modal.appendChild(backdrop);
      modal.appendChild(modalContent);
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

export default EditCommentForm;
