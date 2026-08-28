import { toggleFollow } from "@/services/data/useUserData";
import { LightButton } from "./buttons/LightButton";

/**
 * Vanilla JS implementation of FollowToggle component.
 * Lifecycle: mount(container), destroy()
 */
export function FollowToggle({ user, Button = LightButton, ...props } = {}) {
  let root = null;
  let buttonInstance = null;

  async function handleFollowToggle(e) {
    e.stopPropagation();
    e.preventDefault();
    await toggleFollow(user.id);
    // After toggling, we might want to update the UI. 
    // Since this is a simple component and doesn't manage state itself, 
    // we assume the parent handles re-rendering or we just trigger an event.
  }

  return {
    mount(container) {
      const followStatus = user.isFollowing ? "unfollow" : "follow";
      
      buttonInstance = Button({
        label: followStatus,
        onClick: handleFollowToggle,
        ...props
      });
      
      return buttonInstance.mount(container);
    },

    destroy() {
      buttonInstance?.destroy();
    }
  };
}
