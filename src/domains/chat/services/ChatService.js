import { fetchChatByUserId, fetchCreateChat, fetchDeleteChat } from "@/api/requests/chatRequests";
import { fetchMessages } from "@/api/requests/messageRequests";
import { chatRepository } from "@chat-domain/repository/chatRepository";
import { buildPageParams } from "@/modules/fetch";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { NetworkService } from "@/modules/network";

export class ChatService {
  #repo;
  #abortController;

  constructor(repository = chatRepository) {
    this.#repo = repository;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async getChats(userId, { signal } = {}) {
    try {
      const data = await fetchChatByUserId(userId, { signal: signal || this.signal });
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

  async createChat(chatBody, { signal } = {}) {
    try {
      const data = await fetchCreateChat(chatBody, { signal: signal || this.signal });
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

  async getMessagesByChatId(chatId, pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchMessages(chatId, pageParams, { signal: signal || this.signal });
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

  async deleteChat(chatId, { signal } = {}) {
    try {
      const data = await fetchDeleteChat(chatId, { signal: signal || this.signal });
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

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  destroy() {
    this.abort();
  }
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