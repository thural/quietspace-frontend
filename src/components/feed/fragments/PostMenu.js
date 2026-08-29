import { savePost as useSavePost } from "@/services/data/usePostData";
import ListMenu from "@/components/shared/ListMenu";
import Clickable from "@/components/shared/Clickable";

/**
 * PostMenu - Post menu with edit, delete, save, report options
 * @param {Object} options
 * @param {string|number} options.postId - Post ID
 * @param {Function} [options.handleDeletePost] - Delete handler
 * @param {Function} [options.toggleEditForm] - Edit form toggle
 * @param {boolean} [options.isMutable] - Is mutable
 * @param {boolean} [options.isRepost] - Is repost
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostMenu({ postId, handleDeletePost = null, toggleEditForm = null, isMutable = false, isRepost = false } = {}) {
  let root = null;
  let listMenuInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');

      const menuIcon = document.createElement('div');
      menuIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';

      const children = [];

      if (isMutable && !isRepost) {
        const editWrapper = document.createElement('div');
        const editInstance = Clickable({ text: 'edit', handleClick: toggleEditForm });
        editInstance.mount(editWrapper);
        children.push(editWrapper);
      }

      if (isMutable) {
        const removeWrapper = document.createElement('div');
        const removeInstance = Clickable({ text: 'remove', handleClick: handleDeletePost });
        removeInstance.mount(removeWrapper);
        children.push(removeWrapper);
      }

      if (!isMutable) {
        const savePost = useSavePost();
        const handleSavePost = () => savePost.mutate(postId);

        const saveWrapper = document.createElement('div');
        const saveInstance = Clickable({ text: 'save', handleClick: handleSavePost });
        saveInstance.mount(saveWrapper);
        children.push(saveWrapper);

        const reportWrapper = document.createElement('div');
        const reportInstance = Clickable({ text: 'report', handleClick: () => {} });
        reportInstance.mount(reportWrapper);
        children.push(reportWrapper);
      }

      listMenuInstance = ListMenu({ menuIcon, children });
      listMenuInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      listMenuInstance?.destroy();
      root?.remove();
      root = null;
      listMenuInstance = null;
    }
  };
}

export default PostMenu;
