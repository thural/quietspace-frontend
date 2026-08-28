import chatHandler from "../hook/chat/chatHandler";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { ChatEventSchema, MessageResponseSchema, SocketEventType } from "@/api/schemas/chat";
import { useChatStore, useStompStore } from "@/services/store/zustand.js";
import { ZodError } from "zod";
import { fromZodError } from 'zod-validation-error';

const {
    hadnleRecievedMessage,
    handleChatException,
    handleLeftChat,
    handleOnlineUser,
    handleDeleteMessage,
    handleSeenMessage
} = chatHandler();

const onErrorSubscribe = (message) => {
    const errorMessage = message.body;
    console.error("Received WebSocket error:", errorMessage);
    const chatEvent = {
        type: SocketEventType.EXCEPTION,
        message: errorMessage,
    };
    handleChatException(chatEvent);
};

const onSubscribe = (message) => {
    const messageBody = JSON.parse(message.body);

    if (MessageResponseSchema.safeParse(messageBody).success) {
        return hadnleRecievedMessage(messageBody);
    }

    try {
        const chatEvent = ChatEventSchema.parse(messageBody);
        const eventType = chatEvent.type;

        switch (eventType) {
            case SocketEventType.CONNECT:
            case SocketEventType.DISCONNECT:
                return handleOnlineUser(chatEvent);
            case SocketEventType.DELETE_MESSAGE:
                return handleDeleteMessage(chatEvent);
            case SocketEventType.SEEN_MESSAGE:
                return handleSeenMessage(chatEvent);
            case SocketEventType.LEFT_CHAT:
                return handleLeftChat(chatEvent);
            case SocketEventType.EXCEPTION:
                return handleChatException(chatEvent);
            default:
                throw new Error("(!) ChatEventType value is unknown");
        }
    } catch (err) {
        if (err instanceof ZodError) {
            console.error(fromZodError(err).message);
        } else {
            console.error("Caught error on processing chat event: ", err.message);
        }
    }
};

export const sendChatMessage = (inputData) => {
    const { sendMessage } = useStompStore.getState().clientContext;
    if (sendMessage) {
        sendMessage("/app/private/chat", inputData);
    } else {
        throw new Error("sendMessage is undefined");
    }
};

export const setOnlineStatus = (status) => {
    const { sendMessage } = useStompStore.getState().clientContext;
    const user = getSignedUser();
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

export const fetchOnlineUsers = () => {
    const { sendMessage } = useStompStore.getState().clientContext;
    if (!sendMessage) return;
    sendMessage("/app/user/onlineUsers", {});
};

export const deleteChatMessage = (messageId) => {
    const { sendMessage } = useStompStore.getState().clientContext;
    if (sendMessage) {
        sendMessage(`/app/private/chat/delete/${messageId}`, messageId);
    } else {
        throw new Error("sendMessage is undefined");
    }
};

export const setMessageSeen = (messageId) => {
    const { sendMessage } = useStompStore.getState().clientContext;
    if (sendMessage) {
        sendMessage(`/app/private/chat/seen/${messageId}`, messageId);
    } else {
        throw new Error("sendMessage is undefined");
    }
};

export const joinChat = (chatId) => {
    const { sendMessage } = useStompStore.getState().clientContext;
    const user = getSignedUser();
    if (!sendMessage) {
        throw new Error("sendMessage is undefined");
    }
    const chatEvent = {
        type: SocketEventType.JOINED_CHAT,
        chatId: chatId,
        actorId: user?.id,
    };
    sendMessage("/app/private/chat/join", chatEvent);
};

export const leaveChat = (chatId) => {
    const { sendMessage } = useStompStore.getState().clientContext;
    const user = getSignedUser();
    if (!sendMessage) {
        throw new Error("sendMessage is undefined");
    }
    const chatEvent = {
        type: SocketEventType.LEFT_CHAT,
        chatId: chatId,
        actorId: user?.id,
    };
    sendMessage("/app/private/chat/leave", chatEvent);
};

const setup = () => {
    const { subscribe, sendMessage, isClientConnected } = useStompStore.getState().clientContext;
    const user = getSignedUser();

    if (!isClientConnected || !user || !subscribe) return;

    subscribe(`/user/${user.id}/private/chat/event`, onSubscribe);
    subscribe(`/user/${user.id}/private/chat`, onSubscribe);
    subscribe(`/user/${user.id}/error`, onErrorSubscribe);

    const clientMethods = {
        sendChatMessage,
        deleteChatMessage,
        setMessageSeen,
        joinChat,
        leaveChat,
        setOnlineStatus,
        fetchOnlineUsers,
        isClientConnected
    };
    useChatStore.getState().setClientMethods(clientMethods);
};

useStompStore.subscribe((state) => {
    const { isClientConnected } = state.clientContext;
    if (isClientConnected) {
        setup();
    }
});

export const useChatSocket = {
    sendChatMessage,
    deleteChatMessage,
    setMessageSeen,
    joinChat,
    leaveChat,
    setOnlineStatus,
    fetchOnlineUsers,
    setup
};
