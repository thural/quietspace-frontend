import { deleteMessageCache, insertMessageCache, setMessageSeenCache, updateChatCache, removeChatCache } from "@/api/queries/useChatQueryCache";

const chatHandler = () => {
    const handleChatException = (event) => {
        console.log("error on receiving message: ", event);
    };

    const handleOnlineUser = (event) => {
        const eventType = event.type;
        const actorId = event.actorId;

        if (eventType === "CONNECT") {
            console.log(`User ${actorId} connected to chat`);
        } else if (eventType === "DISCONNECT") {
            console.log(`User ${actorId} disconnected from chat`);
        }
    };

    const handleChatDelete = (event) => {
        removeChatCache(event);
    };

    const handleDeleteMessage = (event) => {
        deleteMessageCache(event);
    };

    const handleSeenMessage = (event) => {
        setMessageSeenCache(event);
    };

    const handleLeftChat = (event) => {
        removeChatCache(event);
    };

    const hadnleRecievedMessage = (messageBody) => {
        insertMessageCache(messageBody);
        updateChatCache(messageBody);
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
