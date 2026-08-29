/**
 * ProfilePage - Profile page (renders child routes)
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ProfilePage() {
  let root = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.id = 'profile-outlet';
      container.appendChild(root);
      return root;
    },

    destroy() {
      root?.remove();
      root = null;
    }
  };
}

export default ProfilePage;
