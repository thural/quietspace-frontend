import { chatRepository } from "@/services/repositories/chatRepository";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { userService } from "@/services/user/UserService.js";
import { DomainErrorCode } from "@/services/types";

export class ChatMessagingService {
  #repo;

  constructor(repository = chatRepository) {
    this.#repo = repository;
  }

  async findOrCreateChat(recipientId, text, isGroupChat = false) {
    const result = await userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { chatId: undefined, createChatRequestBody: null };
    }
    const user = result.data;
    const senderId = user.id;
    const chats = this.#repo.getCachedChats();

    const existingChat = chats?.find((chat) =>
      chat.members.some((member) => member.id === recipientId)
    );

    if (existingChat) return { chatId: existingChat.id, createChatRequestBody: null };

    const createChatRequestBody = {
      isGroupChat,
      recipientId,
      text: text || '',
      userIds: [senderId, recipientId],
    };

    return { chatId: undefined, createChatRequestBody };
  }

  async sendMessage(params) {
    const { recipientId, text, postId, ...rest } = params;
    const { chatId, createChatRequestBody } = await this.findOrCreateChat(recipientId, text, rest.isGroupChat);

    if (chatId) {
      const userResult = await userService.getCurrentUser();
      if (!userResult.success || !userResult.data) return;
      const senderId = userResult.data.id;

      await this.sendChatMessage({ chatId, senderId, recipientId, text });

      if (postId) {
        await this.sendChatMessage({ chatId, senderId, recipientId, text: `##MP## ${postId}` });
      }
    } else if (createChatRequestBody) {
      // Create chat first, then send message
      const { chatService } = await import("@/services/chat/ChatService.js");
      const result = await chatService.createChat(createChatRequestBody);
      if (result.success) {
        const newChatId = result.data.id;
        const userResult = await userService.getCurrentUser();
        if (!userResult.success || !userResult.data) return;
        const senderId = userResult.data.id;
        await this.sendChatMessage({ chatId: newChatId, senderId, recipientId, text });
      }
    }
  }

  async sendChatMessage(inputData) {
    try {
      WebSocketService.send(STOMP_DESTINATIONS.CHAT_SEND, inputData);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async setOnlineStatus(status) {
    const result = await userService.getCurrentUser();
    if (!result.success || !result.data) return;

    const user = result.data;
    const userRep = {
      email: user.email,
      firstname: "",
      lastname: "",
      statusType: status,
      username: user.username,
    };
    WebSocketService.send(STOMP_DESTINATIONS.USER_SET_STATUS, userRep);
  }

  fetchOnlineUsers() {
    WebSocketService.send(STOMP_DESTINATIONS.USER_ONLINE_USERS, {});
  }

  deleteChatMessage(messageId) {
    WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_DELETE}/${messageId}`, messageId);
  }

  setMessageSeen(messageId) {
    WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_SEEN}/${messageId}`, messageId);
  }

  async joinChat(chatId) {
    const result = await userService.getCurrentUser();
    if (!result.success || !result.data) return;

    const user = result.data;
    const chatEvent = {
      type: 'JOINED_CHAT',
      chatId,
      actorId: user.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_JOIN, chatEvent);
  }

  async leaveChat(chatId) {
    const result = await userService.getCurrentUser();
    if (!result.success || !result.data) return;

    const user = result.data;
    const chatEvent = {
      type: 'LEFT_CHAT',
      chatId,
      actorId: user.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_LEAVE, chatEvent);
  }

  async setupSubscriptions(onSubscribe, onErrorSubscribe) {
    if (!WebSocketService.isConnected) return;
    const result = await userService.getCurrentUser();
    if (!result.success || !result.data) return;
    const user = result.data;

    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id), onSubscribe);
    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_MESSAGE(user.id), onSubscribe);
    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_ERROR(user.id), onErrorSubscribe);
  }

  destroy() {}
}

export const chatMessagingService = new ChatMessagingService();

export function createMockChatMessagingService(overrides = {}) {
  return {
    sendMessage: async () => ({ success: true }),
    sendChatMessage: async () => ({ success: true }),
    setOnlineStatus: () => {},
    fetchOnlineUsers: () => {},
    deleteChatMessage: () => {},
    setMessageSeen: () => {},
    joinChat: () => {},
    leaveChat: () => {},
    setupSubscriptions: () => {},
    destroy: () => {},
    ...overrides,
  };
}