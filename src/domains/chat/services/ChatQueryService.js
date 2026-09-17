import { chatRepository } from "@chat-domain/repository/chatRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ChatQueryService {
  #repo;
  #userService;
  #abortController;

  constructor(repository = chatRepository, userService = null) {
    this.#repo = repository;
    this.#userService = userService;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  setUserService(userService) {
    this.#userService = userService;
  }

  async createNewChat(clickedUser) {
    const result = await this.#userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { success: false, error: "User not authenticated", code: DomainErrorCode.UNAUTHORIZED };
    }
    const user = result.data;
    const chats = this.#repo.getCachedChats();

    if (!chats) {
      return { success: false, error: "Chats have not loaded", code: DomainErrorCode.SERVER_ERROR };
    }

    const isExistingChat = chats.some((chat) =>
      chat.members.some((member) => member.id === clickedUser.id)
    );

    if (isExistingChat) {
      return { success: true, data: { existingChat: true } };
    }

    const newMessage = {
      id: crypto.randomUUID(),
      createDate: String(new Date()),
      updateDate: String(new Date()),
      chatId: "-1",
      senderId: user.id,
      version: 1,
      recipientId: clickedUser.id,
      text: "Opened new chat",
      isSeen: true,
      senderName: user.username,
    };

    const newChat = {
      id: "-1",
      createDate: String(new Date()),
      userIds: [user.id, clickedUser.id],
      recentMessage: newMessage,
      members: [{ ...user, isFollower: null, isFollowing: null }, clickedUser],
      updateDate: String(new Date()),
      version: 1,
    };

    this.#repo.insertMessage(newMessage);
    this.#repo.insertInitChatCache(newChat);

    // Return the new chat data - Presenter will handle navigation
    return { success: true, data: { newChat, newMessage } };
  }

  async searchUsers(value) {
    const result = await this.#userService.queryUsers(value);
    if (!result.success) {
      return { success: false, error: result.error, code: result.code || DomainErrorCode.NETWORK_ERROR };
    }
    return { success: true, data: result.data?.content || [] };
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

export const chatQueryService = new ChatQueryService();

export function createMockChatQueryService(overrides = {}) {
  return {
    createNewChat: async () => ({ success: true, data: {} }),
    searchUsers: async () => ({ success: true, data: [] }),
    destroy: () => {},
    ...overrides,
  };
}