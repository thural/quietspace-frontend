import { chatMessagingService } from "@/services/chat/ChatMessagingService.js";
import { DomainErrorCode } from "@/services/types";

export class MessageService {
  #chatMessagingService;

  constructor(chatMessagingServiceInstance = chatMessagingService) {
    this.#chatMessagingService = chatMessagingServiceInstance;
  }

  async deleteMessage(messageId) {
    try {
      const { deleteChatMessage } = this.#chatMessagingService;
      deleteChatMessage(messageId);
      return { success: true };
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

export const messageService = new MessageService();

export function createMockMessageService(overrides = {}) {
  return {
    deleteMessage: async () => ({ success: true }),
    destroy: () => {},
    ...overrides,
  };
}