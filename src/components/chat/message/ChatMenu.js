import ListMenu from '@/components/shared/ListMenu.js';

function ChatMenu({ isMutable = false, handleDeleteChat = null } = {}) {
  let listMenuInstance = null;

  const handleChatMute = () => {
    // TODO: handle chat mute
  };

  const handleChatRemove = () => {
    if (handleDeleteChat) handleDeleteChat();
    // TODO: handle chat remove
  };

  const handleChatBlock = () => {
    // TODO: handle chat block
  };

  const handleChatReport = () => {
    // TODO: handle chat report
  };

  return {
    mount(container) {
      const menuIcon = document.createElement('span');
      menuIcon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';

      const children = [];
      if (isMutable) {
        const muteEl = document.createElement('div');
        muteEl.style.cssText = 'cursor:pointer;padding:0.5rem 1rem;';
        muteEl.textContent = 'mute';
        muteEl.addEventListener('click', handleChatMute);

        const removeEl = document.createElement('div');
        removeEl.style.cssText = 'cursor:pointer;padding:0.5rem 1rem;';
        removeEl.textContent = 'remove';
        removeEl.addEventListener('click', handleChatRemove);

        const blockEl = document.createElement('div');
        blockEl.style.cssText = 'cursor:pointer;padding:0.5rem 1rem;';
        blockEl.textContent = 'block';
        blockEl.addEventListener('click', handleChatBlock);

        const reportEl = document.createElement('div');
        reportEl.style.cssText = 'cursor:pointer;padding:0.5rem 1rem;';
        reportEl.textContent = 'report';
        reportEl.addEventListener('click', handleChatReport);

        children.push(muteEl, removeEl, blockEl, reportEl);
      }

      listMenuInstance = ListMenu({ menuIcon, children });
      return listMenuInstance.mount(container);
    },

    destroy() {
      listMenuInstance?.destroy();
    }
  };
}

export default ChatMenu;
