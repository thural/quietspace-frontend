import chatHandler from "../hook/chat/chatHandler";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { ChatEventSchema, MessageResponseSchema } from "@/api/schemas/chat";
import { SocketEventType } from "@/api/schemas/websocket";
import { useChatStore } from "@/services/store/zustand.js";
import { StompService } from "@/services/socket/StompService.js";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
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
    StompService.sendMessage(STOMP_DESTINATIONS.CHAT_SEND, inputData);
};

export const setOnlineStatus = (status) => {
    const user = getSignedUser();
    if (!user) return;

    const userRep = {
        email: user.email,
        firstname: "",
        lastname: "",
        statusType: status,
        username: user.username,
    };

    StompService.sendMessage(STOMP_DESTINATIONS.USER_SET_STATUS, userRep);
};

export const fetchOnlineUsers = () => {
    StompService.sendMessage(STOMP_DESTINATIONS.USER_ONLINE_USERS, {});
};

export const deleteChatMessage = (messageId) => {
    StompService.sendMessage(`${STOMP_DESTINATIONS.CHAT_DELETE}/${messageId}`, messageId);
};

export const setMessageSeen = (messageId) => {
    StompService.sendMessage(`${STOMP_DESTINATIONS.CHAT_SEEN}/${messageId}`, messageId);
};

export const joinChat = (chatId) => {
    const user = getSignedUser();
    const chatEvent = {
        type: SocketEventType.JOINED_CHAT,
        chatId: chatId,
        actorId: user?.id,
    };
    StompService.sendMessage(STOMP_DESTINATIONS.CHAT_JOIN, chatEvent);
};

export const leaveChat = (chatId) => {
    const user = getSignedUser();
    const chatEvent = {
        type: SocketEventType.LEFT_CHAT,
        chatId: chatId,
        actorId: user?.id,
    };
    StompService.sendMessage(STOMP_DESTINATIONS.CHAT_LEAVE, chatEvent);
};

const setup = () => {
    if (!StompService.isConnected) return;
    const user = getSignedUser();
    if (!user) return;

    StompService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id), onSubscribe);
    StompService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_MESSAGE(user.id), onSubscribe);
    StompService.subscribe(STOMP_DESTINATIONS.SUB_ERROR(user.id), onErrorSubscribe);

    const clientMethods = {
        sendChatMessage,
        deleteChatMessage,
        setMessageSeen,
        joinChat,
        leaveChat,
        setOnlineStatus,
        fetchOnlineUsers,
        isClientConnected: true
    };
    useChatStore.getState().setClientMethods(clientMethods);
};

StompService.onConnect(setup);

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
