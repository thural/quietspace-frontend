import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import { useChatStore } from "@/services/store/zustand";

export const useMessage = (message) => {
    const user = getSignedUserElseThrow();
    let wasSeen = false;
    const wasSeenRef = { current: null };

    const { clientMethods } = useChatStore.getState();
    const { deleteChatMessage, setMessageSeen, isClientConnected } = clientMethods;

    let isHovering = false;

    const handleMouseOver = () => { isHovering = true; };
    const handleMouseOut = () => { isHovering = false; };

    const handleSeenMessage = () => {
        if (!isClientConnected) {
            console.error("stomp client is not connected yet");
            return;
        }

        if (
            message.senderId === user.id ||
            message.isSeen ||
            !wasSeen
        ) return;

        setMessageSeen(message.id);
    };

    const handleDeleteMessage = () => {
        deleteChatMessage(message.id);
    };

    return {
        user,
        isHovering,
        wasSeenRef,
        handleMouseOver,
        handleMouseOut,
        handleDeleteMessage,
        handleSeenMessage,
    };
};

export default useMessage;
