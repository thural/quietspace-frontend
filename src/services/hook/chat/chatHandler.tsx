import useChatQueryCache from "@/api/queries/useChatQueryCache.tsx";
import {ChatEvent, MessageResponse} from "@/api/schemas/chat"

const chatHandler = () => {

    const { deleteMessageCache, insertMessageCache, setMessageSeenCache, updateChatCache, removeChatCache } = useChatQueryCache();

    const handleChatException = (event: ChatEvent) => {
        console.log("error on receiving message: ", event)
    }

    const handleOnlineUser = (event: ChatEvent) => {
        // Handle CONNECT/DISCONNECT events from chat
        const eventType = event.type;
        const actorId = event.actorId;
        
        if (eventType === "CONNECT") {
            console.log(`User ${actorId} connected to chat`);
            // TODO: Update presence store with user online status
            // usePresenceStore.getState().setUserOnline(actorId);
        } else if (eventType === "DISCONNECT") {
            console.log(`User ${actorId} disconnected from chat`);
            // TODO: Update presence store with user offline status
            // usePresenceStore.getState().setUserOffline(actorId);
        }
    }

    const handleChatDelete = (event: ChatEvent) => {
        // Remove the chat from cache when it is deleted
        removeChatCache(event);
    }

    const handleDeleteMessage = (event: ChatEvent) => {
        deleteMessageCache(event);
    }

    const handleSeenMessage = (event: ChatEvent) => {
        setMessageSeenCache(event);
    }

    const handleLeftChat = (event: ChatEvent) => {
        // When the current user leaves a chat, remove it from the cache
        removeChatCache(event);
    }

    const hadnleRecievedMessage = (messageBody: MessageResponse) => {
        insertMessageCache(messageBody);
        updateChatCache(messageBody);
    }

    return {
        handleChatException,
        handleOnlineUser,
        handleChatDelete,
        handleDeleteMessage,
        handleSeenMessage,
        handleLeftChat,
        hadnleRecievedMessage
    }
}

export default chatHandler