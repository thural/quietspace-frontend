import notificationQueries from "@/api/queries/notificationQueries";
import useUserQueries from "@/api/queries/userQueries";
import { NotificationResponse, NotificationEvent } from "@/api/schemas/inferred/notification";
import { ResId } from "@/api/schemas/native/common";
import { NotificationEventSchema } from "@/api/schemas/zod/notificationZod";
import { useNotificationStore, useSocketStore } from "@/services/store/zustand";
import { useEffect, useCallback } from "react";

const useNotificationSocket = () => {
    const { getSignedUser } = useUserQueries();
    const user = getSignedUser();
    const { setClientMethods } = useNotificationStore();
    const { handleReceivedNotifcation, handleSeenNotification } = notificationQueries();
    const { clientContext } = useSocketStore();
    const { socket, isConnected, on, off } = clientContext;

    const onNotification = useCallback((messageBody: NotificationResponse | NotificationEvent) => {
        if (NotificationEventSchema.safeParse(messageBody).success) {
            handleSeenNotification(messageBody as NotificationEvent);
        } else {
            handleReceivedNotifcation(messageBody as NotificationResponse);
        }
    }, [handleSeenNotification, handleReceivedNotifcation]);

    const onUnreadCount = useCallback((data: { count: number }) => {
        console.log("unread notification count:", data.count);
    }, []);

    const clientMethods = { isClientConnected: isConnected };

    useEffect(() => {
        if (!isConnected || !user || !on || !off) return;

        on("notification", onNotification);
        on("unread_count", onUnreadCount);
        setClientMethods(clientMethods);

        return () => {
            off("notification", onNotification);
            off("unread_count", onUnreadCount);
        };
    }, [isConnected, user, on, off, onNotification, onUnreadCount, setClientMethods, clientMethods]);

    return clientMethods;
}

export default useNotificationSocket;
