import { ChatService, chatService } from './services/ChatService.js';
import { ChatMessagingService, chatMessagingService } from './services/ChatMessagingService.js';
import { ChatQueryService, chatQueryService } from './services/ChatQueryService.js';
import { MessageService, messageService } from './services/MessageService.js';
import { useChatStore } from './stores/useChatStore.js';
import { chatRepository } from './repository/chatRepository.js';
import { EVENT, on } from '@/core/EventBus';

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const chatDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerChatServices(registry);
  },

  /** Mount: connect STOMP, subscribe to chat events via EventBus, hydrate caches */
  async mount(registry) {
    const stomp = registry.get('stomp');
    const connectivity = registry.get('connectivity');
    
    if (connectivity?.isOnline?.()) {
      await stomp.connect?.();
    }
    
    // Subscribe to chat domain events from StompService via EventBus
    this._unsubscribers = [
      on(EVENT.chat.MESSAGE_RECEIVED, ({ detail }) => {
        if (detail?.message) chatRepository.insertMessage(detail.message);
      }),
      on(EVENT.chat.MESSAGE_DELETED, ({ detail }) => {
        if (detail?.chatId && detail?.messageId) chatRepository.deleteMessage(detail.chatId, detail.messageId);
      }),
      on(EVENT.chat.MESSAGE_SEEN, ({ detail }) => {
        if (detail?.chatId && detail?.messageId) chatRepository.setMessageSeen(detail.chatId, detail.messageId);
      }),
      on(EVENT.chat.CHAT_JOINED, ({ detail }) => {
        if (detail?.chatId) chatRepository.updateChatCache({ chatId: detail.chatId, recentMessage: null });
      }),
      on(EVENT.chat.CHAT_LEFT, ({ detail }) => {
        if (detail?.chatId) chatRepository.updateChatCache({ chatId: detail.chatId, recentMessage: null });
      }),
    ];
    
    // Start chat-specific timers (e.g., typing indicators cleanup)
    chatService.startTypingCleanupInterval?.();
  },

  /** Unmount: disconnect EventBus subscriptions, stop timers, clear ephemeral caches, abort L2 services */
  async unmount(registry) {
    this._unsubscribers?.forEach(unsub => unsub());
    this._unsubscribers = [];
    
    chatService.stopTypingCleanupInterval?.();
    await chatRepository.clearEphemeralCache?.();
    
    // Abort L2 services
    const services = registry.getAll();
    [services.chat, services.chatMessaging, services.chatQuery, services.message].forEach(s => s?.abort?.());
  },

  /** Reset: full cleanup for sign-out (unmount + clear stores) */
  async reset(registry) {
    await this.unmount(registry);
    useChatStore.getState().reset();
  },
  
  _unsubscribers: [],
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