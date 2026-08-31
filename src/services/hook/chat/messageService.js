import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import { useChatStore } from "@/services/store/zustand";

export const messageService = (message) => {
    const user = getSignedUserElseThrow();

    const { clientMethods } = useChatStore.getState();
    const { deleteChatMessage } = clientMethods;

    const handleDeleteMessage = () => {
        deleteChatMessage(message.id);
    };

    return {
        user,
        handleDeleteMessage,
    };
};

export default messageService;
