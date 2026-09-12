import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { useChatStore } from '@/domains/chat/stores/useChatStore.js';
import { useStompStore } from '@/modules/store/stores.js'; // fallback during transition to domain stores
import { emit, EVENT } from "@/core/EventBus";
import { parsePayload } from "@/workers/payloadParserService";
import { ZodError } from "zod";
import { fromZodError } from 'zod-validation-error';
import { SocketEventType } from "@/api/schemas/websocket";

export class StompService {
  #getSignedUser;

  constructor(getSignedUser) {
    this.#getSignedUser = getSignedUser;
  }

  #EVENT_HANDLER_REGISTRY = {
    [SocketEventType.CONNECT]: () => {},
    [SocketEventType.DISCONNECT]: () => {},
    [SocketEventType.DELETE_MESSAGE]: () => {},
    [SocketEventType.SEEN_MESSAGE]: () => {},
    [SocketEventType.LEFT_CHAT]: () => {},
    [SocketEventType.EXCEPTION]: () => {},
  };

  #onErrorSubscribe = (message) => {
    const errorMessage = message.body;
    console.error("Received WebSocket error:", errorMessage);
  };

  #onSubscribe = async (message) => {
    try {
      const { results } = await parsePayload(message.body, [
        'messageResponse',
        'chatEvent',
      ]);

      if (results.messageResponse?.success) {
        emit(EVENT.CHAT_MESSAGE_RECEIVED, { message: results.messageResponse.data, receivedAt: Date.now() });
        return;
      }

      if (results.chatEvent?.success) {
        const chatEvent = results.chatEvent.data;
        const handler = this.#EVENT_HANDLER_REGISTRY[chatEvent.type];
        if (handler) return handler(chatEvent);
      }
    } catch (err) {
      if (err instanceof ZodError) {
        console.error(fromZodError(err).message);
      } else {
        console.error("Caught error on processing chat event: ", err.message);
      }
    }
  };

  setupChatSubscriptions() {
    if (!WebSocketService.isConnected) return;
    const user = this.#getSignedUser();
    if (!user) return;

    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id), this.#onSubscribe);
    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_MESSAGE(user.id), this.#onSubscribe);
    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_ERROR(user.id), this.#onErrorSubscribe);

    const clientMethods = {
      sendChatMessage: this.sendChatMessage,
      deleteChatMessage: this.deleteChatMessage,
      setMessageSeen: this.setMessageSeen,
      joinChat: this.joinChat,
      leaveChat: this.leaveChat,
      setOnlineStatus: this.setOnlineStatus,
      fetchOnlineUsers: this.fetchOnlineUsers,
      isClientConnected: true,
    };
    // Note: useChatStore is still used for client methods - this is a store facade, not Tier 2
  };

  sendChatMessage = (inputData) => {
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_SEND, inputData);
    emit(EVENT.CHAT_MESSAGE, { message: inputData, sentAt: Date.now() });
    emit(EVENT.CHAT_MESSAGE_RECEIVED, { message: { ...inputData, isSelf: true }, receivedAt: Date.now() });
  };

  setOnlineStatus = (status) => {
    const user = this.#getSignedUser();
    if (!user) return;

    const userRep = {
      email: user.email,
      firstname: "",
      lastname: "",
      statusType: status,
      username: user.username,
    };

    WebSocketService.send(STOMP_DESTINATIONS.USER_SET_STATUS, userRep);
  };

  fetchOnlineUsers = () => {
    WebSocketService.send(STOMP_DESTINATIONS.USER_ONLINE_USERS, {});
  };

  deleteChatMessage = (messageId) => {
    WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_DELETE}/${messageId}`, messageId);
    emit(EVENT.CHAT_MESSAGE_DELETED, { messageId, isSelf: true });
  };

  setMessageSeen = (messageId) => {
    WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_SEEN}/${messageId}`, messageId);
  };

  joinChat = (chatId) => {
    const user = this.#getSignedUser();
    const chatEvent = {
      type: SocketEventType.JOINED_CHAT,
      chatId,
      actorId: user?.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_JOIN, chatEvent);
    emit(EVENT.CHAT_OPENED, { chatId, joinedAt: Date.now() });
  };

  leaveChat = (chatId) => {
    const user = this.#getSignedUser();
    const chatEvent = {
      type: SocketEventType.LEFT_CHAT,
      chatId,
      actorId: user?.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_LEAVE, chatEvent);
  };

  setupUserStatusSubscription = () => {
    const user = this.#getSignedUser();
    if (!user) return;

    const { clientContext } = useStompStore.getState();
    const { subscribe, isClientConnected } = clientContext;

    if (!isClientConnected || !subscribe) return;

    const onUserPresence = (message) => {
      try {
        const userRep = JSON.parse(message.body);
        console.log("Received user presence update:", userRep);
      } catch (error) {
        console.error("Failed to parse user presence message:", error);
      }
    };

    subscribe(STOMP_DESTINATIONS.SUB_USER_PRESENCE(user.id), onUserPresence);
    this.fetchOnlineUsers();
    this.setOnlineStatus('ONLINE');
  };

  init() {
    WebSocketService.onConnectionChange((connected) => {
      if (connected) {
        this.setupChatSubscriptions();
        this.setupUserStatusSubscription();
      }
    });
  }

  destroy() {}
}

export function createMockStompService(overrides = {}) {
  return {
    setupChatSubscriptions: () => {},
    setupUserStatusSubscription: () => {},
    sendChatMessage: () => ({ success: true, data: undefined }),
    setOnlineStatus: () => ({ success: true, data: undefined }),
    fetchOnlineUsers: () => ({ success: true, data: undefined }),
    deleteChatMessage: () => ({ success: true, data: undefined }),
    setMessageSeen: () => ({ success: true, data: undefined }),
    joinChat: () => ({ success: true, data: undefined }),
    leaveChat: () => ({ success: true, data: undefined }),
    init: () => {},
    destroy: () => {},
    ...overrides,
  };
}

// Create singleton instance with getSignedUser from StoreService
let stompServiceInstance = null;

export function initStompService(getSignedUser) {
  stompServiceInstance = new StompService(getSignedUser);
  return stompServiceInstance;
}

export function getStompService() {
  if (!stompServiceInstance) {
    throw new Error('StompService not initialized. Call initStompService first.');
  }
  return stompServiceInstance;
}

export default { init: initStompService, getStompService };