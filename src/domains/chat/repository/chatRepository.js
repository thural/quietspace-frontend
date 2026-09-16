import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";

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

  // --- Helpers for tempId reconciliation ---

  _replaceOptimisticMessage(tempId, serverMessage) {
    const chatId = serverMessage.chatId;
    if (!chatId || !tempId) return;
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);
    if (!data) {
      this.insertMessage(serverMessage);
      return;
    }
    // Remove tempId entry if present, then insert server entity
    const hasTemp = (() => {
      try { return JSON.stringify(data).includes(tempId); } catch { return true; }
    })();
    if (hasTemp) this.deleteMessage(chatId, tempId);
    this.insertMessage({ ...serverMessage, isOptimistic: false });
  }

  // --- Offline Mutation Methods (Pattern B Outbox) ---

  /**
   * Send a chat message - auto-queues if offline, validates server id, reconciles tempId->id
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
      const optimisticMessage = {
        ...message,
        id: tempId,
        chatId: message.chatId,
        status: 'pending',
        isOptimistic: true,
      };
      this.insertMessage(optimisticMessage);
      return { success: true, data: { ...message, status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      const response = await NetworkService.post('/chat/messages', message);
      const serverMessage = response.data || response;
      if (!serverMessage || !serverMessage.id) {
        throw new Error('Server response missing message id');
      }
      // Reconcile tempId -> real id without altering order
      this._replaceOptimisticMessage(tempId, serverMessage);
      return { success: true, data: serverMessage };
    } catch (err) {
      const apiError = err;
      
      if (apiError?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        return { success: false, error: apiError, code: apiError.status || 'CLIENT_ERROR' };
      }
      
      if (apiError?.isServerError?.() || apiError?.isNetworkError?.() || !err.status) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code: 'NETWORK_ERROR' };
      }
      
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
      this.deleteMessage(chatId, messageId);
      return { success: true, data: { status: 'pending' } };
    }

    const queryKey = this.#keys.messages(chatId);
    const previousData = getQueryData(queryKey);
    this.deleteMessage(chatId, messageId);

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete(`/chat/messages/${messageId}`);
      return { success: true, data: null };
    } catch (err) {
      const apiError = err;
      
      if (apiError?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        if (previousData !== undefined) {
          setQueryData(queryKey, previousData);
        }
        return { success: false, error: apiError, code: apiError.status || 'CLIENT_ERROR' };
      }
      
      if (apiError?.isServerError?.() || apiError?.isNetworkError?.() || !err.status) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code: 'NETWORK_ERROR' };
      }
      
      throw err;
    }
  }

  /**
   * Set message as seen - auto-queues if offline, rolls back on 4xx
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

    const queryKey = this.#keys.messages(chatId);
    const previousData = getQueryData(queryKey);
    this.setMessageSeen(chatId, messageId);

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.post(`/chat/messages/${messageId}/seen`);
      return { success: true, data: null };
    } catch (err) {
      const apiError = err;
      
      if (apiError?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        if (previousData !== undefined) setQueryData(queryKey, previousData);
        return { success: false, error: apiError, code: apiError.status || 'CLIENT_ERROR' };
      }
      
      if (apiError?.isServerError?.() || apiError?.isNetworkError?.() || !err.status) {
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
  }

  destroy() {
    this.#outbox.destroy();
  }
}

export const chatRepository = new ChatRepository();
