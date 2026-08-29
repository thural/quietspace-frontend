/**
 * CommentControls - Comment interaction controls
 * @param {Object} options
 * @param {boolean} options.isOwner - Is owner
 * @param {boolean} options.isLiked - Is liked
 * @param {Function} [options.handleLike] - Like handler
 * @param {Function} [options.handleReply] - Reply handler
 * @param {Function} [options.hanldeDelete] - Delete handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentControls({ isOwner = false, isLiked = false, handleLike = null, handleReply = null, hanldeDelete = null } = {}) {
  let root = null;
  const listeners = [];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;gap:0.5rem;font-size:0.875rem;';

      const likeBtn = document.createElement('span');
      likeBtn.className = 'comment-like';
      likeBtn.textContent = isLiked ? 'unlike' : 'like';
      likeBtn.style.cursor = 'pointer';
      if (handleLike) {
        const onClick = (e) => handleLike(e);
        likeBtn.addEventListener('click', onClick);
        listeners.push({ el: likeBtn, handler: onClick });
      }
      root.appendChild(likeBtn);

      const replyBtn = document.createElement('span');
      replyBtn.className = 'comment-reply';
      replyBtn.textContent = 'reply';
      replyBtn.style.cursor = 'pointer';
      if (handleReply) {
        const onClick = (e) => handleReply(e);
        replyBtn.addEventListener('click', onClick);
        listeners.push({ el: replyBtn, handler: onClick });
      }
      root.appendChild(replyBtn);

      if (isOwner) {
        const deleteBtn = document.createElement('span');
        deleteBtn.className = 'comment-delete';
        deleteBtn.textContent = 'delete';
        deleteBtn.style.cursor = 'pointer';
        if (hanldeDelete) {
          const onClick = (e) => hanldeDelete(e);
          deleteBtn.addEventListener('click', onClick);
          listeners.push({ el: deleteBtn, handler: onClick });
        }
        root.appendChild(deleteBtn);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      listeners.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      root?.remove();
      root = null;
      listeners.length = 0;
    }
  };
}

export default CommentControls;
