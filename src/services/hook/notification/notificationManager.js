import { handleReceivedNotifcation, handleSeenNotification } from "@/api/queries/useNotificationQueryCache";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { NotificationEventSchema } from "@/api/schemas/notification";
import { useNotificationStore } from "@/modules/store/stores.js";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { emit, EVENT, on } from "@/core/EventBus";

let _seenListenerRegistered = false;

/**
 * Notification socket service manager.
 * Handles STOMP subscriptions for notifications and dispatches events.
 */
export const notificationManager = () => {
    const user = getSignedUser();
    const { setClientMethods } = useNotificationStore();

    const onSubscribe = (message) => {
        const messageBody = JSON.parse(message.body);
        if (NotificationEventSchema.safeParse(messageBody).success) {
            handleSeenNotification(messageBody);
            emit(EVENT.NOTIFICATION_READ, { notification: messageBody });
        } else {
            handleReceivedNotifcation(messageBody);
            emit(EVENT.NOTIFICATION_RECEIVED, {
                notification: messageBody,
                receivedAt: Date.now(),
            });
        }
    };

    const setNotificationSeen = (notificationId) => {
        WebSocketService.send(`${STOMP_DESTINATIONS.NOTIFICATION_SEEN}/${notificationId}`, notificationId);
    };

    const clientMethods = { setNotificationSeen, isClientConnected: WebSocketService.isConnected };

    if (!_seenListenerRegistered) {
        _seenListenerRegistered = true;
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
};

export default notificationManager;
