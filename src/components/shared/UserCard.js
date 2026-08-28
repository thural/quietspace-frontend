import { escapeHtml } from "@/core/escapeHtml";
import { getQueryData } from "@/core/queryCache";
import { getUserById, getCurrentUser } from "@/services/data/useUserData";

/**
 * Vanilla JS implementation of UserCard component.
 * Lifecycle: mount(container), destroy()
 */
export function UserCard({
  userId,
  isDisplayEmail = false,
  isDisplayName = true,
  isIgnoreNavigation = false,
  onClick
}) {
  let root = null;
  let handleClick = null;
  let userData = null;

  async function loadData() {
    if (userId) {
      userData = getQueryData(["users", userId]);
      if (!userData) {
        userData = await getUserById(userId);
      }
    } else {
      userData = getQueryData(["user"]);
      if (!userData) {
        userData = await getCurrentUser();
      }
    }
    return userData;
  }

  function render(container) {
    if (!userData) {
      container.innerHTML = `<div class="loader">Loading...</div>`;
      return;
    }

    root = document.createElement('div');
    root.className = 'user-card';
    
    // Using innerHTML with escaped content as per plan
    root.innerHTML = `
      <div class="user-avatar-placeholder"></div>
      <div class="user-details">
        ${isDisplayName ? `<h3 class="user-name">${escapeHtml(userData.name)}</h3>` : ''}
        ${isDisplayEmail ? `<p class="user-email">${escapeHtml(userData.email)}</p>` : ''}
      </div>
    `;

    if (!isIgnoreNavigation && onClick) {
      handleClick = (e) => {
        e.stopPropagation();
        onClick(userData.id);
      };
      root.addEventListener('click', handleClick);
    }

    container.appendChild(root);
  }

  return {
    async mount(container) {
      await loadData();
      render(container);
      return root;
    },

    destroy() {
      if (root && handleClick) {
        root.removeEventListener('click', handleClick);
      }
      root?.remove();
      root = null;
      handleClick = null;
    }
  };
}
