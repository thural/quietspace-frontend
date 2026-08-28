import { getQueryData } from "@/core/queryCache";
import { getUserById } from "@/services/data/useUserData";
import { UserAvatar } from "./UserAvatar";
import { formatPhotoData } from "@/utils/dataUtils";
import { toUpperFirstChar } from "@/utils/stringUtils";

/**
 * Vanilla JS implementation of UserAvatarPhoto component.
 * Lifecycle: mount(container), destroy()
 */
export function UserAvatarPhoto({ userId, size = "2.5rem" }) {
  let avatarInstance = null;

  async function loadData() {
    let user = getQueryData(["users", userId]);
    if (!user) {
      user = await getUserById(userId);
    }
    return user;
  }

  return {
    async mount(container) {
      const user = await loadData();
      const photoData = !user?.photo ? null : formatPhotoData(user.photo?.type, user.photo?.data);
      const username = !user ? "U" : toUpperFirstChar(user.username);

      avatarInstance = UserAvatar({
        size: size,
        src: photoData,
        radius: "10rem",
        chars: username
      });

      return avatarInstance.mount(container);
    },

    destroy() {
      avatarInstance?.destroy();
      avatarInstance = null;
    }
  };
}
