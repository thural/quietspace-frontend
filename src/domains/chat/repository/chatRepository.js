import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";
import { DomainErrorCode } from "@/modules/error/domainErrorCode.js";
import { EVENT, emitTyped } from "@/core/EventBus";

export class ChatRepository {
  #keys = {
    chats: ["chats"],
    byId: (chatId) => ["chats", chatId],
    messages: (chatId) => ["chats", chatId, "messages"],
  };

  #persistence = PersistenceService;
  #connectivity = ConnectivityService;
  #outbox = new OfflineQueue('chat', { persistence: this.#persistence, connectivity: this.#connectivity });
  #snapshotMap = new Map();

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

  /**
   * Replace optimistic tempId entry with server-confirmed entity
   * @param {string} tempId - Temporary ID
   * @param {Object} serverMessage - Server response with real ID
   * @param {Function} [onReconciled] - Optional callback after reconciliation
   */
  _replaceOptimisticMessage(tempId, serverMessage, onReconciled) {
    const chatId = serverMessage.chatId;
    if (!chatId || !tempId) return;
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);
    if (!data) {
      this.insertMessage(serverMessage);
      onReconciled?.(serverMessage);
      return;
    }
    // Check if tempId exists in any page using DataUtils
    const hasTemp = data.pages.some(page => DataUtils.isPageIncludesEntity(page, tempId));
    if (hasTemp) this.deleteMessage(chatId, tempId);
    this.insertMessage({ ...serverMessage, isOptimistic: false });
    
    // Notify reconciliation complete
    onReconciled?.(serverMessage);
    // Emit domain event for observability
    try {
      emitTyped(EVENT.chat.MESSAGE_RECONCILED, { messageId: serverMessage.id, tempId, chatId });
    } catch { /* ignore emit errors */ }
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
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
      }
      return { success: false, error: err, code };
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
    this.#takeSnapshot(mutation.mutationId, queryKey);
    this.deleteMessage(chatId, messageId);

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete(`/chat/messages/${messageId}`);
      this.#discardSnapshot(mutation.mutationId);
      return { success: true, data: null };
    } catch (err) {
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        this.#restoreSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        this.#discardSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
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
    this.#takeSnapshot(mutation.mutationId, queryKey);
    this.setMessageSeen(chatId, messageId);

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.post(`/chat/messages/${messageId}/seen`);
      this.#discardSnapshot(mutation.mutationId);
      return { success: true, data: null };
    } catch (err) {
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        this.#restoreSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        this.#discardSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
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
    this.#snapshotMap.clear();
  }

  #takeSnapshot(mutationId, queryKey) {
    this.#snapshotMap.set(mutationId, { queryKey, data: getQueryData(queryKey) });
  }

  #restoreSnapshot(mutationId) {
    const snapshot = this.#snapshotMap.get(mutationId);
    if (snapshot) {
      setQueryData(snapshot.queryKey, snapshot.data);
      this.#snapshotMap.delete(mutationId);
    }
  }

  #discardSnapshot(mutationId) {
    this.#snapshotMap.delete(mutationId);
  }

  #mapErrorToCode(err) {
    if (!err) return DomainErrorCode.UNKNOWN_ERROR || 'UNKNOWN_ERROR';
    const status = err.status;
    if (status >= 400 && status < 500) {
      if (status === 401 || status === 403) return DomainErrorCode.UNAUTHORIZED;
      if (status === 400 || status === 404 || status === 422) return DomainErrorCode.VALIDATION_FAILED;
      return DomainErrorCode.SERVER_ERROR;
    }
    if (status >= 500) return DomainErrorCode.SERVER_ERROR;
    if (err.isNetworkError?.() || !status) return DomainErrorCode.NETWORK_ERROR;
    return DomainErrorCode.UNKNOWN_ERROR || 'UNKNOWN_ERROR';
  }
}

export const chatRepository = new ChatRepository();
