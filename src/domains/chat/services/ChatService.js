import { fetchChatByUserId, fetchCreateChat, fetchDeleteChat } from "@/api/requests/chatRequests";
import { fetchMessages } from "@/api/requests/messageRequests";
import { chatRepository } from "@chat-domain/repository/chatRepository";
import { buildPageParams } from "@/modules/fetch";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ChatService {
  #repo;

  constructor(repository = chatRepository) {
    this.#repo = repository;
  }

  async getChats(userId) {
    try {
      const data = await fetchChatByUserId(userId);
      this.#repo.setChats(data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async createChat(chatBody) {
    try {
      const data = await fetchCreateChat(chatBody);
      this.#repo.insertInitChatCache(data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }
  }

  async getMessagesByChatId(chatId, pageParam = 0) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchMessages(chatId, pageParams);
      this.#repo.setMessages(chatId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async deleteChat(chatId) {
    try {
      const data = await fetchDeleteChat(chatId);
      this.#repo.removeChatCache(chatId);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  destroy() {}
}

export const chatService = new ChatService();

export function createMockChatService(overrides = {}) {
  return {
    getChats: async () => ({ success: true, data: [] }),
    createChat: async () => ({ success: true, data: {} }),
    getMessagesByChatId: async () => ({ success: true, data: [] }),
    deleteChat: async () => ({ success: true, data: null }),
    destroy: () => {},
    ...overrides,
  };
}