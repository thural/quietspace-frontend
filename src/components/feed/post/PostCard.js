import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import Overlay from "@/components/shared/Overlay";
import Conditional from "@/components/shared/Conditional";
import { usePost } from "@/services/hook/feed/usePost";
import { isRepost } from "@/utils/typeUtils";
import PostHeader from "../fragments/PostHeader";
import PostContent from "../fragments/PostContent";
import PostInteractions from "../fragments/PostInteractions";
import PostMenu from "../fragments/PostMenu";
import EditPostForm from "../form/EditPostForm";
import CreateCommentForm from "../form/CreateCommentForm";
import CreateRepostForm from "../form/CreateRepostForm";

/**
 * PostCard - Full post card component
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {boolean} [options.isBaseCard] - Is base card
 * @param {boolean} [options.isMenuHidden] - Hide menu
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostCard({ post = null, isBaseCard = false, isMenuHidden = false, children = [] } = {}) {
  let root = null;
  const childInstances = [];
  let postData = null;

  return {
    mount(container) {
      try {
        if (isRepost(post)) throw new TypeError("object is not post");
        postData = usePost(post);
      } catch (error) {
        const errorInstance = ErrorComponent({ message: error.message });
        errorInstance.mount(container);
        childInstances.push(errorInstance);
        return;
      }

      const {
        shareFormview,
        isMutable,
        isOverlayOpen,
        commentFormView,
        repostFormView,
        handleDeletePost,
        toggleShareForm,
        toggleRepostForm,
        toggleEditForm,
        toggleCommentForm,
        handleNavigation,
        commentCount,
        hasCommented,
        handleLike,
        handleDislike,
      } = postData;

      root = document.createElement('div');
      root.id = post.id;
      root.style.cssText = 'padding:0;position:relative;';

      const navClick = (e) => handleNavigation(e);
      root.addEventListener('click', navClick);
      childInstances.push({ destroy: () => root?.removeEventListener('click', navClick) });

      const headerWrapper = document.createElement('div');
      const headerInstance = PostHeader({ post });
      headerInstance.mount(headerWrapper);

      if (!isMenuHidden) {
        const menuInstance = PostMenu({
          postId: post.id,
          handleDeletePost,
          toggleEditForm,
          isMutable
        });
        menuInstance.mount(headerWrapper);
        childInstances.push(menuInstance);
      }

      root.appendChild(headerWrapper);
      childInstances.push(headerInstance);

      const contentInstance = PostContent({ post, handleContentClick: handleNavigation });
      contentInstance.mount(root);
      childInstances.push(contentInstance);

      if (!isBaseCard) {
        const interactionsInstance = PostInteractions({
          post,
          commentCount,
          hasCommented,
          handleLike,
          handleDislike,
          toggleShareForm,
          toggleCommentForm,
          toggleRepostForm
        });
        interactionsInstance.mount(root);
        childInstances.push(interactionsInstance);
      }

      if (isOverlayOpen) {
        const editOverlay = Overlay({ isOpen: isOverlayOpen, onClose: toggleEditForm });
        const editForm = EditPostForm({ postId: post.id, toggleForm: toggleEditForm });
        editForm.mount(root);
        childInstances.push(editForm);
      }

      if (commentFormView) {
        const commentForm = CreateCommentForm({ handleClose: toggleCommentForm, postItem: post });
        commentForm.mount(root);
        childInstances.push(commentForm);
      }

      if (repostFormView) {
        const repostForm = CreateRepostForm({ toggleForm: toggleRepostForm, post });
        repostForm.mount(root);
        childInstances.push(repostForm);
      }

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });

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

export default PostCard;
