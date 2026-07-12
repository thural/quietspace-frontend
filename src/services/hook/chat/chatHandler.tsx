import chatQueries from "@/api/queries/chatQueries";
import { ChatEvent, MessageResponse } from "@/api/schemas/inferred/chat"

const chatHandler = () => {

    const { deleteMessageCache, insertMessageCache, setMessageSeenCache, updateChatCache } = chatQueries();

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
        // TODO: mutate chat cache
    }

    const handleDeleteMessage = (event: ChatEvent) => {
        deleteMessageCache(event);
    }

    const handleSeenMessage = (event: ChatEvent) => {
        setMessageSeenCache(event);
    }

    const handleLeftChat = (event: ChatEvent) => {
        // TODO: mutate chat cache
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