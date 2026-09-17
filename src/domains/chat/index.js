import { ChatService, chatService } from './services/ChatService.js';
import { ChatMessagingService, chatMessagingService } from './services/ChatMessagingService.js';
import { ChatQueryService, chatQueryService } from './services/ChatQueryService.js';
import { MessageService, messageService } from './services/MessageService.js';
import { useChatStore } from './stores/useChatStore.js';
import { chatRepository } from './repository/chatRepository.js';
import { EVENT, onTyped, emitTyped } from '@/core/EventBus.js';

/** @typedef {Object} ChatMessagePayload
 *  @property {string} messageId
 *  @property {string} chatId
 *  @property {string} senderId
 *  @property {string} content
 *  @property {number} timestamp
 *  @property {boolean} isOptimistic
 */

/** @typedef {Object} ChatMessageSeenPayload
 *  @property {string} messageId
 *  @property {string} chatId
 *  @property {string} userId
 */

/** @typedef {Object} ChatUnreadCountChangedPayload
 *  @property {string} chatId
 *  @property {number} count
 */

/** @typedef {Object} ChatTypingPayload
 *  @property {string} chatId
 *  @property {string} userId
 */

/** @typedef {Object} ChatPresenceChangedPayload
 *  @property {string} userId
 *  @property {boolean} isOnline
 */

/** @typedef {Object} ChatJoinedPayload
 *  @property {string} chatId
 *  @property {string} userId
 */

/** @typedef {Object} ChatLeftPayload
 *  @property {string} chatId
 *  @property {string} userId
 */

/** @typedef {Object} ChatMessageDeletedPayload
 *  @property {string} messageId
 *  @property {string} chatId
 *  @property {boolean} isSelf
 */

/** @typedef {Object} ChatMessageReconciledPayload
 *  @property {string} messageId
 *  @property {string} tempId
 *  @property {string} chatId
 */

// Domain Event Dictionary
export const CHAT_EVENTS = Object.freeze({
  MESSAGE: 'chat:message',
  MESSAGE_SEEN: 'chat:message:seen',
  UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
  TYPING_START: 'chat:typing:start',
  TYPING_STOP: 'chat:typing:stop',
  PRESENCE_CHANGED: 'chat:presence:changed',
  MESSAGE_DELETED: 'chat:message:deleted',
  MESSAGE_RECONCILED: 'chat:message:reconciled',
  CHAT_JOINED: 'chat:joined',
  CHAT_LEFT: 'chat:left',
});

export const CHAT_EVENT_PAYLOADS = Object.freeze({
  [CHAT_EVENTS.MESSAGE]: /** @type {ChatMessagePayload} */ ({}),
  [CHAT_EVENTS.MESSAGE_SEEN]: /** @type {ChatMessageSeenPayload} */ ({}),
  [CHAT_EVENTS.UNREAD_COUNT_CHANGED]: /** @type {ChatUnreadCountChangedPayload} */ ({}),
  [CHAT_EVENTS.TYPING_START]: /** @type {ChatTypingPayload} */ ({}),
  [CHAT_EVENTS.TYPING_STOP]: /** @type {ChatTypingPayload} */ ({}),
  [CHAT_EVENTS.PRESENCE_CHANGED]: /** @type {ChatPresenceChangedPayload} */ ({}),
  [CHAT_EVENTS.MESSAGE_DELETED]: /** @type {ChatMessageDeletedPayload} */ ({}),
  [CHAT_EVENTS.MESSAGE_RECONCILED]: /** @type {ChatMessageReconciledPayload} */ ({}),
  [CHAT_EVENTS.CHAT_JOINED]: /** @type {ChatJoinedPayload} */ ({}),
  [CHAT_EVENTS.CHAT_LEFT]: /** @type {ChatLeftPayload} */ ({}),
});

// Typed emit/subscribe helpers
export function emitChat(eventName, payload) { return emitTyped(eventName, payload); }
export function onChat(eventName, handler) { return onTyped(eventName, handler); }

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