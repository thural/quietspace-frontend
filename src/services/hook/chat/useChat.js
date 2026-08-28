import { useAuthStore } from "@/services/store/zustand";
import { getChatsCache } from "@/api/queries/useChatQueryCache";
import { invalidateQueries } from "@/core/queryCache";
import { deleteChat } from "@/services/data/useChatData";
import { useChatMessaging } from "./useChatMessaging";

export const useChat = (chatId) => {
    const { data: { userId: senderId } } = useAuthStore.getState();
    const { sendMessage, isClientConnected } = useChatMessaging();

    const chats = getChatsCache();
    const currentChat = chats?.find(chat => chat.id === chatId);
    if (currentChat === undefined) throw new Error("currentChat is undefined");

    const { username: recipientName, id: recipientId } =
        currentChat.members.find(member => member.id !== senderId) || {};

    let text = "";

    const handleInputChange = (value) => {
        text = value;
    };

    const handeSendMessage = () => {
        if (!recipientId) throw new Error("recipientId is undefined");
        sendMessage({ recipientId, text });
        console.log("message sent: ", { recipientId, text });
        text = '';
    };

    const onSuccess = () => {
        invalidateQueries(["chats"]);
        console.log("chat cache was invalidated");
    };

    const onError = (error) => {
        console.log("error on deleting chat: ", error.message);
    };

    const handleDeleteChat = (event) => {
        event.preventDefault();
        deleteChat(chatId, { onSuccess, onError });
    };

    const isInputEnabled = !!isClientConnected;

    return {
        text,
        chats,
        recipientName,
        recipientId,
        signedUserId: senderId,
        messageCount: undefined,
        hasNextPage: false,
        isFetchingNextPage: false,
        fetchNextPage: () => {},
        isError: false,
        isLoading: false,
        isInputEnabled,
        handeSendMessage,
        handleInputChange,
        handleDeleteChat,
    };
};
