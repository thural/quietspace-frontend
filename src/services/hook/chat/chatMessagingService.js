import { updateInitChatCache } from "@/api/queries/useChatQueryCache";
import { useAuthStore, useChatStore } from "@/modules/store/stores.js";
import { createChat } from "@/services/data/useChatData";
import { getChatsCache } from "@/api/queries/useChatQueryCache";
import { RouterService } from "@/modules/router/index.js";

export const chatMessagingService = ({ isGroupChat = false } = {}) => {
    const { data: { userId: senderId } } = useAuthStore.getState();
    const { clientMethods } = useChatStore.getState();
    const { sendChatMessage, isClientConnected } = clientMethods;
    const chats = getChatsCache();

    const onSuccess = (data) => {
        console.log("chat created successfully:", data);
        updateInitChatCache(data);
        RouterService.navigatePath(`/chat/${data.id}`);
    };

    const onError = (error) => {
        console.log("error on fetching created chat: ", error.message);
    };

    const findOrCreateChat = (recipientId, text, overrides = {}) => {
        const existingChat = chats?.find(chat =>
            chat.members.some(member => member.id === recipientId)
        );

        if (existingChat) return existingChat.id;

        const createChatRequestBody = {
            isGroupChat: overrides.isGroupChat ?? isGroupChat,
            recipientId,
            text: text || '',
            userIds: [senderId, recipientId],
            ...overrides,
        };
        createChat(createChatRequestBody, { onSuccess, onError });

        return undefined;
    };

    const sendMessage = (params) => {
        const { recipientId, text, postId, ...rest } = params;
        const chatId = findOrCreateChat(recipientId, text, rest);

        if (chatId) {
            sendChatMessage({ chatId, senderId, recipientId, text });

            if (postId) {
                sendChatMessage({ chatId, senderId, recipientId, text: `##MP## ${postId}` });
            }
        }
    };

    return {
        sendMessage,
        isClientConnected,
        findOrCreateChat
    };
};
