import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";
import { DomainErrorCode } from "@/modules/error/domainErrorCode.js";

export class NotificationRepository {
  #keys = {
    list: ["notifications"],
  };

  #persistence = PersistenceService;
  #connectivity = ConnectivityService;
  #outbox = new OfflineQueue('notification', { persistence: this.#persistence, connectivity: this.#connectivity });
  #snapshotMap = new Map();

  constructor() {
    this.#connectivity.onChange((isOnline) => {
      if (isOnline) this.flushOutbox();
    });
  }

  // --- Cache/Query Methods (Pattern B) ---

  getCachedNotifications() {
    return getQueryData(this.#keys.list);
  }

  setNotifications(data) {
    setQueryData(this.#keys.list, data);
  }

  insertNotification(notification) {
    const data = getQueryData(this.#keys.list);

    if (data !== undefined) {
      const lastPageNumber = data.pages[0]?.page?.number;
      const predicate = (page) => page.page.number === lastPageNumber;
      setQueryData(this.#keys.list, DataUtils.pushToPageContent(data, notification, predicate));
    } else {
      setQueryData(this.#keys.list, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [notification]));
    }
  }

  setNotificationSeen(notificationId) {
    const data = getQueryData(this.#keys.list);
    if (data) {
      setQueryData(
        this.#keys.list,
        DataUtils.transformInfinitePages(
          data,
          notificationId,
          DataUtils.isPageIncludesEntity,
          DataUtils.setEntityContentSeen
        )
      );
    }
  }

  /**
   * Async version for offline queue support - with 4xx rollback
   */
  async setNotificationSeenAsync(notificationId) {
    const mutation = {
      type: 'notification:seen',
      payload: { notificationId },
      idempotentKey: `notification:seen:${notificationId}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!this.#connectivity.isOnline()) {
      await this.#outbox.enqueue(mutation);
      this.setNotificationSeen(notificationId);
      return { success: true, data: { status: 'pending' } };
    }

    const previous = getQueryData(this.#keys.list);
    this.setNotificationSeen(notificationId);

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.post(`/notifications/${notificationId}/seen`);
      return { success: true, data: null };
    } catch (err) {
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        if (previous !== undefined) setQueryData(this.#keys.list, previous);
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code };
      }
      return { success: false, error: err, code };
    }
  }

  removeNotification(notificationId) {
    const data = getQueryData(this.#keys.list);
    if (data) {
      setQueryData(
        this.#keys.list,
        DataUtils.transformInfinitePages(
          data,
          notificationId,
          DataUtils.isPageIncludesEntity,
          DataUtils.filterPageContentById
        )
      );
    }
  }

  // --- Offline Mutation Methods (Pattern B Outbox) ---

  /**
   * Clear all notifications - with 4xx rollback
   */
  async clearAll() {
    const mutation = {
      type: 'notification:clearAll',
      payload: {},
      idempotentKey: 'notification:clearAll',
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!this.#connectivity.isOnline()) {
      await this.#outbox.enqueue(mutation);
      const prev = getQueryData(this.#keys.list);
      setQueryData(this.#keys.list, { pages: [] });
      return { success: true, data: { status: 'pending', previous: prev } };
    }

    const previous = getQueryData(this.#keys.list);
    setQueryData(this.#keys.list, { pages: [] });

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete('/notifications');
      return { success: true, data: null };
    } catch (err) {
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        if (previous !== undefined) setQueryData(this.#keys.list, previous);
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code };
      }
      return { success: false, error: err, code };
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

export const notificationRepository = new NotificationRepository();
