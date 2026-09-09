import { chatRepository } from "@/services/repositories/chatRepository";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import { DomainErrorCode } from "@/services/types";

export class ChatMessagingService {
  #repo;

  constructor(repository = chatRepository) {
    this.#repo = repository;
  }

  findOrCreateChat(recipientId, text, isGroupChat = false) {
    const user = getSignedUserElseThrow();
    const senderId = user.id;
    const chats = this.#repo.getCachedChats();

    const existingChat = chats?.find((chat) =>
      chat.members.some((member) => member.id === recipientId)
    );

    if (existingChat) return existingChat.id;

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
    const { chatId, createChatRequestBody } = this.findOrCreateChat(recipientId, text, rest.isGroupChat);

    if (chatId) {
      await this.sendChatMessage({ chatId, senderId: getSignedUserElseThrow().id, recipientId, text });

      if (postId) {
        await this.sendChatMessage({ chatId, senderId: getSignedUserElseThrow().id, recipientId, text: `##MP## ${postId}` });
      }
    } else if (createChatRequestBody) {
      // Create chat first, then send message
      const result = await chatService.createChat(createChatRequestBody);
      if (result.success) {
        const newChatId = result.data.id;
        await this.sendChatMessage({ chatId: newChatId, senderId: getSignedUserElseThrow().id, recipientId, text });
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

  setOnlineStatus(status) {
    const user = getSignedUserElseThrow();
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

  joinChat(chatId) {
    const user = getSignedUserElseThrow();
    const chatEvent = {
      type: 'JOINED_CHAT',
      chatId,
      actorId: user.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_JOIN, chatEvent);
  }

  leaveChat(chatId) {
    const user = getSignedUserElseThrow();
    const chatEvent = {
      type: 'LEFT_CHAT',
      chatId,
      actorId: user.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_LEAVE, chatEvent);
  }

  setupSubscriptions(onSubscribe, onErrorSubscribe) {
    if (!WebSocketService.isConnected) return;
    const user = getSignedUserElseThrow();
    if (!user) return;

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