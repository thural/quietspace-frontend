import { ChatService, chatService } from './services/ChatService.js';
import { ChatMessagingService, chatMessagingService } from './services/ChatMessagingService.js';
import { ChatQueryService, chatQueryService } from './services/ChatQueryService.js';
import { MessageService, messageService } from './services/MessageService.js';
import { useChatStore } from './stores/useChatStore.js';
import { chatRepository } from './repository/chatRepository.js';

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const chatDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerChatServices(registry);
  },

  /** Mount: connect STOMP, subscribe to chat events, hydrate caches */
  async mount(registry) {
    const stomp = registry.get('stomp');
    const connectivity = registry.get('connectivity');
    
    if (connectivity?.isOnline?.()) {
      await stomp.connect?.();
    }
    
    // Subscribe to chat-specific STOMP destinations
    if (stomp?.subscribe) {
      stomp.subscribe('/user/queue/chat', (_message) => {
        // Handle chat messages
      });
      stomp.subscribe('/topic/chat/presence', (_message) => {
        // Handle presence updates
      });
    }
    
    // Start chat-specific timers (e.g., typing indicators cleanup)
    chatService.startTypingCleanupInterval?.();
  },

  /** Unmount: disconnect STOMP subs, stop timers, clear ephemeral caches */
  async unmount(registry) {
    const stomp = registry.get('stomp');
    
    if (stomp?.unsubscribe) {
      stomp.unsubscribe('/user/queue/chat');
      stomp.unsubscribe('/topic/chat/presence');
    }
    
    chatService.stopTypingCleanupInterval?.();
    await chatRepository.clearEphemeralCache?.();
  },

  /** Reset: full cleanup for sign-out (unmount + clear stores) */
  async reset(registry) {
    await this.unmount(registry);
    useChatStore.getState().reset();
  },
};

export default chatDomainModule;

export { ChatService, chatService };
export { ChatMessagingService, chatMessagingService };
export { ChatQueryService, chatQueryService };
export { MessageService, messageService };
export { useChatStore };
export { chatRepository };

export function registerChatServices(registry) {
  registry.register('chat', chatService);
  registry.register('chatMessaging', chatMessagingService);
  registry.register('chatQuery', chatQueryService);
  registry.register('message', messageService);
}