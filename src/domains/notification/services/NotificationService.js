import { fetchNotifications, fetchCountOfPendingNotifications } from "@/api/requests/notificationRequests";
import { notificationRepository } from "@notification-domain/repository/notificationRepository";
import { buildPageParams } from "@/modules/fetch";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { emit, EVENT, on } from "@/core/EventBus";
import { parsePayload } from "@/workers/payloadParserService";
import { useNotificationStore } from '@/domains/notification/stores/useNotificationStore.js';

export class NotificationService {
  #repo;
  #seenListenerRegistered = false;
  #getSignedUser;
  #abortController;

  constructor(repository = notificationRepository, getSignedUser = null) {
    this.#repo = repository;
    this.#getSignedUser = getSignedUser;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  setGetSignedUser(getSignedUser) {
    this.#getSignedUser = getSignedUser;
  }

  async getNotifications(pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchNotifications(pageParams, { signal: signal || this.signal });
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

  async countPendingNotifications({ signal } = {}) {
    try {
      const data = await fetchCountOfPendingNotifications({ signal: signal || this.signal });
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
    const user = this.#getSignedUser ? this.#getSignedUser() : null;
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
      const user = this.#getSignedUser ? this.#getSignedUser() : null;
      if (!WebSocketService.isConnected || !user) return;
      WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_NOTIFICATIONS(user.id), onSubscribe);
      WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_NOTIFICATIONS_EVENT(user.id), onSubscribe);
      setClientMethods(clientMethods);
    };

    WebSocketService.onConnectionChange(setup);

    return { success: true, data: clientMethods };
  }

  // Badge service methods (migrated from notificationDisplay)
  createBadgeService() {
    return { success: true, data: { getBadgeData: () => this.getBadgeData() } };
  }

  async getBadgeData() {
    const notifications = this.#repo.getCachedNotifications();
    const flatPages = () => !!notifications ? notifications.pages.flatMap((page) => page.content) : [];
    const content = flatPages();

    const hasPendingNotification = content.some(({ isSeen }) => !isSeen);

    // Chat unread would come from chat service
    const hasUnreadChat = false;

    return { success: true, data: { hasPendingNotification, hasUnreadChat } };
  }

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  destroy() {
    this.abort();
  }
}

export const notificationService = new NotificationService();

export function createMockNotificationService(overrides = {}) {
  return {
    getNotifications: async () => ({ success: true, data: [] }),
    countPendingNotifications: async () => ({ success: true, data: 0 }),
    createSocketService: () => ({ success: true, data: { setNotificationSeen: () => {}, isClientConnected: false } }),
    createBadgeService: () => ({ success: true, data: { getBadgeData: () => ({ success: true, data: { hasPendingNotification: false, hasUnreadChat: false } }) } }),
    getBadgeData: async () => ({ success: true, data: { hasPendingNotification: false, hasUnreadChat: false } }),
    destroy: () => {},
    ...overrides,
  };
}