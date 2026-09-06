import { fetchChatByUserId, fetchCreateChat, fetchDeleteChat } from "@/api/requests/chatRequests";
import { fetchMessages } from "@/api/requests/messageRequests";
import { useAuthStore } from "@/modules/store/stores.js";
import { setQueryData } from "@/modules/cache";
import { buildPageParams, getNextPageParam } from "@/modules/fetch";


export const getChats = async () => {
    const { data: authData } = useAuthStore.getState();

    try {
        const data = await fetchChatByUserId(authData.userId);
        setQueryData(["chats"], data);
        return data;
    } catch (error) {
        console.log("error fetching chats:", error.message);
    }
};


export const createChat = async (chatBody, { onSuccess, onError }) => {
    try {
        const data = await fetchCreateChat(chatBody);
        onSuccess && onSuccess(data);
        return data;
    } catch (error) {
        onError && onError(error);
    }
};


export const getMessagesByChatId = async (chatId, pageParam = 0) => {
    const { data: isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated || !chatId) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchMessages(chatId, pageParams);
        return data;
    } catch (error) {
        console.log("error fetching messages:", error.message);
    }
};


export const deleteChat = async (chatId, { onSuccess, onError }) => {
    if (chatId === undefined) throw new Error("chatId is undefined");

    try {
        const data = await fetchDeleteChat(chatId);
        onSuccess && onSuccess(data);
        return data;
    } catch (error) {
        onError && onError(error);
    }
};
