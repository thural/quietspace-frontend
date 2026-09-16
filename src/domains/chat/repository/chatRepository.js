import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";
import { isClientError, isServerError, isNetworkError } from "@/utils/errorUtils.js";

export class ChatRepository {
  #keys = {
    chats: ["chats"],
    byId: (chatId) => ["chats", chatId],
    messages: (chatId) => ["chats", chatId, "messages"],
  };

  #persistence = PersistenceService;
  #connectivity = ConnectivityService;
  #outbox = new OfflineQueue('chat', { persistence: this.#persistence, connectivity: this.#connectivity });

  constructor() {
    // Auto-flush on reconnect
    this.#connectivity.onChange((isOnline) => {
      if (isOnline) this.flushOutbox();
    });
  }

  // --- Cache/Query Methods (Pattern B) ---

  getCachedChats() {
    return getQueryData(this.#keys.chats);
  }

  setChats(data) {
    setQueryData(this.#keys.chats, data);
  }

  getCachedChatById(chatId) {
    return getQueryData(this.#keys.byId(chatId));
  }

  setChatById(chatId, data) {
    setQueryData(this.#keys.byId(chatId), data);
  }

  getCachedMessages(chatId) {
    return getQueryData(this.#keys.messages(chatId));
  }

  setMessages(chatId, data) {
    setQueryData(this.#keys.messages(chatId), data);
  }

  updateChatCache(message) {
    const data = getQueryData(this.#keys.chats);
    if (data) {
      setQueryData(
        this.#keys.chats,
        data.map((chat) => {
          if (chat.id !== message.chatId) return chat;
          return { ...chat, recentMessage: message };
        })
      );
    }
  }

  updateInitChatCache(chatBody) {
    const data = getQueryData(this.#keys.chats);
    if (data) {
      setQueryData(
        this.#keys.chats,
        data.map((chat) => {
          if (chat.id === "-1") return chatBody;
          return chat;
        })
      );
    }
  }

  insertInitChatCache(chatBody) {
    const data = getQueryData(this.#keys.chats);
    if (data !== undefined) {
      setQueryData(this.#keys.chats, [...data, chatBody]);
    } else {
      setQueryData(this.#keys.chats, [chatBody]);
    }
  }

  removeChatCache(chatId) {
    const data = getQueryData(this.#keys.chats);
    if (data) {
      setQueryData(this.#keys.chats, data.filter((chat) => chat.id !== chatId));
    }
  }

  insertMessage(messageBody) {
    const chatId = messageBody.chatId;
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);

    if (data !== undefined) {
      const lastPageNumber = data.pages[0]?.page?.number;
      const predicate = (page) => page.page.number === lastPageNumber;
      setQueryData(queryKey, DataUtils.pushToPageContent(data, messageBody, predicate));
    } else {
      setQueryData(queryKey, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [messageBody]));
    }
  }

  deleteMessage(chatId, messageId) {
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);
    if (data) {
      setQueryData(
        queryKey,
        DataUtils.transformInfinitePages(
          data,
          messageId,
          DataUtils.isPageIncludesEntity,
          DataUtils.filterPageContentById
        )
      );
    }
  }

  setMessageSeen(chatId, messageId) {
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);
    if (data) {
      setQueryData(
        queryKey,
        DataUtils.transformInfinitePages(
          data,
          messageId,
          DataUtils.isPageIncludesEntity,
          DataUtils.setEntityContentSeen
        )
      );
    }
  }

  // --- Offline Mutation Methods (Pattern B Outbox) ---

  /**
   * Send a chat message - auto-queues if offline
   * @param {Object} message - { chatId, content, tempId, clientTimestamp }
   * @returns {Promise<{success: boolean, data?: any, error?: any}>}
   */
  async sendMessage(message) {
    const isOnline = this.#connectivity.isOnline();
    const tempId = message.tempId || `temp-${Date.now()}`;

    const mutation = {
      type: 'chat:sendMessage',
      payload: { ...message, tempId },
      idempotentKey: `chat:sendMessage:${tempId}`,
      clientTimestamp: message.clientTimestamp || Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!isOnline) {
      await this.#outbox.enqueue(mutation);
      // Optimistic update
      const optimisticMessage = {
        ...message,
        id: tempId,
        status: 'pending',
        isOptimistic: true,
      };
      this.insertMessage(optimisticMessage);
      return { success: true, data: { ...message, status: 'pending' } };
    }

    try {
      // Online: direct API call
      const { NetworkService } = await import('@/modules/network');
      const response = await NetworkService.post('/chat/messages', message);
      // Replace optimistic with server response
      this.insertMessage({ ...response.data, id: response.data.id });
      return { success: true, data: response.data };
    } catch (err) {
      const apiError = err;
      
      if (apiError.isClientError()) {
        // 4xx error: don't retry, return error immediately
        return { success: false, error: apiError, code: apiError.status };
      }
      
      if (apiError.isServerError() || apiError.isNetworkError()) {
        // Retryable: network error or server error
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code: 'NETWORK_ERROR' };
      }
      
      // Unexpected error
      return { success: false, error: err, code: 'UNKNOWN_ERROR' };
    }
  }

  /**
   * Delete a chat message - auto-queues if offline
   * @returns {Promise<{success: boolean, data?: any, error?: any}>}
   */
  async deleteMessageAsync(chatId, messageId) {
    const isOnline = this.#connectivity.isOnline();
    const mutation = {
      type: 'chat:deleteMessage',
      payload: { chatId, messageId },
      idempotentKey: `chat:deleteMessage:${messageId}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!isOnline) {
      await this.#outbox.enqueue(mutation);
      // Optimistic: remove from cache immediately
      this.deleteMessage(chatId, messageId);
      return { success: true, data: { status: 'pending' } };
    }

    // Snapshot for potential rollback
    const queryKey = this.#keys.messages(chatId);
    const previousData = getQueryData(queryKey);

    // Optimistic: remove from cache immediately
    this.deleteMessage(chatId, messageId);

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete(`/chat/messages/${messageId}`);
      return { success: true, data: null };
    } catch (err) {
      const apiError = err;
      
      if (apiError.isClientError()) {
        // 4xx error: rollback optimistic update
        if (previousData !== undefined) {
          setQueryData(queryKey, previousData);
        }
        return { success: false, error: apiError, code: apiError.status };
      }
      
      if (apiError.isServerError() || apiError.isNetworkError()) {
        // Retryable: network error or server error
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code: 'NETWORK_ERROR' };
      }
      
      throw err;
    }
  }

  /**
   * Set message as seen - auto-queues if offline
   */
  async setMessageSeenAsync(chatId, messageId) {
    const isOnline = this.#connectivity.isOnline();
    const mutation = {
      type: 'chat:messageSeen',
      payload: { chatId, messageId },
      idempotentKey: `chat:messageSeen:${chatId}:${messageId}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!isOnline) {
      await this.#outbox.enqueue(mutation);
      this.setMessageSeen(chatId, messageId);
      return { success: true, data: { status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.post(`/chat/messages/${messageId}/seen`);
      this.setMessageSeen(chatId, messageId);
      return { success: true, data: null };
    } catch (err) {
      const apiError = err;
      
      if (apiError.isClientError()) {
        return { success: false, error: apiError, code: apiError.status };
      }
      
      if (apiError.isServerError() || apiError.isNetworkError()) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code: 'NETWORK_ERROR' };
      }
      
      throw err;
    }
  }

  /**
   * Flush outbox - called automatically on reconnect
   */
  async flushOutbox() {
    return this.#outbox.flush();
  }

  /**
   * Clear ephemeral cache (for unmount)
   */
  async clearEphemeralCache() {
    // Clear any pending optimistic updates
    // This is called on unmount to clean up
  }

  destroy() {
    this.#outbox.destroy();
  }
}

export const chatRepository = new ChatRepository();