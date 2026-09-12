import { ChatSidebarView } from './ChatSidebar.js';
import { ChatQueryFactory } from '../chat-query/ChatQueryFactory.js';
import { ChatCardFactory } from '../chat-card/ChatCardFactory.js';
import { TypographyFactory } from '@/components/shared/TypographyFactory.js';

export const ChatSidebarFactory = (props = {}) => {
  const instance = new ChatSidebarView({
    ...props,
    createChatQuery: ChatQueryFactory,
    createChatCard: ChatCardFactory,
    createTypography: TypographyFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
};
export default ChatSidebarFactory;
