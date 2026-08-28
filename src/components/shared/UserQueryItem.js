import { getQueryData } from "@/core/queryCache";
import { UserAvatarPhoto } from "./UserAvatarPhoto";
import { UserDetails } from "./UserDetails";
import { Conditional } from "./Conditional";
import { FollowToggle } from "./FollowToggle";
import { BoxStyled } from "./BoxStyled";

/**
 * Vanilla JS implementation of UserQueryItem component.
 * Lifecycle: mount(container), destroy()
 */
export function UserQueryItem({
  data,
  hasFollowToggle = true,
  children,
  handleItemClick
} = {}) {
  let root = null;
  let avatarInstance = null;
  let detailsInstance = null;
  let toggleInstance = null;
  let boxInstance = null;

  async function handleClick(e) {
    e.preventDefault();
    e.stopPropagation();

    const signedUser = getQueryData(["user"]);
    if (!signedUser) return;

    if (data.id === signedUser.id) {
        window.history.pushState(null, '', '/profile');
        window.dispatchEvent(new PopStateEvent('popstate'));
        return;
    }
    
    if (handleItemClick) handleItemClick(e);
    
    window.history.pushState(null, '', `/profile/${data.id}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  return {
    mount(container) {
      boxInstance = BoxStyled({ className: 'user-query-item' });
      root = boxInstance.mount(container);
      root.addEventListener('click', handleClick);

      avatarInstance = UserAvatarPhoto({ userId: data.id });
      avatarInstance.mount(root);

      detailsInstance = UserDetails({ user: data, scale: 4 });
      detailsInstance.mount(root);

      if (hasFollowToggle) {
        toggleInstance = FollowToggle({ user: data });
        toggleInstance.mount(root);
      }

      if (children) {
        if (typeof children.mount === 'function') {
          children.mount(root);
        } else if (children instanceof HTMLElement) {
          root.appendChild(children);
        }
      }

      return root;
    },

    destroy() {
      root.removeEventListener('click', handleClick);
      avatarInstance?.destroy();
      detailsInstance?.destroy();
      toggleInstance?.destroy();
      boxInstance?.destroy();
      root = null;
    }
  };
}
