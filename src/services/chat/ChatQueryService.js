import { chatRepository } from "@/services/repositories/chatRepository";
import { userService } from "@/services/user/UserService.js";
import { DomainErrorCode } from "@/services/types";

export class ChatQueryService {
  #repo;

  constructor(repository = chatRepository) {
    this.#repo = repository;
  }

  async createNewChat(clickedUser) {
    const result = await userService.getCurrentUser();
    if (!result.success || !result.data) {
      return { success: false, error: "User not authenticated", code: "UNAUTHORIZED" };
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

  async searchUsers(value, setQueryResult, setIsSubmitting) {
    if (setIsSubmitting) setIsSubmitting(true);
    try {
      const result = await userService.queryUsers(value);
      if (result.success) {
        setQueryResult(result.data.content);
      }
    } finally {
      // Debounce handled by presenter
      setTimeout(() => { if (setIsSubmitting) setIsSubmitting(false); }, 1000);
    }
  }

  destroy() {}
}

export const chatQueryService = new ChatQueryService();

export function createMockChatQueryService(overrides = {}) {
  return {
    createNewChat: async () => ({ success: true, data: {} }),
    searchUsers: async () => {},
    destroy: () => {},
    ...overrides,
  };
}