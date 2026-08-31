import { handleReceivedNotifcation, handleSeenNotification } from "@/api/queries/useNotificationQueryCache";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { NotificationEventSchema } from "@/api/schemas/notification";
import { useNotificationStore } from "@/services/store/zustand.js";
import { StompService } from "@/services/socket/StompService.js";

const notificationSocketService = () => {
    const user = getSignedUser();
    const { setClientMethods } = useNotificationStore();

    const onSubscribe = (message) => {
        const messageBody = JSON.parse(message.body);
        if (NotificationEventSchema.safeParse(messageBody).success) {
            handleSeenNotification(messageBody);
        } else {
            handleReceivedNotifcation(messageBody);
        }
    }

    const setNotificationSeen = (notificationId) => {
        StompService.sendMessage(`/app/private/notifications/seen/${notificationId}`, notificationId);
    }

    const clientMethods = { setNotificationSeen, isClientConnected: StompService.isConnected };

    const setup = () => {
        if (!StompService.isConnected || !user) return;
        StompService.subscribe(`/user/${user.id}/private/notifications`, onSubscribe);
        StompService.subscribe(`/user/${user.id}/private/notifications/event`, onSubscribe);
        setClientMethods(clientMethods);
    }

    StompService.onConnect(setup);

    return clientMethods;
}

export default notificationSocketService;
