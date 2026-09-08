import { handleReceivedNotifcation, handleSeenNotification } from "@/api/queries/useNotificationQueryCache";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { useNotificationStore } from "@/modules/store/stores.js";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { emit, EVENT, on } from "@/core/EventBus";
import { parsePayload } from "@/services/workers/payloadParserService";

let _seenListenerRegistered = false;

/**
 * Notification socket service manager.
 * Handles STOMP subscriptions for notifications and dispatches events.
 */
export const notificationManager = () => {
    const user = getSignedUser();
    const { setClientMethods } = useNotificationStore();

    const onSubscribe = async (message) => {
        try {
            const { parsed, results } = await parsePayload(message.body, [
                'notificationEvent',
            ]);

            if (results.notificationEvent?.success) {
                handleSeenNotification(parsed);
                emit(EVENT.NOTIFICATION_READ, { notification: parsed });
            } else {
                handleReceivedNotifcation(parsed);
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
