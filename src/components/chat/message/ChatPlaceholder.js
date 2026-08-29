import Placeholder from './Placeholder.js';

function ChatPlaceholder({ message = 'start a chat' } = {}) {
  let placeholderInstance = null;

  return {
    mount(container) {
      const iconSvg = document.createElement('span');
      iconSvg.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

      placeholderInstance = Placeholder({ message, Icon: iconSvg, type: 'h3' });
      return placeholderInstance.mount(container);
    },

    destroy() {
      placeholderInstance?.destroy();
    }
  };
}

export default ChatPlaceholder;
