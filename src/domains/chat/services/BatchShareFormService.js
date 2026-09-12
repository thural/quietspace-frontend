import { chatMessagingService } from "@/services/chat/ChatMessagingService.js";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class BatchShareFormService {
  #chatMessagingService;

  constructor(chatMessagingServiceInstance = chatMessagingService) {
    this.#chatMessagingService = chatMessagingServiceInstance;
  }

  async sharePost(postId, selectedUsers, message) {
    try {
      const { sendMessage, isClientConnected } = this.#chatMessagingService;

      if (!isClientConnected) {
        return {
          success: false,
          error: 'Not connected to chat server',
          code: DomainErrorCode.OFFLINE,
        };
      }

      selectedUsers.forEach((userId) => {
        sendMessage({
          recipientId: userId,
          text: message,
          postId,
        });
      });

      emit(EVENT.FORM_CLOSED, { formType: 'batchSend' });

      return { success: true, data: { sentCount: selectedUsers.length } };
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

export const batchShareFormService = new BatchShareFormService();

export function createMockBatchShareFormService(overrides = {}) {
  return {
    sharePost: async () => ({ success: true, data: { sentCount: 0 } }),
    destroy: () => {},
    ...overrides,
  };
}