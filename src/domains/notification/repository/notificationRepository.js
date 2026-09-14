import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";

export class NotificationRepository {
  #keys = {
    list: ["notifications"],
  };

  #persistence = PersistenceService;
  #connectivity = ConnectivityService;
  #outbox = new OfflineQueue('notification', { persistence: this.#persistence, connectivity: this.#connectivity });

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
   * Async version for offline queue support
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

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.post(`/notifications/${notificationId}/seen`);
      this.setNotificationSeen(notificationId);
      return { success: true, data: null };
    } catch (err) {
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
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
   * Clear all notifications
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
      return { success: true, data: { status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete('/notifications');
      // Clear local cache
      setQueryData(this.#keys.list, { pages: [] });
      return { success: true, data: null };
    } catch (err) {
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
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

export const notificationRepository = new NotificationRepository();