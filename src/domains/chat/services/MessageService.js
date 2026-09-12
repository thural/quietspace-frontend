import { chatMessagingService } from "@/services/chat/ChatMessagingService.js";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class MessageService {
  #chatMessagingService;

  constructor(chatMessagingServiceInstance = chatMessagingService) {
    this.#chatMessagingService = chatMessagingServiceInstance;
  }

  async deleteMessage(messageId) {
    try {
      const { deleteChatMessage } = this.#chatMessagingService;
      const result = await deleteChatMessage(messageId);
      return result.success ? { success: true, data: undefined } : result;
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  destroy() {
    return { success: true, data: undefined };
  }
}

export const messageService = new MessageService();

export function createMockMessageService(overrides = {}) {
  return {
    deleteMessage: async () => ({ success: true, data: undefined }),
    destroy: () => ({ success: true, data: undefined }),
    ...overrides,
  };
}