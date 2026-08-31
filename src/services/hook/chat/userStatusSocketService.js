import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { StatusType } from "@/api/schemas/user";
import { useStompStore } from "@/services/store/zustand";

export const userStatusSocketService = () => {
    const user = getSignedUser();
    const { clientContext } = useStompStore.getState();
    const { subscribe, sendMessage, isClientConnected } = clientContext;

    const setOnlineStatus = (status) => {
        if (!sendMessage || !user) return;

        const userRep = {
            email: user.email,
            firstname: "",
            lastname: "",
            statusType: status,
            username: user.username,
        };

        sendMessage("/app/user/setOnlineStatus", userRep);
    };

    const fetchOnlineUsers = () => {
        if (!sendMessage) return;
        sendMessage("/app/user/onlineUsers", {});
    };

    const onSubscribe = (message) => {
        try {
            const userRep = JSON.parse(message.body);
            console.log("Received user presence update:", userRep);
        } catch (error) {
            console.error("Failed to parse user presence message:", error);
        }
    };

    const setup = () => {
        if (!isClientConnected || !user || !subscribe) return;

        subscribe(`/user/${user.id}/public`, onSubscribe);
        fetchOnlineUsers();
    };

    if (isClientConnected) {
        setOnlineStatus(StatusType.ONLINE);
        setup();
    }

    return {
        setOnlineStatus,
        fetchOnlineUsers,
        isClientConnected,
    };
};

export default userStatusSocketService;
