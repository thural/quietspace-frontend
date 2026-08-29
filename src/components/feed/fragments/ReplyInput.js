import Conditional from "@/components/shared/Conditional";
import EmojiInput from "@/components/shared/EmojiInput";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";

/**
 * ReplyInput - Reply input with avatar
 * @param {Object} options
 * @param {string} [options.inputValue] - Input value
 * @param {Function} [options.handleChange] - Change handler
 * @param {Function} [options.handleSubmit] - Submit handler
 * @param {boolean} [options.isWithAvatar] - Show avatar
 * @param {string|number} options.userId - User ID
 * @param {string} [options.placeholder] - Placeholder text
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ReplyInput({ inputValue = '', handleChange = null, handleSubmit = null, isWithAvatar = true, userId = null, placeholder = 'type a comment' } = {}) {
  let root = null;
  let avatarInstance = null;
  let emojiInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.5rem;width:100%;';

      const onClick = (e) => e.stopPropagation();
      root.addEventListener('click', onClick);

      if (isWithAvatar) {
        const avatarWrapper = document.createElement('div');
        avatarInstance = UserAvatarPhoto({ userId, size: '2rem' });
        avatarInstance.mount(avatarWrapper);
        root.appendChild(avatarWrapper);
      }

      const formWrapper = document.createElement('div');
      formWrapper.style.cssText = 'width:100%;';

      emojiInstance = EmojiInput({
        value: inputValue,
        onChange: handleChange,
        onEnter: handleSubmit,
        placeholder
      });
      emojiInstance.mount(formWrapper);

      root.appendChild(formWrapper);
      container.appendChild(root);
      return root;
    },

    destroy() {
      avatarInstance?.destroy();
      emojiInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
      emojiInstance = null;
    }
  };
}

export default ReplyInput;
