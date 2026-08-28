import useNotificationQueryCache from "@/api/queries/useNotificationQueryCache";
import useUserQueryCache from "@/api/queries/useUserQueryCache";
import {NotificationEventSchema} from "@/api/schemas/notification";
import {useNotificationStore, useStompStore} from "@/services/store/zustand.js";
import {useEffect} from "react";

const useNotificationSocket = () => {
    const { getSignedUser } = useUserQueryCache();
    const user = getSignedUser();
    const { setClientMethods } = useNotificationStore();
    const { handleReceivedNotifcation, handleSeenNotification } = useNotificationQueryCache();
    const { clientContext } = useStompStore();
    const { subscribe, sendMessage, isClientConnected } = clientContext;

    const onSubscribe = (message) => {
        const messageBody = JSON.parse(message.body);
        if (NotificationEventSchema.safeParse(messageBody).success) {
            handleSeenNotification(messageBody);
        } else {
            handleReceivedNotifcation(messageBody);
        }
    }

    const setNotificationSeen = (notificationId) => {
        if (sendMessage) sendMessage(`/app/private/notifications/seen/${notificationId}`, notificationId);
    }

    const clientMethods = { setNotificationSeen, isClientConnected };

    const setup = () => {
        if (!isClientConnected || !user || !subscribe) return;
        subscribe(`/user/${user.id}/private/notifications`, onSubscribe);
        subscribe(`/user/${user.id}/private/notifications/event`, onSubscribe);
        setClientMethods(clientMethods);
    }

    useEffect(setup, [isClientConnected, user]);

    return clientMethods;
}

export default useNotificationSocket;
