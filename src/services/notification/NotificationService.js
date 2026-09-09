import { fetchNotifications, fetchCountOfPendingNotifications } from "@/api/requests/notificationRequests";
import { notificationRepository } from "@/services/repositories/notificationRepository";
import { buildPageParams } from "@/modules/fetch";
import { DomainErrorCode } from "@/services/types";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { emit, EVENT, on } from "@/core/EventBus";
import { parsePayload } from "@/services/workers/payloadParserService";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { useNotificationStore } from "@/modules/store/stores.js";

export class NotificationService {
  #repo;
  #seenListenerRegistered = false;

  constructor(repository = notificationRepository) {
    this.#repo = repository;
  }

  async getNotifications(pageParam = 0) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchNotifications(pageParams);
      this.#repo.setNotifications(data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async countPendingNotifications() {
    try {
      const data = await fetchCountOfPendingNotifications();
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  // Socket service methods (migrated from notificationManager)
  createSocketService() {
    const user = getSignedUser();
    const { setClientMethods } = useNotificationStore.getState();

    const onSubscribe = async (message) => {
      try {
        const { parsed, results } = await parsePayload(message.body, [
          'notificationEvent',
        ]);

        if (results.notificationEvent?.success) {
          // Handle seen notification
          this.#repo.setNotificationSeen(parsed.notificationId);
          emit(EVENT.NOTIFICATION_READ, { notification: parsed });
        } else {
          // Handle received notification
          this.#repo.insertNotification(parsed);
          emit(EVENT.NOTIFICATION_RECEIVED, {
            notification: parsed,
            receivedAt: Date.now(),
          });
        }
      } catch (err) {
        console.error("Error parsing notification payload:", err.message);
      }
    };

    const setNotificationSeen = (notificationId) => {
      WebSocketService.send(`${STOMP_DESTINATIONS.NOTIFICATION_SEEN}/${notificationId}`, notificationId);
    };

    const clientMethods = { setNotificationSeen, isClientConnected: WebSocketService.isConnected };

    if (!this.#seenListenerRegistered) {
      this.#seenListenerRegistered = true;
      on(EVENT.NOTIFICATION_SEEN_REQUESTED, (e) => {
        const notificationId = e?.detail?.notificationId;
        if (notificationId && WebSocketService.isConnected) setNotificationSeen(notificationId);
      });
    }

    const setup = () => {
      if (!WebSocketService.isConnected || !user) return;
      WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_NOTIFICATIONS(user.id), onSubscribe);
      WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_NOTIFICATIONS_EVENT(user.id), onSubscribe);
      setClientMethods(clientMethods);
    };

    WebSocketService.onConnectionChange(setup);

    return clientMethods;
  }

  // Badge service methods (migrated from notificationDisplay)
  createBadgeService() {
    // This will be called by the navbar presenter
    return { getBadgeData: () => this.getBadgeData() };
  }

  async getBadgeData() {
    // This will need to get data from the store or cache
    // For now, return a simple implementation
    const notifications = this.#repo.getCachedNotifications();
    const flatPages = () => !!notifications ? notifications.pages.flatMap((page) => page.content) : [];
    const content = flatPages();

    const hasPendingNotification = content.some(({ isSeen }) => !isSeen);

    // Chat unread would come from chat service
    const hasUnreadChat = false;

    return { hasPendingNotification, hasUnreadChat };
  }

  destroy() {}
}

export const notificationService = new NotificationService();

export function createMockNotificationService(overrides = {}) {
  return {
    getNotifications: async () => ({ success: true, data: [] }),
    countPendingNotifications: async () => ({ success: true, data: 0 }),
    createSocketService: () => ({ setNotificationSeen: () => {}, isClientConnected: false }),
    createBadgeService: () => ({ getBadgeData: () => ({ hasPendingNotification: false, hasUnreadChat: false }) }),
    getBadgeData: async () => ({ hasPendingNotification: false, hasUnreadChat: false }),
    destroy: () => {},
    ...overrides,
  };
}