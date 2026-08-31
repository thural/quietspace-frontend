import { handleReceivedNotifcation, handleSeenNotification } from "@/api/queries/useNotificationQueryCache";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { NotificationEventSchema } from "@/api/schemas/notification";
import { useNotificationStore } from "@/services/store/zustand.js";
import { StompService } from "@/services/socket/StompService.js";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { emit, EVENT } from "@/core/EventBus";

const notificationSocketService = () => {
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
    }

    const setNotificationSeen = (notificationId) => {
        StompService.sendMessage(`${STOMP_DESTINATIONS.NOTIFICATION_SEEN}/${notificationId}`, notificationId);
    }

    const clientMethods = { setNotificationSeen, isClientConnected: StompService.isConnected };

    const setup = () => {
        if (!StompService.isConnected || !user) return;
        StompService.subscribe(STOMP_DESTINATIONS.SUB_NOTIFICATIONS(user.id), onSubscribe);
        StompService.subscribe(STOMP_DESTINATIONS.SUB_NOTIFICATIONS_EVENT(user.id), onSubscribe);
        setClientMethods(clientMethods);
    }

    StompService.onConnect(setup);

    return clientMethods;
}

export default notificationSocketService;
