import FormStyled from "@/components/shared/FormStyled";
import ModalStyled from "@/components/shared/ModalStyled";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import { useCreateRepostForm } from "@/services/hook/feed/useCreateRepostForm";
import FormControls from "../fragments/FormControls";
import TextInput from "../fragments/TextInput";
import PostCardBase from "../post/PostCardBase";

/**
 * CreateRepostForm - Create repost form
 * @param {Object} options
 * @param {Function} [options.toggleForm] - Toggle form handler
 * @param {Object} options.post - Original post
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CreateRepostForm({ toggleForm = null, post = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:1000;display:flex;align-items:center;justify-content:center;';

      const data = useCreateRepostForm(toggleForm, post);
      const { signedUser, repostData, addRepost, handleChange, handleSubmit } = data;

      const backdrop = document.createElement('div');
      backdrop.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(128,128,128,0.1);backdrop-filter:blur(32px);';

      const modal = document.createElement('div');
      modal.style.cssText = 'position:relative;z-index:1;display:flex;flex-direction:column;gap:0.5rem;width:640px;max-height:100vh;border:1px solid #bbb;margin:auto;padding:1.5rem;border-radius:1rem;background:#fafafa;';

      const onClick = (e) => e.stopPropagation();
      modal.addEventListener('click', onClick);

      const avatar = UserAvatarPhoto({ userId: signedUser.id });
      avatar.mount(modal);
      childInstances.push(avatar);

      const textInput = TextInput({ value: repostData.text, handleChange });
      textInput.mount(modal);
      childInstances.push(textInput);

      const postCardBase = PostCardBase({ post });
      postCardBase.mount(modal);
      childInstances.push(postCardBase);

      const controls = FormControls({ isLoading: addRepost?.isPending, isDisabled: !repostData.text, handleSubmit });
      controls.mount(modal);
      childInstances.push(controls);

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

export default CreateRepostForm;
