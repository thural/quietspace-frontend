import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { useStompStore } from "@/modules/store/stores.js";
import { emit, EVENT } from "@/core/EventBus";
import { parsePayload } from "@/workers/payloadParserService";
import { ZodError } from "zod";
import { fromZodError } from 'zod-validation-error';
import { SocketEventType } from "@/api/schemas/websocket";

export class StompService {
  #getSignedUser;
  #abortController;

  constructor(getSignedUser) {
    this.#getSignedUser = getSignedUser;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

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
        switch (chatEvent.type) {
          case SocketEventType.DELETE_MESSAGE:
            emit(EVENT.chat.MESSAGE_DELETED, { messageId: chatEvent.messageId, chatId: chatEvent.chatId, isSelf: false });
            break;
          case SocketEventType.SEEN_MESSAGE:
            emit(EVENT.chat.MESSAGE_SEEN, { messageId: chatEvent.messageId, chatId: chatEvent.chatId, userId: chatEvent.userId });
            break;
          case SocketEventType.JOINED_CHAT:
            emit(EVENT.chat.CHAT_JOINED, { chatId: chatEvent.chatId, userId: chatEvent.actorId });
            break;
          case SocketEventType.LEFT_CHAT:
            emit(EVENT.chat.CHAT_LEFT, { chatId: chatEvent.chatId, userId: chatEvent.actorId });
            break;
          case SocketEventType.EXCEPTION:
          case SocketEventType.ERROR:
            console.error("Chat event error:", chatEvent);
            emit(EVENT.system.ERROR, { message: chatEvent.message, code: 'CHAT_EVENT_ERROR' });
            break;
          default:
            console.warn("Unknown chat event type:", chatEvent.type);
        }
        return;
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
      isClientConnected: WebSocketService.isConnected,
    };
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

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  destroy() {
    this.abort();
  }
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