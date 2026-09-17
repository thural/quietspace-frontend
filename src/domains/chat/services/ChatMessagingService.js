import { chatRepository } from "@chat-domain/repository/chatRepository";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ChatMessagingService {
  #repo;
  #userService;
  #chatService;
  #abortController;

  constructor(repository = chatRepository, userSvc = null, chatSvc = null) {
    this.#repo = repository;
    this.#userService = userSvc;
    this.#chatService = chatSvc;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  setUserService(userSvc) {
    this.#userService = userSvc;
  }

  setChatService(chatSvc) {
    this.#chatService = chatSvc;
  }

  async findOrCreateChat(recipientId, text, isGroupChat = false) {
    const result = await this.#userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { success: false, error: 'User not authenticated', code: DomainErrorCode.UNAUTHORIZED };
    }
    const user = result.data;
    const senderId = user.id;
    const chats = this.#repo.getCachedChats();

    const existingChat = chats?.find((chat) =>
      chat.members.some((member) => member.id === recipientId)
    );

    if (existingChat) {
      return { success: true, data: { chatId: existingChat.id, createChatRequestBody: null } };
    }

    const createChatRequestBody = {
      isGroupChat,
      recipientId,
      text: text || '',
      userIds: [senderId, recipientId],
    };

    return { success: true, data: { chatId: undefined, createChatRequestBody } };
  }

  async sendMessage(params) {
    const { recipientId, text, postId, ...rest } = params;
    const findResult = await this.findOrCreateChat(recipientId, text, rest.isGroupChat);

    if (!findResult.success) {
      return findResult;
    }

    const { chatId, createChatRequestBody } = findResult.data;

    if (chatId) {
      const userResult = await this.#userService.getCurrentUser();
      if (!userResult.success || !userResult.data) {
        return { success: false, error: 'User not authenticated', code: DomainErrorCode.UNAUTHORIZED };
      }
      const senderId = userResult.data.id;

      const sendResult = await this.sendChatMessage({ chatId, senderId, recipientId, text });
      if (!sendResult.success) return sendResult;

      if (postId) {
        const mpResult = await this.sendChatMessage({ chatId, senderId, recipientId, text: `##MP## ${postId}` });
        if (!mpResult.success) return mpResult;
      }
      return { success: true, data: undefined };
    } else if (createChatRequestBody) {
      // Create chat first, then send message
      const createResult = await this.#chatService.createChat(createChatRequestBody);
      if (!createResult.success) return createResult;

      const newChatId = createResult.data.id;
      const userResult = await this.#userService.getCurrentUser();
      if (!userResult.success || !userResult.data) {
        return { success: false, error: 'User not authenticated', code: DomainErrorCode.UNAUTHORIZED };
      }
      const senderId = userResult.data.id;
      return this.sendChatMessage({ chatId: newChatId, senderId, recipientId, text });
    }
    return { success: true, data: undefined };
  }

  async sendChatMessage(inputData) {
    try {
      WebSocketService.send(STOMP_DESTINATIONS.CHAT_SEND, inputData);
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async setOnlineStatus(status) {
    const result = await this.#userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { success: false, error: 'User not authenticated', code: DomainErrorCode.UNAUTHORIZED };
    }

    const user = result.data;
    const userRep = {
      email: user.email,
      firstname: "",
      lastname: "",
      statusType: status,
      username: user.username,
    };

    try {
      WebSocketService.send(STOMP_DESTINATIONS.USER_SET_STATUS, userRep);
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async fetchOnlineUsers() {
    try {
      WebSocketService.send(STOMP_DESTINATIONS.USER_ONLINE_USERS, {});
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async deleteChatMessage(messageId) {
    try {
      WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_DELETE}/${messageId}`, messageId);
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async setMessageSeen(messageId) {
    try {
      WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_SEEN}/${messageId}`, messageId);
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async joinChat(chatId) {
    const result = await this.#userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { success: false, error: 'User not authenticated', code: DomainErrorCode.UNAUTHORIZED };
    }

    const user = result.data;
    const chatEvent = {
      type: 'JOINED_CHAT',
      chatId,
      actorId: user.id,
    };
    try {
      WebSocketService.send(STOMP_DESTINATIONS.CHAT_JOIN, chatEvent);
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async leaveChat(chatId) {
    const result = await this.#userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { success: false, error: 'User not authenticated', code: DomainErrorCode.UNAUTHORIZED };
    }

    const user = result.data;
    const chatEvent = {
      type: 'LEFT_CHAT',
      chatId,
      actorId: user.id,
    };
    try {
      WebSocketService.send(STOMP_DESTINATIONS.CHAT_LEAVE, chatEvent);
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async setupSubscriptions(onSubscribe, onErrorSubscribe) {
    if (!WebSocketService.isConnected) {
      return { success: false, error: 'WebSocket not connected', code: DomainErrorCode.SERVER_ERROR };
    }
    const result = await this.#userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { success: false, error: 'User not authenticated', code: DomainErrorCode.UNAUTHORIZED };
    }
    const user = result.data;

    try {
      WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id), onSubscribe);
      WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_MESSAGE(user.id), onSubscribe);
      WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_ERROR(user.id), onErrorSubscribe);
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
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

export const chatMessagingService = new ChatMessagingService();

export function createMockChatMessagingService(overrides = {}) {
  return {
    findOrCreateChat: async () => ({ success: true, data: { chatId: undefined, createChatRequestBody: null } }),
    sendMessage: async () => ({ success: true, data: undefined }),
    sendChatMessage: async () => ({ success: true, data: undefined }),
    setOnlineStatus: async () => ({ success: true, data: undefined }),
    fetchOnlineUsers: async () => ({ success: true, data: undefined }),
    deleteChatMessage: async () => ({ success: true, data: undefined }),
    setMessageSeen: async () => ({ success: true, data: undefined }),
    joinChat: async () => ({ success: true, data: undefined }),
    leaveChat: async () => ({ success: true, data: undefined }),
    setupSubscriptions: async () => ({ success: true, data: undefined }),
    destroy: () => {},
    ...overrides,
  };
}