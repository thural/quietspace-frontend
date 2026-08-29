import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto";
import LightButton from "@/components/shared/buttons/LightButton";

/**
 * ToggleFormSection - Create post section with avatar and input
 * @param {Object} options
 * @param {Object} options.user - User data
 * @param {Function} [options.handleClick] - Click handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ToggleFormSection({ user = null, handleClick = null } = {}) {
  let root = null;
  let avatarInstance = null;
  let buttonInstance = null;
  let inputEl = null;
  let onClick = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'margin:1rem 0;';

      const flexRow = document.createElement('div');
      flexRow.style.cssText = 'display:flex;justify-content:space-between;gap:1rem;align-items:center;';

      avatarInstance = UserAvatarPhoto({ userId: user?.id });
      avatarInstance.mount(flexRow);

      inputEl = document.createElement('input');
      inputEl.placeholder = 'start a topic...';
      inputEl.style.cssText = 'width:100%;padding:0.75rem;height:1.8rem;background:#e9ecef;border:1px solid #dcdcdc;border-radius:10px;';
      if (handleClick) {
        onClick = () => handleClick();
        inputEl.addEventListener('click', onClick);
      }
      flexRow.appendChild(inputEl);

      buttonInstance = LightButton({ name: 'post', handleClick });
      buttonInstance.mount(flexRow);

      root.appendChild(flexRow);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (inputEl && onClick) inputEl.removeEventListener('click', onClick);
      avatarInstance?.destroy();
      buttonInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
      buttonInstance = null;
      inputEl = null;
      onClick = null;
    }
  };
}

export default ToggleFormSection;
