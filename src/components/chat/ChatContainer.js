import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import DefaultContainer from '@/components/shared/DefaultContainer.js';
import ErrorComponent from '@/components/shared/errors/ErrorComponent.js';
import LoaderStyled from '@/components/shared/LoaderStyled.js';
import { getChats } from '@/services/data/useChatData.js';
import ChatSidebar from './sidebar/ChatSidebar.js';

const chatContainerStyles = {
  container: { height: '100%', display: 'flex', paddingTop: '4rem' },
  contacts: { display: 'flex', flexFlow: 'column nowrap', borderRight: '1px solid', gridColumn: '1/2' },
};

function ChatContainer({ children = [] } = {}) {
  let root = null;
  let defaultContainer = null;
  let sidebarInstance = null;
  const childInstances = [];

  return {
    mount(container) {
      try {
        getSignedUserElseThrow();
      } catch (error) {
        console.error(error);
        const errComp = ErrorComponent({ message: `could not load chat data: ${error.message}` });
        return errComp.mount(container);
      }

      let chats;
      try {
        chats = getChats();
      } catch (error) {
        console.error(error);
        const errComp = ErrorComponent({ message: `could not load chat data: ${error.message}` });
        return errComp.mount(container);
      }

      if (!chats) {
        const loader = LoaderStyled();
        return loader.mount(container);
      }

      sidebarInstance = ChatSidebar({ chats, className: chatContainerStyles.contacts });

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child && typeof child === 'object' && typeof child.mount === 'function') {
          childInstances.push(child);
        }
      });

      defaultContainer = DefaultContainer({
        className: chatContainerStyles.container,
        children: [sidebarInstance, ...childInstances],
      });

      root = defaultContainer.mount(container);
      return root;
    },

    destroy() {
      defaultContainer?.destroy();
      sidebarInstance?.destroy();
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      defaultContainer = null;
      sidebarInstance = null;
      childInstances.length = 0;
    }
  };
}

export default ChatContainer;
