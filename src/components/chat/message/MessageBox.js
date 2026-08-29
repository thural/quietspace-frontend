import { useMessage } from '@/services/hook/chat/useMessage.js';

const messageStyles = {
  message: {
    maxWidth: '200px',
    position: 'relative',
    display: 'flex',
    cursor: 'pointer',
    flexFlow: 'column nowrap',
    justifyItems: 'center',
    boxShadow: '0px 0px 16px -16px',
    borderRadius: '0.5rem',
    backgroundColor: '#f8f9fa',
    border: '#e0e0e0 solid 1px',
    padding: '0.64rem',
    margin: '0.19rem 0',
  },
  delete: {
    width: '100%',
    right: '2.5rem',
    cursor: 'pointer',
    position: 'absolute',
    color: '#333',
    fontSize: '0.75rem',
    fontWeight: '300',
    marginBottom: '0.06rem',
  },
  text: {
    margin: '0',
    padding: '0',
    fontSize: '.9rem',
    fontWeight: '400',
    lineHeight: '300',
  },
};

function MessageBox({ message, style = {}, onDelete = null } = {}) {
  let root = null;
  let deleteEl = null;
  let conditionalInstance = null;
  let textInstance = null;
  let mouseOverHandler = null;
  let mouseOutHandler = null;
  let deleteClickHandler = null;

  const { user, wasSeenRef } = useMessage(message);
  let isHovering = false;

  const handleMouseOver = () => { isHovering = true; updateVisibility(); };
  const handleMouseOut = () => { isHovering = false; updateVisibility(); };

  function updateVisibility() {
    if (!deleteEl) return;
    const shouldShow = message.senderId === user.id && isHovering;
    deleteEl.style.display = shouldShow ? 'block' : 'none';
  }

  const handleDeleteMessage = () => {
    if (onDelete) {
      onDelete(message.id);
    } else {
      const { handleDeleteMessage: defaultDelete } = useMessage(message);
      defaultDelete();
    }
  };

  return {
    mount(container) {
      root = document.createElement('div');
      root.id = message.id;
      root.setAttribute('data-message-id', message.id);
      Object.assign(root.style, messageStyles.message, style);

      mouseOverHandler = handleMouseOver;
      mouseOutHandler = handleMouseOut;
      root.addEventListener('mouseover', mouseOverHandler);
      root.addEventListener('mouseout', mouseOutHandler);

      deleteEl = document.createElement('div');
      Object.assign(deleteEl.style, messageStyles.delete);
      deleteEl.style.display = 'none';
      deleteEl.textContent = 'delete';
      deleteClickHandler = handleDeleteMessage;
      deleteEl.addEventListener('click', deleteClickHandler);
      root.appendChild(deleteEl);

      const textEl = document.createElement('div');
      Object.assign(textEl.style, messageStyles.text);

      const p = document.createElement('p');
      p.style.cssText = 'margin:0;padding:0;';
      p.textContent = message.text;
      textEl.appendChild(p);

      root.appendChild(textEl);

      if (wasSeenRef) wasSeenRef.current = root;

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root) {
        if (mouseOverHandler) root.removeEventListener('mouseover', mouseOverHandler);
        if (mouseOutHandler) root.removeEventListener('mouseout', mouseOutHandler);
      }
      if (deleteEl && deleteClickHandler) deleteEl.removeEventListener('click', deleteClickHandler);
      root?.remove();
      root = null;
      deleteEl = null;
      mouseOverHandler = null;
      mouseOutHandler = null;
      deleteClickHandler = null;
    }
  };
}

export { MessageBox };
export default MessageBox;
