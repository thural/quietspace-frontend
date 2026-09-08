import chatHandler from "@/services/hook/chat/chatHandler";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { SocketEventType } from "@/api/schemas/websocket";
import { useChatStore } from "@/modules/store/stores.js";
import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { ZodError } from "zod";
import { fromZodError } from 'zod-validation-error';
import { emit, EVENT } from "@/core/EventBus";
import { parsePayload } from "@/services/workers/payloadParserService";

const {
    hadnleRecievedMessage,
    handleChatException,
    handleLeftChat,
    handleOnlineUser,
    handleDeleteMessage,
    handleSeenMessage
} = chatHandler();

const EVENT_HANDLER_REGISTRY = {
    [SocketEventType.CONNECT]: handleOnlineUser,
    [SocketEventType.DISCONNECT]: handleOnlineUser,
    [SocketEventType.DELETE_MESSAGE]: handleDeleteMessage,
    [SocketEventType.SEEN_MESSAGE]: handleSeenMessage,
    [SocketEventType.LEFT_CHAT]: handleLeftChat,
    [SocketEventType.EXCEPTION]: handleChatException,
};

const onErrorSubscribe = (message) => {
    const errorMessage = message.body;
    console.error("Received WebSocket error:", errorMessage);
    const chatEvent = {
        type: SocketEventType.EXCEPTION,
        message: errorMessage,
    };
    handleChatException(chatEvent);
};

const onSubscribe = async (message) => {
    try {
        const { parsed, results } = await parsePayload(message.body, [
            'messageResponse',
            'chatEvent',
        ]);

        if (results.messageResponse?.success) {
            return hadnleRecievedMessage(parsed);
        }

        if (results.chatEvent?.success) {
            const chatEvent = results.chatEvent.data;
            const handler = EVENT_HANDLER_REGISTRY[chatEvent.type];
            if (handler) return handler(chatEvent);
            throw new Error("(!) ChatEventType value is unknown");
        }

        console.error("No schema matched the incoming chat payload");
    } catch (err) {
        if (err instanceof ZodError) {
            console.error(fromZodError(err).message);
        } else {
            console.error("Caught error on processing chat event: ", err.message);
        }
    }
};

export const sendChatMessage = (inputData) => {
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_SEND, inputData);
    emit(EVENT.CHAT_MESSAGE, { message: inputData, sentAt: Date.now() });
    emit(EVENT.CHAT_MESSAGE_RECEIVED, { message: { ...inputData, isSelf: true }, receivedAt: Date.now() });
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

    WebSocketService.send(STOMP_DESTINATIONS.USER_SET_STATUS, userRep);
};

export const fetchOnlineUsers = () => {
    WebSocketService.send(STOMP_DESTINATIONS.USER_ONLINE_USERS, {});
};

export const deleteChatMessage = (messageId) => {
    WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_DELETE}/${messageId}`, messageId);
    emit(EVENT.CHAT_MESSAGE_DELETED, { messageId, isSelf: true });
};

export const setMessageSeen = (messageId) => {
    WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_SEEN}/${messageId}`, messageId);
};

export const joinChat = (chatId) => {
    const user = getSignedUser();
    const chatEvent = {
        type: SocketEventType.JOINED_CHAT,
        chatId: chatId,
        actorId: user?.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_JOIN, chatEvent);
    emit(EVENT.CHAT_OPENED, { chatId, joinedAt: Date.now() });
};

export const leaveChat = (chatId) => {
    const user = getSignedUser();
    const chatEvent = {
        type: SocketEventType.LEFT_CHAT,
        chatId: chatId,
        actorId: user?.id,
    };
    WebSocketService.send(STOMP_DESTINATIONS.CHAT_LEAVE, chatEvent);
};

const setup = () => {
    if (!WebSocketService.isConnected) return;
    const user = getSignedUser();
    if (!user) return;

    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id), onSubscribe);
    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_MESSAGE(user.id), onSubscribe);
    WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_ERROR(user.id), onErrorSubscribe);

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

WebSocketService.onConnectionChange(setup);

/**
 * @typedef {Object} ChatSocketService
 * @property {function} sendChatMessage
 * @property {function} deleteChatMessage
 * @property {function} setMessageSeen
 * @property {function} joinChat
 * @property {function} leaveChat
 * @property {function} setOnlineStatus
 * @property {function} fetchOnlineUsers
 * @property {function} setup
 */

const useChatSocket = {
    sendChatMessage,
    deleteChatMessage,
    setMessageSeen,
    joinChat,
    leaveChat,
    setOnlineStatus,
    fetchOnlineUsers,
    setup
};

export { useChatSocket };
export default useChatSocket;
