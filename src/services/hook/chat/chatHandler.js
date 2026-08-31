import { deleteMessageCache, insertMessageCache, setMessageSeenCache, updateChatCache, removeChatCache } from "@/api/queries/useChatQueryCache";
import { emit, EVENT } from "@/core/EventBus";

const chatHandler = () => {
    const handleChatException = (event) => {
        console.log("error on receiving message: ", event);
    };

    const handleOnlineUser = (event) => {
        const eventType = event.type;
        const actorId = event.actorId;

        if (eventType === "CONNECT") {
            emit(EVENT.USER_ONLINE, { userId: actorId });
            console.log(`User ${actorId} connected to chat`);
        } else if (eventType === "DISCONNECT") {
            emit(EVENT.USER_OFFLINE, { userId: actorId });
            console.log(`User ${actorId} disconnected from chat`);
        }
    };

    const handleChatDelete = (event) => {
        removeChatCache(event);
        emit(EVENT.CHAT_LEFT, { chatId: event.chatId, userId: event.actorId });
    };

    const handleDeleteMessage = (event) => {
        deleteMessageCache(event);
        emit(EVENT.CHAT_MESSAGE_DELETED, { messageId: event.id, chatId: event.chatId });
    };

    const handleSeenMessage = (event) => {
        setMessageSeenCache(event);
        emit(EVENT.CHAT_MESSAGE_SEEN, { messageId: event.id, seenBy: event.actorId });
    };

    const handleLeftChat = (event) => {
        removeChatCache(event);
        emit(EVENT.CHAT_LEFT, { chatId: event.chatId, userId: event.actorId });
    };

    const hadnleRecievedMessage = (messageBody) => {
        insertMessageCache(messageBody);
        updateChatCache(messageBody);
        emit(EVENT.CHAT_MESSAGE_RECEIVED, { message: messageBody, receivedAt: Date.now() });
    };

    return {
        handleChatException,
        handleOnlineUser,
        handleChatDelete,
        handleDeleteMessage,
        handleSeenMessage,
        handleLeftChat,
        hadnleRecievedMessage
    };
};

export default chatHandler;
